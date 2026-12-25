# gandra.dev

Personal engineering site for **Sandeep Gandra** — built with **Astro 5**, **Tailwind CSS v4**, **MDX**, **Mermaid**, and **ECharts**, designed around a fast, dual-interaction **Hybrid Terminal / CLI** experience.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

### Production Build & Type Check

```bash
npm run build
npm run preview
```

## Personalizing Profile & Social Links

Edit [src/config/site.ts](./src/config/site.ts) to update your GitHub URL, LinkedIn URL, role, bio tagline, or footer disclaimer in one place.

## Adding Content (Markdown / MDX / Obsidian-Compatible)

Drop standard `.md` or `.mdx` files into:

* `src/content/architecture/` — System design notes (standard ```` ```mermaid ```` fences render automatically as themed SVG diagrams).
* `src/content/data-insights/` — Data analysis write-ups (use `.mdx` to embed interactive ECharts components like `<PortfolioInsightsChart />`).
* `src/content/scripts/` — Shell, UNIX, or Python utilities (supports optional `language`, `usage`, and `dependencies` frontmatter fields).

### Standard Frontmatter

```yaml
---
title: "Post Title"
description: "One-line summary shown in listings and meta tags."
pubDate: 2026-12-25
tags: ["distributed-systems", "python"]
draft: false
---
```

> Setting `draft: true` keeps a post visible during `npm run dev` (with a `DRAFT` badge) and automatically omits it from production builds (`npm run build`).

## Deploying to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Dashboard: **Compute → Workers & Pages → Create → Pages → Connect to Git**.
3. Configure build settings:
   * **Build command:** `npm run build`
   * **Build output directory:** `dist`
   * **Node version:** `22` (also pinned in `.nvmrc`)
4. Attach custom domain **`gandra.dev`** (DNS + HTTPS/HSTS are handled automatically on Cloudflare).
