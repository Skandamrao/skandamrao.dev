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
    imgClass: "max-h-11 w-auto max-w-[90%]",
  },
  "snestron-systems": {
    src: "/images/snestron-logo.png",
    alt: "Snestron Systems Private Limited",
    imgClass: "max-h-12 w-auto max-w-[85%]",
  },
  "prodigy-infotech": {
    src: "/images/prodigy-logo.png",
    alt: "Prodigy InfoTech",
    imgClass: "max-h-14 w-auto max-w-[75%]",
  },
  "runshaw-technologies": {
    src: "/images/runshaw-logo.png",
    alt: "RunShaw Technologies Pvt. Ltd.",
    imgClass: "max-h-8 w-full max-w-[92%]",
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
                className="group grid gap-5 py-8 transition-colors md:grid-cols-12 md:items-start md:gap-8"
              >
                <div className="md:col-span-3">
                  <div className="flex items-center justify-between gap-2 max-w-[228px]">
                    <p className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--muted)]">
                      {isCurrent ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                          aria-label="Current role"
                        />
                      ) : null}
                      {item.period}
                    </p>
                    <span className="font-mono text-[10px] text-[var(--muted)]/60">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Signature architectural logo plate (matches Digital Card finish) */}
                  <div className="relative mt-3 flex h-[84px] w-full max-w-[228px] items-center justify-center overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[var(--accent-2)]/45 group-hover:bg-[var(--surface-2)]/80">
                    {/* Subtle micro-dot surface texture */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.14]"
                      style={{
                        backgroundImage:
                          "radial-gradient(var(--text) 0.55px, transparent 0.55px)",
                        backgroundSize: "12px 12px",
                      }}
                    />

                    {/* Inner letterpress hairline frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[5px] rounded-lg border border-[var(--border)]"
                    />

                    {/* Precision corner registration ticks (light up cobalt on hover) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 rounded-tl-xl border-t border-l border-transparent transition-colors duration-300 group-hover:border-[var(--accent-2)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 rounded-br-xl border-r border-b border-transparent transition-colors duration-300 group-hover:border-[var(--accent-2)]"
                    />

                    {/* Subtle active corner dot for current internship */}
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-3 inline-flex items-center gap-1 font-mono text-[8px] font-medium tracking-[0.14em] text-emerald-500 uppercase"
                      >
                        <span className="h-1 w-1 rounded-full bg-emerald-500" />
                        Live
                      </span>
                    ) : null}

                    {/* Bottom hover accent rail */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[var(--accent-2)] transition-transform duration-300 group-hover:scale-x-100"
                    />

                    {/* Centered Logo */}
                    <div className="relative z-10 flex h-full w-full items-center justify-center">
                      {item.id === "abb" ? (
                        <AbbLogo className="h-8 w-auto transition-transform duration-300 group-hover:scale-[1.03]" />
                      ) : logoAsset ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={logoAsset.src}
                          alt={logoAsset.alt}
                          className={`logo-adaptive object-contain transition-transform duration-300 group-hover:scale-[1.03] ${logoAsset.imgClass}`}
                        />
                      ) : (
                        <span className="text-center text-xs font-semibold text-[var(--text)]">
                          {item.organization}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--text)]">
                    {item.organization}
                  </p>
                </div>

                <div className="md:col-span-9 md:pt-7">
                  <h3 className="text-base font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent-2)] sm:text-lg">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  {item.highlights.length > 0 ? (
                    <ul className="mt-3.5 space-y-1.5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[var(--text)]/90"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--muted)] transition-colors group-hover:bg-[var(--accent-2)]"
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
