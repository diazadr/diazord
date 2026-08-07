"use client";

import AnimatedReveal from "./AnimatedReveal";
import { CHAMFER_SM, CHAMFER_SM_TL } from "./ChamferCard";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  description?: string;
  light?: boolean;
  align?: "left" | "right";
}

export default function SectionHeading({
  title,
  subtitle,
  description,
  light = false,
  align = "left",
}: SectionHeadingProps) {
  const isRight = align === "right";
  
  return (
    <AnimatedReveal className={`mb-12 md:mb-16 ${isRight ? "flex flex-col items-end text-right" : ""}`}>
      <div className={`flex items-center gap-3 mb-3 ${isRight ? "flex-row-reverse" : ""}`}>
        <div
          className={`w-10 h-1 ${light ? "bg-white" : "bg-blue-950 dark:bg-blue-400"}`}
          style={{ clipPath: isRight ? CHAMFER_SM_TL : CHAMFER_SM }}
        />
        <span
          className={`text-base font-medium tracking-wider uppercase ${
            light ? "text-white/70" : "text-[#194581] dark:text-blue-400"
          }`}
        >
          {subtitle}
        </span>
      </div>
      <h2
        className={`text-3xl md:text-5xl font-bold font-heading ${
          light ? "text-white" : "text-blue-950 dark:text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl text-lg md:text-xl ${light ? "text-white/80" : "text-gray-600 dark:text-slate-400"}`}>
          {description}
        </p>
      )}
    </AnimatedReveal>
  );
}
