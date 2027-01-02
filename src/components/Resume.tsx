"use client";

import { Check, Copy, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { buildGmailComposeHref, buildMailtoHref } from "@/lib/validation";
import { SectionHeading } from "./SectionHeading";

const RESUME_REQUEST_VALUES = {
  subject: "Resume Request — Skanda M Rao",
  message:
    "Hi Skanda,\n\nI came across your portfolio and would appreciate a copy of your latest resume.\n\nBest regards,",
};

export function Resume() {
  const { socials } = portfolioConfig;
  const [copied, setCopied] = useState(false);

  const gmailHref = buildGmailComposeHref(socials.email, RESUME_REQUEST_VALUES);
  const mailtoHref = buildMailtoHref(socials.email, RESUME_REQUEST_VALUES);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section id="resume" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 / Curriculum Vitae"
          title="Resume"
        />

        <div className="mt-8 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--accent-2)]">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight text-[var(--text)]">
                  Available on request
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                  To keep personal contact details private, my resume PDF isn&apos;t hosted
                  for public download. Send a quick email and I&apos;ll share the latest copy directly.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Request via Gmail
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-2.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-2)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
            <span className="font-mono">{socials.email}</span>
            <a
              href={mailtoHref}
              className="underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
            >
              Or open default mail app
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
