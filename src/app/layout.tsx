import type { Metadata } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { InsightsNavigation } from "./components/InsightsNavigation";
import { site } from "@/lib/site";
import "./globals.css";
import "./insights-consent.css";
import { Navbar } from "./components/Navbar";
import { SiteMotion } from "./components/SiteMotion";

const inter = localFont({ src: "./fonts/inter-latin.woff2", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: `%s | ${site.name}` },
    icons: { icon: "/icon.png", apple: "/icon.png" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const nonce = (await headers()).get("x-csp-nonce") ?? undefined;
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${site.url}/#unternehmen`,
        name: site.name,
        url: site.url,
        image: `${site.url}/logo.png`,
        email: site.email,
        telephone: site.phone,
        address: {
            "@type": "PostalAddress",
            streetAddress: site.street,
            postalCode: site.postalCode,
            addressLocality: site.city,
            addressRegion: "Rheinland-Pfalz",
            addressCountry: "DE",
        },
    };

    return (
        <html lang="de" className="dark">
            <body className={`${inter.className} bg-black text-white selection:bg-yellow-500/30`}>
                <script
                    type="application/ld+json"
                    nonce={nonce}
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
                />
                <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-black focus:p-3">
                    Zum Inhalt
                </a>
                <SiteMotion>
                    <Navbar />
                    {children}
                </SiteMotion>
                <InsightsNavigation />
                <Script src="/insights-consent.js?v=2" strategy="afterInteractive" nonce={nonce} />
                <footer className="border-t border-white/10 py-12 px-6">
                    <div className="max-w-7xl mx-auto text-center space-y-6">
                        <Image src="/logo.png" width={64} height={64} alt="" className="mx-auto object-contain" />
                        <p className="text-gray-400">© {new Date().getFullYear()} {site.name}</p>
                        <p className="text-sm text-gray-400 max-w-2xl mx-auto">
                            IT-Dienstleistungen für Waldmohr, Kusel, Kaiserslautern und Umgebung.
                        </p>
                        <nav aria-label="Rechtliche Informationen" className="flex justify-center gap-6 text-sm text-gray-300">
                            <Link href="/impressum" className="hover:text-yellow-400">Impressum</Link>
                            <Link href="/datenschutz" className="hover:text-yellow-400">Datenschutz</Link>
                        </nav>
                        <div data-cxz-insights-settings data-cxz-insights-privacy="/datenschutz" />
                    </div>
                </footer>
            </body>
        </html>
    );
}
