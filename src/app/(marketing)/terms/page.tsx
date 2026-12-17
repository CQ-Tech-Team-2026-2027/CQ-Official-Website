import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = constructMetadata({
  title: "Terms of Service",
  description: `Review the Terms of Service governing your use of ${siteConfig.fullName}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container as="article" className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2 border-b border-neutral-200 pb-6 dark:border-neutral-800">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Terms of Service
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Last updated: December 17, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            By accessing or using {siteConfig.fullName}, you agree to be bound by
            these Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Intellectual Property</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            All content, trademarks, logos, and materials on this website are the
            property of {siteConfig.name} or its licensors and are protected by
            applicable intellectual property laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Acceptable Use</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            You agree not to misuse the website, attempt unauthorized access, or
            interfere with the normal operation and security of our services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Changes to Terms</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            We may update these Terms of Service from time to time. Continued use
            of the website after changes are posted constitutes acceptance of the
            revised terms.
          </p>
        </section>
      </div>
    </Container>
  );
}
