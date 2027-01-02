"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";

interface EvidenceSlide {
  src: string;
  label: string;
  pageRef: string;
  caption: string;
}

interface CosmicEdition {
  id: string;
  volumeLabel: string;
  title: string;
  date: string;
  pages: string;
  tagline?: string;
  role: string;
  coverSrc: string;
  summary: string;
  boardNote: string;
  contributions: string[];
  slides: EvidenceSlide[];
}

const COSMIC_EDITIONS: CosmicEdition[] = [
  {
    id: "cosmic-vol-1",
    volumeLabel: "Volume 1 · Inaugural Edition",
    title: "COSMIC — Vol: 1",
    date: "January 2025",
    pages: "40 pages",
    role: "Editorial Board Member",
    coverSrc: "/images/editorial/cosmic-vol1-cover.webp",
    summary:
      "Inaugural edition of the Dept. of CSE (AI & ML) magazine published with InnovateX, covering institutional vision, AI/ML articles, multilingual creative work, and 2024 department events.",
    boardNote: "Verified on page 37 alongside Mahendra K, Namratha S, Nanda Gopal D, Prof. Yashaswini AR, and Dr. Ranjith K C.",
    contributions: [
      "Editorial Board Member (p. 37)",
      "Poem: \"Engineering dreams\" (p. 20)",
      "Essay: \"Kendrick Lamar: The Soundtrack to My Life\" (p. 24)",
      "InnovateX Event Coordinator (p. 38)",
    ],
    slides: [
      {
        src: "/images/editorial/cosmic-vol1-editorial-board.webp",
        label: "Editorial Board",
        pageRef: "Vol. 1 · p. 37",
        caption: "Named and pictured on the six-member Editorial Board (4 students, 2 faculty).",
      },
      {
        src: "/images/editorial/cosmic-vol1-poem-p20.webp",
        label: "Poem (p. 20)",
        pageRef: "Vol. 1 · p. 20",
        caption: "Original poem \"Engineering dreams\" by Skanda M Rao.",
      },
      {
        src: "/images/editorial/cosmic-vol1-essay-p24.webp",
        label: "Essay (p. 24)",
        pageRef: "Vol. 1 · p. 24",
        caption: "Published essay \"KENDRICK LAMAR: THE SOUNDTRACK TO MY LIFE\" by Skanda M Rao.",
      },
      {
        src: "/images/editorial/cosmic-vol1-innovatex-p38.webp",
        label: "InnovateX (p. 38)",
        pageRef: "Vol. 1 · p. 38",
        caption: "Listed as Event Coordinator under \"Roots of Innovation\" (InnovateX).",
      },
    ],
  },
  {
    id: "cosmic-vol-4",
    volumeLabel: "Volume 4 · Jan–June 2026",
    title: "COSMIC 4.0",
    date: "June 2026",
    pages: "44 pages",
    tagline: "CODE. INTELLIGENCE. IMPACT.",
    role: "Editorial Board Member",
    coverSrc: "/images/editorial/cosmic-vol4-cover.webp",
    summary:
      "Fourth bi-annual edition featuring faculty essays, Poetry Corner, Art Collective, the Department Newsletter (hackathons, workshops & outreach), and Jan–June 2026 achievements.",
    boardNote: "Verified on page 43 among 5 student Editorial Board Members under HOD Dr. Ranjith K C.",
    contributions: [
      "Editorial Board Member (p. 43)",
      "Essay: \"Mysuru: My City of Heritage and Artistry\" (p. 17)",
      "Art Collective coastal photograph (p. 30)",
      "CARTENGINE 3rd Place feature — AUTOWN'25 (p. 39)",
    ],
    slides: [
      {
        src: "/images/editorial/cosmic-vol4-editorial-board.webp",
        label: "Editorial Board",
        pageRef: "Vol. 4 · p. 43",
        caption: "Named and pictured among five student Editorial Board Members under HOD Dr. Ranjith K C.",
      },
      {
        src: "/images/editorial/cosmic-vol4-essay-p17.webp",
        label: "Essay (p. 17)",
        pageRef: "Vol. 4 · p. 17",
        caption: "Published cultural essay \"Mysuru: My City of Heritage and Artistry\" by Skanda M Rao.",
      },
      {
        src: "/images/editorial/cosmic-vol4-art-p30.webp",
        label: "Art Collective",
        pageRef: "Vol. 4 · p. 30",
        caption: "Coastal photograph credited to Skanda M Rao in the Art Collective.",
      },
      {
        src: "/images/editorial/cosmic-vol4-cartengine-p39.webp",
        label: "CARTENGINE (p. 39)",
        pageRef: "Vol. 4 · p. 39",
        caption: "Featured team member for 3rd Place at AUTOWN'25 – AACE, BITS Pilani Hyderabad.",
      },
    ],
  },
];

