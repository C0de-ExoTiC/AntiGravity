"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { TargetGroup } from "./components/TargetGroup";
import { SecuritySection } from "./components/SecuritySection";

const bentoCards = [
    {
        title: "Infrastruktur",
        subtitle: "Das Herz Ihres Netzwerks",
        image: "/images/netzwerk.webp",
        span: "md:col-span-2 md:row-span-2",
        size: "h-80 md:h-full md:min-h-80"
    },
    {
        title: "Security",
        subtitle: "Schutz für Systeme und Daten",
        image: "/images/it-sicherheit.webp",
        span: "md:col-span-1",
        size: "h-64"
    },
    {
        title: "KI & Automation",
        subtitle: "Die Zukunft, heute",
        image: "/images/automation.webp",
        span: "md:col-span-1",
        size: "h-64"
    },
    {
        title: "Cloud Services",
        subtitle: "Grenzenlos arbeiten",
        image: "/images/cloud.webp",
        span: "md:col-span-2",
        size: "h-72"
    },
];

export default function HomeContent() {
    const reducedMotion = useReducedMotion();
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);

    return (
        <main id="inhalt" tabIndex={-1} className="min-h-screen bg-black text-white">

            {/* === HERO SECTION === */}
            <section ref={heroRef} className="relative h-[100vh] w-full overflow-hidden">
                {/* Background Image with Parallax Zoom */}
                <motion.div
                    style={reducedMotion ? undefined : { scale: heroScale }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src="/images/erde-bei-nacht.webp"
                        alt=""
                        fill
                        sizes="100vw"
                        fetchPriority="high"
                        loading="eager"
                        className="object-cover"
                    />
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/70" />
                </motion.div>

                {/* Hero Content */}
                <motion.div
                    style={reducedMotion ? undefined : { opacity: heroOpacity, y: heroY }}
                    className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
                >
                    <motion.h1
                        initial={{ y: 16 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-7xl md:text-9xl font-black tracking-tighter leading-none text-glow"
                    >
                        CXZ-IT
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="mt-4 text-xl md:text-2xl text-gray-300 font-light max-w-xl"
                    >
                        Next Level IT für Kusel & Umgebung. Infrastruktur. Videoüberwachung. Cloud. KI.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="mt-10 flex flex-col sm:flex-row gap-4"
                    >
                        <Link href="/kontakt" className="btn-primary">Beratung starten</Link>
                        <Link href="/leistungen" className="btn-secondary">Leistungen ansehen</Link>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
                >
                    <div className="w-6 h-10 rounded-full border-2 border-yellow-400/30 flex items-start justify-center p-2">
                        <motion.div
                            animate={reducedMotion ? undefined : { y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1.5 h-1.5 bg-yellow-400 rounded-full"
                        />
                    </div>
                </motion.div>
            </section>

            {/* === BIG STATEMENT SECTION === */}
            <section className="py-32 md:py-48 px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold text-center max-w-5xl mx-auto leading-tight bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-yellow-500"
                >
                    Wir planen und betreuen die IT, auf die es in Ihrem Alltag ankommt.
                </motion.h2>
            </section>

            {/* === TARGET GROUP TOGGLE === */}
            <TargetGroup />

            {/* === SECURITY SECTION === */}
            <SecuritySection />

            {/* === RICH MEDIA BENTO GRID === */}
            <section className="px-6 pb-32 max-w-7xl mx-auto">
                <h2 className="sr-only">IT-Schwerpunkte</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
                    {bentoCards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`bento-card group ${card.span} ${card.size}`}
                        >
                            <Image
                                src={card.image}
                                alt=""
                                fill
                                sizes={card.span.includes("col-span-2") ? "(max-width: 767px) 100vw, 66vw" : "(max-width: 767px) 100vw, 33vw"}
                                className="object-cover"
                            />
                            <div className="overlay">
                                <p className="text-sm uppercase tracking-widest text-gray-400 mb-1 group-hover:text-yellow-400 transition-colors">
                                    {card.subtitle}
                                </p>
                                <h3 className="text-2xl md:text-3xl font-bold text-white">
                                    {card.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

        </main>
    );
}
