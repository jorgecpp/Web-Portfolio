"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  float = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
  delay?: number;
  float?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const Element = as === "article" ? motion.article : motion.div;

  return (
    <Element
      className={className}
      initial={false}
      whileInView={reduceMotion === false
        ? float
          ? { y: [0, -12, 0, -6, 0] }
          : { y: [22, 0], opacity: [0.72, 1] }
        : undefined}
      viewport={{ once: true }}
      transition={float
        ? { duration: 4.4, delay, ease: "easeInOut" }
        : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Element>
  );
}
