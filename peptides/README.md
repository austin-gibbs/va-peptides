# peptides

Membership-first peptides storefront for VA Health & Wellness, served at
`peptides.vahealthandwellness.com`. Standalone Astro 5 SSR app with
React islands for interactive bits (cart, intake, account).

This package is part of the monorepo at the repo root. All dependencies
install from the root via npm workspaces; the shared brand tokens come from
[`@va-health/design-system`](../packages/design-system).

## Status

Scaffold-only. Placeholder home, login, and product pages are wired up to
prove brand parity with `va-health-v2` and to verify the React-island
hydration path. No auth, payments, DB, or real product catalog yet.

## Local dev

From the repo root:

```bash
npm install                  # one-time, hoists deps for the whole monorepo
npm run dev -w peptides      # serves on http://localhost:4322
```

The marketing site (`va-health-v2`) keeps `:4321`. The peptides app uses
`:4322` so both can run side by side for visual diffing.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Astro 5 (`output: 'server'`) | Same mental model as the marketing site; static pages still pre-render |
| Adapter | `@astrojs/node` standalone | Mac mini hosting behind Caddy |
| Interactivity | React 19 islands via `@astrojs/react` | Cart, intake, account dashboards |
| Styling | Tailwind 4 + shared brand tokens | Visual parity with the marketing site |

## Layout

```
peptides/
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── public/
└── src/
    ├── components/
    │   ├── layout/        Nav.astro, Footer.astro
    │   └── react/         React islands (e.g. AddToCart.tsx)
    ├── layouts/
    │   └── BaseLayout.astro
    ├── pages/
    │   ├── index.astro
    │   ├── login.astro
    │   └── peptides/[slug].astro
    └── styles/
        └── global.css     imports tailwind + @va-health/design-system tokens
```

## Out of scope right now

- Auth.js / Clerk wiring
- Stripe (subscription + one-off vials)
- Postgres + Drizzle/Prisma
- GHL / Twilio / Resend notifications
- Caddy + DNS for the production subdomain
- LegitScript certification specifics
