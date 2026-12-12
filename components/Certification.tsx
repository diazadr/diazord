"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import { Award, Trophy, ChevronRight } from "lucide-react";
import { CHAMFER, CHAMFER_BR, CHAMFER_ICON, CHAMFER_SM } from "./ui/ChamferCard";
import Image from "next/image";
import { Link } from "@/i18n/routing";

export default function Certification() {
  const t = useTranslations("certification");
  const [activeTab, setActiveTab] = useState<"certification" | "appreciation">(
    "certification"
  );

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

  return (
    <section
      id="certification"
      className="py-28 md:py-36 bg-white dark:bg-slate-900 overflow-hidden"
    >
      <div className="max-w-[1536px] mx-auto px-6 md:px-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} description={t("description")} />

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
        <AnimatePresence mode="wait">
          {activeTab === "certification" ? (
            <motion.div
              key="certification"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col gap-8">
                {certifications.slice(0, 3).map((cert, i) => (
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
                            src="/images/cert-placeholder.jpg"
                            alt={cert.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-blue-950/5" />
                        </div>

                        {/* Card Content - RIGHT side */}
                        <div className="p-10 md:p-12 flex flex-col flex-grow">
                          <div className="flex items-center gap-4 mb-6">
                            {cert.image && cert.image !== "/images/cert-placeholder.jpg" ? (
                              <div className="h-16 max-w-[120px] shrink-0 flex items-center justify-center">
                                <img src={cert.image} alt={cert.issuer} className="h-full w-auto object-contain" />
                              </div>
                            ) : (
                              <div className="w-16 h-16 bg-blue-950 dark:bg-blue-500/20 shrink-0 flex items-center justify-center text-white">
                                <Award size={30} />
                              </div>
                            )}
                            <span className="text-sm font-medium text-blue-950/50 dark:text-blue-400/70 uppercase tracking-widest">
                              {cert.issuer}
                            </span>
                          </div>

                          <h3 className="font-bold font-heading text-blue-950 dark:text-white text-xl md:text-2xl mb-4">
                            {cert.title}
                          </h3>

                          <p className="text-lg text-gray-500 dark:text-slate-400 leading-relaxed flex-grow">
                            {cert.description}
                          </p>

                          <div className="mt-5 flex items-center gap-4">
                            <span className="text-sm text-slate-400 dark:text-slate-500 shrink-0">
                              {cert.date}
                            </span>
                            <div className="h-0.5 flex-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-[#194581] rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: false }}
                                transition={{ duration: 1, delay: i * 0.15 }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatedReveal>
                ))}
              </div>

              {certifications.length > 3 && (
                <div className="flex justify-center mt-10">
                  <Link
                    href="/certification?tab=certification"
                    className="inline-flex items-center bg-blue-950 dark:bg-blue-500/20 text-white text-sm font-semibold px-6 py-3 hover:bg-blue-900 dark:hover:bg-blue-500/30 transition-colors cursor-pointer"
                  >
                    View More
                  </Link>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="appreciation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col gap-8">
                {appreciations.slice(0, 3).map((appr, i) => (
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
                            {appr.image && appr.image !== "/images/cert-placeholder.jpg" ? (
                              <div className="h-16 max-w-[120px] shrink-0 flex items-center justify-center">
                                <img src={appr.image} alt={appr.from} className="h-full w-auto object-contain" />
                              </div>
                            ) : (
                              <div className="w-16 h-16 bg-blue-950 dark:bg-blue-500/20 shrink-0 flex items-center justify-center text-white">
                                <Trophy size={30} />
                              </div>
                            )}
                            <span className="text-sm font-medium text-blue-950/50 dark:text-blue-400/70 uppercase tracking-widest">
                              {appr.from}
                            </span>
                          </div>

                          <h3 className="font-bold font-heading text-blue-950 dark:text-white text-xl md:text-2xl mb-4">
                            {appr.title}
                          </h3>

                          <p className="text-lg text-gray-500 dark:text-slate-400 leading-relaxed flex-grow">
                            {appr.description}
                          </p>

                          <div className="mt-5 flex items-center gap-4">
                            <span className="text-sm text-slate-400 dark:text-slate-500 shrink-0">
                              {appr.date}
                            </span>
                            <div className="h-0.5 flex-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-[#194581] rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: false }}
                                transition={{ duration: 1, delay: i * 0.15 }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Appreciation Image - RIGHT side */}
                        <div className="relative w-full md:w-96 h-56 md:h-auto shrink-0 overflow-hidden bg-blue-950/5 dark:bg-slate-700/30">
                          <Image
                            src="/images/cert-placeholder.jpg"
                            alt={appr.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-blue-950/5" />
                        </div>
                      </div>
                    </motion.div>
                  </AnimatedReveal>
                ))}
              </div>

              {appreciations.length > 3 && (
                <div className="flex justify-center mt-10">
                  <Link
                    href="/certification?tab=appreciation"
                    className="inline-flex items-center bg-blue-950 dark:bg-blue-500/20 text-white text-sm font-semibold px-6 py-3 hover:bg-blue-900 dark:hover:bg-blue-500/30 transition-colors cursor-pointer"
                  >
                    View More
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
