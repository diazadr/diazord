"use client";

import { Link } from "@/i18n/routing";
import { useState, useEffect } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { useTranslations } from "next-intl";
import LangToggle from "./ui/LangToggle";
import ThemeToggle from "./ui/ThemeToggle";
import { cn } from "@/lib/utils";
import SearchCommand from "./SearchCommand";

export default function Navbar({ theme = "light" }: { theme?: "light" | "dark" } = {}) {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const menu = [
    { name: t("home"), href: "/#home" },
    { name: t("about"), href: "/#about" },
    { name: t("experience"), href: "/#experience" },
    { name: t("education"), href: "/#education" },
    { name: t("organizational"), href: "/#organizational" },
    { name: t("skills"), href: "/#skills" },
    { name: t("certification"), href: "/#certification" },
    { name: t("projects"), href: "/#projects" },
    { name: t("socialMedia"), href: "/#social-media" },
    { name: t("contact"), href: "/#contact" },
  ];

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    const sectionIds = menu.map((item) => item.href.replace("/#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the intersection entry with the highest intersection ratio
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // You could also pick the first one, or the one with highest intersectionRatio
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []); // Run once on mount

  return (
    <nav
      className={cn(
        "fixed top-4 left-4 right-4 md:left-6 md:right-6 z-50 transition-all duration-300 mx-auto max-w-[1536px] rounded-none",
        scrolled
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-[1536px] mx-auto px-6 md:px-12 h-20 md:h-24 flex items-center">
        {/* Logo - Left */}
        <div className="flex items-center shrink-0">
          <img 
            src="/images/first-form.webp" 
            alt="First Form Logo" 
            className="h-10 md:h-12 w-auto object-contain"
          />
        </div>

        {/* Nav Links - Centered */}
        <div
          className={cn(
            "hidden lg:flex items-center justify-center gap-4 xl:gap-6 text-sm xl:text-base font-medium transition-colors flex-1"
          )}
        >
          {menu.map((item) => {
            const isActive = activeSection === item.href.replace("/#", "");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:transition-all after:duration-300 cursor-pointer transition-colors",
                  !scrolled && theme === "dark" 
                    ? "text-white hover:text-white/80" 
                    : "text-gray-700 dark:text-slate-300 hover:text-[#194581] dark:hover:text-blue-400",
                  isActive 
                    ? (!scrolled && theme === "dark" ? "after:w-full text-white" : "after:w-full text-[#194581] dark:text-blue-400") 
                    : "after:w-0 hover:after:w-full",
                  !scrolled && theme === "dark" 
                    ? "after:bg-white" 
                    : "after:bg-[#194581] dark:after:bg-blue-400"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Controls - Right */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <SearchCommand
            triggerClassName={cn(
              !scrolled && theme === "dark"
                ? "text-white hover:bg-white/10"
                : "text-[#194581] hover:bg-blue-950/10 dark:text-blue-400 dark:hover:bg-blue-400/10"
            )}
          />
          <ThemeToggle />
          <LangToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 lg:hidden ml-auto">
          <SearchCommand
            triggerClassName={cn(
              !scrolled && theme === "dark"
                ? "text-white hover:bg-white/10"
                : "text-[#194581] hover:bg-blue-950/10 dark:text-blue-400 dark:hover:bg-blue-400/10"
            )}
          />
          <ThemeToggle />
          <LangToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className={cn(
              "text-2xl font-bold cursor-pointer transition-colors",
              !scrolled && theme === "dark" ? "text-white" : "text-[#194581] dark:text-blue-400"
            )}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg shadow-[0_8px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)]",
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-6 py-4 flex flex-col gap-4 text-gray-700 dark:text-slate-300 text-base">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-medium cursor-pointer"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
