"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
] as const;

const MOBILE_EXTRA_ITEMS = [
  { id: "activities", label: "Leadership" },
  { id: "business-card", label: "Digital Card" },
] as const;

interface NavbarProps {
  hasResume: boolean;
}

export function Navbar({ hasResume }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", ...NAV_ITEMS.map((i) => i.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={() => {
            setActiveId("home");
            setMobileOpen(false);
          }}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-[10px] font-semibold tracking-wider text-[var(--text)]">
            {portfolioConfig.brand.monogram}
          </span>
          <span className="hidden sm:inline">{portfolioConfig.brand.fullName}</span>
        </a>

        {/* Clean desktop links */}
        <div className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative py-1 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-[var(--text)]"
                    : "text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="navUnderline"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute right-0 -bottom-[1px] left-0 h-[1.5px] bg-[var(--text)]"
                  />
                ) : null}
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("smr-open-cmdk"))}
            aria-label="Open command palette (Ctrl+K)"
            title="Command palette (Ctrl+K)"
            className="hidden items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] md:inline-flex"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <kbd className="font-mono text-[10px]">⌘K</kbd>
          </button>

          {hasResume ? (
            <a
              href={portfolioConfig.resume.publicPath}
              download={portfolioConfig.resume.fileName}
              className="hidden items-center gap-1.5 rounded-md bg-[var(--cta-bg)] px-3 py-1.5 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          ) : (
            <a
              href="#resume"
              className="hidden items-center rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-2)] sm:inline-flex"
            >
              Resume
            </a>
          )}

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-b border-[var(--border)] bg-[var(--surface)] lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
              {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className="border-b border-[var(--border)] py-3 text-sm font-medium text-[var(--text)] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(new Event("smr-open-cmdk"));
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text)]"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                Quick Search
              </button>
              <a
                href={hasResume ? portfolioConfig.resume.publicPath : "#resume"}
                download={hasResume ? portfolioConfig.resume.fileName : undefined}
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 text-sm font-medium text-[var(--cta-text)]"
              >
                {hasResume ? "Download Resume" : "Resume"}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
