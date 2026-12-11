# Project Structure & Architecture Guide

This document is the structural contract for **CQ-Official-Website** (Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 + shadcn/Base UI + React Bits).

Follow the directory boundaries, import rules, and expansion playbooks below so adding new public pages, reusable components, admin dashboards, or backend APIs never breaks existing conventions or blurs module ownership.

---

## 1. Directory Map

```text
.
├── AGENTS.md                       # Next.js 16 agent rules (auto-maintained by Next.js)
├── PROJECT_STRUCTURE.md            # This architectural guide & growth contract
├── README.md                       # Project entry point & scripts
├── components.json                 # shadcn & @react-bits CLI registry configuration
├── drizzle.config.ts               # Drizzle Kit config (loads .env* via @next/env)
├── eslint.config.mjs               # ESLint flat config (Next Core Web Vitals + TS)
├── next.config.ts                  # Next.js 16 config (cacheComponents, partialPrefetching)
├── package.json                    # Dependencies & npm scripts
├── tsconfig.json                   # TypeScript config (`@/*` -> `./src/*`)
├── .env.example                    # Required env var template (copy to .env.local)
├── public/
│   └── images/                     # Static public images grouped by domain/area
│       ├── cq-logo.png
│       └── dashboard/              # Default cover/gallery SVG illustrations
└── src/
    ├── instrumentation-client.ts   # Next.js 16 client bootstrap (MUST remain directly in src/)
    ├── proxy.ts                    # Next.js 16 request proxy (optimistic /dashboard cookie check)
    ├── app/                        # ROUTING LAYER ONLY (pages, layouts, route handlers)
    │   ├── favicon.ico
    │   ├── globals.css             # Tailwind v4 theme tokens & base layer
    │   ├── layout.tsx              # Root HTML shell, fonts (Geist), global styles
    │   ├── api/
    │   │   └── auth/[...all]/route.ts # Better Auth catch-all handler (/api/auth/*)
    │   ├── (auth)/                 # Route group for auth routes (omitted from URL)
    │   │   ├── layout.tsx          # Shared dark ambient backdrop for auth pages
    │   │   └── login/
    │   │       └── page.tsx        # /login (thin route entry -> @/features/auth)
    │   └── (studio)/               # Route group for admin/studio routes (omitted from URL)
    │       ├── layout.tsx          # Shared dark ambient backdrop for studio pages
    │       └── dashboard/
    │           └── page.tsx        # /dashboard (Suspense session guard -> @/features/studio)
    ├── components/                 # DOMAIN-AGNOSTIC REUSABLE UI BUILDING BLOCKS
    │   ├── brand/                  # Brand identity assets (CommuniqueLogo)
    │   ├── effects/                # Visual/motion wrappers (AmbientGlitchBackdrop, RotatingBorderLight)
    │   ├── react-bits/             # @react-bits registry components (ClickSpark, GlareHover, etc.)
    │   ├── shared/                 # App-wide generic UI helpers (FormFeedbackBanner, PillFilterGroup)
    │   └── ui/                     # shadcn/Base UI primitives (button, card, input, label)
    ├── features/                   # DOMAIN FEATURE MODULES (vertical slices)
    │   ├── auth/                   # Admin authentication feature
    │   │   ├── components/         # LoginForm, LoginShowcase, WorkstationIllustration
    │   │   ├── types.ts
    │   │   └── index.ts            # Public feature API (barrel export)
    │   └── studio/                 # Website Studio (photos & blogs CMS dashboard)
    │       ├── components/         # DashboardHeader, DashboardShell, StudioCard, BlogReaderModal, StudioIcons
    │       ├── data/               # Seed/mock content (initialContent.ts)
    │       ├── sections/           # OverviewSection, GalleryUploadSection, BlogUploadSection
    │       ├── constants.ts
    │       ├── types.ts
    │       ├── utils.ts
    │       └── index.ts            # Public feature API (barrel export)
    ├── hooks/                      # Shared React hooks (`@/hooks` in components.json)
    │   └── useObjectUrlCleanup.ts  # Revokes blob object URLs on unmount
    ├── lib/                        # Pure universal helpers (`@/lib` in components.json)
    │   ├── auth-client.ts          # Better Auth React client + jwtClient() plugin
    │   └── utils.ts                # `cn` class-merging helper
    └── server/                     # SERVER-ONLY BACKEND LAYER (`import 'server-only'`)
        ├── auth/
        │   ├── index.ts            # Better Auth config (Drizzle, JWT, Bearer, security hook)
        │   └── session.ts          # Server session & Bearer JWT verification helpers
        └── db/
            ├── index.ts            # Singleton PostgreSQL Drizzle pool
            ├── seed.ts             # Idempotent admin seeder (`npm run db:seed`)
            └── schema/
                ├── auth.ts         # user, session, account, verification, jwks tables
                └── index.ts        # Combined Drizzle schema barrel
```

### Reserved Growth Directories (Create When Needed)

Create these folders as soon as the corresponding capability is introduced—do not scatter backend, config, or cross-feature code into `src/components/` or `src/app/`:

```text
src/
├── app/
│   ├── (public)/                   # Public marketing/website pages (/, /events, /blogs, /gallery, /team)
│   └── api/                        # Next.js Route Handlers (e.g. /api/photos, /api/blogs)
├── config/                         # Site-wide navigation, metadata, and feature flags
├── server/
│   ├── storage/                    # Object storage (S3/R2/Cloudinary/Vercel Blob) adapters
│   └── validators/                 # Zod/request schemas shared with API routes & actions
├── services/                       # Client-side API fetchers / SDK wrappers (if calling /api/*)
└── types/                          # Truly cross-feature TypeScript contracts (API envelopes, User/Session)
```

---

## 2. Non-Negotiable Architecture Rules

### Dependency Direction (One-Way Flow)

```text
src/app/*          ──▶  src/features/* , src/components/* , src/server/*
src/features/*     ──▶  src/components/* , src/hooks/* , src/lib/* , src/types/* , src/services/*
src/components/*   ──▶  src/hooks/* , src/lib/* , src/types/*
src/server/*       ──▶  src/lib/* , src/types/* , src/config/*
```

1. **Keep `src/app/` thin.**
   `page.tsx` and `layout.tsx` files should handle routing, metadata, route-level auth/data loading, error/loading boundaries, and composition—never embed large forms, domain state, or business logic directly inside `src/app/`.
2. **`src/components/` must stay domain-agnostic.**
   Components in `src/components/` must **never** import from `src/features/*` or `src/server/*`. If a component knows about `WebsitePhoto`, `WebsiteBlog`, or admin login credentials, it belongs inside `src/features/<feature>/components/`.
3. **Import features through their barrel (`index.ts`).**
   Code outside `src/features/<name>/` should import via `@/features/<name>` rather than reaching into `@/features/<name>/components/...` or `@/features/<name>/types`. Inside the same feature, relative imports (`../types`, `./StudioCard`) keep refactoring local.
4. **Protect CLI-managed paths.**
   `components.json` maps:
   - `@/components/ui` → `src/components/ui`
   - `@/components` → `src/components`
   - `@/lib/utils` → `src/lib/utils.ts`
   - `@/lib` → `src/lib`
   - `@/hooks` → `src/hooks`
   Always use `import { cn } from '@/lib/utils'` across all components (including `src/components/ui/*`). Do not rename or relocate `src/components/ui/`, `src/components/react-bits/`, or `src/lib/utils.ts`.
5. **Respect Next.js 16 special files.**
   - `src/instrumentation-client.ts` must stay directly under `src/` (not inside `src/lib/` or `src/app/`).
   - If request interception/rewrites are needed, use `src/proxy.ts` (Next.js 16 replacement for `middleware.ts`).
   - Route-specific non-routable helpers inside `src/app/` (if ever needed) must be placed in `_components/` or `_lib/` private folders, though `src/features/<name>/` is preferred.
6. **Guard the Server/Client boundary.**
   Any file under `src/server/` that touches secrets, databases, or storage credentials must start with `import 'server-only'`. Only mark files `'use client'` when they use hooks, browser APIs, or event handlers.

---

## 3. Playbooks for Future Additions

### A. Adding New Pages (Public Site, Auth, or Sub-pages)

Use **App Router Route Groups** `(group)` to separate layouts without affecting URLs:

1. **Public Website Pages** (e.g., `/`, `/blogs`, `/blogs/[slug]`, `/gallery`, `/events`):
   - Create `src/app/(public)/layout.tsx` for the public navbar/footer shell.
   - When adding a real homepage at `src/app/(public)/page.tsx`, remove the temporary `"/" -> "/login"` redirect in `next.config.ts`.
   - Create thin page files such as `src/app/(public)/blogs/page.tsx` and import feature views from `@/features/blogs` (or `@/features/public-site`).
   - Add `loading.tsx`, `error.tsx`, and `not-found.tsx` inside the route group or specific segment as needed.
2. **Auth Pages** (e.g., `/forgot-password`, `/verify`):
   - Add folders under `src/app/(auth)/<route>/page.tsx`. They automatically inherit `src/app/(auth)/layout.tsx` (`AmbientGlitchBackdrop` with `variant="auth"`).
3. **Static Images for Pages**:
   - Place assets under `public/images/<section>/` (e.g., `public/images/events/`, `public/images/team/`) and reference them as `/images/<section>/file.ext`.

---

### B. Adding New Components

Choose the target directory by scope and ownership:

| Component Type | Target Directory | Notes |
| --- | --- | --- |
| Primitive installed via `npx shadcn add <name>` | `src/components/ui/` | Update any `"cn"` import to `@/lib/utils` if needed. |
| Visual/motion component from `@react-bits` | `src/components/react-bits/` | Keep original registry API intact. |
| Brand marks, logos, wordmarks | `src/components/brand/` | Example: `CommuniqueLogo.tsx`. |
| Custom decorative/backdrop/animation wrappers | `src/components/effects/` | Example: `RotatingBorderLight.tsx`, `AmbientGlitchBackdrop.tsx`. |
| App-wide reusable composite UI (no feature state) | `src/components/shared/` | Example: `PillFilterGroup.tsx`, `FormFeedbackBanner.tsx`. |
| Multi-page app chrome (navbars, sidebars, footers) | `src/components/layout/` | Create when multiple layouts/pages share navigation chrome. |
| Feature-specific UI, modals, forms, cards | `src/features/<feature>/components/` | Keep feature types and state inside the feature folder. |

---

### C. Adding More Dashboards or Admin Modules

Do **not** expand `src/features/studio/` into a dumping ground for unrelated admin tools (e.g., Member Management, Event Registrations, Analytics, Cache Controls). Instead:

1. **Each major dashboard gets its own feature slice** under `src/features/<dashboard-name>/`:
   ```text
   src/features/analytics/
   ├── components/
   ├── sections/
   ├── types.ts
   ├── constants.ts
   └── index.ts
   ```
2. **Expose each dashboard as its own route** under `src/app/(studio)/`:
   - `src/app/(studio)/dashboard/page.tsx` → Website Studio (`/dashboard`)
   - `src/app/(studio)/analytics/page.tsx` → Analytics Dashboard (`/analytics`)
   - `src/app/(studio)/members/page.tsx` → Members Dashboard (`/members`)
   *(Or nest under `/studio/...` or `/admin/...` if you move all admin tools under one URL prefix, updating links in `DashboardHeader`.)*
3. **Promote shared dashboard chrome when a second dashboard is added**:
   - Extract the top navigation bar / sidebar shell out of `src/features/studio/components/DashboardHeader.tsx` into `src/components/layout/AdminShell.tsx` (or `src/app/(studio)/layout.tsx`), and keep `src/features/studio/` focused strictly on photos & blogs management.
   - Keep `StudioCard` or promote it to `src/components/shared/SurfaceCard.tsx` if other dashboards share the exact same `SpotlightCard` theme.

---

### D. Adding Backend Features (APIs, Server Actions, Auth, DB, Storage)

Keep backend logic strictly decoupled from UI components:

1. **Environment Validation**:
   - Put secrets in `.env.local` (never commit `.env*` files).
   - Validate required variables in `src/lib/env.ts` so missing configuration fails fast at boot.
2. **Server Core (`src/server/`)**:
   - `src/server/db/` — Database client and typed query/repository functions (e.g., `photos.repo.ts`, `blogs.repo.ts`).
   - `src/server/auth/` — Session helpers (`getCurrentAdmin()`), cookie signing/verification, login credential checks.
   - `src/server/storage/` — Signed upload URL generation or media upload helpers.
   - `src/server/validators/` — Input validation schemas shared between Route Handlers, Server Actions, and client forms.
   - Add `import 'server-only'` at the top of server-only modules.
3. **HTTP Endpoints (`src/app/api/`)**:
   - Group REST endpoints cleanly by resource:
     ```text
     src/app/api/
     ├── health/route.ts
     ├── auth/
     │   ├── login/route.ts
     │   └── logout/route.ts
     ├── photos/
     │   ├── route.ts            # GET (list), POST (create)
     │   └── [id]/route.ts       # PATCH, DELETE
     └── blogs/
         ├── route.ts            # GET (list), POST (create)
         └── [id]/route.ts       # GET, PATCH, DELETE
     ```
   - Route handlers should stay thin: parse + validate input (`src/server/validators`), verify auth (`src/server/auth`), call repository/service (`src/server/db`, `src/server/storage`), and return `NextResponse.json(...)`.
4. **Server Actions (Alternative to `/api/*` for mutations)**:
   - Colocate feature mutations in `src/features/<feature>/actions.ts` (`'use server'`), validate inputs, enforce auth via `src/server/auth`, call `src/server/db`, and revalidate affected tags/paths (`revalidateTag` / `revalidatePath`).
5. **Connecting Features to the Backend**:
   - Keep initial/mock fixtures in `src/features/<feature>/data/` cleanly separated so replacing mock state in `DashboardShell` or `LoginForm` with `fetch('/api/...')` (via `src/features/<feature>/api/` or `src/services/`) or Server Actions requires zero UI component rewrites.
   - Use `src/proxy.ts` only for lightweight optimistic route redirects/headers; always enforce real authorization inside Server Components, Server Actions, and Route Handlers (`src/server/auth`).

---

## 4. Naming & Quality Standards

- **Files**:
  - React components: `PascalCase.tsx` (`LoginForm.tsx`, `StudioCard.tsx`)
  - Hooks: `camelCase.ts` prefixed with `use` (`useObjectUrlCleanup.ts`)
  - Utilities, types, constants, data, actions: `camelCase.ts` (`initialContent.ts`, `types.ts`, `constants.ts`)
  - Next.js route files: lowercase framework names (`page.tsx`, `layout.tsx`, `route.ts`, `loading.tsx`, `error.tsx`)
- **Path Aliases**: Prefer `@/...` for cross-folder imports (`@/components/...`, `@/features/...`, `@/hooks/...`, `@/lib/...`, `@/server/...`) and relative imports (`./...`, `../...`) strictly within the same feature or folder.
- **Verification before merging structural changes**:
  1. `npx next typegen` — regenerates `.next/types` for any moved or added routes.
  2. `npx tsc --noEmit` — verifies all TypeScript paths, barrels, and strict types.
  3. `npm run lint` — checks ESLint rules across `src/`.
  4. `npm run build` — verifies production compilation (requires network access for `next/font/google` unless fonts are self-hosted via `next/font/local`).
