import type { SVGProps } from "react";

/**
 * Clean geometric ABB wordmark SVG (official red #FF000F).
 * Generous viewBox prevents font-width clipping across Windows/macOS/Linux.
 */
export function AbbLogo({ className = "h-3.5 w-auto", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 126 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ABB"
      className={className}
      {...props}
    >
      <text
        x="63"
        y="33"
        textAnchor="middle"
        fill="#FF000F"
        fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif"
        fontSize="40"
        fontWeight="900"
        letterSpacing="-1"
      >
        ABB
      </text>
    </svg>
  );
}
