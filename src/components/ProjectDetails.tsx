"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Info, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { isPlaceholderValue } from "@/lib/validation";
import type { ProjectItem } from "@/types/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";
import { GitHubIcon } from "./SocialIcons";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050812]/75 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-[#0C0C0F]/80 text-white backdrop-blur-md transition-colors hover:border-[var(--accent-2)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <ProjectArtwork variant={project.visualVariant} className="aspect-[16/8] w-full" />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-2)]">
                  {project.categoryLabel}
                </span>
                <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
                  {project.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
              >
                {project.title}
              </h3>

              {project.subtitle ? (
                <p className="mt-1 text-sm font-medium text-[var(--muted)]">
                  {project.subtitle}
                </p>
              ) : null}

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text)] uppercase">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                    {project.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text)] uppercase">
                    Problem / Purpose
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                    {project.problemOrPurpose}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text)] uppercase">
                    Technologies &amp; Focus Areas
                  </h4>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 font-mono text-xs text-[var(--text)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {project.screenshots.length > 0 ? (
                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text)] uppercase">
                      Screenshots
                    </h4>
                    <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                      {project.screenshots.map((shot) => (
                        <div
                          key={shot.src}
                          className="overflow-hidden rounded-xl border border-[var(--border)]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            className="h-40 w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {project.editableNote || project.isConceptual ? (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)]/70 p-4 text-xs leading-relaxed text-[var(--muted)]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-2)]"
                      aria-hidden="true"
                    />
                    <p>
                      {project.editableNote ??
                        "This entry represents a proposed conceptual solution, not a deployed production platform."}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
                >
                  Open Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {project.githubUrl.trim() ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    GitHub Repository
                  </a>
                ) : null}
                {project.liveDemoUrl.trim() ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-2)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                ) : null}
                {!project.githubUrl.trim() && !project.liveDemoUrl.trim() ? (
                  !isPlaceholderValue(portfolioConfig.socials.github) ? (
                    <a
                      href={portfolioConfig.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      Browse GitHub Profile
                    </a>
                  ) : (
                    <p className="text-xs text-[var(--muted)]">
                      Repository and live demo links can be added in{" "}
                      <code className="rounded bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--accent-2)]">
                        src/data/portfolio.ts
                      </code>
                      .
                    </p>
                  )
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
