"use client";

import { Download, ExternalLink, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface ResumeProps {
  hasResume: boolean;
}

export function Resume({ hasResume }: ResumeProps) {
  const { resume } = portfolioConfig;
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 / Curriculum Vitae"
          title="Resume"
        />

        <div className="mt-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
          {hasResume ? (
            <>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-[var(--text)]">
                    {portfolioConfig.brand.fullName} — Resume
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
                    {resume.fileName}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={resume.publicPath}
                    download={resume.fileName}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cta-bg)] px-4 py-2 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download PDF
                  </a>
                  <a
                    href={resume.publicPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-2)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Open
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowPreview((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--text)]"
                  >
                    {showPreview ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Hide Preview
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Preview
                      </>
                    )}
                  </button>
                </div>
              </div>

              {showPreview ? (
                <div className="mt-6 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)]">
                  <iframe
                    src={`${resume.publicPath}#view=FitH`}
                    title={`${portfolioConfig.brand.fullName} Resume PDF Preview`}
                    className="h-[640px] w-full"
                  />
                </div>
              ) : null}
            </>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--muted)]">
                Place your PDF at{" "}
                <code className="rounded bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-xs text-[var(--text)]">
                  public/{resume.fileName}
                </code>{" "}
                to automatically enable download and inline preview controls.
              </p>
              <span className="shrink-0 font-mono text-[11px] text-[var(--muted)] uppercase">
                Pending file
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
