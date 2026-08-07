"use client";

import { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import { CHAMFER_BR, CHAMFER_LG_BR } from "@/components/ui/ChamferCard";

export default function ExperienceTemplatePage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const resolvedParams = use(params);
    const { slug } = resolvedParams;
    const t = useTranslations("experience");
    const items = t.raw("items") as Array<any>;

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

    const templateData = {
        title: item.role,
        company: item.company,
        period: item.period,
        location: item.location || "",
        description: item.description || "",
        responsibilities: item.points || [],
        tags: item.tags || [],
        image: item.image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
    };

    return (
        <main className="min-h-screen bg-white dark:bg-[#0a0f1c] text-slate-900 dark:text-white pt-24 md:pt-32">
            <Navbar />

            <div className="max-w-[1200px] mx-auto px-6 md:px-12 pb-24">
                {/* Back Button */}
                <AnimatedReveal direction="right" className="mb-8">
                    <Link
                        href="/#experience"
                        className="flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-blue-950 dark:text-white w-12 h-12 transition-colors"
                        aria-label={t("details.back")}
                    >
                        <ChevronLeft size={20} />
                    </Link>
                </AnimatedReveal>

                {/* Hero Banner */}
                <AnimatedReveal className="mb-12">
                    <div
                        className="relative w-full h-[300px] md:h-[400px] overflow-hidden bg-blue-950"
                        style={{ clipPath: CHAMFER_LG_BR }}
                    >
                        <img
                            src={templateData.image}
                            alt={templateData.company}
                            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/60 to-transparent" />
                        
                        <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <span className="inline-block py-1 px-3 mb-4 border border-blue-400/30 bg-blue-400/10 text-blue-200 text-sm font-medium tracking-wider uppercase backdrop-blur-sm">
                                    {templateData.period}
                                </span>
                                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white font-heading mb-2">
                                    {templateData.title}
                                </h1>
                                <h2 className="text-xl md:text-2xl text-blue-200 font-medium">
                                    {templateData.company}{templateData.location ? ` • ${templateData.location}` : ""}
                                </h2>
                            </motion.div>
                        </div>
                    </div>
                </AnimatedReveal>

                {/* Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <AnimatedReveal delay={0.1} className="lg:col-span-2 space-y-8">
                        {templateData.description && (
                            <section>
                                <h3 className="text-2xl font-bold text-blue-950 dark:text-white mb-4 border-b border-blue-100 dark:border-blue-900/30 pb-2">
                                    {t("details.overview")}
                               </h3>
                                <p className="text-lg text-gray-600 dark:text-slate-400 leading-relaxed">
                                    {templateData.description}
                                </p>
                            </section>
                        )}

                        {templateData.responsibilities.length > 0 && (
                            <section>
                                <h3 className="text-2xl font-bold text-blue-950 dark:text-white mb-4 border-b border-blue-100 dark:border-blue-900/30 pb-2">
                                    {t("details.responsibilities")}
                                </h3>
                                <ul className="space-y-4">
                                    {templateData.responsibilities.map((resp: string, idx: number) => (
                                        <li key={idx} className="flex items-start gap-4 text-gray-600 dark:text-slate-400 text-lg">
                                            <span className="text-blue-500 mt-1">▹</span>
                                            <span className="leading-relaxed">{resp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </AnimatedReveal>

                    <AnimatedReveal delay={0.2} className="space-y-8">
                        {templateData.tags.length > 0 && (
                            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 md:p-8 border border-slate-200 dark:border-slate-800">
                                <h3 className="text-xl font-bold text-blue-950 dark:text-white mb-6">
                                    {t("details.technologies")}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {templateData.tags.map((tag: string, idx: number) => (
                                        <span
                                            key={idx}
                                            className="px-4 py-2 bg-white dark:bg-slate-800 text-sm font-medium text-blue-900 dark:text-blue-300 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors hover:border-blue-400 dark:hover:border-blue-500"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="bg-blue-950 p-6 md:p-8 text-white" style={{ clipPath: CHAMFER_BR }}>
                            <h3 className="text-xl font-bold mb-4">{t("details.wantToKnowMore")}</h3>
                            <p className="text-blue-200 mb-6">
                                {t("details.checkProjects")}
                            </p>
                            <Link
                                href="/#projects"
                                className="inline-block bg-white text-blue-950 px-6 py-3 font-bold text-sm tracking-wide hover:bg-blue-50 transition-colors"
                            >
                                {t("details.viewProjects")}
                            </Link>
                        </div>
                    </AnimatedReveal>
                </div>
            </div>

            <Footer />
        </main>
    );
}
