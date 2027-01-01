# Bundling & Release Guide

Each template is authored using shared packages inside `packages/`, then **bundled as a standalone product** for the target platform so buyers never receive monorepo internals or unused templates.

## Bundle Targets (`bundles/`)

| Target | Best For | Output Expectations |
|---|---|---|
| `static-html/` | Gumroad, Lemon Squeezy, ThemeForest | Plain HTML/CSS/JS + local assets, works by opening `index.html` or dropping on any host |
| `react-nextjs/` | Developers & SaaS buyers | Standalone Next.js/React project with its own `package.json` and zero workspace links |
| `astro/` | Fast marketing & content sites | Standalone Astro project with clean content collections and minimal JS |
| `framer-webflow/` | No-code marketplace buyers | Handoff specs, exported SVGs/images, style tokens, and remix/setup docs |
| `shopify/` | Ecommerce merchants | Theme sections/templates formatted per Shopify theme structure |

## Packaging Rules

- **No monorepo leaks:** Resolve/copy used components and tokens into the exported bundle so the buyer's folder runs independently.
- **No committed zips:** All build artifacts and release zips go into `dist/` or `releases/` (both gitignored).
- **Per-product documentation:** Every shipped bundle includes a concise buyer `README.md` covering setup, editing colors/fonts, replacing images, and license terms.
- **Demo content:** Use only original copy and properly licensed/open-license placeholder assets.

## Pre-Release QA Checklist

- [ ] Tested on mobile, tablet, and desktop breakpoints
- [ ] All links, forms, and interactive states verified (no console errors)
- [ ] Color contrast, heading hierarchy, and alt text checked
- [ ] Meta tags, Open Graph preview, and favicon configured
- [ ] Performance smoke check (optimized images, no unused scripts/assets)
- [ ] Clean install/open test performed outside the monorepo
- [ ] Buyer README & license file included
- [ ] Product status updated in `docs/catalog.md`
