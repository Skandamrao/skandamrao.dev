import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/Providers";
import { portfolioConfig } from "@/data/portfolio";
import { isPlaceholderValue } from "@/lib/validation";
import "./globals.css";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || portfolioConfig.socials.siteUrl;
const siteUrl = isPlaceholderValue(rawSiteUrl)
  ? "http://localhost:3000"
  : rawSiteUrl.replace(/\/+$/, "");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0C" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Skanda M Rao — AI/ML Engineer, BI Intern at ABB & Developer",
    template: "%s | Skanda M Rao",
  },
  description:
    "Personal portfolio of Skanda M Rao — B.E. CSE (AI & ML) undergraduate at Maharaja Institute of Technology Mysore ('27) and Business Intelligence & Data Analytics Intern at ABB building practical AI systems, software, and interfaces.",
  keywords: [
    "Skanda M Rao",
    "Portfolio",
    "AI",
    "Machine Learning",
    "Generative AI",
    "Agentic AI",
    "Business Intelligence",
    "ABB",
    "FastAPI",
    "Next.js",
    "Maharaja Institute of Technology Mysore",
    "Mysuru",
  ],
  authors: [{ name: "Skanda M Rao" }],
  creator: "Skanda M Rao",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Skanda M Rao — AI/ML, Data Analytics & Software Engineering",
    description:
      "B.E. CSE (AI & ML) undergraduate & BI Intern at ABB building practical AI systems, software, and interfaces.",
    siteName: "Skanda M Rao Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skanda M Rao — Portfolio",
    description:
      "AI/ML undergraduate & BI Intern at ABB building practical AI systems, software, and interfaces.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('smr-theme');
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = [portfolioConfig.socials.github, portfolioConfig.socials.linkedin].filter(
    (url) => !isPlaceholderValue(url)
  );

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioConfig.brand.fullName,
    jobTitle: "Business Intelligence & Data Analytics Intern",
    email: `mailto:${portfolioConfig.socials.email}`,
    description:
      "B.E. Computer Science and Engineering (AI & ML) undergraduate at Maharaja Institute of Technology Mysore and BI & Data Analytics Intern at ABB.",
    homeLocation: {
      "@type": "Place",
      name: portfolioConfig.location,
    },
    worksFor: {
      "@type": "Organization",
      name: "ABB",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: portfolioConfig.about.education.institution,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-md focus:bg-[var(--cta-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--cta-text)]"
        >
          Skip to main content
        </a>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
