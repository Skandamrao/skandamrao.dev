"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { GitHubRepos } from "./GitHubRepos";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetails } from "./ProjectDetails";
import { SectionHeading } from "./SectionHeading";

const FILTER_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Artificial Intelligence", label: "AI" },
  { id: "Machine Learning", label: "ML" },
  { id: "Generative AI", label: "GenAI" },
  { id: "Mobile Application Development", label: "Mobile" },
  { id: "Web Development", label: "Web" },
  { id: "Conceptual Projects", label: "Conceptual" },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const totalCount = portfolioConfig.projects.length;

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return portfolioConfig.projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.filterCategories.includes(activeCategory);
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.categoryLabel.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Selected Work"
          title="Projects & prototypes"
          description="Award-winning 2026 AI platforms alongside generative AI experiments, mobile app learning concepts, and proposed system architectures."
        />

        {/* Minimal Toolbar */}
        <div className="mt-8 flex flex-col gap-3 border-y border-[var(--border)] py-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by name or stack..."
              aria-label="Search projects by name or technology"
              className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] py-1.5 pr-8 pl-8 text-xs text-[var(--text)] placeholder:text-[var(--muted)]/80 focus:border-[var(--border-strong)] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--text)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] text-[var(--muted)]">
          Showing {filteredProjects.length} / {totalCount}
        </p>

        <motion.div
          layout
          className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <p className="text-sm text-[var(--muted)]">
              No projects match your current filter or search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-md border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
            >
              Reset Filters
            </button>
          </div>
        ) : null}

        <GitHubRepos />
      </div>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
