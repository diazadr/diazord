"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CHAMFER_LG_TL } from "./ui/ChamferCard";

const GITHUB_URL = "https://github.com/diazadr";

export default function GitHubProjectsCta() {
  const t = useTranslations("projects");

  return (
    <motion.a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden bg-blue-950 text-white shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
      style={{ clipPath: CHAMFER_LG_TL }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      aria-label={t("ctaButton")}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true">
        <svg viewBox="0 0 1200 500" width="100%" height="100%" preserveAspectRatio="none">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
            <path d="M-20 88H130V42H300V112H470V68H635" />
            <path d="M1200 92H1055V150H900V84H745V128H580" />
            <path d="M-20 340H105V395H250V312H410V365H560" />
            <path d="M1200 350H1080V292H930V382H790V330H650" />
            <path d="M330 -20V42M900 -20V84M250 520V395M930 520V382" />
          </g>
          <g fill="currentColor">
            <circle cx="130" cy="88" r="4" />
            <circle cx="300" cy="42" r="4" />
            <circle cx="470" cy="112" r="4" />
            <circle cx="1055" cy="92" r="4" />
            <circle cx="900" cy="150" r="4" />
            <circle cx="745" cy="84" r="4" />
            <circle cx="105" cy="340" r="4" />
            <circle cx="250" cy="395" r="4" />
            <circle cx="410" cy="312" r="4" />
            <circle cx="1080" cy="350" r="4" />
            <circle cx="930" cy="292" r="4" />
            <circle cx="790" cy="382" r="4" />
          </g>
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="635" cy="68" r="6" />
            <circle cx="580" cy="128" r="6" />
            <circle cx="560" cy="365" r="6" />
            <circle cx="650" cy="330" r="6" />
          </g>
        </svg>
      </div>

      <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />

      <div className="relative flex flex-col gap-10 p-8 md:p-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:p-16">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            <Github size={17} />
            <span>{t("ctaEyebrow")}</span>
          </div>

          <h3 className="max-w-2xl font-heading text-3xl font-bold leading-tight md:text-5xl">
            {t("ctaTitle")}
          </h3>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-blue-100/80 md:text-lg">
            {t("ctaDescription")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span
              className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-blue-950 transition-colors group-hover:bg-blue-100"
            >
              <Github size={17} />
              {t("ctaButton")}
              <ArrowUpRight size={16} />
            </span>
            <span className="text-sm text-blue-200/75">{t("ctaHint")}</span>
          </div>
        </div>

        <div
          className="relative flex h-32 w-32 shrink-0 items-center justify-center self-end border border-white/15 bg-white/5 text-blue-100 transition-colors duration-300 group-hover:bg-white/10 md:h-40 md:w-40 lg:self-center"
          aria-hidden="true"
        >
          <Github className="h-16 w-16 md:h-20 md:w-20" strokeWidth={1.25} />
          <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 text-blue-200 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>
      </div>
    </motion.a>
  );
}
