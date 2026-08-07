"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  direction?: "left" | "right";
  speed?: number; // duration in seconds
  className?: string;
}

export default function Marquee({
  children,
  direction = "left",
  speed = 40,
  className = "",
}: MarqueeProps) {
  return (
    <div className={`overflow-hidden flex w-full relative ${className}`}>
      <motion.div
        className="flex shrink-0 min-w-full items-center gap-4"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        <div className="flex shrink-0 items-center justify-around gap-4 min-w-[50%]">
          {children}
        </div>
        <div className="flex shrink-0 items-center justify-around gap-4 min-w-[50%]">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
