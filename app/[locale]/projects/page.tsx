"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import { ExternalLink, Github, ChevronLeft, ChevronRight, Star, GitFork, BookOpen, Cpu, Bot, Mic, X } from "lucide-react";
import {
  SiLaravel,
  SiTailwindcss,
  SiFastapi,
  SiNextdotjs,
  SiDocker,
  SiReact,
  SiJavascript,
} from "react-icons/si";
import { CHAMFER_MD_TL, CHAMFER_LG_TL, CHAMFER_ICON, CHAMFER_SM } from "@/components/ui/ChamferCard";

const techIconMap: Record<string, { icon: React.FC<any>; color: string }> = {
  "ESP8266":           { icon: Cpu,            color: "#000000" },
  "Shiftr.io":         { icon: Cpu,            color: "#000000" },
  "Laravel":           { icon: SiLaravel,      color: "#FF2D20" },
  "Tailwind CSS":      { icon: SiTailwindcss,  color: "#06B6D4" },
  "FastAPI":           { icon: SiFastapi,       color: "#009688" },
  "Next.js":           { icon: SiNextdotjs,     color: "#000000" },
  "Docker":            { icon: SiDocker,        color: "#2496ED" },
  "React.js":          { icon: SiReact,         color: "#61DAFB" },
  "JavaScript":        { icon: SiJavascript,    color: "#F7DF1E" },
  "MIT App Inventor":  { icon: Bot,             color: "#FF8800" },
  "Speech Recognizer": { icon: Mic,             color: "#194581" },
};

