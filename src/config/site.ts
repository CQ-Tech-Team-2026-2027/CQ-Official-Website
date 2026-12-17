export interface NavItem {
  title: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  handle?: string;
}

export const siteConfig = {
  name: "CQ",
  fullName: "CQ Official Website",
  description:
    "Official website of CQ — built for speed, accessibility, and search engine visibility.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  ogImage: "/opengraph-image",
  keywords: ["CQ", "CQ Official"],
  author: "CQ Team",
  socials: {
    twitter: {
      name: "X (Twitter)",
      href: "https://x.com/cq",
      handle: "@cq",
    },
    linkedin: {
      name: "LinkedIn",
      href: "https://linkedin.com/company/cq",
    },
    github: {
      name: "GitHub",
      href: "https://github.com/cq",
    },
    instagram: {
      name: "Instagram",
      href: "https://instagram.com/cq",
    },
  } satisfies Record<string, SocialLink>,
  mainNav: [
    { title: "Home", href: "/" },
  ] satisfies NavItem[],
  legalNav: [
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms of Service", href: "/terms" },
  ] satisfies NavItem[],
} as const;

export type SiteConfig = typeof siteConfig;
