import * as motion from "framer-motion/client";
import Image from "next/image";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = pageMetadata(
    "/leistungen",
    "IT-Leistungen",
    "IT-Beratung und Betreuung in Waldmohr. Netzwerke, PC-Service, Cloud, VoIP, Webdesign, Hosting und Smart Home.",
);

const services = [
    {
        title: "Infrastruktur & Netzwerk",
        headline: "Das Fundament Ihrer IT.",
        description: "Wir planen Netzwerke und konfigurieren Switches, WLAN und Server nach Ihrem Bedarf.",
        features: ["Netzwerkplanung", "Server-Schränke", "WLAN-Ausleuchtung"],
        img: "/images/infrastruktur.webp"
    },
    {
        title: "Sicherheit & Überwachung",
        headline: "Videoüberwachung und Zutrittskontrolle.",
        description: "Datenschutzorientierte Beratung für Gewerbe und Privat. Je nach System kann eine Objekterkennung helfen, Fehlmeldungen zu reduzieren.",
        features: ["Kameraauswahl", "Lokale Speicherung nach Bedarf", "Konfigurierbare Datenschutzfunktionen"],
        img: "/images/videotechnik.webp"
    },
    {
        title: "PC-Service & Hardware",
        headline: "Diagnose & Aufrüstung.",
        description: "Ihr Rechner ist langsam oder defekt? Wir prüfen, welche Unterstützung für Ihr Modell und den konkreten Fehler möglich ist.",
        features: ["Datenrettungsversuche", "Schadsoftware prüfen", "Hardware-Aufrüstung nach Diagnose"],
        img: "/images/pc-service.webp"
    },
    {
        title: "Cloud & Modern Work",
        headline: "Büro überall.",
        description: "Wir unterstützen Sie bei der Einrichtung von Microsoft 365, Teams und Cloud-Speicher. Backup-Funktionen stimmen wir auf Ihren Bedarf ab.",
        features: ["Microsoft 365 Migration", "Teams Telefonie", "Automatisches Backup"],
        img: "/images/modern-work.webp"
    },
    {
        title: "Telefonanlagen (VoIP)",
        headline: "Professionell kommunizieren.",
        description: "Wir beraten zu VoIP-Telefonanlagen und konfigurieren je nach Lösung Funktionen für Büro, Smartphone und mobiles Arbeiten.",
        features: ["Digitale Warteschleifen", "Smartphone-App", "Homeoffice-Ready"],
        img: "/images/netzwerk.webp"
    },
    {
        title: "Webdesign & Hosting",
        headline: "Ihr digitaler Auftritt.",
        description: "Wir gestalten responsive Webseiten und unterstützen Sie bei Hosting und Domain-Verwaltung.",
        features: ["Responsive Design", "SEO-Optimierung", "Domain-Verwaltung"],
        img: "/images/webdesign.webp"
    },
    {
        title: "Smart Home",
        headline: "Das intelligente Zuhause.",
        description: "Wir beraten bei der Auswahl kompatibler Smart-Home-Geräte und richten softwareseitige Steuerungen nach Bedarf ein.",
        features: ["Lichtsteuerung", "Smarte Thermostate", "Sprachsteuerung"],
        img: "/images/smart-home.webp"
    }
];

export default function Leistungen() {
    return (
        <main id="inhalt" tabIndex={-1} className="bg-black min-h-screen text-white pt-32 pb-20">
            <section className="text-center max-w-4xl mx-auto px-6 mb-32">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
                >
                    Unsere <span className="text-yellow-400">Expertise.</span>
                </motion.h1>
                <p className="text-xl text-gray-400">IT-Beratung und Betreuung für Unternehmen und Privatkunden.</p>
            </section>

            <div className="space-y-32 px-6 max-w-[1400px] mx-auto">
                {services.map((service, index) => (
                    <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className={`flex flex-col ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-12 items-center`}
                    >
                        <div className="w-full min-w-0 flex-1 space-y-8">
                            <p className="text-sm font-semibold text-yellow-400">{service.title}</p>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-tight [overflow-wrap:anywhere]">{service.headline}</h2>
                            <p className="text-xl text-gray-400 leading-relaxed">{service.description}</p>
                            <ul className="space-y-4 pt-4">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-lg font-medium">
                                        <CheckCircle2 className="text-yellow-400 shrink-0" aria-hidden="true" /> {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className="pt-8">
                                <Link href="/kontakt" className="btn-primary">
                                    Jetzt anfragen <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                        <div className="flex-1 w-full">
                            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 aspect-square md:aspect-[4/3] group">
                                <div className="absolute inset-0 bg-yellow-500/10 mix-blend-overlay z-10" />
                                <Image src={service.img} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1400px) 50vw, 700px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* CTA Section */}
            <section className="mt-32 py-24 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto space-y-8"
                >
                    <h2 className="text-4xl md:text-5xl font-bold">
                        Bereit für <span className="text-yellow-400">Next Level IT?</span>
                    </h2>
                    <p className="text-xl text-gray-400">
                        Erzählen Sie uns von Ihrem Projekt. Wir besprechen mit Ihnen den passenden Leistungsumfang.
                    </p>
                    <Link href="/kontakt" className="btn-primary inline-flex">
                        Kontakt aufnehmen <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </section>
        </main>
    );
}
