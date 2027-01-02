import { portfolioConfig } from "@/data/portfolio";

interface BrandLogoProps {
  /** "mark" = compact hexagonal icon; "wordmark" = icon + SKMR / SKANDA M RAO lockup */
  variant?: "mark" | "wordmark";
  /** Force the dark-surface (white + blue) version on always-dark cards/surfaces */
  forceDark?: boolean;
  className?: string;
}

/**
 * Theme-adaptive SKMR brand logo rendered via pure CSS data-theme visibility rules
 * so there is zero flash or hydration mismatch between dark and light themes.
 */
export function BrandLogo({
  variant = "mark",
  forceDark = false,
  className = "h-7 w-auto",
}: BrandLogoProps) {
  const { brand } = portfolioConfig;
  const alt =
    variant === "wordmark"
      ? `${brand.monogram} — ${brand.fullName}`
      : `${brand.monogram} logo mark`;

  const darkSrc =
    variant === "wordmark"
      ? "/images/skmr-wordmark-dark.png"
      : "/images/skmr-mark-dark.png";
  const lightSrc =
    variant === "wordmark"
      ? "/images/skmr-wordmark-light.png"
      : "/images/skmr-mark-light.png";

  const dims =
    variant === "wordmark"
      ? { width: 436, height: 147 }
      : { width: 115, height: 141 };

  if (forceDark) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={darkSrc}
        alt={alt}
        width={dims.width}
        height={dims.height}
        className={`block shrink-0 select-none ${className}`}
      />
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={darkSrc}
        alt={alt}
        width={dims.width}
        height={dims.height}
        className={`brand-dark-only shrink-0 select-none ${className}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={lightSrc}
        alt=""
        aria-hidden="true"
        width={dims.width}
        height={dims.height}
        className={`brand-light-only shrink-0 select-none ${className}`}
      />
    </span>
  );
}
