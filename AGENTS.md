<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# CQ Official Website — Agent & Contributor Guide

This repository is the official **CQ** website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide Icons**, and **`next-themes`**.

---

## 1. Mandatory Git Branch & Save Workflow

Whenever an agent or contributor adds, migrates, or updates a page/component:

1. **Always create a new branch before making changes.**
   - **Required branch format:** `<page-name>/<person-name>` (lowercase, kebab-case).
   - Examples: `about/alex`, `pricing/jane`, `services/sam`, `home/rahul`.
   - Command:
     ```bash
     git checkout -b <page-name>/<person-name>
     ```
   - **Never** commit page implementations directly to `main`.
2. **Save & commit work properly:**
   - Stage only the files relevant to your page/task.
   - Write a clear commit message (e.g., `feat(about): recreate about page and sections`).
   - Before finalizing or opening a PR, verify both checks pass:
     ```bash
     npm run lint
     npm run build
     ```

---

## 2. Folder Architecture

```text
CQ-Official-Website/
├── public/
│   └── images/<page-name>/     # Static images scoped by page
├── src/
│   ├── app/
│   │   ├── (marketing)/        # Public pages (Home, About, Legal, etc.)
│   │   │   ├── privacy-policy/
│   │   │   ├── terms/
│   │   │   └── page.tsx
│   │   ├── globals.css         # Tailwind v4 entry & theme tokens
│   │   ├── layout.tsx          # Root layout, ThemeProvider, Navbar, Footer, JSON-LD
│   │   ├── not-found.tsx       # 404 page
│   │   ├── opengraph-image.tsx # Default dynamic Open Graph image
│   │   ├── robots.ts           # Robots.txt rules
│   │   └── sitemap.ts          # XML Sitemap (add every new public route here)
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, ThemeToggle
│   │   ├── providers/          # ThemeProvider
│   │   ├── sections/<page>/    # Page-specific sections (e.g., sections/about/hero.tsx)
│   │   └── ui/                 # Reusable primitives (Button, Container, etc.)
│   ├── config/
│   │   └── site.ts             # Brand info, navigation links, social URLs
│   ├── hooks/                  # Custom React hooks
│   ├── lib/
│   │   ├── seo.ts              # constructMetadata() & JSON-LD helpers
│   │   └── utils.ts            # cn() Tailwind class merge helper
│   └── types/                  # Shared TypeScript types
├── .env.example
└── next.config.ts
```

---

## 3. Recreating an Associate's React or Next.js Page Here

Associates may provide existing pages or components written in **React (CRA / Vite / React Router)** or **Next.js (Pages Router or App Router)**. When asked to recreate one in this repository, follow these rules:

1. **Create the route in App Router:**
   - Place the page at `src/app/(marketing)/<page-name>/page.tsx`.
2. **Keep `page.tsx` a Server Component:**
   - Do **not** add `"use client"` to `page.tsx`.
   - Export `metadata: Metadata` using `constructMetadata(...)` from `@/lib/seo`.
3. **Isolate client interactivity:**
   - Put interactive sections (hooks, `useState`, `useEffect`, `framer-motion`, browser APIs) into `src/components/sections/<page-name>/<section-name>.tsx` with `"use client";` at the top, and import them into `page.tsx`.
4. **Translate framework-specific APIs:**
   - `react-router-dom` `<Link>` / `useNavigate` -> `next/link` (`<Link href="...">`) and `next/navigation` (`useRouter`).
   - `next/head` or `react-helmet` -> Next.js `Metadata` export via `constructMetadata(...)`.
   - `<img>` -> `next/image` (`<Image src="..." alt="..." width={...} height={...} />`), storing local assets in `public/images/<page-name>/`.
   - `pages/*.tsx` (`getStaticProps` / `getServerSideProps`) -> async Server Component data fetching or static imports.
5. **Use project styling & UI conventions:**
   - Use Tailwind CSS v4 utility classes and `cn()` from `@/lib/utils`.
   - Reuse primitives from `src/components/ui/` (`Button`, `Container`) and icons from `lucide-react`.
   - Support light & dark mode using Tailwind `dark:` classes (powered by `next-themes`).
   - Avoid custom `<style>` blocks or modifying `globals.css` unless adding shared design tokens.
6. **Register the page:**
   - Add the new route to `src/app/sitemap.ts`.
   - If it belongs in the header navigation, add it to `siteConfig.mainNav` in `src/config/site.ts`.

---

## 4. SEO & Socials Standards (Mandatory for Every Page)

Every page in the CQ website must be optimized for search engines and social sharing:

- **Metadata (`src/lib/seo.ts`):** Every `page.tsx` must export `metadata` via `constructMetadata({ title, description, path, keywords })`:
  - `title`: Clear, unique, ~50–60 characters (automatically suffixed with `| CQ`).
  - `description`: Actionable summary, ~120–160 characters.
  - `path`: Exact route path (e.g., `"/about"`) so the canonical URL, Open Graph URL, and Twitter card are generated accurately.
- **Semantic HTML & Headings:**
  - Exactly **one `<h1>`** per page.
  - Follow strict heading order (`h1` -> `h2` -> `h3`; never skip levels).
  - Use `<section>`, `<article>`, `<header>`, and `<nav>` appropriately.
- **Media & Accessibility:**
  - Every image must have meaningful `alt` text (or `alt=""` if purely decorative).
  - Every icon-only button or link must have an `aria-label`.
- **Sitemap & Indexing:**
  - Every public route must be listed in `src/app/sitemap.ts`.
  - Keep internal links using `<Link href="...">` so crawlers can discover all pages.
- **Structured Data (JSON-LD):**
  - Root Organization schema is injected in `src/app/layout.tsx`. Add page-specific JSON-LD (e.g., `FAQPage`, `Article`, `Product`) when relevant.
