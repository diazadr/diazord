"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Chamfer kanan bawah
const CHAMFER_BR =
    "polygon(0 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%)";

export default function Experience() {
    const t = useTranslations("experience");
    const [hovered, setHovered] = useState<number>(0);

    const items = t.raw("items") as Array<any>;

    const itemsPerPage = 4;
    const totalPages = Math.ceil(items.length / itemsPerPage);
    const [currentPage, setCurrentPage] = useState(0);

    const handlePrev = () => {
        if (currentPage > 0) {
            const newPage = currentPage - 1;
            setCurrentPage(newPage);
            setHovered(newPage * itemsPerPage);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages - 1) {
            const newPage = currentPage + 1;
            setCurrentPage(newPage);
            setHovered(newPage * itemsPerPage);
        }
    };

    const visibleItems = items.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

    return (
        <section className="relative py-28 md:py-36 overflow-hidden">
            <div className="relative z-10 max-w-[1536px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-stretch">
                    {/* ── Kolom Kiri: Heading + List ── */}
                    <div>
                        <AnimatedReveal>
                            <SectionHeading
                                title={t("title")}
                                subtitle={t("subtitle")}
                                description={t("description")}
                            />
                        </AnimatedReveal>

                        <div className="mt-8 md:mt-12 min-h-[400px]">
                            {visibleItems.map((item, idx) => {
                                const absoluteIdx = currentPage * itemsPerPage + idx;
                                return (
                                    <AnimatedReveal key={absoluteIdx} delay={idx * 0.08}>
                                        <Link
                                            href={`/experience/${String(absoluteIdx + 1).padStart(2, "0")}`}
                                            className={`group border-b cursor-pointer block transition-colors duration-200 ${
                                                hovered === absoluteIdx
                                                    ? "border-blue-950/25 dark:border-blue-400/30"
                                                    : "border-slate-200 dark:border-slate-700"
                                            }`}
                                            onMouseEnter={() => setHovered(absoluteIdx)}
                                        >
                                            <div className="py-8 flex items-start justify-between gap-4">
                                                <div className="flex flex-1 items-start gap-4 min-w-0">
                                                    <div
                                                        className={`h-14 w-14 md:h-16 md:w-16 shrink-0 overflow-hidden border shadow-sm transition-colors duration-200 ${
                                                            hovered === absoluteIdx
                                                                ? "border-blue-950/30 bg-white dark:border-blue-400/35 dark:bg-slate-800"
                                                                : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
                                                        }`}
                                                    >
                                                        {item.image ? (
                                                            <img
                                                                src={item.image}
                                                                alt={`${item.company} logo`}
                                                                className="h-full w-full object-contain p-2"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full w-full items-center justify-center bg-blue-950 text-sm font-bold text-white/70">
                                                                {String(absoluteIdx + 1).padStart(2, "0")}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                        <h3
                                                            className={`text-2xl md:text-3xl font-bold font-heading transition-colors duration-200 ${
                                                                hovered === absoluteIdx
                                                                    ? "text-blue-950 dark:text-white"
                                                                    : "text-blue-950/70 dark:text-slate-400"
                                                            }`}
                                                        >
                                                            {item.role}
                                                        </h3>
                                                        <div
                                                            className={`text-base mt-1 font-medium tracking-wide transition-colors duration-200 ${
                                                                hovered === absoluteIdx
                                                                    ? "text-[#194581] dark:text-blue-400"
                                                                    : "text-gray-400 dark:text-slate-500"
                                                            }`}
                                                        >
                                                            {item.period}
                                                        </div>

                                                        {/* Deskripsi muncul saat hover */}
                                                        <AnimatePresence
                                                            initial={false}
                                                        >
                                                            {hovered === absoluteIdx && (
                                                                <motion.div
                                                                    initial={{
                                                                        height: 0,
                                                                        opacity: 0,
                                                                    }}
                                                                    animate={{
                                                                        height: "auto",
                                                                        opacity: 1,
                                                                    }}
                                                                    exit={{
                                                                        height: 0,
                                                                        opacity: 0,
                                                                    }}
                                                                    transition={{
                                                                        duration: 0.3,
                                                                        ease: [
                                                                            0.22, 1,
                                                                            0.36, 1,
                                                                        ],
                                                                    }}
                                                                    className="overflow-hidden"
                                                                >
                                                                    <p className="text-lg text-gray-500 dark:text-slate-400 mt-2 leading-relaxed">
                                                                        {item.description ??
                                                                            item.company}
                                                                    </p>
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                </div>

                                                {/* Arrow */}
                                                <motion.div
                                                    animate={{
                                                        x: hovered === absoluteIdx ? 4 : 0,
                                                        opacity:
                                                            hovered === absoluteIdx ? 1 : 0.3,
                                                    }}
                                                    transition={{ duration: 0.2 }}
                                                    className="text-blue-950 dark:text-blue-400 shrink-0 mt-1 text-xl"
                                                >
                                                    →
                                                </motion.div>
                                            </div>
                                        </Link>
                                    </AnimatedReveal>
                                );
                            })}
                        </div>

                        {/* Pagination Buttons */}
                        {totalPages > 1 && (
                            <AnimatedReveal delay={0.2}>
                                <div className="flex items-center gap-3 mt-8">
                                    <button
                                        onClick={handlePrev}
                                        disabled={currentPage === 0}
                                        className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${
                                            currentPage === 0
                                                ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                                                : "bg-blue-950 dark:bg-blue-500/20 text-white hover:bg-blue-900 dark:hover:bg-blue-500/30"
                                        }`}
                                        style={{ borderRadius: 0 }}
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        disabled={currentPage === totalPages - 1}
                                        className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${
                                            currentPage === totalPages - 1
                                                ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                                                : "bg-blue-950 dark:bg-blue-500/20 text-white hover:bg-blue-900 dark:hover:bg-blue-500/30"
                                        }`}
                                        style={{ borderRadius: 0 }}
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            </AnimatedReveal>
                        )}
                    </div>

                    {/* ── Kolom Kanan: Gambar berubah saat hover ── */}
                    <AnimatedReveal
                        direction="left"
                        className="hidden md:flex"
                    >
                        <div
                            className="relative w-full h-full overflow-hidden"
                            style={{
                                clipPath: CHAMFER_BR,
                                minHeight: "400px",
                            }}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={hovered}
                                    className="absolute inset-0 bg-blue-950"
                                    initial={{ opacity: 0, scale: 1.04 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{
                                        duration: 0.45,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {items[hovered]?.image ? (
                                        <img
                                            src={items[hovered].image}
                                            alt={items[hovered].role}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <div className="text-white/[0.08] text-[150px] md:text-[200px] font-bold select-none leading-none">
                                                {String(hovered + 1).padStart(
                                                    2,
                                                    "0",
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Overlay gradient bawah */}
                                    <div className="absolute bottom-0 left-0 w-full h-1/3 bg-blue-950/80" />

                                    {/* Label di bawah */}
                                    <div className="absolute bottom-6 left-6 right-6">
                                        <div className="text-white/50 text-base font-medium tracking-widest uppercase mb-1">
                                            {items[hovered]?.period}
                                        </div>
                                        <div className="text-white text-xl font-bold font-heading">
                                            {items[hovered]?.company}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </AnimatedReveal>
                </div>
            </div>
        </section>
    );
}
