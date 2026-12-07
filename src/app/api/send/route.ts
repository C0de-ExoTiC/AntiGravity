import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactLimits } from "@/lib/contact";
import { site } from "@/lib/site";

const maxBodyBytes = 32 * 1024;
const rateWindow = 10 * 60 * 1000;
const rateLimit = 5;
const globalLimit = 120;
const rateSalt = randomBytes(32);
const addressBuckets = new Map<string, { count: number; expires: number }>();
let globalBucket = { count: 0, expires: 0 };

const singleLine = /^[^\u0000-\u001f\u007f]+$/u;
const messageText = /^[\t\n\r\u0020-\u007e\u0080-\u{10ffff}]+$/u;
const mailbox = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

function errorResponse(error: string, status: number, headers?: HeadersInit) {
    return NextResponse.json({ error }, { status, headers });
}

function isSameOrigin(request: NextRequest) {
    const origin = request.headers.get("origin");
    const fetchSite = request.headers.get("sec-fetch-site");
    if (fetchSite && fetchSite !== "same-origin") return false;

    const allowedOrigins: string[] = [site.url];
    if (process.env.VERCEL_ENV === "preview") {
        for (const host of [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]) {
            if (host) allowedOrigins.push(`https://${host}`);
        }
    }
    if (origin === null) return false;
    if (allowedOrigins.includes(origin)) return true;
    if (process.env.VERCEL === "1") return false;

    try {
        const source = new URL(origin);
        return (source.protocol === "https:" || source.protocol === "http:") &&
            source.origin === origin && source.host === request.headers.get("host");
    } catch {
        return false;
    }
}

async function parseBody(request: NextRequest): Promise<unknown> {
    const reader = request.body?.getReader();
    if (!reader) throw new SyntaxError("Missing request body");

    const decoder = new TextDecoder("utf-8", { fatal: true });
    let text = "";
    let bytes = 0;
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) return JSON.parse(text + decoder.decode());

            bytes += value.byteLength;
            if (bytes > maxBodyBytes) {
                void reader.cancel().catch(() => undefined);
                throw new RangeError("Request body exceeds limit");
            }
            text += decoder.decode(value, { stream: true });
        }
    } finally {
        reader.releaseLock();
    }
}

function takeRequestSlot(request: NextRequest) {
    // Vercel populates this header at its edge. Outside Vercel, use a shared local bucket.
    const forwarded = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null;
    const candidate = forwarded?.split(",")[0].trim();
    const address = candidate && isIP(candidate) ? candidate : "shared";
    const key = createHmac("sha256", rateSalt).update(address).digest("base64url");
    const now = Date.now();

    if (globalBucket.expires <= now) {
        globalBucket = { count: 0, expires: now + rateWindow };
    }
    if (globalBucket.count >= globalLimit) return globalBucket.expires - now;

    for (const [bucketKey, bucket] of addressBuckets) {
        if (bucket.expires <= now) addressBuckets.delete(bucketKey);
    }

    const bucket = addressBuckets.get(key) ?? { count: 0, expires: now + rateWindow };
    if (bucket.count >= rateLimit) return bucket.expires - now;

    addressBuckets.set(key, { ...bucket, count: bucket.count + 1 });
    globalBucket.count += 1;
    return 0;
}

export async function POST(request: NextRequest) {
    if (!isSameOrigin(request)) {
        return errorResponse("Bitte öffnen Sie das Kontaktformular direkt auf unserer Website.", 403);
    }
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
        return errorResponse("Dieses Anfrageformat wird nicht unterstützt.", 415);
    }
    if (Number(request.headers.get("content-length")) > maxBodyBytes) {
        return errorResponse("Ihre Anfrage ist zu lang.", 413);
    }

    let body: unknown;
    try {
        body = await parseBody(request);
    } catch (error) {
        return error instanceof RangeError
            ? errorResponse("Ihre Anfrage ist zu lang.", 413)
            : errorResponse("Die Anfrage konnte nicht gelesen werden.", 400);
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
        return errorResponse("Die Anfrage konnte nicht gelesen werden.", 400);
    }

    const { name, company = "", email, message, website = "" } = body as Record<string, unknown>;
    if (typeof name !== "string" || typeof company !== "string" || typeof email !== "string" ||
        typeof message !== "string" || typeof website !== "string" ||
        name.length > contactLimits.name || company.length > contactLimits.company ||
        email.length > contactLimits.email || message.length > contactLimits.message) {
        return errorResponse("Bitte prüfen Sie die Formularfelder und ihre maximale Länge.", 400);
    }

    const replyTo = email.trim();
    if (!singleLine.test(name) || !name.trim() || (company && !singleLine.test(company)) ||
        !singleLine.test(email) || !mailbox.test(replyTo) || replyTo.indexOf("@") > 64 ||
        !messageText.test(message) || !message.trim()) {
        return errorResponse("Bitte geben Sie einen Namen, eine gültige E-Mail-Adresse und eine Nachricht ein.", 400);
    }
    if (website) return NextResponse.json({ success: true });

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        return errorResponse("Der Versand ist derzeit nicht verfügbar. Bitte kontaktieren Sie uns per E-Mail oder telefonisch.", 503);
    }
    const retryAfter = takeRequestSlot(request);
    if (retryAfter) {
        return errorResponse("Zu viele Anfragen. Bitte warten Sie einen Moment oder nutzen Sie E-Mail oder Telefon.", 429, {
            "Retry-After": String(Math.ceil(retryAfter / 1000)),
        });
    }

    try {
        const { data, error } = await new Resend(apiKey).emails.send({
            from: `${site.name} Kontaktformular <${site.email}>`,
            to: [site.email],
            replyTo,
            subject: "Neue Anfrage über das Kontaktformular",
            text: [
                `Name: ${name.trim()}`,
                `Firma: ${company.trim() || "Nicht angegeben"}`,
                `E-Mail: ${replyTo}`,
                "",
                message.trim(),
            ].join("\n"),
        });
        if (!error && data?.id) return NextResponse.json({ success: true });
    } catch {
        // Provider errors can contain request data. Only record a fixed diagnostic below.
    }

    console.error("Kontaktformular: Versanddienst hat die Anfrage nicht bestätigt.");
    return errorResponse("Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder nutzen Sie E-Mail oder Telefon.", 502);
}
