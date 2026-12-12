"use client";

import { use, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import {
    CHAMFER_LG_BR,
    CHAMFER_LG_TL,
    CHAMFER_SM,
    CHAMFER_MD_TR,
} from "@/components/ui/ChamferCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ── Types ──────────────────────────────────────────────────────────────────
interface OrgItem {
    role: string;
    company: string;
    period: string;
    points: string[];
    image?: string;
    mission?: string;
    vision?: string;
    goal?: string;
    since?: string;
    timeline?: Array<{ year: string; label: string; description: string }>;
    values?: Array<{ icon: string; title: string; description: string }>;
}

// ── Icon map ───────────────────────────────────────────────────────────────
const ICONS: Record<string, React.ReactNode> = {
    bolt: (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
    ),
    gear: (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
    ),
    leaf: (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
    ),
    users: (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    ),
    target: (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
        </svg>
    ),
    star: (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    ),
};

// ── Detail Component ───────────────────────────────────────────────────────
function OrganizationalDetail({
    item,
    index,
    onBack,
    t,
}: {
    item: OrgItem;
    index: number;
    onBack: () => void;
    t: any;
}) {
    const [activeTab, setActiveTab] = useState<"mission" | "vision" | "goal">(
        "mission",
    );
    const [timelineIndex, setTimelineIndex] = useState(0);

    const tabs = [
        { key: "mission" as const, label: t("details.mission") },
        { key: "vision" as const, label: t("details.vision") },
        { key: "goal" as const, label: t("details.goal") },
    ];

    const tabContent: Record<"mission" | "vision" | "goal", string> = {
        mission: item.mission ?? item.points?.[0] ?? "",
        vision: item.vision ?? item.points?.[1] ?? "",
        goal: item.goal ?? item.points?.[2] ?? "",
    };

    const timeline = item.timeline ?? [];
    const values = item.values ?? [];
    const visibleTimeline = timeline.slice(timelineIndex, timelineIndex + 2);

    return (
        <div className="bg-gray-50 dark:bg-slate-900 min-h-screen">
            <section className="relative">
                {/* Row atas: 2 kolom */}
                <div className="grid grid-cols-1 md:grid-cols-2 relative z-10">
                    <div className="relative bg-gray-50 dark:bg-slate-900">
                        <div className="flex flex-col justify-start w-full max-w-[768px] ml-auto px-6 md:px-12 pt-12 md:pt-16 pb-8 md:pb-12">
                            <button
                                onClick={onBack}
                                className="flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-blue-950 dark:text-white w-12 h-12 transition-colors mb-10"
                                aria-label="Back"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            <AnimatedReveal direction="right">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-px bg-blue-950 dark:bg-blue-400" />
                                    <span className="text-xs font-semibold tracking-widest uppercase text-blue-950/50 dark:text-blue-400/60">
                                        {item.period}
                                    </span>
                                </div>
                                <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold font-heading text-blue-950 dark:text-white leading-[1.1] mb-4">
                                    {item.role}
                                </h1>
                                <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg mb-4">
                                    {item.company}
                                </p>
                                <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg mb-10 max-w-none pr-4 lg:pr-12 leading-relaxed">
                                    {(item as any).description ||
                                        "A vibrant community of students dedicated to advancing knowledge and skills in mechatronics, robotics, and industrial automation through hands-on projects and collaborative learning."}
                                </p>
                                <motion.button
                                    className="bg-blue-950 text-white text-sm font-semibold px-7 py-3 w-fit cursor-default"
                                    whileHover={{ backgroundColor: "#0f172a" }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {t("details.learnMore")}
                                </motion.button>
                            </AnimatedReveal>
                        </div>
                    </div>

                    {/* Kanan — foto KOTAK (1:1), menembus ke card navy bawah */}
                    <div className="relative">
                        <div className="flex flex-col w-full max-w-[768px] mr-auto px-6 md:px-12">
                            <div className="relative overflow-hidden w-full max-w-[640px] aspect-square ml-auto mt-12 md:mt-16 mb-[-360px] md:mb-[-400px] z-20 shadow-2xl bg-blue-950">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.role}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-blue-950 flex items-center justify-center">
                                        <span className="text-white/10 text-[160px] font-bold select-none leading-none font-heading">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                )}
                        {item.since && (
                            <div className="absolute bottom-6 right-6 bg-white dark:bg-slate-800 px-6 py-4 shadow-lg">
                                <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">
                                    {t("details.since")}
                                </p>
                                <p className="text-blue-950 dark:text-white text-5xl font-bold font-heading leading-none">
                                    {item.since}
                                </p>
                            </div>
                        )}
                    </div>
                        </div>
                    </div>
                </div>

                {/* Tab bar — navy */}
                <div
                    className="bg-blue-950 dark:bg-blue-950 min-h-[340px] md:min-h-[380px] relative z-0"
                    style={{
                        clipPath:
                            "polygon(0 0, 100% 0, 100% 100%, 40px 100%, 0 calc(100% - 40px))",
                    }}
                >
                    <div className="max-w-[1536px] mx-auto px-6 md:px-12 pt-8">
                        <div className="flex items-stretch border-b border-white/10">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.key;
                                const iconColor = isActive
                                    ? "currentColor"
                                    : "rgba(255,255,255,0.35)";
                                const tabIcon: Record<string, React.ReactNode> =
                                    {
                                        mission: (
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke={iconColor}
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <circle
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                />
                                                <circle cx="12" cy="12" r="6" />
                                                <circle cx="12" cy="12" r="2" />
                                            </svg>
                                        ),
                                        vision: (
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke={iconColor}
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        ),
                                        goal: (
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke={iconColor}
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                                                <line
                                                    x1="4"
                                                    y1="22"
                                                    x2="4"
                                                    y2="15"
                                                />
                                            </svg>
                                        ),
                                    };
                                return (
                                    <button
                                        key={tab.key}
                                        onClick={() => setActiveTab(tab.key)}
                                        className={`relative flex items-center gap-2.5 px-6 py-5 text-sm font-medium transition-colors ${isActive ? "text-white" : "text-white/40 hover:text-white/65"}`}
                                    >
                                        {tabIcon[tab.key]}
                                        {tab.label}
                                        {isActive && (
                                            <motion.div
                                                layoutId="org-tab-line"
                                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                        <div className="py-6 md:py-8">
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.22 }}
                                    className="text-white/65 text-base md:text-lg leading-relaxed max-w-3xl"
                                >
                                    {tabContent[activeTab]}
                                </motion.p>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2 — Timeline */}
            {timeline.length > 0 && (
                <section className="bg-gray-50 dark:bg-slate-900 py-20 md:py-28">
                    <div className="max-w-[1536px] mx-auto px-6 md:px-12">
                        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-16 items-start">
                            <AnimatedReveal direction="right">
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-8 h-px bg-blue-950 dark:bg-blue-400" />
                                        <span className="text-xs font-semibold tracking-widest uppercase text-blue-950/50 dark:text-blue-400/60">
                                            {t("details.history")}
                                        </span>
                                    </div>
                                    <h2 className="text-3xl md:text-[38px] font-bold font-heading text-blue-950 dark:text-white leading-tight whitespace-pre-line">
                                        {t("details.yearsOfInnovation", { count: timeline.length }).replace(/ /g, " \n")}
                                    </h2>
                                    <div className="flex gap-2 mt-10">
                                        <button
                                            onClick={() =>
                                                setTimelineIndex(
                                                    Math.max(
                                                        0,
                                                        timelineIndex - 2,
                                                    ),
                                                )
                                            }
                                            disabled={timelineIndex === 0}
                                            className="w-10 h-10 border border-blue-950/20 dark:border-slate-600 flex items-center justify-center text-blue-950 dark:text-white disabled:opacity-25 hover:bg-blue-950 hover:border-blue-950 hover:text-white dark:hover:bg-blue-700 transition-colors"
                                        >
                                            <ChevronLeft size={16} />
                                        </button>
                                        <button
                                            onClick={() =>
                                                setTimelineIndex(
                                                    Math.min(
                                                        timeline.length - 2,
                                                        timelineIndex + 2,
                                                    ),
                                                )
                                            }
                                            disabled={
                                                timelineIndex + 2 >=
                                                timeline.length
                                            }
                                            className="w-10 h-10 border border-blue-950/20 dark:border-slate-600 flex items-center justify-center text-blue-950 dark:text-white disabled:opacity-25 hover:bg-blue-950 hover:border-blue-950 hover:text-white dark:hover:bg-blue-700 transition-colors"
                                        >
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>
                                </div>
                            </AnimatedReveal>
                            <AnimatedReveal direction="left" delay={0.1}>
                                <div>
                                    <div className="flex items-start mb-6">
                                        {visibleTimeline.map((t, i) => (
                                            <div
                                                key={i}
                                                className="flex-1 flex flex-col"
                                            >
                                                <span className="text-blue-950/50 dark:text-slate-400 text-sm mb-3">
                                                    {t.year}
                                                </span>
                                                <div className="flex items-center">
                                                    <div className="w-3.5 h-3.5 rounded-full border-2 border-blue-950 dark:border-blue-400 bg-gray-50 dark:bg-slate-900 shrink-0" />
                                                    <div className="flex-1 h-px bg-blue-950/15 dark:bg-slate-600" />
                                                </div>
                                            </div>
                                        ))}
                                        <div className="w-8 h-px bg-blue-950/15 dark:bg-slate-600 self-end mb-[6px]" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <AnimatePresence mode="wait">
                                            {visibleTimeline.map((t, i) => (
                                                <motion.div
                                                    key={`${timelineIndex}-${i}`}
                                                    initial={{
                                                        opacity: 0,
                                                        y: 14,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        y: 0,
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        y: -14,
                                                    }}
                                                    transition={{
                                                        delay: i * 0.07,
                                                        duration: 0.28,
                                                    }}
                                                    className="bg-white dark:bg-slate-800 p-6 shadow-sm"
                                                    style={{
                                                        clipPath: CHAMFER_MD_TR,
                                                    }}
                                                >
                                                    <h4 className="text-blue-950 dark:text-white font-bold font-heading text-lg leading-snug mb-2">
                                                        {t.label}
                                                    </h4>
                                                    <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed">
                                                        {t.description}
                                                    </p>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </AnimatedReveal>
                        </div>
                    </div>
                </section>
            )}

            {/* SECTION 4 — Key Responsibilities */}
            {item.points && item.points.length > 0 && (
                <section className="bg-gray-50 dark:bg-slate-900 py-20 md:py-28">
                    <div className="max-w-[1536px] mx-auto px-6 md:px-12">

                        <h2 className="text-3xl md:text-[38px] font-bold font-heading text-blue-950 dark:text-white mb-12">
                            {t("details.keyResponsibilities")}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {item.points.map((point, i) => (
                                <motion.div
                                    key={i}
                                    className="flex items-start gap-4 p-5"
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false }}
                                    transition={{
                                        delay: i * 0.06,
                                        duration: 0.35,
                                    }}
                                >
                                    <span className="text-blue-950 dark:text-blue-400 font-bold font-heading text-lg shrink-0">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
                                        {point}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* SECTION 5 — Core Values full-bleed */}
            {values.length > 0 && (
                <section className="bg-gray-50 dark:bg-slate-900">
                    <div
                        className="flex flex-col md:flex-row"
                        style={{ minHeight: "680px" }}
                    >
                        {/* Kiri — foto full bleed, position absolute agar isi kolom penuh */}
                        <div
                            className="md:w-1/2 relative"
                            style={{ minHeight: "500px", clipPath: CHAMFER_MD_TR }}
                        >
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.role}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 bg-blue-950 flex items-center justify-center">
                                    <span className="text-white/10 text-[140px] font-bold select-none leading-none font-heading">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Kanan — heading + 2×2 grid */}
                        <div className="md:w-1/2 bg-gray-50 dark:bg-slate-900">
                            <div className="flex flex-col justify-center w-full max-w-[768px] mr-auto px-6 md:px-12 py-16">
                                <AnimatedReveal direction="left">
                                <h2 className="text-3xl md:text-[40px] font-bold font-heading text-blue-950 dark:text-white leading-tight mb-12">
                                    {t("details.coreValues")}
                                </h2>
                                <div className="grid grid-cols-2 gap-x-12 gap-y-12">
                                    {values.map((v, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 16 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: false }}
                                            transition={{
                                                delay: i * 0.08,
                                                duration: 0.45,
                                            }}
                                        >
                                            <div className="w-14 h-14 rounded-full bg-blue-950 dark:bg-blue-900 flex items-center justify-center text-white mb-5">
                                                {ICONS[v.icon] ?? ICONS["bolt"]}
                                            </div>
                                            <h4 className="text-blue-950 dark:text-white font-bold font-heading text-base mb-2 leading-snug">
                                                {v.title}
                                            </h4>
                                            <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed">
                                                {v.description}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </AnimatedReveal>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}

// ── Page Export ─────────────────────────────────────────────────────────────
export default function OrganizationPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const { slug } = use(params);
    const t = useTranslations("organizational");
    const items = t.raw("items") as Array<any>;

    const itemIndex = items
        ? items.findIndex(
              (_: any, i: number) => slug === String(i + 1).padStart(2, "0"),
          )
        : -1;
    const item = items?.[itemIndex >= 0 ? itemIndex : 0] ?? null;
    const resolvedIndex = itemIndex >= 0 ? itemIndex : 0;

    const handleBack = () => {
        window.history.back();
    };

    if (!item) {
        return (
            <main className="min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white">
                <Navbar />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <p>{t("details.notFound")}</p>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white pt-24 md:pt-32">
            <Navbar />
            <OrganizationalDetail
                item={item}
                index={resolvedIndex}
                onBack={handleBack}
                t={t}
            />
            <Footer />
        </main>
    );
}
