import fs from "node:fs";
import path from "node:path";
import type { GalleryItem } from "@/types/portfolio";

const SUPPORTED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function prettifyFilename(fileName: string): string {
  const base = fileName.replace(/\.[^.]+$/, "");
  const cleaned = base.replace(/[-_]+/g, " ").trim();
  if (!cleaned) return "Achievement Moment";
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Automatically reads image files dropped into /public/gallery/ and merges
 * optional rich captions/tags configured in src/data/portfolio.ts.
 * Drop any .jpg / .png / .webp / .avif file into public/gallery/ — it appears automatically.
 */
export function loadGalleryItems(configured: GalleryItem[]): GalleryItem[] {
  const bySrc = new Map<string, GalleryItem>();
  for (const item of configured) {
    if (item.src.trim()) {
      bySrc.set(item.src.trim(), item);
    }
  }

  const galleryDir = path.join(process.cwd(), "public", "gallery");
  const discovered: GalleryItem[] = [];

  try {
    const entries = fs.readdirSync(galleryDir, { withFileTypes: true });
    const files = entries
      .filter((entry) => entry.isFile() && SUPPORTED_EXT.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));

    for (const file of files) {
      const src = `/gallery/${file}`;
      const match = bySrc.get(src);
      if (match) {
        discovered.push(match);
        bySrc.delete(src);
      } else {
        discovered.push({
          src,
          title: prettifyFilename(file),
          tag: "Gallery",
        });
      }
    }
  } catch {
    // Directory missing or unreadable — fall back gracefully to configured items
  }

  return [...discovered, ...bySrc.values()];
}
