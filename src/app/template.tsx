"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Noticeable, Swiss-editorial route transition mounted on every Next.js navigation.
 * Sweeps a crisp matte curtain away while lifting the entering page cleanly into view.
 * Automatically respects prefers-reduced-motion via global <MotionConfig>.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      {/* Architectural curtain wipe (slides smoothly upward off-screen) */}
      <motion.div
        key={`curtain-${pathname}`}
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: "top center" }}
        className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center border-b border-[var(--accent-2)]/50 bg-[var(--bg)]"
      >
        <motion.span
          initial={{ opacity: 0.9, y: 0 }}
          animate={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="font-mono text-xs font-semibold tracking-[0.28em] text-[var(--text)] uppercase"
        >
          SMR
        </motion.span>
      </motion.div>

      {/* Leading cobalt accent hairline following the curtain edge */}
      <motion.div
        key={`line-${pathname}`}
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[75] h-[2px] bg-[var(--accent-2)]"
      />

      {/* Confident page content reveal */}
      <motion.div
        key={`page-${pathname}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
