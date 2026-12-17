# Project Structure & Architecture Guide

This document describes the centralized directory structure of **CQ-Official-Website**, aligned with `origin/main` (`AGENTS.md`) and extended cleanly for authentication, studio dashboards, and backend server logic.

---

## 1. Directory Map

```text
.
├── .env.example                    # Environment variable template (SEO URL, Neon DB, Better Auth, seed)
├── .gitignore                      # Git ignore rules
├── .prettierrc                     # Prettier + prettier-plugin-tailwindcss formatting rules
├── AGENTS.md                       # Team lead contributor rules & Next.js 16 guidelines
├── PROJECT_STRUCTURE.md            # Centralized architecture & backend growth guide
├── README.md                       # Project overview & scripts
├── components.json                 # shadcn & @react-bits CLI registry aliases
├── drizzle.config.ts               # Drizzle Kit config (loads `.env*` via `@next/env`)
├── eslint.config.mjs               # ESLint flat config (Next Core Web Vitals + TS)
├── next.config.ts                  # Next.js 16 config (`cacheComponents`, `partialPrefetching`)
├── package.json                    # Dependencies & npm/db scripts
├── tsconfig.json                   # TypeScript config (`@/*` -> `./src/*`)
├── public/
│   └── images/                     # Static assets scoped by page/area
│       ├── cq-logo.png
│       └── dashboard/
└── src/
    ├── instrumentation-client.ts   # Next.js 16 client bootstrap (MUST stay directly in `src/`)
    ├── proxy.ts                    # Next.js 16 request proxy (optimistic `/dashboard/*` cookie check)
    ├── app/                        # ROUTING LAYER ONLY (pages, layouts, SEO routes, API handlers)
    │   ├── (marketing)/            # Public website pages (shared Navbar + Footer layout)
    │   │   ├── layout.tsx
    │   │   ├── page.tsx            # `/`
    │   │   ├── privacy-policy/page.tsx
    │   │   └── terms/page.tsx
    │   ├── (auth)/                 # Authentication routes (isolated dark backdrop)
    │   │   ├── layout.tsx
    │   │   └── login/page.tsx      # `/login`
    │   ├── (studio)/               # Admin Studio routes (isolated dark backdrop + Suspense guard)
    │   │   ├── layout.tsx
    │   │   └── dashboard/page.tsx  # `/dashboard`
    │   ├── api/
    │   │   └── auth/[...all]/route.ts # Better Auth REST, JWT (`/token`), and `/jwks` handlers
    │   ├── favicon.ico
    │   ├── globals.css             # Tailwind v4 tokens, next-themes `.dark`, shadcn variables
    │   ├── layout.tsx              # Root shell (`ThemeProvider`, Geist fonts, Organization JSON-LD)
    │   ├── not-found.tsx
    │   ├── opengraph-image.tsx
    │   ├── robots.ts               # Disallows `/api/`, `/dashboard/`, `/login`
    │   └── sitemap.ts              # Public marketing routes
    ├── components/                 # CENTRALIZED UI COMPONENTS (kebab-case filenames)
    │   ├── auth/                   # Login form, showcase, workstation illustration
    │   ├── brand/                  # Brand identity (`communique-logo.tsx`)
    │   ├── dashboard/              # Website Studio shell, header, modal, and `sections/`
    │   ├── effects/                # Visual backdrops & perimeter light effects
    │   ├── layout/                 # Public `navbar.tsx`, `footer.tsx`, `theme-toggle.tsx`
    │   ├── providers/              # `theme-provider.tsx`
    │   ├── react-bits/             # Third-party `@react-bits` animated components
    │   ├── sections/               # Marketing page sections (`.gitkeep`)
    │   ├── shared/                 # Generic reusable components (`form-feedback-banner.tsx`, `pill-filter-group.tsx`)
    │   └── ui/                     # Base primitives (`button.tsx`, `container.tsx`, `card.tsx`, `input.tsx`, `label.tsx`)
    ├── config/                     # Centralized app configuration & domain constants
    │   ├── auth.ts                 # Admin email & default security prompt
    │   ├── dashboard.ts            # Studio options, styles, and initial seed content
    │   └── site.ts                 # Brand metadata, nav items, and social links
    ├── hooks/                      # Shared React hooks (`@/hooks`)
    │   └── use-object-url-cleanup.ts
    ├── lib/                        # Client/universal helpers & SDKs (`@/lib`)
    │   ├── auth-client.ts          # Better Auth React client + `jwtClient()`
    │   ├── seo.ts                  # `constructMetadata()` & `constructOrganizationJsonLd()`
    │   ├── studio-utils.ts         # Date/reading-time/filename helpers
    │   └── utils.ts                # `cn()` (`clsx` + `tailwind-merge`)
    ├── server/                     # SERVER-ONLY BACKEND LAYER (`import "server-only"`)
    │   ├── auth/
    │   │   ├── index.ts            # Better Auth + Drizzle + EdDSA JWT + securityPhrase hook
    │   │   └── session.ts          # `getAdminSession()`, `requireAdminSession()`, `requireApiAdmin()`
    │   └── db/
    │       ├── index.ts            # Stateless HTTP Drizzle client (`@neondatabase/serverless`) for Cloudflare & Node
    │       ├── seed.ts             # Idempotent CLI admin seeder (`npm run db:seed`)
    │       └── schema/
    │           ├── auth.ts         # `user`, `session`, `account`, `verification`, `jwks`
    │           └── index.ts        # Combined Drizzle schema barrel
    └── types/                      # Centralized TypeScript types (`@/types`)
        ├── auth.ts
        └── dashboard.ts
```

---

## 2. Structural Conventions

1. **Follow `origin/main` centralized folders & kebab-case filenames.**
   - Marketing pages live under `src/app/(marketing)/` and reuse `Navbar`/`Footer` from `src/app/(marketing)/layout.tsx`.
   - Auth and Studio pages live under `src/app/(auth)/` and `src/app/(studio)/` with `noIndex: true` in `constructMetadata(...)`.
   - All shared UI lives in `src/components/`, constants in `src/config/`, hooks in `src/hooks/`, utilities in `src/lib/`, types in `src/types/`, and server/database code in `src/server/`.
2. **Keep Server vs Client boundaries strict.**
   - `page.tsx` files remain Server Components (`AGENTS.md`).
   - Any database, auth secret, or storage code stays inside `src/server/` with `import "server-only"`.
   - Any Route Handler under `src/app/api/` validates input, enforces `requireApiAdmin(request)` from `@/server/auth/session`, and delegates database queries to `src/server/db/`.
3. **Adding Future Backend Tables & Endpoints (Blogs, Gallery, Events)**:
   - Add Drizzle schema files under `src/server/db/schema/` (e.g., `blogs.ts`, `gallery.ts`) and re-export them from `src/server/db/schema/index.ts`.
   - Run `npm run db:push` (or `npm run db:generate && npm run db:migrate`).
   - Add Route Handlers under `src/app/api/<resource>/route.ts` and protect admin mutations with `requireApiAdmin(request)`.
4. **Cloudflare Deployment + Neon Database Architecture**:
   - **App Hosting**: Cloudflare (`@opennextjs/cloudflare` / Workers & R2/CDN for media files).
   - **Database Only on Neon**: Neon hosts PostgreSQL (`DATABASE_URL` pooled for app queries via `@neondatabase/serverless` HTTP transport; `DATABASE_URL_UNPOOLED` for Drizzle migrations).
   - **Cloudflare Runtime Env Vars**: Only `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `NEXT_PUBLIC_SITE_URL` are required at runtime.
