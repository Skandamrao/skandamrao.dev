"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";
import { AbbLogo } from "./AbbLogo";
import { SectionHeading } from "./SectionHeading";

const LOGO_ASSETS: Record<
  string,
  { src: string; alt: string; imgClass: string }
> = {
  "skillbit-technologies": {
    src: "/images/skillbit-logo.png",
    alt: "Skillbit Technologies",
    imgClass: "max-h-12 w-auto max-w-full",
  },
  "snestron-systems": {
    src: "/images/snestron-logo.png",
    alt: "Snestron Systems Private Limited",
    imgClass: "max-h-13 w-auto max-w-full",
  },
  "prodigy-infotech": {
    src: "/images/prodigy-logo.png",
    alt: "Prodigy InfoTech",
    imgClass: "max-h-14 w-auto max-w-full",
  },
  "runshaw-technologies": {
    src: "/images/runshaw-logo.png",
    alt: "RunShaw Technologies Pvt. Ltd.",
    imgClass: "max-h-10 w-full object-contain",
  },
};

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
            const logoAsset = LOGO_ASSETS[item.id];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="grid gap-5 py-8 md:grid-cols-12 md:items-start md:gap-8"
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

                  {/* Consistent crisp logo plate for clear figure-ground contrast */}
                  <div className="mt-3 flex h-[72px] w-full max-w-[216px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 shadow-xs">
                    {item.id === "abb" ? (
                      <AbbLogo className="h-8 w-auto" />
                    ) : logoAsset ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={logoAsset.src}
                        alt={logoAsset.alt}
                        className={`logo-adaptive object-contain ${logoAsset.imgClass}`}
                      />
                    ) : (
                      <span className="text-center text-xs font-semibold text-[var(--text)]">
                        {item.organization}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs font-medium text-[var(--muted)]">
                    {item.organization}
                  </p>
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
