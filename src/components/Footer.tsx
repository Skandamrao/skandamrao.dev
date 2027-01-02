"use client";

import { useSyncExternalStore } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { buildGmailComposeHref, isPlaceholderValue } from "@/lib/validation";
import { BrandLogo } from "./BrandLogo";
import { LocalTime } from "./LocalTime";

const emptySubscribe = () => () => {};

export function Footer() {
  const { brand, socials } = portfolioConfig;
  const year = useSyncExternalStore(
    emptySubscribe,
    () => String(new Date().getFullYear()),
    () => "2026"
  );

  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a href="#home" aria-label={brand.fullName} className="inline-block transition-opacity hover:opacity-85">
            <BrandLogo variant="wordmark" className="h-9 w-auto" />
          </a>
          <p className="mt-2 text-xs text-[var(--muted)]">
            {brand.footerTagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--muted)]">
          <a href="#about" className="transition-colors hover:text-[var(--text)]">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-[var(--text)]">
            Work
          </a>
          <a href="#gallery" className="transition-colors hover:text-[var(--text)]">
            Gallery
          </a>
          <a href="#business-card" className="transition-colors hover:text-[var(--text)]">
            Card
          </a>
          <span className="hidden h-3 w-px bg-[var(--border-strong)] sm:inline-block" aria-hidden="true" />
          <LocalTime prefix="Mysuru · " />
          {!isPlaceholderValue(socials.github) ? (
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text)]"
            >
              GitHub
            </a>
          ) : null}
          {!isPlaceholderValue(socials.linkedin) ? (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text)]"
            >
              LinkedIn
            </a>
          ) : null}
          {!isPlaceholderValue(socials.email) ? (
            <a
              href={buildGmailComposeHref(socials.email)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text)]"
            >
              Email
            </a>
          ) : null}
          <span suppressHydrationWarning>© {year}</span>
        </div>
      </div>
    </footer>
  );
}
