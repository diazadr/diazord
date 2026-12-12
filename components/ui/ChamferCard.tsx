"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

// === Bottom-Left (default) ===
export const CHAMFER = "polygon(0 0, 100% 0, 100% 100%, 24px 100%, 0 calc(100% - 24px))";
export const CHAMFER_MD = "polygon(0 0, 100% 0, 100% 100%, 32px 100%, 0 calc(100% - 32px))";
export const CHAMFER_LG = "polygon(0 0, 100% 0, 100% 100%, 48px 100%, 0 calc(100% - 48px))";
export const CHAMFER_SM = "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)";
export const CHAMFER_ICON = "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)";

// === Top-Right ===
export const CHAMFER_TR = "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)";
export const CHAMFER_MD_TR = "polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%)";
export const CHAMFER_LG_TR = "polygon(0 0, calc(100% - 64px) 0, 100% 64px, 100% 100%, 0 100%)";
export const CHAMFER_SM_TR = "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)";
export const CHAMFER_ICON_TR = "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)";

// === Bottom-Right ===
export const CHAMFER_BR = "polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)";
export const CHAMFER_MD_BR = "polygon(0 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%)";
export const CHAMFER_LG_BR = "polygon(0 0, 100% 0, 100% calc(100% - 48px), calc(100% - 48px) 100%, 0 100%)";

// === Top-Left ===
export const CHAMFER_TL = "polygon(24px 0, 100% 0, 100% 100%, 0 100%, 0 24px)";
export const CHAMFER_MD_TL = "polygon(32px 0, 100% 0, 100% 100%, 0 100%, 0 32px)";
export const CHAMFER_LG_TL = "polygon(48px 0, 100% 0, 100% 100%, 0 100%, 0 48px)";
export const CHAMFER_SM_TL = "polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)";


interface ChamferCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export default function ChamferCard({
  children,
  className = "",
  hover = true,
  delay = 0,
}: ChamferCardProps) {
  return (
    <motion.div
      className={className}
      style={{ clipPath: CHAMFER }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      whileHover={hover ? { y: -2, transition: { duration: 0.3, ease: "easeOut" } } : undefined}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
