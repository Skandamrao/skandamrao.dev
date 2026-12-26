"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import { AbbLogo } from "./AbbLogo";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Experience"
          title="Internships & roles"
          description="Practical experience across business intelligence, artificial intelligence, UX/UI design, generative AI, and mobile development."
        />

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {portfolioConfig.experience.map((item, index) => {
            const isCurrent = item.period.toLowerCase().includes("present");
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="grid gap-4 py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
                    {isCurrent ? (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                        aria-label="Current role"
                      />
                    ) : null}
                    {item.period}
                  </p>
                  {item.id === "abb" ? (
                    <div className="mt-2">
                      <AbbLogo className="h-4 w-auto" />
                    </div>
                  ) : (
                    <p className="mt-1 text-xs text-[var(--muted)]/80">
                      {item.organization}
                    </p>
                  )}
                </div>

                <div className="md:col-span-9">
                  <h3 className="text-base font-semibold tracking-tight text-[var(--text)] sm:text-lg">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  {item.highlights.length > 0 ? (
                    <ul className="mt-3 space-y-1.5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[var(--text)]/90"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
