"use client";

import { ArrowUpRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { isPlaceholderValue } from "@/lib/validation";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

function extractUsername(githubUrl: string): string | null {
  try {
    const u = new URL(githubUrl);
    const seg = u.pathname.replace(/^\/+/, "").split("/")[0];
    return seg || null;
  } catch {
    return null;
  }
}

export function GitHubRepos() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loaded, setLoaded] = useState(false);

  const githubUrl = portfolioConfig.socials.github;
  const username = !isPlaceholderValue(githubUrl) ? extractUsername(githubUrl) : null;

  useEffect(() => {
    if (!username) return;
    let active = true;

    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`,
      { headers: { Accept: "application/vnd.github+json" } }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Repo[] | null) => {
        if (!active || !Array.isArray(data)) return;
        const own = data.filter((r) => !r.fork).slice(0, 6);
        setRepos(own);
        setLoaded(true);
      })
      .catch(() => {
        // Silent graceful fallback if offline or rate-limited
      });

    return () => {
      active = false;
    };
  }, [username]);

  if (!loaded || repos.length === 0) return null;

  return (
    <div className="mt-14 border-t border-[var(--border)] pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
            Live from GitHub
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Recently updated public repositories from @{username}.
          </p>
        </div>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text)] hover:text-[var(--accent-2)]"
        >
          View all
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-5 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] gap-px sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between bg-[var(--surface)] p-5 transition-colors hover:bg-[var(--surface-2)]/60"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="truncate font-mono text-xs font-semibold text-[var(--text)] group-hover:text-[var(--accent-2)]">
                  {repo.name}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
              {repo.description ? (
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                  {repo.description}
                </p>
              ) : null}
            </div>

            <div className="mt-4 flex items-center gap-3 font-mono text-[10px] text-[var(--muted)]">
              {repo.language ? <span>{repo.language}</span> : null}
              {repo.stargazers_count > 0 ? (
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3" aria-hidden="true" />
                  {repo.stargazers_count}
                </span>
              ) : null}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
