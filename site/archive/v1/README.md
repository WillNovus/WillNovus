# ai.willnovus.com

Landing page, portfolio and blog for Will Gabriel's AI Engineering services. Built with [Astro 7](https://astro.build) as a fully static site and deployed on [Render](https://render.com).

- **Design:** strictly monochrome. Black by default, with a one-click invert to white. Geist / Geist Mono / Instrument Serif, self-hosted at build time.
- **Zero client framework:** a few small inline scripts handle the theme toggle, scroll reveals, the hero trace animation and the mobile menu. Everything respects `prefers-reduced-motion`.
- **Content is just files:** case studies, posts, frontiers, problems and the reading list are Markdown/YAML with typed frontmatter.

## Develop

```bash
cd site
npm install
npm run dev        # http://localhost:4321 (drafts visible)
npm run build      # production build to ./dist (drafts hidden)
npm run preview    # serve ./dist
npm run check      # type-check .astro / .ts files
npm run og         # regenerate public/og.png + apple-touch-icon.png (needs Chrome)
```

Node ≥ 22.23 (see `.node-version`).

## Where things live

```
site/
├─ CONTENT_REQUEST.md          ← what's still needed from Will, and where it goes
├─ astro.config.mjs            ← site URL, fonts, integrations
├─ public/                     ← favicon, og.png, touch icon (copied as-is)
├─ scripts/                    ← HTML sources for og.png / apple-touch-icon.png
└─ src/
   ├─ site.config.ts           ← name, email, booking link, availability, socials
   ├─ content.config.ts        ← collection schemas
   ├─ content/
   │  ├─ work/*.md(x)          ← case studies       → /work, /work/<slug>
   │  ├─ writing/*.md(x)       ← blog posts         → /writing, /writing/<slug>, /rss.xml
   │  ├─ frontiers/*.md        ← research takes     → /thinking
   │  ├─ problems/*.md         ← open problems      → /thinking
   │  └─ library.yaml          ← books & papers     → /library
   ├─ components/              ← Hero, AgentTrace, Services, WorkList, AgentGraph, Glyph, …
   ├─ layouts/                 ← Base (shell) and Article (posts & case studies)
   ├─ pages/                   ← routes
   └─ styles/global.css        ← design tokens, type scale, prose
```

### Content rules

- Files starting with `_` (e.g. `_template.md`) are ignored. Copy a template to start a new entry.
- `draft: true` shows the entry in `npm run dev` with a **Draft** badge and removes it from production builds.
- **Writing**, **Thinking** and **Library** drop out of the navigation automatically until they have at least one published entry, so the live site never shows an empty section.
- Use `.mdx` when you want components inside a post (see `work/solaa-ai.mdx`, which embeds `<AgentGraph />`).
- `featured: true` on a case study puts it on the homepage. `order` sorts it, and also picks its generated cover art (halftone / spectrogram / rings).

## Deploy on Render

The Blueprint is at the **repo root** in [`../render.yaml`](../render.yaml). It defines one free static site with `rootDir: site`, security headers, long-lived caching for `/_astro/*` and the custom domain.

1. Push this repo to GitHub.
2. In Render: **New → Blueprint**, select the repo, and apply. The first build runs `npm ci && npm run build` and publishes `dist/`.
3. At your DNS provider for `willnovus.com`, add:

   | Type  | Name | Value                         |
   |-------|------|-------------------------------|
   | CNAME | `ai` | `willnovus-ai.onrender.com`   |

   (Use the exact `.onrender.com` hostname Render shows if it differs.) Render issues the TLS certificate automatically once DNS resolves.
4. Every push that touches `site/` redeploys. Pushes elsewhere in the repo are ignored.

**Changing the sub-domain:** update `domains` and `SITE_URL` in `render.yaml`, the fallback in `astro.config.mjs`, `domain` in `src/site.config.ts`, and the footer text in `scripts/og.html` (then run `npm run og`).

Render serves `404.html` automatically for unknown paths. No rewrite rules are needed.
