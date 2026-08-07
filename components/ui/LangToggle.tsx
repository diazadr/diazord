"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';


export default function LangToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLang = () => {
    const nextLocale = locale === "en" ? "id" : "en";
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      onClick={toggleLang}
      className="relative w-20 h-10 border border-[#194581]/30 overflow-hidden flex items-center rounded-none cursor-pointer"
    >
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          locale === "en" ? "bg-blue-950" : "bg-[#194581]"
        }`}
      />
      <AnimatePresence mode="wait">
        <motion.span
          key={locale}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full text-center text-sm font-bold text-white tracking-wider"
        >
          {locale.toUpperCase()}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
