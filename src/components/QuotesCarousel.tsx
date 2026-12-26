"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

interface QuoteItem {
  text: string;
  author: string;
  role: string;
}

const QUOTES: QuoteItem[] = [
  {
    text: "You have to dream before your dreams can come true.",
    author: "Dr. A. P. J. Abdul Kalam",
    role: "Aerospace Scientist & 11th President of India",
  },
  {
    text: "Arise, awake, and stop not until the goal is reached.",
    author: "Swami Vivekananda",
    role: "Philosopher & Spiritual Leader",
  },
  {
    text: "It always seems impossible until it’s done.",
    author: "Nelson Mandela",
    role: "Statesman & Nobel Peace Laureate",
  },
  {
    text: "Nothing in life is to be feared, it is only to be understood.",
    author: "Marie Curie",
    role: "Physicist, Chemist & Two-Time Nobel Laureate",
  },
  {
    text: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein",
    role: "Theoretical Physicist",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    role: "Philosopher & Teacher",
  },
];

const AUTO_INTERVAL_MS = 5500;

export function QuotesCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % QUOTES.length);
    }, AUTO_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setIndex((prev) => (prev - 1 + QUOTES.length) % QUOTES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % QUOTES.length);

  const current = QUOTES[index];

  return (
    <section
      aria-label="Inspiring life lessons"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
              Perspectives
            </p>
            <p className="mt-1.5 font-mono text-xs text-[var(--muted)]">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(QUOTES.length).padStart(2, "0")}
            </p>
          </div>

          <div className="min-h-[112px] lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.author}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <p className="text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--text)] sm:text-2xl">
                  “{current.text}”
                </p>
                <footer className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm">
                  <cite className="not-italic font-semibold text-[var(--text)]">
                    — {current.author}
                  </cite>
                  <span className="text-xs text-[var(--muted)]">{current.role}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-end lg:justify-center">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous quote"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next quote"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select quote">
              {QUOTES.map((q, i) => (
                <button
                  key={q.author}
                  role="tab"
                  type="button"
                  aria-selected={i === index}
                  aria-label={`Quote by ${q.author}`}
                  onClick={() => setIndex(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-5 bg-[var(--text)]"
                      : "w-1.5 bg-[var(--border-strong)] hover:bg-[var(--muted)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
