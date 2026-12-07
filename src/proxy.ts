import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
    const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
    const isDev = process.env.NODE_ENV === "development";
    const policy = [
        "default-src 'self'",
        `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
        "frame-ancestors 'none'",
    ].join("; ");

    const headers = new Headers(request.headers);
    headers.set("Content-Security-Policy", policy);
    headers.set("x-csp-nonce", nonce);

    const response = NextResponse.next({ request: { headers } });
    response.headers.set("Content-Security-Policy", policy);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
}

export const config = {
    matcher: "/((?!api/|_next/|_vercel/|images/|favicon\\.ico|icon\\.png|logo\\.png|robots\\.txt|sitemap\\.xml).*)",
};
