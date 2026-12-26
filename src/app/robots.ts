import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/data/portfolio";
import { isPlaceholderValue } from "@/lib/validation";

export default function robots(): MetadataRoute.Robots {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || portfolioConfig.socials.siteUrl;
  const baseUrl = isPlaceholderValue(rawUrl)
    ? "http://localhost:3000"
    : rawUrl.replace(/\/+$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
