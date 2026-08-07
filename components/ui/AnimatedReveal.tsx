"use client";

import { motion, useInView, useScroll, useMotionValueEvent } from "framer-motion";
import { type ReactNode, useRef, useState } from "react";

interface AnimatedRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "auto";
}

export default function AnimatedReveal({
  children,
  className,
  delay = 0,
  direction = "auto",
}: AnimatedRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const { scrollY } = useScroll();
  const [scrollDir, setScrollDir] = useState<"down" | "up">("down");

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious();
    if (prev !== undefined && latest !== prev) {
      setScrollDir(latest > prev ? "down" : "up");
    }
  });

  const getOffset = () => {
    if (direction === "left") return { x: 30, y: 0 };
    if (direction === "right") return { x: -30, y: 0 };
    if (direction === "up") return { x: 0, y: 30 };
    return { x: 0, y: scrollDir === "down" ? 30 : -30 };
  };

  const offset = getOffset();

  return (
    <motion.div
      ref={ref}
      className={className}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...offset }
      }
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay: isInView ? delay : 0,
      }}
    >
      {children}
    </motion.div>
  );
}
