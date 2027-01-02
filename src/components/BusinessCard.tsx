"use client";

import { motion } from "framer-motion";
import {
  Check,
  Download,
  Link2,
  Loader2,
  RotateCw,
  Wallet,
} from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useState, type PointerEvent } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { AbbLogo } from "./AbbLogo";
import { BrandLogo } from "./BrandLogo";
import { SectionHeading } from "./SectionHeading";

interface BusinessCardProps {
  vcardData: string;
}

export function BusinessCard({ vcardData }: BusinessCardProps) {
  const { brand, socials, location } = portfolioConfig;
  const [flipped, setFlipped] = useState(false);
  const [qrUrl, setQrUrl] = useState<string>("");
  const [walletLoading, setWalletLoading] = useState(false);
  const [walletNotice, setWalletNotice] = useState<string>("");
  const [savedVcard, setSavedVcard] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; lx: number; ly: number }>({
    rx: 0,
    ry: 0,
    lx: 82,
    ly: 18,
  });

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(vcardData, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 280,
      color: {
        dark: "#09090B",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (active) setQrUrl(url);
      })
      .catch(() => {
        // Silent fallback if canvas/QR generation fails
      });
    return () => {
      active = false;
    };
  }, [vcardData]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      lx: px * 100,
      ly: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, lx: 82, ly: 18 });
  };

  const handleAddToWallet = async () => {
    setWalletNotice("");
    setWalletLoading(true);
    try {
      const res = await fetch("/api/wallet");
      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        saveUrl?: string;
        error?: string;
      };

      if (res.ok && data.ok && data.saveUrl) {
        window.open(data.saveUrl, "_blank", "noopener,noreferrer");
        return;
      }

      setWalletNotice(
        data.error ||
          "Google Wallet passes aren't enabled on this deployment yet. Save the contact card (.vcf) or scan the QR code to add me immediately."
      );
    } catch {
      setWalletNotice(
        "Could not reach the Google Wallet endpoint. Please use Save to Contacts (.vcf) instead."
      );
    } finally {
      setWalletLoading(false);
    }
  };

  const handleCopyCardLink = async () => {
    try {
      const url = `${window.location.origin}/#business-card`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <section id="business-card" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy & Actions */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Digital Business Card"
              title="Take my card with you"
              description="An interactive two-sided contact card. Click to flip for a scannable vCard QR code, download directly to your phone contacts, or save it to Google Wallet."
            />

            {/* Primary Save Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleAddToWallet}
                disabled={walletLoading}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--cta-bg)] px-4 py-2.5 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85 disabled:opacity-60"
              >
                {walletLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                Add to Google Wallet
              </button>

              <a
                href="/api/vcard"
                download="Skanda_M_Rao.vcf"
                onClick={() => {
                  setSavedVcard(true);
                  window.setTimeout(() => setSavedVcard(false), 2400);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-2)]"
              >
                {savedVcard ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {savedVcard ? "Saved (.vcf)" : "Save Contact (.vcf)"}
              </a>
            </div>

            {/* Secondary Utility Actions */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--muted)]">
              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                {flipped ? "Show front side" : "Flip for QR code"}
              </button>

              <button
                type="button"
                onClick={handleCopyCardLink}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                {copiedLink ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copiedLink ? "Card link copied" : "Copy card link"}
              </button>
            </div>

            {/* Card Spec Metadata */}
            <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-5 font-mono text-[10px] text-[var(--muted)]">
              <div>
                <dt className="uppercase">Format</dt>
                <dd className="mt-0.5 text-[var(--text)]">vCard 3.0 / Pass</dd>
              </div>
              <div>
                <dt className="uppercase">Works on</dt>
                <dd className="mt-0.5 text-[var(--text)]">iOS · Android</dd>
              </div>
              <div>
                <dt className="uppercase">Pass ID</dt>
                <dd className="mt-0.5 text-[var(--text)]">SKMR-2026</dd>
              </div>
            </dl>

            {walletNotice ? (
              <p
                role="status"
                className="mt-4 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-3.5 text-xs leading-relaxed text-[var(--muted)]"
              >
                {walletNotice}
              </p>
            ) : null}
          </div>

          {/* Right Interactive 3D Physical Card */}
          <div className="lg:col-span-7">
            <div
              className="mx-auto w-full max-w-[500px]"
              style={{ perspective: "1400px" }}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <motion.div
                animate={{
                  rotateX: flipped ? 0 : tilt.rx,
                  rotateY: flipped ? 0 : tilt.ry,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 24, mass: 0.6 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.button
                  type="button"
                  onClick={() => setFlipped((prev) => !prev)}
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  aria-label={
                    flipped
                      ? "Digital business card back showing QR code. Click to flip to front."
                      : "Digital business card front. Click to flip for QR code."
                  }
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative block aspect-[1.62/1] w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[var(--accent-2)]"
                >
                  {/* ========== FRONT ========== */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.16] bg-[#0c0c0f] p-6 text-[#f4f4f5] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] sm:p-7"
                  >
                    {/* Matte micro-dot paper/aluminum texture */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.18]"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(255,255,255,0.22) 0.65px, transparent 0.65px)",
                        backgroundSize: "14px 14px",
                      }}
                    />

                    {/* Subtle directional light sheen reacting to cursor */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(380px circle at ${tilt.lx}% ${tilt.ly}%, rgba(255,255,255,0.09), transparent 55%)`,
                      }}
                    />

                    {/* Inner letterpress hairline frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[10px] rounded-xl border border-white/[0.06]"
                    />

                    {/* Top Rail */}
                    <div className="relative flex items-center justify-between gap-4 px-1">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] p-1.5">
                          <BrandLogo variant="mark" forceDark className="h-full w-auto" />
                        </span>
                        <div className="hidden font-mono text-[9px] leading-tight tracking-[0.16em] text-[#71717a] uppercase sm:block">
                          <p>Digital Card</p>
                          <p className="text-[#a1a1aa]">No. 001 / 2026</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] tracking-wider text-[#a1a1aa] uppercase">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          Current
                        </span>
                        <AbbLogo className="h-3.5 w-auto sm:h-4" />
                      </div>
                    </div>

                    {/* Center Identity */}
                    <div className="relative px-1">
                      <p className="text-[1.45rem] font-semibold tracking-[-0.035em] text-white sm:text-[1.75rem] sm:leading-tight">
                        {brand.fullName}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#d4d4d8] sm:text-[13px]">
                        Business Intelligence &amp; Data Analytics Intern
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#a1a1aa]">
                        B.E. CSE (AI &amp; ML) · Maharaja Institute of Technology Mysore (&apos;27)
                      </p>

                      {/* Verified micro highlights */}
                      <div className="mt-3 hidden flex-wrap items-center gap-1.5 font-mono text-[9px] text-[#a1a1aa] sm:flex">
                        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[#e4e4e7]">
                          1st · Innovotsava &apos;26
                        </span>
                        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[#e4e4e7]">
                          3rd · BITS Pilani Hyd.
                        </span>
                        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5">
                          GenAI &amp; Agentic AI
                        </span>
                      </div>
                    </div>

                    {/* Bottom Contact Rail */}
                    <div className="relative flex items-end justify-between gap-4 border-t border-white/10 px-1 pt-3 font-mono text-[10px]">
                      <div className="space-y-0.5">
                        <p className="text-[#f4f4f5]">{socials.email}</p>
                        {socials.phone ? (
                          <p className="text-[#a1a1aa]">{socials.phone}</p>
                        ) : (
                          <p className="text-[#a1a1aa]">github.com/Skandamrao</p>
                        )}
                      </div>
                      <div className="text-right leading-tight">
                        <p className="text-[#d4d4d8] uppercase tracking-wider">
                          {location.split(",")[0]}, IN
                        </p>
                        <p className="mt-0.5 text-[9px] text-[#71717a] uppercase tracking-[0.14em]">
                          Tap to flip →
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ========== BACK ========== */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 flex items-center justify-between gap-5 overflow-hidden rounded-2xl border border-white/[0.16] bg-[#101014] p-6 text-[#f4f4f5] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] sm:gap-6 sm:p-7"
                  >
                    {/* Inner letterpress hairline frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[10px] rounded-xl border border-white/[0.06]"
                    />

                    {/* Subtle dot texture */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.14]"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(255,255,255,0.22) 0.65px, transparent 0.65px)",
                        backgroundSize: "14px 14px",
                      }}
                    />

                    <div className="relative flex h-full min-w-0 flex-col justify-between px-1 py-1">
                      <div>
                        <p className="font-mono text-[9px] font-medium tracking-[0.18em] text-[#71717a] uppercase">
                          Scan · Connect · Save
                        </p>
                        <p className="mt-1.5 text-lg font-semibold tracking-[-0.025em] text-white">
                          {brand.fullName}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#a1a1aa]">
                          AI / ML · Data Analytics · Full-Stack
                        </p>
                      </div>

                      <div className="space-y-1 font-mono text-[10px] text-[#d4d4d8]">
                        <p className="truncate">github.com/Skandamrao</p>
                        <p className="truncate">linkedin.com/in/skandamrao</p>
                        <p className="truncate text-[#a1a1aa]">{socials.email}</p>
                      </div>

                      <div className="space-y-1">
                        <p className="hidden font-mono text-[9px] text-[#71717a] sm:block">
                          Python · FastAPI · Gemini AI · Power BI · React
                        </p>
                        <p className="font-mono text-[9px] tracking-[0.12em] text-[#60a5fa] uppercase">
                          ← Tap to return
                        </p>
                      </div>
                    </div>

                    {/* Precision Corner-Bracketed QR Code */}
                    <div className="relative shrink-0 p-2.5">
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-0 h-3 w-3 rounded-tl border-t border-l border-white/35"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-0 right-0 h-3 w-3 rounded-tr border-t border-r border-white/35"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-3 w-3 rounded-bl border-b border-l border-white/35"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-0 bottom-0 h-3 w-3 rounded-br border-r border-b border-white/35"
                      />

                      <div className="overflow-hidden rounded-lg bg-white p-2 shadow-sm">
                        {qrUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={qrUrl}
                            alt={`QR code contact card for ${brand.fullName}`}
                            className="h-28 w-28 sm:h-36 sm:w-36"
                          />
                        ) : (
                          <div className="h-28 w-28 animate-pulse bg-zinc-200 sm:h-36 sm:w-36" />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
