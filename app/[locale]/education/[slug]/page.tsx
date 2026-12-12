"use client";

import { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { ChevronLeft } from "lucide-react";

export default function EducationPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const resolvedParams = use(params);
    const { slug } = resolvedParams;
    const t = useTranslations("education");
    const items = t.raw("items") as Array<any>;

    // Match by index slug e.g. "01", "02"
    const itemIndex = items
        ? items.findIndex(
              (_: any, i: number) => slug === String(i + 1).padStart(2, "0"),
          )
        : -1;
    const item = items?.[itemIndex >= 0 ? itemIndex : 0] ?? null;

    if (!item) {
        return (
            <main className="min-h-screen bg-white dark:bg-[#0a0f1c] text-slate-900 dark:text-white pt-24 md:pt-32">
                <Navbar />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <p>{t("details.notFound")}</p>
                </div>
                <Footer />
            </main>
        );
    }

    // Fallback fields
    const degree = item.degree ?? item.role ?? "Degree";
    const institution = item.institution ?? item.company ?? "Institution";
    const period = item.period ?? "";
    const location = item.location ?? "";
    const gpa = item.gpa ?? "";
    const description = item.description ?? item.points?.[0] ?? "";
    const courses = item.courses ?? [];
    const achievements = item.achievements ?? item.points ?? [];
    const challenge = item.challenge ?? "";
    const solution = item.solution ?? "";
    const image = item.image ?? "";

    const metaCards = [
        { label: t("details.labels.degree"), value: degree },
        { label: t("details.labels.institution"), value: institution },
        { label: t("details.labels.location"), value: location || "Indonesia" },
        { label: t("details.labels.period"), value: period },
        ...(gpa ? [{ label: t("details.labels.gpa"), value: gpa }] : []),
    ];

    return (
        <main className="min-h-screen bg-white dark:bg-[#0a0f1c] text-slate-900 dark:text-white">
            <Navbar theme="dark" />

            {/* ══════════════════════════════════════════════════════
                SECTION 1 — Hero: full navy bg, heading center,
                foto kiri besar + meta cards kanan
            ══════════════════════════════════════════════════════ */}
            <section className="bg-blue-950 min-h-screen pt-32 pb-16">
                <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                    {/* Back */}
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mb-10"
                    >
                        <Link
                            href="/#education"
                            className="flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-blue-950 dark:text-white w-12 h-12 transition-colors"
                            aria-label="Back"
                        >
                            <ChevronLeft size={20} />
                        </Link>
                    </motion.div>

                    {/* Heading centered */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-tight mb-5">
                            {degree}
                        </h1>
                        <p className="text-white/55 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                            {description}
                        </p>
                    </motion.div>

                    {/* 2 kolom: foto kiri besar | meta cards kanan */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-stretch">
                        {/* Foto kiri */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="relative overflow-hidden w-full h-full"
                            style={{ aspectRatio: "16/10" }}
                        >
                            {image ? (
                                <img
                                    src={image}
                                    alt={institution}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-blue-900/60 flex items-center justify-center">
                                    <span className="text-white/10 text-[120px] font-bold font-heading select-none">
                                        {String(itemIndex + 1).padStart(2, "0")}
                                    </span>
                                </div>
                            )}
                        </motion.div>

                        {/* Meta cards kanan */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className="flex flex-col gap-3 h-full"
                        >
                            {metaCards.map((card, i) => (
                                <div
                                    key={i}
                                    className="bg-white dark:bg-white text-center px-6 py-5 flex-1 flex flex-col justify-center items-center"
                                >
                                    <p className="text-blue-950 font-bold font-heading text-lg mb-1">
                                        {card.label}:
                                    </p>
                                    <p className="text-gray-500 text-sm">
                                        {card.value}
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════
                SECTION 2 — Content: challenge & solution + sidebar
                Seperti gambar 2 bawah: heading numbered + paragraf panjang
            ══════════════════════════════════════════════════════ */}
            <section className="bg-gray-50 dark:bg-slate-900 py-20 md:py-28">
                <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16">
                        {/* Kiri: konten panjang */}
                        <div className="space-y-12">
                            {/* Challenge / Academic Overview */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ duration: 0.5 }}
                            >
                                <h2 className="text-2xl md:text-3xl font-bold font-heading text-blue-950 dark:text-white mb-5">
                                    {t("details.academicOverview")}
                                </h2>
                                <p className="text-gray-600 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-5">
                                    {description}
                                </p>
                                {challenge && (
                                    <p className="text-gray-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
                                        {challenge}
                                    </p>
                                )}
                            </motion.div>

                            {/* Achievements */}
                            {achievements.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                >
                                    <h2 className="text-2xl md:text-3xl font-bold font-heading text-blue-950 dark:text-white mb-5">
                                        {t("details.keyAchievements")}
                                    </h2>
                                    <div className="space-y-5">
                                        {achievements.map(
                                            (ach: string, i: number) => (
                                                <div key={i}>
                                                    <p className="text-gray-600 dark:text-slate-400 text-base md:text-lg leading-relaxed flex items-start gap-3">
                                                        <span className="text-blue-950 dark:text-blue-400 font-bold font-heading shrink-0 mt-0.5">
                                                            {String(
                                                                i + 1,
                                                            ).padStart(2, "0")}
                                                            .
                                                        </span>
                                                        {ach}
                                                    </p>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </motion.div>
                            )}

                            {/* Solution / extra content */}
                            {solution && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                >
                                    <h2 className="text-2xl md:text-3xl font-bold font-heading text-blue-950 dark:text-white mb-5">
                                        {t("details.additionalNotes")}
                                    </h2>
                                    <p className="text-gray-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
                                        {solution}
                                    </p>
                                </motion.div>
                            )}
                        </div>

                        {/* Kanan: sidebar coursework */}
                        {courses.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false }}
                                transition={{ duration: 0.5, delay: 0.15 }}
                                className="lg:sticky lg:top-32 self-start"
                            >
                                <div
                                    className="bg-white dark:bg-slate-800 p-7 shadow-sm"
                                    style={{
                                        clipPath:
                                            "polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)",
                                    }}
                                >
                                    <h3 className="text-lg font-bold font-heading text-blue-950 dark:text-white mb-6 pb-3 border-b border-slate-100 dark:border-slate-700">
                                        {t("details.relevantCoursework")}
                                    </h3>
                                    <ul className="space-y-3">
                                        {courses.map(
                                            (course: string, i: number) => (
                                                <li
                                                    key={i}
                                                    className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm pb-3 border-b border-slate-100 dark:border-slate-700 last:border-0 last:pb-0"
                                                >
                                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-950 dark:bg-blue-400 shrink-0" />
                                                    {course}
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>

                                {gpa && (
                                    <div
                                        className="mt-4 bg-blue-950 text-white p-6 text-center"
                                        style={{
                                            clipPath:
                                                "polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)",
                                        }}
                                    >
                                        <p className="text-white/60 text-xs uppercase tracking-widest mb-1">
                                            {t("details.currentGpa")}
                                        </p>
                                        <p className="text-3xl font-bold font-heading">
                                            {gpa}
                                        </p>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
