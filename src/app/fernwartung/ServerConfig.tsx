import Link from "next/link";
import { Headset, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

export default function ServerConfig() {
    return (
        <div className="relative overflow-hidden rounded-3xl border border-yellow-400/20 bg-yellow-400/[0.03] p-6 sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-yellow-400/10 blur-3xl" />
            <div className="relative space-y-5">
                <div className="flex items-center gap-4">
                    <div className="shrink-0 rounded-2xl border border-yellow-400/20 bg-yellow-400/10 p-3 text-yellow-400"><Headset size={28} aria-hidden="true" /></div>
                    <div><p className="text-xs font-semibold uppercase tracking-widest text-yellow-400">Persönlicher IT-Support</p><h2 className="mt-1 text-2xl font-bold">Wir richten das gemeinsam ein.</h2></div>
                </div>
                <p className="leading-relaxed text-gray-300">Sie haben RustDesk heruntergeladen? Perfekt. Unser Team begleitet Sie telefonisch bei der Einrichtung und stellt Ihnen die benötigten Serverdaten persönlich zur Verfügung. Sie müssen keine technischen Einstellungen selbst kennen.</p>
                <div className="flex flex-wrap gap-3">
                    <a className="btn-primary" href={site.phoneUri}><Phone size={18} aria-hidden="true" /> CXZ-IT anrufen</a>
                    <Link className="btn-secondary" href="/kontakt">Kontakt aufnehmen</Link>
                </div>
                <div className="flex items-start gap-3 border-t border-white/10 pt-5 text-sm leading-relaxed text-gray-400">
                    <ShieldCheck size={20} className="mt-0.5 shrink-0 text-yellow-400" aria-hidden="true" />
                    <p>Teilen Sie Ihre RustDesk-ID und gegebenenfalls das Sitzungskennwort ausschließlich direkt mit CXZ-IT im vereinbarten Supportgespräch. Bestätigen Sie nur Verbindungen, die Sie angefordert haben.</p>
                </div>
            </div>
        </div>
    );
}
