# Digital Products — Web Templates Monorepo

A monorepo for designing, building, and packaging **20+ high-demand web templates** from shared components and design tokens, then bundling each product differently depending on the target platform and marketplace.

## Target Niches

- **Coaching & Consulting** (`templates/coaching-consulting/`) — Business coaches, executive mentors, consultants, and advisory firms.
- **SaaS & Tech Startups** (`templates/saas-tech/`) — SaaS marketing sites, AI tools, developer products, waitlists, and pricing pages.
- **Creator, Podcaster & Newsletter Hubs** (`templates/creator-media/`) — Creators, podcasts, YouTubers, newsletter archives, and media kits.
- **Ecommerce** (`templates/ecommerce/`) — Single-product launches, DTC storefronts, digital product shops, and lookbooks.
- **Creative Studios & Portfolios** (`templates/portfolios-studios/`) — Design studios, agencies, photographers, and independent creatives.

See [docs/catalog.md](docs/catalog.md) for the initial 20-product roadmap and status tracker.

## Repository Structure

```text
Digital Products 2027/
├── packages/                    # Shared building blocks reused across templates
│   ├── ui/                      # Core UI primitives (buttons, forms, cards, nav, modal)
│   ├── sections/                # Composable sections (hero, pricing, FAQ, testimonials, CTA)
│   ├── tokens/                  # Design tokens (colors, typography, spacing, theme presets)
│   ├── utils/                   # Shared helpers (SEO meta, schema, analytics, icons)
│   └── assets/                  # Reusable SVGs, open-licensed placeholders, mockups
│
├── templates/                   # Individual sellable template products (20+ goal)
│   ├── coaching-consulting/
│   ├── saas-tech/
│   ├── creator-media/
│   ├── ecommerce/
│   └── portfolios-studios/
│
├── bundles/                     # Platform-specific export configs & wrapper templates
│   ├── static-html/             # Plain HTML/CSS/JS bundles (Gumroad, Lemon Squeezy, etc.)
│   ├── react-nextjs/            # React / Next.js source bundles
│   ├── astro/                   # Astro static marketing bundles
│   ├── framer-webflow/          # Specs, asset packs, and handoff checklists
│   └── shopify/                 # Storefront / theme packaging configs
│
├── scripts/                     # Automation for building, checking, and zipping releases
├── docs/                        # Product catalog, bundling guide, QA checklists
│   ├── catalog.md
│   └── bundling-guide.md
├── dist/                        # Generated builds & downloadable zips (gitignored)
├── .gitignore
└── README.md
```

## How Sharing & Platform Bundling Works

1. **Build shared pieces once** in `packages/` (`ui`, `sections`, `tokens`, `utils`, `assets`).
2. **Compose products** inside `templates/<niche>/<product-slug>/`, overriding theme tokens, copy, layouts, and niche-specific sections.
3. **Bundle per platform** using the target setup in `bundles/` when a template is ready to ship (outputs go to gitignored `dist/` as clean, standalone buyer-ready packages with zero monorepo bloat).
4. **Ship & track** progress in [docs/catalog.md](docs/catalog.md).

See [docs/bundling-guide.md](docs/bundling-guide.md) for the packaging rules and pre-release QA checklist.

## Naming Conventions

- **Template folder:** lowercase kebab-case under its niche (e.g., `templates/saas-tech/launchpulse/`).
- **Versioning:** semantic versioning per template (`v1.0.0`) inside each product's own README/manifest, so updating one template never breaks others.
- **Releases:** packaged archives live in `dist/` or `releases/` locally and are **never committed to Git**.

## Git Workflow

- `main` holds stable templates and shared packages.
- Feature/product branches: `template/<slug>` or `pkg/<name>` (e.g., `template/launchpulse`, `pkg/pricing-sections`).
- Commit messages: short and scoped (e.g., `feat(ui): add responsive navbar`, `feat(saas-tech): scaffold launchpulse`).

## Next Steps

- [ ] Choose primary authoring stack (e.g., Astro + Tailwind, Next.js + Tailwind, or Vite + React) and add workspace config (`pnpm-workspace.yaml` / `package.json`).
- [ ] Build foundational tokens (`packages/tokens/`) and core sections (`packages/sections/`).
- [ ] Ship Template #1 end-to-end (build → bundle → test → publish) to validate the workflow before scaling to 20+.
