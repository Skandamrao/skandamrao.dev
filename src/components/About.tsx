"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { about } = portfolioConfig;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="01 / About"
              title="Background & approach"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35 }}
            className="space-y-10 lg:col-span-8"
          >
            <p className="text-base leading-relaxed text-[var(--text)] sm:text-[17px]">
              {about.whoIAm}
            </p>

            <div className="grid gap-8 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                  What I work on
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {about.whatIDo.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                    Education
                  </h3>
                  <p className="mt-3 text-sm font-semibold text-[var(--text)]">
                    {about.education.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">
                    {about.education.specialization}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text)]">
                    {about.education.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                    {about.education.expectedGraduation}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                    Perspective
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {about.whatDrivesMe}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
