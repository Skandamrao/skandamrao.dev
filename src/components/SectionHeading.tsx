"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <p className="mb-2.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
