"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Linkedin, Instagram, Youtube, Mail, Download, ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { TypeAnimation } from "react-type-animation";
import { CHAMFER, CHAMFER_LG, CHAMFER_ICON } from "./ui/ChamferCard";

const socials = [
  { icon: Linkedin, href: "https://linkedin.com/in/", label: "LinkedIn", hoverColor: "hover:bg-[#0A66C2]" },
  { icon: Instagram, href: "https://instagram.com/diaz.ord", label: "Instagram", hoverColor: "hover:bg-[#E1306C]" },
  { icon: Youtube, href: "https://youtube.com/@DiazordArchive", label: "YouTube", hoverColor: "hover:bg-[#FF0000]" },
  { icon: Mail, href: "mailto:diazadr.dev@gmail.com", label: "Email", hoverColor: "hover:bg-[#EA4335]" },
];


export default function Hero() {
  const t = useTranslations("hero");
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useTransform(mouseX, [0, 1], [-15, 15]);
  const parallaxY = useTransform(mouseY, [0, 1], [-15, 15]);

  const roles = t.raw("roles") as string[];

  const typeSequence = roles.flatMap((role) => [role, 1500]);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX / window.innerWidth);
    mouseY.set(e.clientY / window.innerHeight);
  };

  return (
    <section
      id="home"
      className="min-h-screen pt-16 md:pt-0 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >

      {/* Main centered content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 md:px-14">
        <motion.p
          className="text-lg md:text-xl text-[#194581] dark:text-blue-400 font-medium mb-3 tracking-widest uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("greeting")}
        </motion.p>

        <motion.h2
          className="text-7xl md:text-9xl lg:text-[10rem] font-bold font-heading text-blue-950 dark:text-white leading-tight mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("name")}
        </motion.h2>

        <motion.div
          className="min-h-[64px] md:min-h-[84px] mb-5 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#194581] dark:text-blue-400 leading-tight text-center">
            <TypeAnimation
              sequence={typeSequence}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
            />
          </h3>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl text-gray-500 dark:text-slate-400 max-w-3xl leading-relaxed text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("description")}
        </motion.p>

        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <button className="px-10 py-5 bg-blue-950 dark:bg-blue-500/20 text-white text-lg flex items-center gap-2 rounded-none hover:bg-[#194581] dark:hover:bg-blue-500/30 transition-colors cursor-pointer">
            <Download size={20} />
            {t("cta")}
          </button>
        </motion.div>

        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {socials.map((s, i) => (
            <motion.div
              key={s.label}
              className="w-14 h-14 bg-blue-950/15 dark:bg-blue-400/15 p-[1px] rounded-none"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.6 + i * 0.1 }}
            >
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`w-full h-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-blue-950/60 dark:text-blue-300/60 hover:text-white transition-colors duration-200 rounded-none ${s.hoverColor}`}
              >
                <s.icon size={22} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 group cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-sm tracking-widest uppercase text-blue-950/60 dark:text-blue-300/60 font-semibold group-hover:text-blue-950 dark:group-hover:text-blue-300 transition-colors">Scroll</span>
        <div className="w-16 h-16 bg-blue-950 dark:bg-blue-500/20 text-white flex items-center justify-center group-hover:bg-[#194581] dark:group-hover:bg-blue-500/30 transition-colors">
          <ArrowDown size={24} />
        </div>
      </motion.a>
    </section>
  );
}
