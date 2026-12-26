"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const SNAPSHOT_STATS = [
  {
    value: "05",
    label: "Internships",
    detail: "ABB, Skillbit, Snestron, Prodigy & RunShaw",
  },
  {
    value: "04",
    label: "Flagship 2026 Builds",
    detail: "Full-stack GenAI & agentic platforms",
  },
  {
    value: "2,250+",
    label: "Students Reached",
    detail: "Hands-on AI & Git workshops",
  },
  {
    value: "03",
    label: "Competition Podiums",
    detail: "Innovotsava '26 · BITS Hyd. · SPARKVERSE+",
  },
];

const PRINCIPLES = [
  {
    key: "Engineering",
    text: "Clean architecture, reproducible workflows, and systems that work outside demos.",
  },
  {
    key: "Design",
    text: "Restrained interfaces and clear data storytelling shaped through UX/UI practice.",
  },
  {
    key: "Leadership",
    text: "Learning in public through workshops, editorial teams, and collaborative events.",
  },
];

export function About() {
  const { about } = portfolioConfig;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Intro */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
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
            className="lg:col-span-8"
          >
            <p className="text-xl font-medium leading-snug tracking-[-0.025em] text-[var(--text)] sm:text-2xl">
              Turning curiosity in artificial intelligence into practical software,
              clear analytics, and experiences built for real people.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
              {about.whoIAm}
            </p>
          </motion.div>
        </div>

        {/* Verified Snapshot Matrix */}
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="mt-10 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] gap-px sm:grid-cols-2 lg:grid-cols-4"
        >
          {SNAPSHOT_STATS.map((stat) => (
            <div key={stat.label} className="bg-[var(--surface)] p-5 sm:p-6">
              <dd className="font-mono text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-2 text-xs font-semibold text-[var(--text)]">
                {stat.label}
              </dt>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </motion.dl>

        {/* Bottom 3-Column Monograph */}
        <div className="mt-6 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] gap-px lg:grid-cols-12">
          {/* Column 1 — What I Build */}
          <motion.article
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32 }}
            className="bg-[var(--surface)] p-6 sm:p-7 lg:col-span-5"
          >
            <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
              What I work on
            </h3>
            <ol className="mt-4 divide-y divide-[var(--border)]">
              {about.whatIDo.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[var(--text)]/90 first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[11px] text-[var(--accent-2)]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </motion.article>

          {/* Column 2 — How I Work */}
          <motion.article
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32, delay: 0.05 }}
            className="bg-[var(--surface)] p-6 sm:p-7 lg:col-span-4"
          >
            <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
              How I approach work
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {about.whatDrivesMe}
            </p>

            <div className="mt-5 space-y-3 border-t border-[var(--border)] pt-4">
              {PRINCIPLES.map((p) => (
                <div key={p.key}>
                  <p className="font-mono text-[11px] font-semibold text-[var(--text)] uppercase tracking-wider">
                    {p.key}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Column 3 — Education */}
          <motion.article
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.32, delay: 0.1 }}
            className="flex flex-col justify-between bg-[var(--surface)] p-6 sm:p-7 lg:col-span-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                  Education
                </h3>
                <GraduationCap
                  className="h-4 w-4 text-[var(--accent-2)]"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-4 inline-block rounded border border-[var(--accent-2)]/35 bg-[var(--accent-2-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-2)]">
                2023 – 2027
              </p>

              <p className="mt-3 text-sm font-semibold leading-snug text-[var(--text)]">
                {about.education.degree}
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                {about.education.specialization}
              </p>
              <p className="mt-4 text-sm font-medium text-[var(--text)]">
                {about.education.institution}
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                {about.education.location}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
                {about.education.academicDetails}
              </p>
            </div>

            <a
              href="#experience"
              className="mt-6 inline-flex items-center gap-1 border-t border-[var(--border)] pt-4 font-mono text-[11px] font-medium text-[var(--text)] transition-colors hover:text-[var(--accent-2)]"
            >
              See experience
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
