"use client";

import { motion } from "framer-motion";

const NOW_ITEMS = [
  {
    label: "Working",
    value: "Business Intelligence & Data Analytics Intern at ABB — dashboards, KPI reporting, and data-driven insights.",
  },
  {
    label: "Building",
    value: "Agentic AI workflows, RAG pipelines, and full-stack tools combining FastAPI, Gemini AI, and React/Next.js.",
  },
  {
    label: "Exploring",
    value: "Multi-agent orchestration (Google ADK), evaluation harnesses for LLMs, and clean interface engineering.",
  },
];

export function NowSection() {
  return (
    <section id="now" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
            Now
          </p>
          <p className="font-mono text-[11px] text-[var(--muted)]">
            Updated December 2026
          </p>
        </div>

        <div className="mt-4 grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] gap-px md:grid-cols-3">
          {NOW_ITEMS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className="bg-[var(--surface)] p-5"
            >
              <p className="font-mono text-[10px] font-medium tracking-wider text-[var(--accent-2)] uppercase">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
