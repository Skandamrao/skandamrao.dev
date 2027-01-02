"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CreditCard, Mail } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { buildGmailComposeHref, isPlaceholderValue } from "@/lib/validation";
import { AbbLogo } from "./AbbLogo";
import { LocalTime } from "./LocalTime";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface HeroProps {
  hasResume?: boolean;
}

export function Hero({ hasResume = false }: HeroProps) {
  const { hero, socials, location, brand } = portfolioConfig;

  const emailPlaceholder = isPlaceholderValue(socials.email);
  const githubPlaceholder = isPlaceholderValue(socials.github);
  const linkedinPlaceholder = isPlaceholderValue(socials.linkedin);

  return (
    <section id="home" className="pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium tracking-wider text-[var(--muted)] uppercase"
            >
              <span>{location}</span>
              <span aria-hidden="true">·</span>
              <LocalTime />
              <span aria-hidden="true">·</span>
              <span>B.E. CSE (AI &amp; ML), &apos;27</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-[var(--text)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              {brand.fullName}
              <span className="mt-1.5 block text-[var(--muted)]">
                AI systems, analytics &amp; software.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-[17px]"
            >
              {hero.description}
            </motion.p>

            {/* Restrained Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
              >
                View Selected Work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-2)]"
              >
                Get in touch
              </a>

              <a
                href="#business-card"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                Digital Card
              </a>

              <a
                href="#resume"
                aria-label={hasResume ? "Resume" : "Request Resume"}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Request Resume
              </a>
            </motion.div>

            {/* Inline social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[var(--muted)]"
            >
              {!githubPlaceholder ? (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              ) : null}
              {!linkedinPlaceholder ? (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
              ) : null}
              {!emailPlaceholder ? (
                <a
                  href={buildGmailComposeHref(socials.email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {socials.email}
                </a>
              ) : null}
            </motion.div>
          </div>

          {/* Right Architectural Profile / Index Card */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-4"
          >
            <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              {hero.profileImage ? (
                <div className="aspect-square w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hero.profileImage}
                    alt={`Portrait of ${brand.fullName}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : null}

              <dl className="divide-y divide-[var(--border)] text-sm">
                <div className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                    Current
                  </dt>
                  <dd className="flex flex-col items-end gap-1 text-right font-medium text-[var(--text)]">
                    <span>BI &amp; Data Analytics Intern</span>
                    <AbbLogo className="h-3.5 w-auto" />
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <dt className="shrink-0 font-mono text-[11px] text-[var(--muted)] uppercase">
                    Education
                  </dt>
                  <dd className="text-right leading-snug text-[var(--text)]">
                    Maharaja Institute of Technology Mysore
                    <span className="mt-0.5 block font-mono text-xs text-[var(--muted)]">
                      2023–2027
                    </span>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                    Focus
                  </dt>
                  <dd className="text-right text-[var(--text)]">
                    GenAI, Agents, RAG, Full-Stack
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                    Honors
                  </dt>
                  <dd className="text-right text-[var(--text)]">
                    1st Innovotsava · 3rd BITS Hyd.
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                    Outreach
                  </dt>
                  <dd className="text-right text-[var(--text)]">
                    2,250+ students in workshops
                  </dd>
                </div>
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
