import { portfolioConfig } from "@/data/portfolio";
import { isPlaceholderValue } from "@/lib/validation";

/**
 * Generates a standard vCard 3.0 string directly from centralized portfolio data.
 * Compatible with iOS Contacts, Android/Google Contacts, macOS, and Outlook.
 */
export function buildVCardString(): string {
  const { brand, socials, location, about } = portfolioConfig;

  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:Rao;Skanda;M;;`,
    `FN:${brand.fullName}`,
    "ORG:ABB;Business Intelligence & Data Analytics",
    "TITLE:BI & Data Analytics Intern | B.E. CSE (AI & ML)",
  ];

  if (socials.phone.trim()) {
    lines.push(`TEL;TYPE=CELL:${socials.phone.replace(/\s+/g, "")}`);
  }

  if (!isPlaceholderValue(socials.email)) {
    lines.push(`EMAIL;TYPE=INTERNET:${socials.email}`);
  }

  lines.push(`ADR;TYPE=HOME:;;${location};;;;`);

  if (!isPlaceholderValue(socials.linkedin)) {
    lines.push(`URL;TYPE=LinkedIn:${socials.linkedin}`);
  }

  if (!isPlaceholderValue(socials.github)) {
    lines.push(`URL;TYPE=GitHub:${socials.github}`);
  }

  const rawSite = process.env.NEXT_PUBLIC_SITE_URL || socials.siteUrl;
  if (!isPlaceholderValue(rawSite)) {
    lines.push(`URL;TYPE=Portfolio:${rawSite}`);
  }

  lines.push(
    `NOTE:${about.education.degree} (${about.education.specialization}) - ${about.education.institution} (2023-2027)`
  );
  lines.push("END:VCARD");

  return lines.join("\r\n");
}
