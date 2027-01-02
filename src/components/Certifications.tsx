"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  const { certifications, achievements } = portfolioConfig;

  return (
    <section id="certifications" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 / Recognition & Credentials"
          title="Achievements & certifications"
          description="Competition honors, departmental recognition, and verified certifications spanning AI fluency, agentic workflows, and software development."
        />

        {/* Achievements Ledger */}
        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {achievements.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.28, delay: index * 0.03 }}
              className="grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <div className="md:col-span-4">
                <h3 className="text-sm font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                  {item.event}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
                {item.projectSlug ? (
                  <Link
                    href={`/projects/${item.projectSlug}`}
                    className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent-2)] transition-opacity hover:opacity-80"
                  >
                    Read case study
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
              <div className="md:col-span-1 md:text-right">
                {item.highlight ? (
                  <span className="font-mono text-[10px] font-medium tracking-wider text-[var(--accent-2)] uppercase">
                    {item.highlight}
                  </span>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="mt-12">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
            Certifications
          </h3>
          <div className="mt-4 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] gap-px sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col bg-[var(--surface)] p-5"
              >
                <h4 className="text-sm font-semibold text-[var(--text)]">
                  {cert.title}
                </h4>
                <p className="mt-1 font-mono text-[11px] text-[var(--accent-2)]">
                  {cert.issuer}
                </p>
                {cert.credentialNote ? (
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--muted)]">
                    {cert.credentialNote}
                  </p>
                ) : null}
                {cert.fileUrl ? (
                  <div className="mt-4 flex gap-3 border-t border-[var(--border)] pt-3 text-xs font-medium">
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent-2)]"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      View
                    </a>
                    <a
                      href={cert.fileUrl}
                      download
                      className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--text)]"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      Download
                    </a>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
