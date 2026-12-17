import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy",
  description: `Learn how ${siteConfig.name} collects, uses, and protects your personal information.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <Container as="article" className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2 border-b border-neutral-200 pb-6 dark:border-neutral-800">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Last updated: December 17, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Information We Collect</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            We collect only the information necessary to provide and improve{" "}
            {siteConfig.fullName}, such as details you voluntarily submit when
            contacting us or interacting with our services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. How We Use Information</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            Your information is used strictly to operate, maintain, and enhance
            our platform, respond to inquiries, and comply with legal obligations.
            We do not sell your personal data to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Data Security &amp; Retention</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            We implement industry-standard technical and organizational safeguards
            to protect your data and retain it only as long as required for its
            intended purpose.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Contact Us</h2>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            If you have questions about this Privacy Policy or wish to exercise
            your data rights, please reach out through our official channels.
          </p>
        </section>
      </div>
    </Container>
  );
}
