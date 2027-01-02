import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Skanda M Rao — AI/ML & Software Engineering Portfolio";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(join(process.cwd(), "public/images/skmr-mark-dark.png"));
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0C",
          color: "#F4F4F5",
          padding: "72px 84px",
          fontFamily: "system-ui, sans-serif",
          border: "1px solid #27272A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 68,
              height: 68,
              borderRadius: 12,
              border: "1.5px solid #27272A",
              backgroundColor: "#111114",
              padding: 10,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoDataUri}
              alt="SKMR"
              width={40}
              height={48}
              style={{ objectFit: "contain" }}
            />
          </div>
          <div style={{ fontSize: 18, color: "#A1A1AA", letterSpacing: 2, textTransform: "uppercase" }}>
            Portfolio · 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 66, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            Skanda M Rao
          </div>
          <div style={{ fontSize: 28, color: "#A1A1AA", maxWidth: 880, lineHeight: 1.35 }}>
            B.E. CSE (AI &amp; ML) · BI &amp; Data Analytics Intern at ABB — building practical AI systems, software, and interfaces.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272A",
            paddingTop: 28,
            fontSize: 20,
            color: "#60A5FA",
          }}
        >
          <span>skandamrao2000@gmail.com</span>
          <span style={{ color: "#A1A1AA" }}>Mysuru, Karnataka, India</span>
        </div>
      </div>
    ),
    size
  );
}
