"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  FolderPlus,
  LayoutGrid,
  MoveHorizontal,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/types/portfolio";
import { SectionHeading } from "./SectionHeading";

interface GallerySectionProps {
  items: GalleryItem[];
}

interface ArchiveFrame {
  id: string;
  fig: string;
  title: string;
  subtitle: string;
  year: string;
  badge: string;
  motif: "trophy" | "node" | "crowd" | "wave" | "book" | "pulse";
}

const ARCHIVE_FRAMES: ArchiveFrame[] = [
  {
    id: "innovotsava",
    fig: "FIG. 01",
    title: "Innovotsava 2026",
    subtitle: "1st Prize · Pragna Vistara · MIT Mysore",
    year: "2026",
    badge: "1ST PRIZE",
    motif: "trophy",
  },
  {
    id: "autown",
    fig: "FIG. 02",
    title: "AUTOWN'25",
    subtitle: "3rd Place · Cart Engine AI · BITS Pilani Hyd.",
    year: "2025",
    badge: "PODIUM",
    motif: "node",
  },
  {
    id: "mandya",
    fig: "FIG. 03",
    title: "AI Tools Workshop",
    subtitle: "Speaker · Mandya University · 750+ Students",
    year: "2025",
    badge: "KEYNOTE",
    motif: "crowd",
  },
  {
    id: "arghya",
    fig: "FIG. 04",
    title: "ARGHYA 1.0 & 2.0",
    subtitle: "Live AI workflow demos · MIT Mysore",
    year: "2025",
    badge: "SPEAKER",
    motif: "wave",
  },
  {
    id: "cosmic",
    fig: "FIG. 05",
    title: "InnovateX & COSMIC",
    subtitle: "Event Coordinator & Editorial Head",
    year: "24–25",
    badge: "LEADERSHIP",
    motif: "book",
  },
  {
    id: "sparkverse",
    fig: "FIG. 06",
    title: "SPARKVERSE+ 2026",
    subtitle: "Runner-Up · Healthcare Domain · MIT Mysore",
    year: "2026",
    badge: "RUNNER-UP",
    motif: "pulse",
  },
];

function ArchiveMotif({ motif }: { motif: ArchiveFrame["motif"] }) {
  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.8">
        <line x1="0" y1="48" x2="360" y2="48" />
        <line x1="0" y1="95" x2="360" y2="95" />
        <line x1="0" y1="142" x2="360" y2="142" />
        <line x1="90" y1="0" x2="90" y2="190" />
        <line x1="180" y1="0" x2="180" y2="190" />
        <line x1="270" y1="0" x2="270" y2="190" />
      </g>

      {motif === "trophy" && (
        <g stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.6">
          <path d="M148 52 H212 V86 C212 105 198 119 180 119 C162 119 148 105 148 86 V52 Z" />
          <path d="M148 64 H134 C134 80 140 88 148 90" strokeOpacity="0.55" />
          <path d="M212 64 H226 C226 80 220 88 212 90" strokeOpacity="0.55" />
          <line x1="180" y1="119" x2="180" y2="140" />
          <line x1="158" y1="140" x2="202" y2="140" />
          <circle cx="180" cy="83" r="8" stroke="#60A5FA" strokeWidth="2" />
        </g>
      )}

      {motif === "node" && (
        <g stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5">
          <circle cx="180" cy="95" r="19" stroke="#60A5FA" strokeWidth="2" />
          <circle cx="180" cy="95" r="5" fill="#60A5FA" stroke="none" />
          {[
            [110, 56],
            [250, 56],
            [110, 134],
            [250, 134],
          ].map(([x, y], i) => (
            <g key={i}>
              <line x1="180" y1="95" x2={x} y2={y} strokeDasharray="4 4" strokeOpacity="0.5" />
              <circle cx={x} cy={y} r="10" fill="var(--surface)" />
              <circle cx={x} cy={y} r="3" fill="currentColor" stroke="none" />
            </g>
          ))}
        </g>
      )}

      {motif === "crowd" && (
        <g>
          {[0, 1, 2, 3, 4].map((col) => (
            <g key={col}>
              <circle
                cx={112 + col * 34}
                cy={76}
                r={7}
                fill={col === 2 ? "#60A5FA" : "currentColor"}
                fillOpacity={col === 2 ? 0.95 : 0.55}
              />
              <path
                d={`M${99 + col * 34} 126 C${99 + col * 34} 106, ${125 + col * 34} 106, ${125 + col * 34} 126`}
                stroke={col === 2 ? "#60A5FA" : "currentColor"}
                strokeOpacity={col === 2 ? 0.95 : 0.6}
                strokeWidth="1.6"
                fill="none"
              />
            </g>
          ))}
        </g>
      )}

      {motif === "wave" && (
        <g stroke="currentColor" strokeWidth="1.8" fill="none">
          <path
            d="M54 95 Q88 52 122 95 T190 95 T258 95 T306 95"
            stroke="#60A5FA"
            strokeOpacity="0.95"
          />
          <path
            d="M54 114 Q88 76 122 114 T190 114 T258 114 T306 114"
            strokeOpacity="0.38"
          />
        </g>
      )}

      {motif === "book" && (
        <g stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5">
          <rect x="114" y="50" width="66" height="90" rx="4" />
          <rect x="180" y="50" width="66" height="90" rx="4" stroke="#60A5FA" strokeWidth="1.8" />
          <line x1="128" y1="74" x2="166" y2="74" strokeOpacity="0.45" />
          <line x1="128" y1="92" x2="160" y2="92" strokeOpacity="0.35" />
          <line x1="128" y1="110" x2="152" y2="110" strokeOpacity="0.35" />
          <line x1="194" y1="74" x2="232" y2="74" stroke="#60A5FA" strokeOpacity="0.85" />
          <line x1="194" y1="92" x2="226" y2="92" strokeOpacity="0.45" />
          <line x1="194" y1="110" x2="218" y2="110" strokeOpacity="0.35" />
        </g>
      )}

      {motif === "pulse" && (
        <g
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M62 96 H128 L148 56 L172 134 L196 74 L214 96 H298"
            stroke="#60A5FA"
          />
        </g>
      )}
    </svg>
  );
}

