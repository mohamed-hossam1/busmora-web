# BusMora Web

Next.js App Router frontend with TypeScript, React, Tailwind CSS and `next-intl`.
Use the Bun version pinned in `package.json`.

```bash
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). Unprefixed visits redirect deterministically
to Arabic (`/ar`); English is available at `/en`. Both public pages are prerendered.

For the API-connected shell and all three code repositories, follow the
[T05 local development guide](../busmora-docs/Vault/02%20-%20Tasks/P1/E01/T05-Published%20API%20contract%20with%20typed%20frontend%20access/Local%20Development.md).
Set `NEXT_PUBLIC_API_BASE_URL` to the browser-reachable API origin before starting
the API-connected shell or building it. For local development, put
`NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:3000` in ignored `.env.local`;
there is no implicit localhost fallback. Next.js fixes this public value into the
browser bundle at build time, so a deployed build needs its real API origin.
The API must allow the web origin through `FRONTEND_ORIGIN`.

Read the canonical [project rules](../busmora-docs/AGENTS.md) before making changes.

## Structure

- `src/app`: route and layout composition, robots and sitemap.
- `src/features/marketing`: landing-page sections, illustrations and presentation data.
  Consumers import only its public `index.ts`.
- `src/shared/ui`: reusable section header and scroll utilities. Install new shadcn
  primitives through the CLI using `components.json` when there is a real consumer.
- `src/shared/i18n`: Arabic/English messages, routing and locale-aware navigation.
- `src/shared/routes`: the central `ROUTES` registry, including planned application routes.
- `src/shared/seo`: localized metadata and sitemap helpers.

Marketing styles live alongside the feature; global styles retain shared tokens and base rules.
Scroll reveals enhance server content only after hydration, so content stays visible without JavaScript.

## Verification

```bash
bun run lint
bun run typecheck
bun run test:config
bun run build
bun x --no-install playwright install --no-shell chromium
bun run test
```

Playwright serves the production build on port 3100 and checks the six workspace
destinations in Arabic and English, locale persistence, and keyboard navigation.
Check affected layouts by hand in both languages at narrow and wide viewports.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the actual deployment origin before building production.
Localized canonical URLs and reciprocal Arabic/English alternates use this origin;
without it, absolute SEO URLs are omitted and the sitemap is empty.
Do not set a guessed production domain. Fonts are loaded through `next/font`
(Inter and IBM Plex Sans Arabic); builds need access to Google's font service.
