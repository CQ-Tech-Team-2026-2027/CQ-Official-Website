import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function Footer() {
  const socials = Object.values(siteConfig.socials);

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/50 py-10 dark:border-neutral-800 dark:bg-neutral-950/50">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold">{siteConfig.fullName}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            &copy; 2026 {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-600 dark:text-neutral-400">
          <nav aria-label="Social links" className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-neutral-950 dark:hover:text-neutral-50"
              >
                {social.name}
              </a>
            ))}
          </nav>

          <span className="hidden h-4 w-px bg-neutral-300 sm:inline-block dark:bg-neutral-700" />

          <nav aria-label="Legal links" className="flex items-center gap-4">
            {siteConfig.legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-neutral-950 dark:hover:text-neutral-50"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
