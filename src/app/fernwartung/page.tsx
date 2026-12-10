import Link from "next/link";
import ServerConfig from "./ServerConfig";
import { ArrowDownToLine, ArrowRight, CheckCircle2, Fingerprint, Headset, Monitor, ShieldCheck, Server } from "lucide-react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
    "/fernwartung",
    "Fernwartung & IT-Support",
    "Schnelle IT-Unterstützung per Fernwartung. Laden Sie den offiziellen RustDesk-Client für Windows herunter und verbinden Sie ihn mit CXZ-IT.",
);

const features = [
    { icon: ShieldCheck, title: "Verschlüsselte Verbindung", text: "Die Fernwartung erfolgt über RustDesk mit verschlüsselter Verbindung." },
    { icon: Server, title: "Eigene Infrastruktur", text: "Der Client wird für unseren CXZ-IT Vermittlungs- und Relay-Server eingerichtet." },
    { icon: Fingerprint, title: "Sie behalten die Kontrolle", text: "Keine automatische Einrichtung eines dauerhaften Zugangspassworts. Unbeaufsichtigter Zugriff nur nach separater Vereinbarung." },
];

const steps = [
    { n: "01", title: "Herunterladen", text: "Laden Sie den offiziellen RustDesk-Client für Windows herunter." },
    { n: "02", title: "Einrichten", text: "Starten Sie RustDesk und rufen Sie uns an. Wir begleiten Sie persönlich bei der Einrichtung und stellen Ihnen die benötigten Serverdaten zur Verfügung." },
    { n: "03", title: "Support starten", text: "Teilen Sie uns Ihre RustDesk-ID mit und bestätigen Sie die angefragte Verbindung." },
];

