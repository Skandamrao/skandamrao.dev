import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/data/portfolio";
import { isPlaceholderValue } from "@/lib/validation";

export default function sitemap(): MetadataRoute.Sitemap {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || portfolioConfig.socials.siteUrl;
  const baseUrl = isPlaceholderValue(rawUrl)
    ? "http://localhost:3000"
    : rawUrl.replace(/\/+$/, "");

  const projectUrls: MetadataRoute.Sitemap = portfolioConfig.projects.map((p) => ({
    url: `${baseUrl}/projects/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectUrls,
  ];
}
