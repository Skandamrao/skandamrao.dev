"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ProjectItem } from "@/types/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";
import { GitHubIcon } from "./SocialIcons";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  index: number;
}

export function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  const hasGithub = Boolean(project.githubUrl.trim());
  const hasDemo = Boolean(project.liveDemoUrl.trim());

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.15) }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)]"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block w-full overflow-hidden text-left focus-visible:outline-none"
        aria-label={`View details for ${project.title}`}
      >
        <ProjectArtwork
          variant={project.visualVariant}
          className="aspect-[16/8.6] w-full transition-opacity duration-200 group-hover:opacity-90"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-medium tracking-wider text-[var(--muted)] uppercase">
            {project.status}
          </span>
          {project.featured ? (
            <span className="font-mono text-[10px] font-medium text-[var(--accent-2)] uppercase">
              Featured
            </span>
          ) : null}
        </div>

        <h3 className="mt-2 text-base font-semibold tracking-tight text-[var(--text)]">
          {project.title}
        </h3>

        <p className="mt-1.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
          {project.shortDescription}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Technologies for ${project.title}`}>
          {project.tags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)]"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text)] transition-colors hover:text-[var(--accent-2)]"
            >
              Quick View
            </button>
            <Link
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-0.5 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              Case Study
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {hasDemo ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
