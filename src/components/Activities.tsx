"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import { EditorialShowcase } from "./EditorialShowcase";
import { SectionHeading } from "./SectionHeading";

export function Activities() {
  return (
    <section id="activities" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Leadership & Speaking"
          title="Beyond the classroom"
          description="Coordinating technical initiatives, serving on the departmental magazine editorial board, speaking at student workshops, and contributing to open source."
        />

        <div className="mt-10 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] gap-px lg:grid-cols-2">
          {portfolioConfig.activities.map((activity, index) => (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col bg-[var(--surface)] p-6 sm:p-8"
            >
              <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                {activity.role}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text)]">
                {activity.organization}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                {activity.affiliation}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {activity.description}
              </p>

              <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--text)]">
                {activity.initiatives.map((initiative) => (
                  <li key={initiative} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-2)]"
                      aria-hidden="true"
                    />
                    <span>{initiative}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <EditorialShowcase />
      </div>
    </section>
  );
}