export default function FernwartungPage() {
    return (
        <main id="inhalt" className="min-h-screen bg-black text-white">
            <section className="relative isolate overflow-hidden px-6 pb-20 pt-36 sm:pt-44 lg:pb-28">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_68%_22%,rgba(255,215,0,0.12),transparent_58%)]" />
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="space-y-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/5 px-4 py-2 text-xs font-semibold tracking-widest text-yellow-400 uppercase"><Headset size={16} aria-hidden="true" /> CXZ-IT Remote Support</div>
                        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">IT-Support.<br/><span className="text-glow text-[#FFD700]">Direkt bei Ihnen.</span></h1>
                        <p className="max-w-xl text-lg leading-relaxed text-gray-300">Schnelle, persönliche Hilfe per Fernwartung – ohne komplizierte Einrichtung. Ein Download, wenige Schritte, direkter Kontakt zu CXZ-IT Solutions.</p>
                        <div className="flex flex-wrap items-center gap-4">
                            <a className="btn-primary" href="https://github.com/rustdesk/rustdesk/releases/download/1.5.5/rustdesk-1.5.5-x86_64.exe"><ArrowDownToLine size={21} aria-hidden="true"/> Fernwartung herunterladen</a>
                            <a className="btn-secondary" href="#ablauf">So funktioniert’s <ArrowRight size={17} className="ml-2" aria-hidden="true"/></a>
                        </div>
                        <p className="text-sm text-gray-400">Windows 10 / 11 · 64 Bit (x64) · Originaldownload von GitHub · Administratorfreigabe bei Installation bzw. Konfiguration</p>
                    </div>
                    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0b0b] p-5 shadow-2xl sm:p-8">
                        <div aria-hidden="true" className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-yellow-400/10 blur-3xl"/>
                        <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
                            <div className="flex items-center gap-3"><span className="rounded-2xl border border-yellow-400/20 bg-yellow-400/10 p-3 text-yellow-400"><Monitor size={28}/></span><div><p className="font-bold">CXZ Remote Support</p><p className="text-xs text-gray-400">Originalclient für Windows</p></div></div>
                            <span className="rounded-full border border-yellow-400/20 px-3 py-1 text-xs text-yellow-400">RustDesk</span>
                        </div>
                        <div className="relative my-8 rounded-2xl border border-white/10 bg-black/60 p-6 text-center">
                            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-yellow-400/25 bg-yellow-400/5 text-yellow-400"><ShieldCheck size={42}/></div>
                            <p className="text-lg font-semibold">Bereit für persönlichen IT-Support</p><p className="mt-2 text-sm text-gray-400">Verbindung mit der CXZ-IT Infrastruktur</p>
                        </div>
                        <div className="space-y-3">
                            {["Offizielle RustDesk-Software", "Persönlich begleitete Einrichtung", "Keine automatische Passwortvergabe"].map(item => <div key={item} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-gray-200"><CheckCircle2 size={18} className="shrink-0 text-yellow-400" aria-hidden="true"/>{item}</div>)}
                        </div>
                    </div>
                </div>
            </section>
            <section aria-label="Vorteile" className="mx-auto grid max-w-7xl gap-5 px-6 pb-24 md:grid-cols-3">
                {features.map(({icon: Icon,title,text}) => <article key={title} className="rounded-3xl border border-white/10 bg-[#0a0a0a] p-7"><Icon className="mb-5 text-yellow-400" size={30} aria-hidden="true"/><h2 className="mb-2 text-xl font-bold">{title}</h2><p className="leading-relaxed text-gray-400">{text}</p></article>)}
            </section>
            <section aria-label="Persönliche Einrichtung" className="mx-auto max-w-4xl px-6 pb-20"><ServerConfig /></section>
            <section id="ablauf" className="scroll-mt-24 border-y border-white/10 bg-white/[0.025] px-6 py-20">
                <div className="mx-auto max-w-7xl"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">In drei Schritten</p><h2 className="mb-10 text-4xl font-bold tracking-tight">So funktioniert die Fernwartung.</h2><div className="grid gap-6 md:grid-cols-3">{steps.map(s=><article key={s.n} className="rounded-3xl border border-white/10 bg-black p-7"><p className="mb-4 text-3xl font-bold text-yellow-400">{s.n}</p><h3 className="mb-2 text-xl font-bold">{s.title}</h3><p className="leading-relaxed text-gray-400">{s.text}</p></article>)}</div></div>
            </section>
            <section className="mx-auto max-w-4xl space-y-4 px-6 py-20">
                <h2 className="mb-6 text-3xl font-bold">Gut zu wissen.</h2>
                {[
                    ["Muss RustDesk bereits installiert sein?", "Nein. Laden Sie den unveränderten offiziellen Windows-Client herunter. Eine bestehende Installation können Sie ebenfalls verwenden. Die Einrichtung für CXZ-IT erfolgt gemeinsam mit uns im Supportgespräch."],
                    ["Kann CXZ-IT jederzeit auf meinen PC zugreifen?", "Die Serverkonfiguration enthält kein permanentes Passwort. Eine Sitzung erfordert die entsprechende Freigabe oder gültige Zugangsdaten. Dauerhafter Zugriff wird nur separat vereinbart."],
                    ["Was mache ich bei einer Windows-Warnung?", "Der Download führt direkt zur Originaldatei des RustDesk-Projekts auf GitHub. Prüfen Sie den Herausgeber und umgehen Sie keine Sicherheitsrichtlinien Ihres Unternehmens. Wenden Sie sich im Zweifel an CXZ-IT."],
                    ["Welche Daten werden verarbeitet?", "RustDesk verarbeitet für den Verbindungsaufbau erforderliche technische Daten. Die Website übermittelt PC-Namen oder Zugangspasswörter nicht automatisch an CXZ-IT. Weitere Informationen finden Sie in unserer Datenschutzerklärung."]
                ].map(([q,a])=><details key={q} className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 leading-relaxed text-gray-300">{a}</p></details>)}
                <p className="pt-4 text-sm text-gray-400">Originalsoftware: <a href="https://rustdesk.com/" className="text-yellow-400 underline">RustDesk</a> (Open Source). <Link href="/datenschutz" className="text-yellow-400 underline">Datenschutz</Link> · <Link href="/impressum" className="text-yellow-400 underline">Impressum</Link></p>
            </section>
        </main>
    );
}
