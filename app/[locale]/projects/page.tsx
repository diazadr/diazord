"use client";

import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import AnimatedReveal from "@/components/ui/AnimatedReveal";
import GitHubProjectsCta from "@/components/GitHubProjectsCta";

export default function ProjectsPage() {
  const t = useTranslations("projects");

  return (
    <main className="min-h-screen bg-white pb-20 pt-24 dark:bg-slate-900 md:pb-28 md:pt-32">
      <div className="mx-auto max-w-[1536px] px-6 md:px-12">
        <Link
          href="/"
          className="mb-10 flex h-12 w-12 items-center justify-center border border-slate-200 bg-white text-blue-950 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          aria-label={t("back")}
        >
          <ArrowLeft size={20} />
        </Link>

        <AnimatedReveal direction="up">
          <h1 className="mb-6 font-heading text-4xl font-bold leading-[1.1] text-blue-950 dark:text-white md:text-5xl lg:text-[56px]">
            {t("title")}
          </h1>
          <p className="mb-12 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg">
            {t("description")}
          </p>
        </AnimatedReveal>

        <AnimatedReveal delay={0.15}>
          <GitHubProjectsCta />
        </AnimatedReveal>
      </div>
    </main>
  );
}
