# @va-health/design-system

Shared brand tokens for every app in the VA Health & Wellness monorepo
(`va-health-v2`, `peptides`, …). Tokens-only for now — UI components stay in
each app until a second consumer needs the same primitive.

## Usage

In your app's main stylesheet (e.g. `src/styles/global.css`):

```css
@import "tailwindcss";
@import "@va-health/design-system/tokens.css";
```

Order matters: Tailwind must be imported first so the `@theme` block in
`tokens.css` is picked up and exposed as utilities
(`text-brand-gold`, `font-display`, `rounded-pill`, `max-w-container-site`,
`.container-site`, etc.).

Fonts (Outfit display, Inter body) must be loaded by each app's
`BaseLayout` `<head>` — this package only declares the CSS variable names.

## What's in the box

- Brand color palette (gold, navy, cream, sky, text, muted)
- Type stack variables (`--font-display`, `--font-body`)
- Pill / card radii
- Site container width
- Base resets (typography, smooth scroll, focus ring, reduced-motion)
- `.container-site` utility
