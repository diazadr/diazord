"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import { Award, Trophy, ChevronLeft, ChevronRight } from "lucide-react";
import { CHAMFER_BR, CHAMFER } from "@/components/ui/ChamferCard";
import Image from "next/image";

import { Suspense } from "react";


function CertificationContent() {
    const t = useTranslations("certification");
    const searchParams = useSearchParams();
    const router = useRouter();
    
    const [activeTab, setActiveTab] = useState<"certification" | "appreciation">(
        (searchParams.get("tab") as any) || "certification"
    );

    // Update URL when tab changes
    useEffect(() => {
        const url = new URL(window.location.href);
        url.searchParams.set("tab", activeTab);
        window.history.pushState({}, "", url.toString());
        setCurrentPage(1); // Reset pagination on tab change
    }, [activeTab]);

    const certifications = t.raw("certifications") as Array<{
        title: string;
        issuer: string;
        date: string;
        description: string;
        image: string;
    }>;

    const appreciations = t.raw("appreciations") as Array<{
        title: string;
        from: string;
        date: string;
        description: string;
        image: string;
    }>;

    // Pagination
    const itemsPerPage = 5;
    const [currentPage, setCurrentPage] = useState(1);
    
    const currentData = activeTab === "certification" ? certifications : appreciations;
    const totalPages = Math.ceil(currentData.length / itemsPerPage);
    const paginatedData = currentData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="bg-white dark:bg-slate-900 min-h-screen pt-24 md:pt-32 pb-20">
            <div className="max-w-[1536px] mx-auto px-6 md:px-12">
                <button
                    onClick={() => router.push("/")}
                    className="flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-blue-950 dark:text-white w-12 h-12 transition-colors mb-10"
                    aria-label="Back"
                >
                    <ChevronLeft size={20} />
                </button>

                <AnimatedReveal direction="up">
                    <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold font-heading text-blue-950 dark:text-white leading-[1.1] mb-6">
                        {t("title")}
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed mb-12">
                        {t("description")}
                    </p>
                </AnimatedReveal>

                {/* Toggle Buttons */}
                <AnimatedReveal delay={0.1}>
                    <div className="flex gap-0 mb-12">
                        <button
                            onClick={() => setActiveTab("certification")}
                            className={`flex items-center gap-3 px-8 py-4 text-lg font-semibold transition-all duration-300 cursor-pointer ${
                                activeTab === "certification"
                                    ? "bg-blue-950 dark:bg-blue-500/30 text-white"
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                            }`}
                            style={{ borderRadius: 0 }}
                        >
                            <Award size={22} />
                            {t("certBtn")}
                        </button>
                        <button
                            onClick={() => setActiveTab("appreciation")}
                            className={`flex items-center gap-3 px-8 py-4 text-lg font-semibold transition-all duration-300 cursor-pointer ${
                                activeTab === "appreciation"
                                    ? "bg-blue-950 dark:bg-blue-500/30 text-white"
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                            }`}
                            style={{ borderRadius: 0 }}
                        >
                            <Trophy size={22} />
                            {t("apprBtn")}
                        </button>
                    </div>
                </AnimatedReveal>

                {/* Content */}
                <div className="min-h-[500px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab + currentPage}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="flex flex-col gap-8">
                                {activeTab === "certification" ? (
                                    paginatedData.map((item: any, i) => (
                                        <AnimatedReveal key={`cert-${i}`} delay={i * 0.08}>
                                            <motion.div
                                                className="group bg-blue-950/10 p-[1px] shadow-sm flex flex-col select-none"
                                                style={{ clipPath: CHAMFER_BR }}
                                                whileHover={{
                                                    y: -8,
                                                    boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                                                    transition: { duration: 0.25 },
                                                }}
                                            >
                                                <div
                                                    className="bg-white dark:bg-slate-800 flex flex-col md:flex-row flex-grow overflow-hidden"
                                                    style={{ clipPath: CHAMFER_BR }}
                                                >
                                                    {/* Certificate Image - LEFT side */}
                                                    <div className="relative w-full md:w-96 h-56 md:h-auto shrink-0 overflow-hidden bg-blue-950/5 dark:bg-slate-700/30">
                                                        <Image
                                                            src={item.image || "/images/cert-placeholder.jpg"}
                                                            alt={item.title}
                                                            fill
                                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-blue-950/5" />
                                                    </div>

                                                    {/* Card Content - RIGHT side */}
                                                    <div className="p-10 md:p-12 flex flex-col flex-grow">
                                                        <div className="flex items-center gap-4 mb-6">
                                                            <div className="w-16 h-16 bg-blue-950 dark:bg-blue-500/20 flex items-center justify-center text-white">
                                                                <Award size={30} />
                                                            </div>
                                                            <span className="text-sm font-medium text-blue-950/50 dark:text-blue-400/70 uppercase tracking-widest">
                                                                {item.issuer}
                                                            </span>
                                                        </div>

                                                        <h3 className="font-bold font-heading text-blue-950 dark:text-white text-xl md:text-2xl mb-4">
                                                            {item.title}
                                                        </h3>

                                                        <p className="text-lg text-gray-500 dark:text-slate-400 leading-relaxed flex-grow">
                                                            {item.description}
                                                        </p>

                                                        <div className="mt-5 flex items-center gap-4">
                                                            <span className="text-sm text-slate-400 dark:text-slate-500 shrink-0">
                                                                {item.date}
                                                            </span>
                                                            <div className="h-0.5 flex-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                                                <div className="h-full bg-[#194581] w-full rounded-full" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </AnimatedReveal>
                                    ))
                                ) : (
                                    paginatedData.map((item: any, i) => (
                                        <AnimatedReveal key={`appr-${i}`} delay={i * 0.08}>
                                            <motion.div
                                                className="group bg-blue-950/10 p-[1px] shadow-sm flex flex-col select-none"
                                                style={{ clipPath: CHAMFER }}
                                                whileHover={{
                                                    y: -8,
                                                    boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                                                    transition: { duration: 0.25 },
                                                }}
                                            >
                                                <div
                                                    className="bg-white dark:bg-slate-800 flex flex-col md:flex-row flex-grow overflow-hidden"
                                                    style={{ clipPath: CHAMFER }}
                                                >
                                                    {/* Card Content - LEFT side */}
                                                    <div className="p-10 md:p-12 flex flex-col flex-grow">
                                                        <div className="flex items-center gap-4 mb-6">
                                                            <div className="w-16 h-16 bg-blue-950 dark:bg-blue-500/20 flex items-center justify-center text-white">
                                                                <Trophy size={30} />
                                                            </div>
                                                            <span className="text-sm font-medium text-blue-950/50 dark:text-blue-400/70 uppercase tracking-widest">
                                                                {item.from}
                                                            </span>
                                                        </div>

                                                        <h3 className="font-bold font-heading text-blue-950 dark:text-white text-xl md:text-2xl mb-4">
                                                            {item.title}
                                                        </h3>

                                                        <p className="text-lg text-gray-500 dark:text-slate-400 leading-relaxed flex-grow">
                                                            {item.description}
                                                        </p>

                                                        <div className="mt-5 flex items-center gap-4">
                                                            <span className="text-sm text-slate-400 dark:text-slate-500 shrink-0">
                                                                {item.date}
                                                            </span>
                                                            <div className="h-0.5 flex-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                                                <div className="h-full bg-[#194581] w-full rounded-full" />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Appreciation Image - RIGHT side */}
                                                    <div className="relative w-full md:w-96 h-56 md:h-auto shrink-0 overflow-hidden bg-blue-950/5 dark:bg-slate-700/30">
                                                        <Image
                                                            src={item.image || "/images/cert-placeholder.jpg"}
                                                            alt={item.title}
                                                            fill
                                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-blue-950/5" />
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </AnimatedReveal>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <AnimatedReveal delay={0.2}>
                        <div className="flex justify-center items-center gap-4 mt-16">
                            <button
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className={`flex items-center justify-center w-12 h-12 transition-colors ${
                                    currentPage === 1
                                        ? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                                        : "bg-blue-950 dark:bg-blue-500/20 text-white hover:bg-blue-900 dark:hover:bg-blue-500/30 cursor-pointer"
                                }`}
                            >
                                <ChevronLeft size={20} />
                            </button>
                            
                            <span className="text-blue-950 dark:text-white font-semibold font-heading text-lg">
                                {currentPage} / {totalPages}
                            </span>
                            
                            <button
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className={`flex items-center justify-center w-12 h-12 transition-colors ${
                                    currentPage === totalPages
                                        ? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                                        : "bg-blue-950 dark:bg-blue-500/20 text-white hover:bg-blue-900 dark:hover:bg-blue-500/30 cursor-pointer"
                                }`}
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </AnimatedReveal>
                )}
            </div>
        </div>
    );
}

export default function CertificationPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white dark:bg-slate-900" />}>
            <CertificationContent />
        </Suspense>
    );
}