export default function ProjectsPage() {
    const t = useTranslations("projects");
    const router = useRouter();
    const [selected, setSelected] = useState<number | null>(null);
    const [repoData, setRepoData] = useState<any>(null);

    useEffect(() => {
        fetch("https://api.github.com/repos/diazadr/advanced-web-iot")
            .then((res) => res.json())
            .then((data) => setRepoData(data))
            .catch((err) => console.error("Error fetching repo data:", err));
    }, []);

    const items = t.raw("items") as Array<any>;
    const totalItems = items.length + 1; // including github repo

    // Pagination
    const itemsPerPage = 6;
    const [currentPage, setCurrentPage] = useState(1);
    
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    const startIdx = (currentPage - 1) * itemsPerPage;
    const endIdx = Math.min(startIdx + itemsPerPage, totalItems);
    const paginatedIndices = Array.from({ length: endIdx - startIdx }, (_, k) => startIdx + k);

    const renderProjectCard = (project: any, projectIndex: number) => (
        <motion.div
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full overflow-hidden cursor-pointer group"
            style={{ clipPath: CHAMFER_MD_TL }}
            onClick={() => setSelected(projectIndex)}
        >
            <div className="relative h-[260px] md:h-[300px] bg-blue-950 dark:bg-blue-900 overflow-hidden">
                <div className="absolute inset-0 opacity-[0.07]">
                    <svg width="100%" height="100%">
                        <defs>
                            <pattern id={`pgrid-${projectIndex}`} width="30" height="30" patternUnits="userSpaceOnUse">
                                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill={`url(#pgrid-${projectIndex})`} />
                    </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/10 text-7xl md:text-8xl font-bold font-heading select-none">
                        0{projectIndex + 1}
                    </span>
                </div>
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.a
                        href="#"
                        onClick={(e) => e.stopPropagation()}
                        className="w-8 h-8 bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-blue-950 transition-colors"
                        style={{ clipPath: CHAMFER_ICON }}
                    >
                        <ExternalLink size={14} />
                    </motion.a>
                    <motion.a
                        href="#"
                        onClick={(e) => e.stopPropagation()}
                        className="w-8 h-8 bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-blue-950 transition-colors"
                        style={{ clipPath: CHAMFER_ICON }}
                    >
                        <Github size={14} />
                    </motion.a>
                </div>
            </div>

            <div className="p-6 md:p-8 flex-grow flex flex-col">
                <h3 className="font-bold font-heading text-blue-950 dark:text-white text-lg md:text-xl mb-2">
                    {project.title}
                </h3>
                <p className="text-base text-gray-500 dark:text-slate-400 leading-relaxed mb-4 flex-grow line-clamp-3">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 px-1">
                    {project.tech.map((techName: string) => {
                        const entry = techIconMap[techName];
                        const IconComp = entry?.icon;
                        const color = entry?.color || "#194581";
                        return (
                            <div key={techName} className="flex items-center gap-2 group/tech cursor-default" title={techName}>
                                {IconComp && (
                                    <div className="text-blue-900 dark:text-blue-400 opacity-60 group-hover/tech:opacity-100 transition-opacity duration-300">
                                        <IconComp size={16} className="group-hover/tech:hidden" />
                                        <IconComp size={16} style={{ color }} className="hidden group-hover/tech:block" />
                                    </div>
                                )}
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{techName}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );

    const renderGitHubCard = () => (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full overflow-hidden group cursor-pointer" style={{ clipPath: CHAMFER_MD_TL }}>
            <div className="relative h-[260px] md:h-[300px] bg-blue-950 dark:bg-blue-900 overflow-hidden">
                <div className="absolute inset-0 opacity-[0.07]">
                    <svg width="100%" height="100%">
                        <defs>
                            <pattern id="pgrid-repo" width="30" height="30" patternUnits="userSpaceOnUse">
                                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#pgrid-repo)" />
                    </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Github className="text-white/10 w-24 h-24" />
                </div>
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                        href={repoData?.html_url || "https://github.com/diazadr/advanced-web-iot"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-blue-950 transition-colors"
                        style={{ clipPath: CHAMFER_ICON }}
                    >
                        <ExternalLink size={14} />
                    </a>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 flex items-center gap-1.5" style={{ clipPath: CHAMFER_SM }}>
                    <BookOpen size={12} />
                    {t("details.featuredRepo")}
                </div>
            </div>

            <div className="p-6 md:p-8 flex-grow flex flex-col">
                <h3 className="font-bold font-heading text-blue-950 dark:text-white text-lg md:text-xl mb-2">
                    {repoData?.name || "advanced-web-iot"}
                </h3>
                <p className="text-base text-gray-500 dark:text-slate-400 leading-relaxed mb-4 flex-grow line-clamp-3">
                    {repoData?.description || t("details.loadingRepo")}
                </p>
                
                {repoData && (
                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                        {repoData.language && (
                            <div className="flex items-center gap-2 cursor-default">
                                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{repoData.language}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-2 cursor-default">
                            <Star size={14} className="text-blue-900 dark:text-blue-400 opacity-60" />
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{repoData.stargazers_count}</span>
                        </div>
                        <div className="flex items-center gap-2 cursor-default">
                            <GitFork size={14} className="text-blue-900 dark:text-blue-400 opacity-60" />
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{repoData.forks_count}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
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

                {/* Content */}
                <div className="min-h-[500px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentPage}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                {paginatedIndices.map((idx) => {
                                    const isGitHubCard = idx === items.length;
                                    return (
                                        <AnimatedReveal key={idx} delay={(idx % itemsPerPage) * 0.08}>
                                            {isGitHubCard ? renderGitHubCard() : renderProjectCard(items[idx], idx)}
                                        </AnimatedReveal>
                                    );
                                })}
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

                {/* Modal for project details */}
                <AnimatePresence>
                    {selected !== null && selected < items.length && (
                        <motion.div
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelected(null)}
                        >
                            <div className="absolute inset-0 bg-blue-950/60 backdrop-blur-sm" />
                            <motion.div
                                className="relative bg-white dark:bg-slate-800 max-w-4xl w-full shadow-2xl overflow-hidden"
                                style={{ clipPath: CHAMFER_LG_TL }}
                                onClick={(e) => e.stopPropagation()}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            >
                                <div className="h-[280px] md:h-[340px] bg-blue-950 dark:bg-blue-900 relative">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-white/10 text-8xl md:text-9xl font-bold select-none">
                                            0{selected + 1}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => setSelected(null)}
                                        className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-blue-950 transition-colors cursor-pointer"
                                        style={{ clipPath: CHAMFER_ICON }}
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                                <div className="p-10 md:p-12">
                                    <h3 className="font-bold font-heading text-blue-950 dark:text-white text-3xl md:text-4xl mb-4">
                                        {items[selected].title}
                                    </h3>
                                    <p className="text-lg text-gray-500 dark:text-slate-400 leading-relaxed mb-6">
                                        {items[selected].description}
                                    </p>
                                    <div className="flex flex-wrap gap-x-8 gap-y-5 mb-6 px-1">
                                        {items[selected].tech.map((techName: string) => {
                                            const entry = techIconMap[techName];
                                            const IconComp = entry?.icon;
                                            const color = entry?.color || "#194581";
                                            return (
                                                <div key={techName} className="flex items-center gap-3 group/tech cursor-default" title={techName}>
                                                    {IconComp && (
                                                        <div className="text-blue-900 dark:text-blue-400 opacity-60 group-hover/tech:opacity-100 transition-opacity duration-300">
                                                            <IconComp size={24} className="group-hover/tech:hidden" />
                                                            <IconComp size={24} style={{ color }} className="hidden group-hover/tech:block" />
                                                        </div>
                                                    )}
                                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{techName}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className="flex gap-3">
                                        <motion.a
                                            href="#"
                                            className="flex items-center gap-2 bg-blue-950 text-white px-5 py-2.5 text-sm font-medium cursor-pointer"
                                            style={{ clipPath: CHAMFER_SM }}
                                        >
                                            <ExternalLink size={14} />
                                            {t("viewProject")}
                                        </motion.a>
                                        <motion.a
                                            href="#"
                                            className="flex items-center gap-2 bg-gray-100 dark:bg-slate-700 text-blue-950 dark:text-white px-5 py-2.5 text-sm font-medium cursor-pointer"
                                            style={{ clipPath: CHAMFER_SM }}
                                        >
                                            <Github size={14} />
                                            {t("viewCode")}
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