export function EditorialShowcase() {
  const [activeEdition, setActiveEdition] = useState<CosmicEdition | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!activeEdition) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveEdition(null);
      } else if (event.key === "ArrowRight") {
        setSlideIndex((prev) => (prev + 1) % activeEdition.slides.length);
      } else if (event.key === "ArrowLeft") {
        setSlideIndex(
          (prev) => (prev - 1 + activeEdition.slides.length) % activeEdition.slides.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeEdition]);

  const openEdition = (edition: CosmicEdition) => {
    setActiveEdition(edition);
    setSlideIndex(0);
  };

  return (
    <div className="mt-12">
      <div className="flex flex-col justify-between gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--accent-2)] uppercase">
            Editorial Contributions
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl">
            COSMIC — Department Magazine
          </h3>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--muted)] sm:text-right">
          Original covers &amp; verified Editorial Board pages from the two editions I served on (Vol. 1 &amp; Vol. 4.0). Bi-annual publication of CSE (AI &amp; ML).
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {COSMIC_EDITIONS.map((edition, idx) => (
          <motion.article
            key={edition.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32, delay: idx * 0.06 }}
            className="group grid grid-cols-1 gap-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)] sm:grid-cols-12 sm:items-start"
          >
            {/* Unmodified Original Cover */}
            <button
              type="button"
              onClick={() => openEdition(edition)}
              aria-label={`Inspect ${edition.title} evidence pages`}
              className="relative overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] sm:col-span-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={edition.coverSrc}
                alt={`${edition.title} original cover (${edition.date})`}
                loading="lazy"
                className="aspect-[5/7] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            {/* Editorial Metadata */}
            <div className="flex h-full flex-col sm:col-span-7">
              <p className="font-mono text-[10px] font-medium tracking-wider text-[var(--accent-2)] uppercase">
                {edition.volumeLabel}
              </p>
              <h4 className="mt-1 text-base font-semibold tracking-tight text-[var(--text)]">
                {edition.title}
              </h4>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                {edition.date} · {edition.pages} · {edition.role}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
                {edition.summary}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3 text-xs text-[var(--text)]">
                {edition.contributions.map((entry) => (
                  <li key={entry} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-2)]"
                      aria-hidden="true"
                    />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => openEdition(edition)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspect verified pages ({edition.slides.length})
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Evidence Lightbox Modal */}
      <AnimatePresence>
        {activeEdition ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeEdition.title} verified pages`}
            onClick={() => setActiveEdition(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
                <div>
                  <p className="font-mono text-[10px] font-medium tracking-wider text-[var(--accent-2)] uppercase">
                    {activeEdition.slides[slideIndex].pageRef} · {activeEdition.role}
                  </p>
                  <h4 className="mt-0.5 text-base font-semibold text-[var(--text)]">
                    {activeEdition.title} — {activeEdition.slides[slideIndex].label}
                  </h4>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    {activeEdition.slides[slideIndex].caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveEdition(null)}
                  aria-label="Close modal"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Active Proof Image */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#0F0F12] p-4">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex(
                      (prev) =>
                        (prev - 1 + activeEdition.slides.length) %
                        activeEdition.slides.length
                    )
                  }
                  aria-label="Previous page"
                  className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-xs transition hover:bg-black"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeEdition.slides[slideIndex].src}
                  alt={activeEdition.slides[slideIndex].caption}
                  className="max-h-[60vh] w-auto rounded border border-white/10 object-contain shadow-lg"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % activeEdition.slides.length)
                  }
                  aria-label="Next page"
                  className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-xs transition hover:bg-black"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Slide Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-3">
                <div className="flex flex-wrap gap-2">
                  {activeEdition.slides.map((slide, idx) => {
                    const active = idx === slideIndex;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className={`rounded-md border px-2.5 py-1.5 font-mono text-[10px] font-medium transition-colors ${
                          active
                            ? "border-[var(--accent-2)] bg-[var(--accent-2-soft)] text-[var(--accent-2)]"
                            : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:text-[var(--text)]"
                        }`}
                      >
                        {slide.label}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[10px] text-[var(--muted)]">
                  {slideIndex + 1} / {activeEdition.slides.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