export function GallerySection({ items }: GallerySectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pauseUntilRef = useRef<number>(0);

  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [viewMode, setViewMode] = useState<"strip" | "grid">("strip");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hasPhotos = items.length > 0;
  const totalCards = hasPhotos ? items.length : ARCHIVE_FRAMES.length;

  // Duplicate enough frames for seamless infinite scrolling
  const repeatedPhotos = hasPhotos
    ? items.length < 4
      ? [...items, ...items, ...items, ...items]
      : [...items, ...items]
    : [];
  const repeatedArchive = [...ARCHIVE_FRAMES, ...ARCHIVE_FRAMES];

  // Smooth auto-scroll via rAF so manual arrows & touch swipe work harmoniously
  useEffect(() => {
    if (viewMode !== "strip" || paused || hovered) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = scrollerRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (now >= pauseUntilRef.current && el) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          el.scrollLeft += dt * 0.042;
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [viewMode, paused, hovered]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.min(460, Math.max(300, Math.round(el.clientWidth * 0.65)));
    // Temporarily pause auto-drift for 2.5s after manual arrow click
    pauseUntilRef.current = performance.now() + 2500;

    if (direction === -1 && el.scrollLeft <= 12) {
      el.scrollLeft = el.scrollWidth / 2;
    }
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null || !hasPhotos) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      else if (e.key === "ArrowRight")
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      else if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, hasPhotos, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section id="gallery" className="overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="07 / Moments & Archive"
            title="Achievements gallery"
            description="Browse hackathons, awards, workshops, and campus milestones — auto-scrolling smoothly or use the arrows to step through."
          />

          {/* Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {viewMode === "strip" ? (
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Scroll gallery left"
                  title="Previous photo"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-2)]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Scroll gallery right"
                  title="Next photo"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-2)]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}

            {hasPhotos ? (
              <div
                role="group"
                aria-label="Gallery view mode"
                className="inline-flex rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("strip")}
                  aria-pressed={viewMode === "strip"}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10px] font-medium uppercase transition-colors ${
                    viewMode === "strip"
                      ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <MoveHorizontal className="h-3 w-3" aria-hidden="true" />
                  Strip
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-pressed={viewMode === "grid"}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10px] font-medium uppercase transition-colors ${
                    viewMode === "grid"
                      ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <LayoutGrid className="h-3 w-3" aria-hidden="true" />
                  Grid
                </button>
              </div>
            ) : null}

            {viewMode === "strip" ? (
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? "Resume gallery auto-scroll" : "Pause gallery auto-scroll"}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3 font-mono text-[10px] font-medium tracking-wider text-[var(--text)] uppercase transition-colors hover:bg-[var(--surface-2)]"
              >
                {paused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    Play
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    Pause
                  </>
                )}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* ===== STRIP VIEW (WITH LARGE FRAMES & SIDE OVERLAY ARROWS) ===== */}
      {viewMode === "strip" ? (
        <div
          className="relative mt-10"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Side Overlay Left / Right Arrow Buttons */}
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous gallery item"
            className="absolute top-1/2 left-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/92 text-[var(--text)] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[var(--text)] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next gallery item"
            className="absolute top-1/2 right-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/92 text-[var(--text)] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[var(--text)] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Subtle edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-20"
          />

          {/* Scrollable Track */}
          <div
            ref={scrollerRef}
            className="flex gap-5 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:px-14 [&::-webkit-scrollbar]:hidden"
          >
            {hasPhotos
              ? repeatedPhotos.map((item, idx) => {
                  const realIndex = idx % items.length;
                  return (
                    <button
                      key={`p-${item.src}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(realIndex)}
                      className="group relative w-[300px] shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-2.5 text-left shadow-sm transition-all duration-300 hover:border-[var(--accent-2)]/60 sm:w-[390px] lg:w-[440px]"
                      aria-label={`View photo: ${item.title}`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--surface-2)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.src}
                          alt={item.caption || item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-2.5 left-2.5 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-xs">
                          FIG. {String(realIndex + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3 px-1.5 pt-3.5 pb-1">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[var(--text)]">
                            {item.title}
                          </p>
                          {item.caption ? (
                            <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
                              {item.caption}
                            </p>
                          ) : null}
                        </div>
                        {item.date || item.tag ? (
                          <span className="shrink-0 font-mono text-[10px] font-medium text-[var(--accent-2)] uppercase">
                            {item.date || item.tag}
                          </span>
                        ) : null}
                      </div>
                    </button>
                  );
                })
              : repeatedArchive.map((frame, i) => (
                  <article
                    key={`a-${frame.id}-${i}`}
                    className="group relative w-[300px] shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-sm transition-all duration-300 hover:border-[var(--accent-2)]/60 sm:w-[380px] lg:w-[420px]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]">
                      <ArchiveMotif motif={frame.motif} />
                      <span className="absolute top-3 left-3 rounded bg-[var(--bg)]/85 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text)]">
                        {frame.fig}
                      </span>
                      <span className="absolute top-3 right-3 rounded border border-[var(--accent-2)]/40 bg-[var(--bg)]/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-2)]">
                        {frame.badge}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 px-1.5 pt-3.5 pb-1">
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold tracking-tight text-[var(--text)]">
                          {frame.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
                          {frame.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--muted)]">
                        {frame.year}
                      </span>
                    </div>
                  </article>
                ))}
          </div>

          <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-3 text-xs text-[var(--muted)]">
              <p className="inline-flex items-center gap-2">
                <FolderPlus className="h-3.5 w-3.5 shrink-0 text-[var(--accent-2)]" aria-hidden="true" />
                {hasPhotos ? (
                  <span>
                    Showing <strong className="text-[var(--text)]">{totalCards}</strong> photos from{" "}
                    <code className="font-mono text-[var(--text)]">public/gallery/</code> — click any photo for full-screen view.
                  </span>
                ) : (
                  <span>
                    Drop photos into{" "}
                    <code className="rounded bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text)]">
                      public/gallery/
                    </code>{" "}
                    — these frames automatically turn into your real full-color photo gallery.
                  </span>
                )}
              </p>
              <span className="font-mono text-[10px] tracking-wider uppercase">
                ← / → to browse
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Static Contact-Sheet Grid View */
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-2.5 text-left transition-colors hover:border-[var(--accent-2)]/60"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--surface-2)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.caption || item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-xs">
                    FIG. {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2 px-1.5 pt-3 pb-1">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--text)]">
                      {item.title}
                    </p>
                    {item.caption ? (
                      <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
                        {item.caption}
                      </p>
                    ) : null}
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[var(--accent-2)] uppercase">
                    {item.date || item.tag || "Archive"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===== FULL-SCREEN LIGHTBOX ===== */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-[#0c0c0f] text-[#f4f4f5] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-black"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-black"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-black"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}

              <div className="flex max-h-[74vh] min-h-[300px] items-center justify-center bg-black p-2">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.src}
                    src={activeItem.src}
                    alt={activeItem.caption || activeItem.title}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="max-h-[72vh] w-auto max-w-full rounded object-contain"
                  />
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#a1a1aa] uppercase">
                    FIG. {String(lightboxIndex + 1).padStart(2, "0")}
                    {activeItem.tag ? ` · ${activeItem.tag}` : ""}
                    {activeItem.date ? ` · ${activeItem.date}` : ""}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">{activeItem.title}</p>
                  {activeItem.caption ? (
                    <p className="mt-0.5 text-xs text-[#a1a1aa]">{activeItem.caption}</p>
                  ) : null}
                </div>
                <span className="font-mono text-[11px] text-[#a1a1aa]">
                  {lightboxIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
