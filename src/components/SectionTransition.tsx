"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const SECTION_LABELS: Record<string, string> = {
  home: "Home",
  now: "Now",
  about: "01 / About",
  skills: "02 / Capabilities",
  projects: "03 / Selected Work",
  experience: "04 / Experience",
  activities: "05 / Leadership",
  certifications: "06 / Recognition",
  gallery: "07 / Gallery",
  resume: "08 / Resume",
  "business-card": "Digital Card",
  contact: "09 / Contact",
};

/**
 * Provides a crisp, noticeable editorial transition sweep whenever the user
 * switches between sections on the single-page portfolio (Navbar, Hero, Footer).
 */
export function SectionTransition() {
  const [label, setLabel] = useState<string | null>(null);
  const [triggerKey, setTriggerKey] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let clearTimer: number | undefined;

    const triggerSectionTransition = (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      setLabel(SECTION_LABELS[sectionId] || sectionId.toUpperCase());
      setTriggerKey((k) => k + 1);

      window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => {
        setLabel(null);
      }, 620);

      // Smoothly bring destination into view as the sweep clears
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 110);
    };

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest('a[href^="#"]') as
        | HTMLAnchorElement
        | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#" || href === "#main-content") return;
      const sectionId = href.slice(1);
      if (!document.getElementById(sectionId)) return;

      event.preventDefault();
      window.history.pushState(null, "", `#${sectionId}`);
      triggerSectionTransition(sectionId);
    };

    const onCustomNavigate = (event: Event) => {
      const detail = (event as CustomEvent<{ sectionId?: string }>).detail;
      if (detail?.sectionId) {
        triggerSectionTransition(detail.sectionId);
      }
    };

    document.addEventListener("click", onClick);
    window.addEventListener("smr-navigate-section", onCustomNavigate);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("smr-navigate-section", onCustomNavigate);
      window.clearTimeout(clearTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {label ? (
        <motion.div
          key={triggerKey}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none fixed inset-0 z-[65]"
        >
          {/* Fast horizontal translucent sweep veil */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 0.56, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--bg)]/88 to-transparent backdrop-blur-[2px]"
          />

          {/* Centered crisp section index callout */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="rounded-md border border-[var(--border-strong)] bg-[var(--surface)]/95 px-4 py-2 font-mono text-xs font-medium tracking-[0.2em] text-[var(--text)] uppercase shadow-lg backdrop-blur-md"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-2)] align-middle" />
              {label}
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
