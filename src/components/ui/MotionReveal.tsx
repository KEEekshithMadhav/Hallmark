"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FadeUpProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  distance?: number;
}

export function FadeUp({
  children,
  delay = 0,
  distance = 24,
  className = "",
  ...props
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: "dark" | "light";
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  theme = "dark",
  align = "left",
}: SectionHeaderProps) {
  const isLight = theme === "light";
  const alignment = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <FadeUp className={`flex flex-col ${alignment} max-w-3xl`}>
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-[#B87D56]" aria-hidden="true" />
        <span
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.26em] ${
            isLight ? "text-[#9A613C]" : "text-[#B87D56]"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-serif text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ${
          isLight ? "text-[#111111]" : "text-white"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
            isLight ? "text-[#52525B]" : "text-[#A1A1AA]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </FadeUp>
  );
}
