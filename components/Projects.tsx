"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Star, GitFork, BookOpen, Cpu, Bot, Mic, ChevronLeft, ChevronRight } from "lucide-react";
import {
  SiLaravel,
  SiTailwindcss,
  SiFastapi,
  SiNextdotjs,
  SiDocker,
  SiReact,
  SiJavascript,
} from "react-icons/si";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import { CHAMFER_MD_TL, CHAMFER_LG_TL, CHAMFER_ICON, CHAMFER_SM } from "./ui/ChamferCard";

// Map tech names to their icons and brand colors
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

function TechIcon({ name, size = 20 }: { name: string; size?: number }) {
  const entry = techIconMap[name];
  if (!entry) {
    // Fallback: just show name without icon
    return null;
  }
  const IconComponent = entry.icon;
  return <IconComponent size={size} />;
}

const ITEMS_PER_SLIDE = 3;

export default function Projects() {
  const t = useTranslations("projects");
  const [selected, setSelected] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [repoData, setRepoData] = useState<{ name: string, description: string, stargazers_count: number, forks_count: number, language: string, html_url: string } | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/repos/diazadr/advanced-web-iot")
      .then((res) => res.json())
      .then((data) => setRepoData(data))
      .catch((err) => console.error("Error fetching repo data:", err));
  }, []);

  const items = t.raw("items") as Array<any>;

  // Total items = translation items + 1 GitHub repo card
  const totalItems = items.length + 1;
  const totalSlides = Math.ceil(totalItems / ITEMS_PER_SLIDE);

  // Get visible items for current slide
  const startIdx = currentSlide * ITEMS_PER_SLIDE;
  const endIdx = Math.min(startIdx + ITEMS_PER_SLIDE, totalItems);

  // Build visible card indices (0..totalItems-1, where last one is GitHub card)
  const visibleIndices = Array.from({ length: endIdx - startIdx }, (_, k) => startIdx + k);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
    }),
    center: {
      x: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
    }),
  };

  const [slideDirection, setSlideDirection] = useState(0);

  const goToSlide = (idx: number) => {
    setSlideDirection(idx > currentSlide ? 1 : -1);
    setCurrentSlide(idx);
  };

  const goPrev = () => {
    if (currentSlide > 0) {
      setSlideDirection(-1);
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goNext = () => {
    if (currentSlide < totalSlides - 1) {
      setSlideDirection(1);
      setCurrentSlide(currentSlide + 1);
    }
  };

  const renderProjectCard = (project: any, projectIndex: number) => (
    <motion.div
      className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full overflow-hidden cursor-pointer group"
      style={{ clipPath: CHAMFER_MD_TL }}
      onClick={() => setSelected(projectIndex)}
    >
      <div
        className="relative h-[260px] md:h-[300px] bg-blue-950 dark:bg-blue-900 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.07]">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id={`pgrid-${projectIndex}`}
                width="30"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 30 0 L 0 0 0 30"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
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
        <p className="text-base text-gray-500 dark:text-slate-400 leading-relaxed mb-4 flex-grow">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 px-1">
          {project.tech.map((techName: string) => {
            const entry = techIconMap[techName];
            const IconComp = entry?.icon;
            const color = entry?.color || "#194581";
            return (
              <div
                key={techName}
                className="flex items-center gap-2 group/tech cursor-default"
                title={techName}
              >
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

  // Render the GitHub repo card
  const renderGitHubCard = () => (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full overflow-hidden group cursor-pointer" style={{ clipPath: CHAMFER_MD_TL }}>
      {/* Header Solid */}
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
          Featured Repository
        </div>
      </div>

      <div className="p-6 md:p-8 flex-grow flex flex-col">
        <h3 className="font-bold font-heading text-blue-950 dark:text-white text-lg md:text-xl mb-2">
          {repoData?.name || "advanced-web-iot"}
        </h3>
        <p className="text-base text-gray-500 dark:text-slate-400 leading-relaxed mb-4 flex-grow line-clamp-3">
          {repoData?.description || "Loading repository details..."}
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
    <section className="py-28 md:py-36 bg-white dark:bg-slate-900">
      <div className="max-w-[1536px] mx-auto px-6 md:px-12">
        {/* Header row: heading kanan, navigasi slide di ujung kiri */}
        <div className="flex items-end justify-between flex-row-reverse mb-12 md:mb-16">
          <SectionHeading title={t("title")} subtitle={t("subtitle")} description={t("description")} align="right" />

          {/* Slider Navigation — ujung kanan sejajar heading */}
          {totalSlides > 1 && (
            <div className="flex items-center gap-3 shrink-0 pb-1">
              <button
                onClick={goPrev}
                disabled={currentSlide === 0}
                className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${currentSlide === 0 ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-blue-950 dark:bg-blue-500/20 text-white hover:bg-blue-900'}`}
                style={{ borderRadius: 0 }}
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    className={`w-2.5 h-2.5 transition-colors cursor-pointer ${idx === currentSlide ? 'bg-blue-950 dark:bg-blue-400' : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400'}`}
                    style={{ borderRadius: 0 }}
                  />
                ))}
              </div>

              <button
                onClick={goNext}
                disabled={currentSlide === totalSlides - 1}
                className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${currentSlide === totalSlides - 1 ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-blue-950 dark:bg-blue-500/20 text-white hover:bg-blue-900'}`}
                style={{ borderRadius: 0 }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Slider Content — full width */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="popLayout" custom={slideDirection}>
            <motion.div
              key={currentSlide}
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {visibleIndices.map((idx) => {
                const isGitHubCard = idx === items.length;
                return (
                  <AnimatedReveal key={idx} delay={0}>
                    {isGitHubCard ? renderGitHubCard() : renderProjectCard(items[idx], idx)}
                  </AnimatedReveal>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalItems > ITEMS_PER_SLIDE && (
          <div className="flex justify-center mt-12">
            <Link
              href="/projects"
              className="inline-flex items-center bg-blue-950 dark:bg-blue-500/20 text-white text-sm font-semibold px-6 py-3 hover:bg-blue-900 dark:hover:bg-blue-500/30 transition-colors cursor-pointer"
            >
              View More
            </Link>
          </div>
        )}

        <AnimatePresence>
          {selected !== null && (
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
                <div
                  className="h-[280px] md:h-[340px] bg-blue-950 dark:bg-blue-900 relative"
                >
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
                        <div
                          key={techName}
                          className="flex items-center gap-3 group/tech cursor-default"
                          title={techName}
                        >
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
    </section>
  );
}
