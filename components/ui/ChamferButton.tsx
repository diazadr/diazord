"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { CHAMFER_SM } from "./ChamferCard";

interface ChamferButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function ChamferButton({
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: ChamferButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`font-semibold text-sm md:text-base disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed ${className}`}
      style={{ clipPath: CHAMFER_SM }}
      whileHover={{ y: -1, backgroundColor: "#0f172a" }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.button>
  );
}
