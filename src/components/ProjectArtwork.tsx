import type { ProjectVisualVariant } from "@/types/portfolio";

interface ProjectArtworkProps {
  variant: ProjectVisualVariant;
  className?: string;
}

const labelMap: Record<ProjectVisualVariant, string> = {
  pragna: "EDTECH · GEMINI AI",
  cart: "AGENTIC AI · ADK",
  nammy: "TOURISM · MULTILINGUAL",
  logic: "CODE → FLOWCHART",
  traffic: "CV · GTSRB 97.1%",
  expense: "AGENT · FINANCE",
  sentiment: "NLP · BERT + TF-IDF",
  wine: "ML · CLASSIFICATION",
  fruit: "CNN · 100 CLASSES",
  gpt2: "NLP · GPT-2",
  diffusion: "DIFFUSION PIPELINE",
  gan: "IMAGE → IMAGE",
  food: "FLUTTER · MOBILE UI",
  supercar: "CONCEPT · FLUTTER",
  ocean: "CONCEPT · ANALYTICS",
  aoi: "CONCEPT · OPTICAL AI",
};

export function ProjectArtwork({ variant, className = "" }: ProjectArtworkProps) {
  const label = labelMap[variant];

  return (
    <div
      className={`relative overflow-hidden border-b border-[var(--border)] bg-[#0f0f12] select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 210"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle technical blueprint grid */}
        <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.75">
          <line x1="0" y1="52" x2="400" y2="52" />
          <line x1="0" y1="105" x2="400" y2="105" />
          <line x1="0" y1="158" x2="400" y2="158" />
          <line x1="80" y1="0" x2="80" y2="210" />
          <line x1="160" y1="0" x2="160" y2="210" />
          <line x1="240" y1="0" x2="240" y2="210" />
          <line x1="320" y1="0" x2="320" y2="210" />
        </g>

        {variant === "pragna" && (
          <g stroke="#E4E4E7" strokeWidth="1.25">
            <rect x="78" y="48" width="136" height="114" rx="6" fill="#18181B" />
            <line x1="94" y1="70" x2="168" y2="70" stroke="#60A5FA" strokeWidth="2" />
            <line x1="94" y1="90" x2="196" y2="90" strokeOpacity="0.35" />
            <line x1="94" y1="108" x2="180" y2="108" strokeOpacity="0.25" />
            <line x1="94" y1="126" x2="150" y2="126" strokeOpacity="0.25" />
            <circle cx="286" cy="105" r="30" fill="#18181B" strokeOpacity="0.8" />
            <path d="M273 105 L282 114 L300 94" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="214" y1="105" x2="256" y2="105" strokeDasharray="3 3" strokeOpacity="0.5" />
          </g>
        )}

        {variant === "cart" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="172" y="83" width="56" height="44" rx="6" fill="#18181B" stroke="#60A5FA" />
            <circle cx="200" cy="105" r="5" fill="#60A5FA" stroke="none" />
            {[
              [104, 62],
              [296, 62],
              [104, 148],
              [296, 148],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <line x1="200" y1="105" x2={cx} y2={cy} strokeOpacity="0.35" />
                <circle cx={cx} cy={cy} r="12" fill="#18181B" strokeOpacity="0.7" />
                <circle cx={cx} cy={cy} r="2.5" fill="#E4E4E7" stroke="none" />
              </g>
            ))}
          </g>
        )}

        {variant === "nammy" && (
          <g stroke="#E4E4E7" strokeWidth="1.25">
            <path d="M200 50 C176 50 158 68 158 92 C158 122 200 158 200 158 C200 158 242 122 242 92 C242 68 224 50 200 50 Z" fill="#18181B" stroke="#60A5FA" />
            <circle cx="200" cy="90" r="12" strokeOpacity="0.75" />
            <path d="M68 148 Q116 130 160 144" strokeOpacity="0.28" />
            <path d="M240 144 Q284 130 332 148" strokeOpacity="0.28" />
          </g>
        )}

        {variant === "logic" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="74" y="84" width="54" height="40" rx="5" fill="#18181B" />
            <rect x="173" y="50" width="54" height="38" rx="5" fill="#18181B" stroke="#60A5FA" />
            <rect x="173" y="120" width="54" height="38" rx="5" fill="#18181B" />
            <circle cx="304" cy="104" r="20" fill="#18181B" stroke="#60A5FA" />
            <path d="M128 98 H150 V69 H173" strokeOpacity="0.55" />
            <path d="M128 110 H150 V139 H173" strokeOpacity="0.55" />
            <path d="M227 69 H258 V98 H284" stroke="#60A5FA" strokeOpacity="0.8" />
            <path d="M227 139 H258 V110 H284" strokeOpacity="0.55" />
          </g>
        )}

        {variant === "traffic" && (
          <g stroke="#E4E4E7" strokeWidth="1.25">
            <polygon points="200,48 258,150 142,150" fill="#18181B" stroke="#60A5FA" strokeWidth="1.8" />
            <line x1="200" y1="84" x2="200" y2="118" stroke="#E4E4E7" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="200" cy="134" r="3" fill="#60A5FA" stroke="none" />
            <rect x="82" y="72" width="38" height="38" rx="4" strokeOpacity="0.28" strokeDasharray="3 3" />
            <rect x="280" y="102" width="42" height="42" rx="4" strokeOpacity="0.28" strokeDasharray="3 3" />
          </g>
        )}

        {variant === "expense" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="82" y="56" width="236" height="98" rx="6" fill="#18181B" strokeOpacity="0.7" />
            <line x1="102" y1="82" x2="178" y2="82" stroke="#60A5FA" strokeWidth="2" />
            <rect x="102" y="114" width="22" height="22" rx="2" fill="#27272A" stroke="none" />
            <rect x="136" y="102" width="22" height="34" rx="2" fill="#60A5FA" fillOpacity="0.85" stroke="none" />
            <rect x="170" y="92" width="22" height="44" rx="2" fill="#E4E4E7" fillOpacity="0.45" stroke="none" />
            <rect x="204" y="108" width="22" height="28" rx="2" fill="#60A5FA" fillOpacity="0.55" stroke="none" />
            <rect x="238" y="86" width="22" height="50" rx="2" fill="#E4E4E7" fillOpacity="0.8" stroke="none" />
            <rect x="272" y="98" width="22" height="38" rx="2" fill="#27272A" stroke="none" />
          </g>
        )}

        {variant === "sentiment" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="78" y="54" width="126" height="66" rx="6" fill="#18181B" />
            <line x1="94" y1="76" x2="180" y2="76" stroke="#60A5FA" strokeWidth="2" />
            <line x1="94" y1="94" x2="162" y2="94" strokeOpacity="0.35" />
            <path d="M126 120 L114 136 L142 120" fill="#18181B" stroke="#E4E4E7" />
            <path d="M234 128 L258 96 L282 110 L316 68" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="316" cy="68" r="3.5" fill="#60A5FA" stroke="none" />
            <line x1="230" y1="138" x2="322" y2="138" strokeOpacity="0.3" />
          </g>
        )}

        {variant === "wine" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <line x1="76" y1="148" x2="324" y2="148" strokeOpacity="0.35" />
            <line x1="76" y1="54" x2="76" y2="148" strokeOpacity="0.35" />
            <line x1="92" y1="136" x2="310" y2="62" stroke="#60A5FA" strokeDasharray="4 4" strokeWidth="1.5" />
            {[
              [106, 128, false],
              [132, 114, false],
              [154, 134, false],
              [184, 96, true],
              [216, 108, false],
              [238, 82, true],
              [274, 72, true],
              [296, 86, true],
            ].map(([cx, cy, hi], i) => (
              <circle
                key={i}
                cx={cx as number}
                cy={cy as number}
                r={hi ? 4.5 : 3.5}
                fill={hi ? "#60A5FA" : "#E4E4E7"}
                fillOpacity={hi ? 0.95 : 0.45}
                stroke="none"
              />
            ))}
          </g>
        )}

        {variant === "fruit" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="84" y="64" width="60" height="82" rx="6" fill="#18181B" strokeOpacity="0.6" />
            <rect x="170" y="54" width="60" height="102" rx="6" fill="#18181B" stroke="#60A5FA" strokeWidth="1.5" />
            <rect x="256" y="74" width="60" height="62" rx="6" fill="#18181B" strokeOpacity="0.6" />
            <line x1="144" y1="105" x2="170" y2="105" stroke="#60A5FA" strokeDasharray="3 3" />
            <line x1="230" y1="105" x2="256" y2="105" stroke="#60A5FA" strokeDasharray="3 3" />
            <circle cx="200" cy="105" r="14" stroke="#60A5FA" strokeWidth="1.5" />
            <circle cx="200" cy="105" r="4" fill="#60A5FA" stroke="none" />
          </g>
        )}

        {variant === "gpt2" && (
          <g>
            {[0, 1, 2, 3, 4].map((row) => (
              <rect
                key={row}
                x={76}
                y={58 + row * 22}
                width={row === 2 ? 228 : row === 4 ? 132 : 178 + (row % 2) * 30}
                height="7"
                rx="2"
                fill={row === 2 ? "#60A5FA" : "#E4E4E7"}
                fillOpacity={row === 2 ? 0.85 : 0.16 + row * 0.05}
              />
            ))}
            <rect x="214" y="145" width="4" height="10" fill="#60A5FA" />
          </g>
        )}

        {variant === "diffusion" && (
          <g stroke="#E4E4E7" strokeWidth="1">
            <circle cx="152" cy="105" r="52" strokeOpacity="0.22" />
            <circle cx="204" cy="105" r="38" strokeOpacity="0.45" />
            <circle cx="244" cy="105" r="22" fill="#18181B" stroke="#60A5FA" strokeWidth="1.5" />
          </g>
        )}

        {variant === "gan" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="78" y="60" width="80" height="90" rx="5" fill="#18181B" strokeOpacity="0.45" />
            <path d="M92 128 L112 100 L132 116 L146 90" strokeOpacity="0.4" />
            <line x1="172" y1="105" x2="226" y2="105" stroke="#60A5FA" />
            <path d="M218 98 L227 105 L218 112" stroke="#60A5FA" />
            <rect x="242" y="60" width="80" height="90" rx="5" fill="#18181B" stroke="#60A5FA" />
            <path d="M256 128 L276 100 L296 116 L310 90" stroke="#60A5FA" />
          </g>
        )}

        {variant === "food" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="150" y="28" width="100" height="154" rx="10" fill="#18181B" strokeOpacity="0.65" />
            <rect x="164" y="46" width="72" height="36" rx="4" fill="#27272A" stroke="none" />
            <rect x="164" y="94" width="72" height="10" rx="2" fill="#E4E4E7" fillOpacity="0.18" stroke="none" />
            <rect x="164" y="112" width="48" height="10" rx="2" fill="#E4E4E7" fillOpacity="0.12" stroke="none" />
            <rect x="164" y="142" width="72" height="20" rx="4" fill="#60A5FA" fillOpacity="0.85" stroke="none" />
          </g>
        )}

        {variant === "supercar" && (
          <g stroke="#E4E4E7" strokeWidth="1.4">
            <path d="M68 128 C114 94, 178 82, 246 90 C288 95, 322 112, 336 128" stroke="#60A5FA" />
            <line x1="88" y1="138" x2="312" y2="138" strokeOpacity="0.35" />
            <circle cx="132" cy="136" r="12" fill="#18181B" />
            <circle cx="272" cy="136" r="12" fill="#18181B" />
          </g>
        )}

        {variant === "ocean" && (
          <g stroke="#E4E4E7" strokeWidth="1.25">
            <path d="M44 126 Q104 102 164 126 T284 126 T372 126" stroke="#60A5FA" />
            <path d="M44 146 Q104 122 164 146 T284 146 T372 146" strokeOpacity="0.28" />
            <circle cx="200" cy="80" r="12" strokeOpacity="0.55" />
            <circle cx="200" cy="80" r="3" fill="#60A5FA" stroke="none" />
          </g>
        )}

        {variant === "aoi" && (
          <g stroke="#E4E4E7" strokeWidth="1.2">
            <rect x="140" y="50" width="120" height="110" rx="5" fill="#18181B" />
            {[68, 90, 112, 134].map((y) => (
              <g key={y} strokeOpacity="0.5">
                <line x1="122" y1={y} x2="140" y2={y} />
                <line x1="260" y1={y} x2="278" y2={y} />
              </g>
            ))}
            <rect x="162" y="72" width="76" height="66" rx="3" stroke="#60A5FA" strokeDasharray="4 3" />
          </g>
        )}

        <text
          x="18"
          y="24"
          fill="#A1A1AA"
          fontSize="9.5"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          letterSpacing="1.6"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
