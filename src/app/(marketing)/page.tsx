import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = constructMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <Container className="py-24 sm:py-32">
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          {siteConfig.name}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          {siteConfig.fullName}
        </h1>
        <p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400">
          {siteConfig.description}
        </p>
      </section>
    </Container>
  );
}
