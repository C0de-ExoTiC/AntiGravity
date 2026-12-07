"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useState, FormEvent } from "react";
import Link from "next/link";

import { contactLimits } from "@/lib/contact";
import { site } from "@/lib/site";

const emptyForm = { name: "", company: "", email: "", message: "", website: "" };
const fallback = "Der Versand ist derzeit nicht verfügbar. Bitte kontaktieren Sie uns per E-Mail oder telefonisch.";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function KontaktContent() {
    const [formData, setFormData] = useState(emptyForm);
    const [status, setStatus] = useState<FormStatus>("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (status === "loading") return;
        setStatus("loading");
        setErrorMessage("");

        try {
            const response = await fetch("/api/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json().catch(() => null);
            if (!response.ok || data?.success !== true) {
                setStatus("error");
                setErrorMessage(typeof data?.error === "string" ? data.error : fallback);
                return;
            }

            setStatus("success");
            setFormData(emptyForm);
        } catch {
            setStatus("error");
            setErrorMessage(fallback);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        if (status === "error") setStatus("idle");
    };

    return (
        <main id="inhalt" tabIndex={-1} className="bg-black min-h-screen text-white pt-32 pb-20 px-4 md:px-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] max-w-full h-[600px] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-12"
                >
                    <div>
                        <h1 className="text-4xl md:text-5xl lg:text-8xl font-black tracking-tight mb-6">Kontakt</h1>
                        <p className="text-lg md:text-xl text-gray-400 max-w-md">Bereit für das nächste Level? Erzählen Sie uns von Ihrem Projekt.</p>
                    </div>
                    <div className="space-y-6 md:space-y-8">
                        <div className="flex items-start gap-4 md:gap-6">
                            <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/10"><Phone className="w-5 h-5 md:w-6 md:h-6 text-yellow-400" /></div>
                            <div><h2 className="text-base md:text-lg font-bold mb-1">Telefon</h2><a href={site.phoneUri} className="text-xl md:text-2xl text-gray-200 underline hover:text-yellow-400">{site.phone}</a></div>
                        </div>
                        <div className="flex items-start gap-4 md:gap-6">
                            <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/10"><Mail className="w-5 h-5 md:w-6 md:h-6 text-yellow-400" /></div>
                            <div><h2 className="text-base md:text-lg font-bold mb-1">E-Mail</h2><a href={`mailto:${site.email}`} className="break-all text-xl md:text-2xl text-gray-200 underline hover:text-yellow-400">{site.email}</a></div>
                        </div>
                        <div className="flex items-start gap-4 md:gap-6">
                            <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/10"><MapPin className="w-5 h-5 md:w-6 md:h-6 text-yellow-400" /></div>
                            <div><h2 className="text-base md:text-lg font-bold mb-1">Anschrift</h2><p className="text-lg md:text-xl text-gray-300">{site.street}<br />{site.postalCode} {site.city}</p></div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="bg-white/5 border border-white/10 p-6 md:p-8 lg:p-12 rounded-[2rem] md:rounded-[2.5rem] backdrop-blur-xl"
                >
                    <p role="status" className="sr-only">
                        {status === "loading" && "Ihre Nachricht wird gesendet."}
                        {status === "success" && "Ihre Nachricht wurde übermittelt."}
                    </p>
                    {status === "success" ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center justify-center h-full min-h-[300px] text-center space-y-6"
                        >
                            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
                                <CheckCircle className="w-10 h-10 text-green-400" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold mb-2">Nachricht übermittelt</h2>
                                <p className="text-gray-400">Vielen Dank für Ihre Anfrage.</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setStatus("idle")}
                                className="btn-secondary"
                            >
                                Neue Nachricht senden
                            </button>
                        </motion.div>
                    ) : (
                        <form action="/api/send" method="post" onSubmit={handleSubmit} className="space-y-5 md:space-y-6" aria-describedby="formular-datenschutz">
                            <div hidden>
                                <label htmlFor="contact-website">Website</label>
                                <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
                            </div>
                            {status === "error" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    role="alert"
                                    className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
                                >
                                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                                    <p className="text-red-300 text-sm">{errorMessage}</p>
                                </motion.div>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="contact-name" className="text-sm text-gray-300">Name *</label>
                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        maxLength={contactLimits.name}
                                        autoComplete="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 focus:border-yellow-400 transition-colors"
                                        placeholder="Ihr Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="contact-company" className="text-sm text-gray-300">Firma (optional)</label>
                                    <input
                                        type="text"
                                        id="contact-company"
                                        name="company"
                                        maxLength={contactLimits.company}
                                        autoComplete="organization"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 focus:border-yellow-400 transition-colors"
                                        placeholder="Ihre Firma (optional)"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="contact-email" className="text-sm text-gray-300">E-Mail *</label>
                                <input
                                    type="email"
                                    id="contact-email"
                                    name="email"
                                    maxLength={contactLimits.email}
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 focus:border-yellow-400 transition-colors"
                                    placeholder="ihre@email.de"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="contact-message" className="text-sm text-gray-300">Nachricht *</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    maxLength={contactLimits.message}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-gray-400 focus:border-yellow-400 transition-colors resize-none"
                                    placeholder="Beschreiben Sie Ihr Anliegen..."
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === "loading" ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Wird gesendet...
                                    </>
                                ) : (
                                    <>
                                        Nachricht senden <Send size={18} />
                                    </>
                                )}
                            </button>
                            <p id="formular-datenschutz" className="text-sm text-gray-300">
                                Pflichtfelder sind mit * gekennzeichnet. Wir verwenden Ihre Angaben zur Bearbeitung Ihrer
                                Anfrage. Hinweise zum Versand und zu Ihren Rechten finden Sie in der{" "}
                                <Link href="/datenschutz" className="text-yellow-400 hover:text-yellow-300 underline">Datenschutzerklärung</Link>.
                            </p>
                        </form>
                    )}
                </motion.div>
            </div>
        </main>
    );
}
