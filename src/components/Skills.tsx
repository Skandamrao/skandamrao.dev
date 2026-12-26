"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Capabilities"
          title="Technical stack & strengths"
          description="Languages, AI/ML frameworks, BI analytics tools, cloud platforms, and leadership skills applied across internships, hackathons, and workshops."
        />

        <div className="mt-10 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] gap-px sm:grid-cols-2">
          {portfolioConfig.skills.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="bg-[var(--surface)] p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base font-semibold tracking-tight text-[var(--text)]">
                  {category.title}
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--muted)]">
                {category.description}
              </p>

              <ul
                className="mt-5 flex flex-wrap gap-1.5"
                aria-label={category.title}
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--text)]"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
