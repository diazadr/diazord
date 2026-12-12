"use client";

import { useTranslations } from "next-intl";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import GitHubProjectsCta from "./GitHubProjectsCta";

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <section className="bg-white py-28 dark:bg-slate-900 md:py-36">
      <div className="mx-auto max-w-[1536px] px-6 md:px-12">
        <SectionHeading
          title={t("title")}
          subtitle={t("subtitle")}
          description={t("description")}
          align="right"
        />

        <AnimatedReveal>
          <GitHubProjectsCta />
        </AnimatedReveal>
      </div>
    </section>
  );
}
