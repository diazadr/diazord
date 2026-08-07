"use client";

import { Linkedin, Instagram, Youtube, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import AnimatedReveal from "./ui/AnimatedReveal";
import { CHAMFER_ICON_TR, CHAMFER_LG_TR } from "./ui/ChamferCard";

const footerSocials = [
  { icon: Linkedin, href: "https://linkedin.com/in/", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com/diaz.ord", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@DiazordArchive", label: "YouTube" },
  { icon: Mail, href: "mailto:diazadr.dev@gmail.com", label: "Email" },
];

export default function Footer() {
  const tFooter = useTranslations("footer");

  return (
    <footer className="bg-white dark:bg-slate-900 py-6 md:py-8 border-t border-blue-950/5 dark:border-slate-700">
      <div className="max-w-[1536px] mx-auto px-6 md:px-12 text-center">
        <p className="text-base font-medium text-blue-950/40 dark:text-slate-500 tracking-wide">
          {tFooter("tagline")}
        </p>
      </div>
    </footer>
  );
}
