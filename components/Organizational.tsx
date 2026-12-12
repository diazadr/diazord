"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import AnimatedReveal from "./ui/AnimatedReveal";
import SectionHeading from "./ui/SectionHeading";

// Chamfer kiri bawah (gambar di KIRI - ujung luar)
const CHAMFER_BL =
    "polygon(0 0, 100% 0, 100% 100%, 32px 100%, 0 calc(100% - 32px))";

// Chamfer kanan bawah (gambar di KANAN - ujung luar)
const CHAMFER_BR =
    "polygon(0 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%)";

export default function Organizational() {
    const t = useTranslations("organizational");
    const items = t.raw("items") as Array<any>;

    return (
        <section className="relative py-28 md:py-36 overflow-hidden bg-gray-50 dark:bg-slate-900">
            <div className="relative z-10 max-w-[1536px] mx-auto px-6 md:px-12">
                {/* Section heading */}
                <SectionHeading
                    title={t("title")}
                    subtitle={t("subtitle")}
                    description={t("description")}
                />

                <div className="space-y-10 md:space-y-16">
                    {items.map((item, i) => {
                        const isEven = i % 2 === 0;
                        // Genap: gambar kiri, teks kanan | Ganjil: teks kiri, gambar kanan
                        return (
                            <AnimatedReveal
                                key={i}
                                delay={i * 0.1}
                                direction={isEven ? "right" : "left"}
                            >
                                <Link
                                    href={`/organization/${String(i + 1).padStart(2, "0")}`}
                                    className={`flex flex-col md:flex-row ${isEven ? "" : "md:flex-row-reverse"} h-80 md:h-96 group cursor-pointer hover:opacity-95 transition-opacity`}
                                    style={{
                                        clipPath: isEven ? CHAMFER_BR : CHAMFER_BL,
                                    }}
                                >
                                    {/* ── Panel Gambar / Placeholder ── */}
                                    <div
                                        className="w-full md:w-1/2 relative overflow-hidden flex-shrink-0"
                                    >
                                        {item.image ? (
                                            <img
                                                src={item.image}
                                                alt={item.role}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-slate-400 dark:bg-slate-700 flex items-center justify-center group-hover:bg-slate-500 dark:group-hover:bg-slate-600 transition-colors duration-500">
                                                <div className="text-white/20 text-[130px] md:text-[160px] font-bold select-none leading-none">
                                                    {String(i + 1).padStart(
                                                        2,
                                                        "0",
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* ── Panel Teks (biru gelap) ── */}
                                    <div className="w-full md:w-1/2 bg-blue-950 dark:bg-[#172554] flex flex-col justify-center px-12 md:px-16 py-12 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/20 transition-colors duration-500 z-0"></div>
                                        
                                        <div className="relative z-10">
                                            {/* Period badge */}
                                            <div className="text-white/40 text-base font-medium tracking-widest uppercase mb-3">
                                                {item.period}
                                            </div>

                                            {/* Role */}
                                            <h3 className="text-white text-3xl md:text-4xl font-bold font-heading leading-snug mb-2 group-hover:text-blue-200 transition-colors">
                                                {item.role}
                                            </h3>

                                            {/* Organization */}
                                            <div className="text-blue-300 text-lg font-semibold mb-4">
                                                {item.company}
                                            </div>

                                            {/* Points */}
                                            {item.points &&
                                                item.points.length > 0 && (
                                                    <ul className="space-y-1.5">
                                                        {item.points
                                                            .slice(0, 2)
                                                            .map(
                                                                (
                                                                    point: string,
                                                                    j: number,
                                                                ) => (
                                                                    <motion.li
                                                                        key={j}
                                                                        className="text-white/55 text-lg leading-relaxed flex gap-2"
                                                                        initial={{
                                                                            opacity: 0,
                                                                            x: -8,
                                                                        }}
                                                                        whileInView={{
                                                                            opacity: 1,
                                                                            x: 0,
                                                                        }}
                                                                        viewport={{
                                                                            once: false,
                                                                        }}
                                                                        transition={{
                                                                            delay:
                                                                                j *
                                                                                    0.1 +
                                                                                0.2,
                                                                        }}
                                                                    >
                                                                        <span className="text-blue-400 mt-0.5 shrink-0">
                                                                            ▸
                                                                        </span>
                                                                        {point}
                                                                    </motion.li>
                                                                ),
                                                            )}
                                                    </ul>
                                                )}
                                        </div>
                                    </div>
                                </Link>
                            </AnimatedReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
