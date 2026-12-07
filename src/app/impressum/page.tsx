import * as motion from "framer-motion/client";
import { pageMetadata, site } from "@/lib/site";
import { Building2, User, MapPin, Phone, Mail } from "lucide-react";

export const metadata = pageMetadata(
    "/impressum",
    "Impressum",
    "Anbieterkennzeichnung und Kontaktdaten von Anthony Schley, CXZ-IT Solutions, Waldmohr.",
);

export default function Impressum() {
    return (
        <main id="inhalt" tabIndex={-1} className="bg-black min-h-screen text-white pt-32 pb-20 px-6 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-[500px] max-w-full h-[500px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
                        <span className="text-yellow-400">Impressum</span>
                    </h1>
                    <p className="text-gray-400 text-lg">Angaben gemäß § 5 DDG</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="bg-white/5 border border-white/10 rounded-[2rem] p-6 sm:p-8 md:p-12 backdrop-blur-xl space-y-10"
                >
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="shrink-0 p-3 bg-yellow-500/10 rounded-xl">
                                <Building2 className="w-6 h-6 text-yellow-400" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-lg sm:text-xl font-bold text-yellow-400 mb-1">Geschäftsbezeichnung</h2>
                                <p className="text-xl text-white">{site.name} (Einzelunternehmen)</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="shrink-0 p-3 bg-yellow-500/10 rounded-xl">
                                <User className="w-6 h-6 text-yellow-400" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-lg sm:text-xl font-bold text-yellow-400 mb-1">Inhaber</h2>
                                <p className="text-xl text-white">{site.owner}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="shrink-0 p-3 bg-yellow-500/10 rounded-xl">
                                <MapPin className="w-6 h-6 text-yellow-400" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-lg sm:text-xl font-bold text-yellow-400 mb-1">Anschrift</h2>
                                <p className="text-xl text-white">{site.street}<br />{site.postalCode} {site.city}<br />Deutschland</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="shrink-0 p-3 bg-yellow-500/10 rounded-xl">
                                <Phone className="w-6 h-6 text-yellow-400" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-lg sm:text-xl font-bold text-yellow-400 mb-1">Telefon</h2>
                                <a className="text-xl text-white underline hover:text-yellow-400" href={site.phoneUri}>{site.phone}</a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="shrink-0 p-3 bg-yellow-500/10 rounded-xl">
                                <Mail className="w-6 h-6 text-yellow-400" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-lg sm:text-xl font-bold text-yellow-400 mb-1">E-Mail</h2>
                                <a className="break-all text-xl text-white underline hover:text-yellow-400" href={`mailto:${site.email}`}>{site.email}</a>
                            </div>
                        </div>
                    </div>

                </motion.div>
            </div>
        </main>
    );
}
