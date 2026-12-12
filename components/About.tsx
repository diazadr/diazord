"use client";

import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

// Chamfer kanan bawah untuk gambar kiri
const CHAMFER_BR =
    "polygon(0 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%)";

// Chamfer kiri atas untuk bar institusi — ukuran kecil sesuai referensi
const CHAMFER_TL = "polygon(28px 0, 100% 0, 100% 100%, 0 100%, 0 28px)";

function AnimatedCounter({
    target,
    suffix = "",
}: {
    target: number;
    suffix?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: false });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;
        let start = 0;
        const duration = 1500;
        const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [isInView, target]);

    return (
        <span ref={ref}>
            {count}
            {suffix}
        </span>
    );
}

export default function About() {
    const tAbout = useTranslations("about");
    const tHero = useTranslations("hero");
    const [flipped, setFlipped] = useState(false);

    return (
        <section className="bg-gray-50 dark:bg-slate-900 py-28 md:py-36">
            <div className="max-w-[1536px] mx-auto px-6 md:px-12">
                {/* items-stretch agar kolom kiri bisa match tinggi kolom kanan */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-stretch">
                    {/* ── Kolom Kiri: gambar chamfer kanan bawah, full width & full height ── */}
                    <AnimatedReveal direction="right" className="flex">
                        <div
                            className="relative overflow-hidden w-full cursor-pointer flex-1"
                            style={{
                                clipPath: CHAMFER_BR,
                                minHeight: "400px",
                            }}
                            onClick={() => setFlipped(!flipped)}
                        >
                            <motion.div
                                className="absolute inset-0"
                                animate={{
                                    background: "#172554",
                                }}
                                transition={{ duration: 0.6 }}
                            >
                                <motion.div
                                    className="absolute inset-0 flex items-center justify-center"
                                    animate={{
                                        scale: flipped ? 1.2 : 1,
                                        rotate: flipped ? 10 : 0,
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <div className="text-white/[0.12] text-[200px] md:text-[280px] font-bold select-none leading-none">
                                        DA
                                    </div>
                                </motion.div>
                                <div className="absolute bottom-0 left-0 w-full h-1/3 bg-blue-950/90" />
                                <motion.div
                                    className="absolute bottom-6 left-6 right-6"
                                    animate={{ y: flipped ? -10 : 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="text-white text-2xl font-bold font-heading">
                                        {tHero("name")}
                                    </div>
                                    <div className="text-white/60 text-lg mt-0.5">
                                        {tHero("subtitle")}
                                    </div>
                                    <motion.div
                                        className="mt-2 text-white/40 text-xs"
                                        initial={false}
                                        animate={{
                                            opacity: flipped ? 1 : 0,
                                            height: flipped ? "auto" : 0,
                                        }}
                                    >
                                        {tAbout("university")}
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </AnimatedReveal>

                    {/* ── Kolom Kanan ── */}
                    <div className="flex flex-col">
                        <SectionHeading
                            title={tAbout("title")}
                            subtitle={tAbout("subtitle")}
                        />

                        <AnimatedReveal delay={0.1}>
                            <p className="text-gray-500 dark:text-slate-400 leading-relaxed text-lg md:text-xl mb-4">
                                {tAbout("bio1")}
                            </p>
                        </AnimatedReveal>

                        <AnimatedReveal delay={0.15}>
                            <p className="text-gray-500 dark:text-slate-400 leading-relaxed text-lg md:text-xl mb-6">
                                {tAbout("bio2")}
                            </p>
                        </AnimatedReveal>

                        {/* Tombol Download CV */}
                        <AnimatedReveal delay={0.18}>
                            <a
                                href={tAbout("cvUrl")}
                                download
                                className="inline-block mb-8 bg-blue-950 hover:bg-blue-900 dark:bg-blue-500/20 dark:hover:bg-blue-500/30 text-white text-lg font-medium px-10 py-4 transition-colors duration-200"
                                style={{
                                    borderRadius: 0,
                                    width: "fit-content",
                                }}
                            >
                                {tAbout("downloadCv")}
                            </a>
                        </AnimatedReveal>

                        {/* ── Bar institusi: full width, chamfer kiri atas kecil, logo saja ── */}
                        <AnimatedReveal delay={0.22} className="mt-auto">
                            <div
                                className="w-full bg-blue-950 dark:bg-blue-500/20 flex items-center gap-8 px-10 py-9 md:py-7"
                                style={{ clipPath: CHAMFER_TL }}
                            >
                                {/* Logo universitas */}
                                <div className="relative w-20 h-20 md:w-24 md:h-24">
                                    <Image
                                        src="/images/polman.png"
                                        alt="Polman Logo"
                                        fill
                                        className="object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                                    />
                                </div>

                                {/* Logo SMA */}
                                <div className="relative w-20 h-20 md:w-24 md:h-24">
                                    <Image
                                        src="/images/smkn2.webp"
                                        alt="SMKN 2 Logo"
                                        fill
                                        className="object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                                    />
                                </div>
                            </div>
                        </AnimatedReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
