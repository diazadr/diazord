"use client";

import { useTranslations } from "next-intl";
import { GraduationCap } from "lucide-react";
import { Link } from "@/i18n/routing";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";

// Chamfer kiri bawah untuk card kiri
const CHAMFER_BL =
    "polygon(0 0, 100% 0, 100% 100%, 32px 100%, 0 calc(100% - 32px))";
// Chamfer kanan bawah untuk card kanan
const CHAMFER_BR =
    "polygon(0 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%)";

export default function Education() {
    const t = useTranslations("education");
    const items = t.raw("items") as any[];

    return (
        <section
            className="bg-gray-50 dark:bg-slate-900 py-28 md:py-36"
            id="education"
        >
            <div className="max-w-[1536px] mx-auto px-6 md:px-12">
                <AnimatedReveal>
                    <SectionHeading
                        title={t("title")}
                        subtitle={t("subtitle")}
                        description={t("description")}
                        align="right"
                    />
                </AnimatedReveal>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 md:items-stretch">
                    {items.map((item: any, index: number) => {
                        const isLeft = index % 2 === 0;
                        const chamfer = isLeft ? CHAMFER_BL : CHAMFER_BR;

                        return (
                            <AnimatedReveal key={index} delay={index * 0.1}>
                                <Link
                                    href={`/education/${String(index + 1).padStart(2, "0")}`}
                                    className="bg-white dark:bg-slate-800 overflow-hidden flex flex-col h-full group cursor-pointer hover:opacity-95 transition-opacity block"
                                    style={{ clipPath: chamfer }}
                                >
                                    {/* ── Konten atas ── */}
                                    <div className="px-12 pt-12 pb-10 flex-1 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-blue-50/0 group-hover:bg-blue-50/50 dark:group-hover:bg-slate-700/50 transition-colors duration-500 z-0"></div>
                                        <div className="relative z-10">
                                            {/* Icon / Logo */}
                                            <div className="mb-6">
                                                {item.image ? (
                                                    <div className="h-20 md:h-24 max-w-[200px] flex items-center justify-start group-hover:scale-105 transition-transform duration-300 origin-left">
                                                        <img src={item.image} alt={item.university} className="h-full w-auto object-contain object-left" />
                                                    </div>
                                                ) : (
                                                    <div className="w-20 h-20 border-2 border-blue-950/20 dark:border-blue-400/30 flex items-center justify-center text-blue-950 dark:text-blue-400 group-hover:scale-110 group-hover:border-blue-950/40 dark:group-hover:border-blue-400/60 transition-all duration-300">
                                                        <GraduationCap
                                                            size={36}
                                                            strokeWidth={1.2}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Nama institusi */}
                                            <h3 className="text-2xl md:text-3xl font-bold font-heading text-blue-950 dark:text-white mb-2 leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                                                {item.university}
                                            </h3>

                                            {/* Department / program */}
                                            <p className="text-gray-500 dark:text-slate-400 text-lg leading-relaxed">
                                                {item.department}
                                                {item.program &&
                                                    ` — ${item.program}`}
                                            </p>

                                            {/* Period & location */}
                                            <div className="mt-4 flex flex-wrap gap-3 text-base text-blue-950/50 dark:text-blue-400/50 font-medium">
                                                <span>{item.period}</span>
                                                {item.location && (
                                                    <>
                                                        <span>·</span>
                                                        <span>{item.location}</span>
                                                    </>
                                                )}
                                            </div>

                                            {item.description && (
                                                <p className="mt-3 text-base text-gray-400 dark:text-slate-500 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* ── Gambar ── */}
                                    <div className="relative overflow-hidden">
                                        <div className="w-full h-72 md:h-80 bg-blue-950 flex items-center justify-center group-hover:bg-blue-900 transition-colors duration-500">
                                            <div className="text-white/10 text-[140px] font-bold select-none leading-none group-hover:scale-105 transition-transform duration-500">
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0",
                                                )}
                                            </div>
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
