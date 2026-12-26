import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { GitHubIcon } from "@/components/SocialIcons";
import { portfolioConfig } from "@/data/portfolio";
import { isPlaceholderValue } from "@/lib/validation";

export function generateStaticParams() {
  return portfolioConfig.projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioConfig.projects.find((p) => p.id === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Skanda M Rao`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = portfolioConfig.projects.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const project = portfolioConfig.projects[index];
  const prevProject =
    index > 0 ? portfolioConfig.projects[index - 1] : null;
  const nextProject =
    index < portfolioConfig.projects.length - 1
      ? portfolioConfig.projects[index + 1]
      : null;

  const hasGithub = Boolean(project.githubUrl.trim());
  const hasDemo = Boolean(project.liveDemoUrl.trim());
  const githubProfile = !isPlaceholderValue(portfolioConfig.socials.github)
    ? portfolioConfig.socials.github
    : "";

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Minimal top bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            Case Study · {String(index + 1).padStart(2, "0")} /{" "}
            {String(portfolioConfig.projects.length).padStart(2, "0")}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
          {project.categoryLabel} · {project.status}
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
          {project.title}
        </h1>

        {project.subtitle ? (
          <p className="mt-2 text-sm text-[var(--accent-2)]">{project.subtitle}</p>
        ) : null}

        <div className="mt-8 overflow-hidden rounded-lg border border-[var(--border)]">
          <ProjectArtwork variant={project.visualVariant} className="aspect-[16/8.2] w-full" />
        </div>

        <div className="mt-10 grid gap-10 border-b border-[var(--border)] pb-10 md:grid-cols-12">
          <div className="space-y-8 md:col-span-8">
            <section>
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text)]/90">
                {project.fullDescription}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                Problem &amp; Purpose
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
                {project.problemOrPurpose}
              </p>
            </section>

            {project.screenshots.length > 0 ? (
              <section>
                <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                  Screenshots
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.screenshots.map((shot) => (
                    <div
                      key={shot.src}
                      className="overflow-hidden rounded-lg border border-[var(--border)]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={shot.src} alt={shot.alt} className="w-full object-cover" />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 md:col-span-4">
            <div>
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                Status
              </h2>
              <p className="mt-2 text-sm font-medium text-[var(--text)]">{project.status}</p>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                Stack &amp; Focus
              </h2>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              {hasGithub ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
                >
                  <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  View Repository
                </a>
              ) : githubProfile ? (
                <a
                  href={githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Browse GitHub Profile
                </a>
              ) : null}

              {hasDemo ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Live Demo
                </a>
              ) : null}
            </div>

            {project.isConceptual ? (
              <p className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-3 text-xs leading-relaxed text-[var(--muted)]">
                Proposed conceptual architecture — presented strictly as a concept rather than a deployed platform.
              </p>
            ) : null}
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        <nav aria-label="Project navigation" className="mt-8 grid gap-4 sm:grid-cols-2">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--muted)] uppercase">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Previous
              </span>
              <p className="mt-1 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent-2)]">
                {prevProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.id}`}
              className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-right transition-colors hover:border-[var(--border-strong)]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--muted)] uppercase">
                Next
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <p className="mt-1 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent-2)]">
                {nextProject.title}
              </p>
            </Link>
          ) : null}
        </nav>
      </main>
    </div>
  );
}
