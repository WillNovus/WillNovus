# willnovus.com

Personal site of Will Gabriel: AI engineer, trained as a chemist. One page for now (a blog, a newsletter and a gallery are planned; see [Roadmap](#roadmap)), built with [Astro 7](https://astro.build) as a fully static site and deployed on [Render](https://render.com).

- **Design:** scientific minimalism, architectural geometry, a cosmic backdrop. Obsidian and Graphite surfaces, Warm Ivory text, Slate Blue metadata, Muted Brass only for headline numbers and the motto. Instrument Serif, Inter and JetBrains Mono, self-hosted at build time.
- **The sheet:** the page is drawn like an observatory plate. A fixed frame, a réseau grid that matches the 12-column layout, registration marks where rules meet the frame, and "Fig." and "Plate" labels on every diagram and photograph.
- **No client framework:** small scripts handle the star field, line-draw reveals, scroll-spy and the mobile menu. The star field pauses off screen, and everything respects `prefers-reduced-motion`.

## Develop

```bash
cd site
npm install
npm run dev        # http://localhost:4321
npm run build      # production build to ./dist
npm run preview    # serve ./dist
npm run check      # type-check .astro / .ts files
npm run photos     # regrade photos/*.jpeg into src/assets (see below)
npm run og         # re-render public/og.png + apple-touch-icon.png (build first; needs Chrome)
```

Node ≥ 22.23 (see `.node-version`).

## Where things live

```
site/
├─ astro.config.mjs        ← site URL, fonts, integrations
├─ photos/                 ← source photos, as supplied
├─ public/                 ← favicon, og.png, touch icon (copied as-is)
├─ scripts/
│  ├─ treat-photos.mjs     ← grades photos/ into the palette → src/assets
│  ├─ og.mjs               ← renders og.html / apple-touch-icon.html with the site's fonts
│  └─ og.html, apple-touch-icon.html
├─ archive/v1/             ← the previous site, kept whole for reference (not built)
└─ src/
   ├─ site.config.ts       ← name, email, links, FIDE rating, analytics
   ├─ pages/               ← index (the one page), 404, robots.txt
   ├─ sections/            ← Hero, Intro, Work, About, Research, Contact
   ├─ components/          ← Header, Footer, Sky (star field), Reticle, Plate, SectionHead, …
   │  └─ figures/          ← Figs. 1–7: Molecule, ResearchTime, AgentMesh, VerificationError, ResearchFigure
   ├─ lib/                 ← chess board: Chess.com lookup, replay, saved game
   ├─ layouts/Base.astro   ← page shell, reveal and copy-to-clipboard scripts
   ├─ assets/              ← graded photos (Astro makes AVIF/WebP sizes at build)
   └─ styles/global.css    ← tokens, type scale, plates, motion utilities
```

### Editing

- **Contact details:** the email address and WhatsApp number live in `src/site.config.ts`. The Contact section and the footer read them from there.
- **Copy** lives in the section files under `src/sections/`. Project bullets and tags are in the `projects` array at the top of `Work.astro`; research repos are in `Research.astro`.
- **FIDE rating:** set `fideRating` in `src/site.config.ts`. While it is empty the Chess note says "FIDE-rated player" without a number.
- **Chess board:** it replays the latest win of `CHESS_USERNAME` (in `src/site.config.ts`). The visitor's browser asks Chess.com's public API as the board nears the viewport and keeps the answer for 30 minutes. If Chess.com doesn't respond, the saved win in `src/lib/chess-fallback.ts` stays on the board.
- **Photos:** replace `photos/portrait.jpeg` or `photos/workbench.jpeg`, run `npm run photos`, then rebuild.
- **Brass** is reserved for the key numbers (2.8×, $0.35, 33%) and the motto. Use the `.metric` class only for those. Other numbers use `.num`.
- **Stars behind text:** add `data-sky-clear` to any text placed over a star field, and the sky fades out around it.

## Roadmap

The site is one page today and will grow in stages. Each addition keeps the sheet's rules: section heads on the frame, media in plates, Brass only for headline numbers.

### Blog

- **Routes:** `/blog` for the index, `/blog/<slug>` for posts, and an RSS feed at `/rss.xml`.
- **Content:** Markdown or MDX files in `src/content/blog/`, set up as a content collection in `src/content.config.ts` (title, description, date, tags, draft).
- **Navigation:** add "Blog" to the `nav` array in `src/components/Header.astro`. Once there are posts, add a short "Latest writing" list to the homepage.
- **Head start:** v1 had all of this working: `archive/v1/src/content.config.ts`, `archive/v1/src/pages/writing/`, `archive/v1/src/layouts/Article.astro` and `archive/v1/src/pages/rss.xml.ts`. `@astrojs/mdx` and `@astrojs/rss` are still installed. Port it, restyle it for v2, and register `mdx()` in `astro.config.mjs`.

### Newsletter

- **How:** the site is static, so the sign-up form posts straight to the newsletter provider. Buttondown, Kit, Beehiiv and Substack all offer an embeddable form endpoint. No server is needed.
- **Where:** a compact sign-up block at the end of the Contact section, in the footer, and at the end of each blog post.
- **Rules:** one email field, the provider's double opt-in, and a line on how often it goes out. Put the provider's form URL in `src/site.config.ts` and show the block only when it is set, so the page never shows a dead form.

### Gallery and video

- **Section:** a Gallery section on the homepage (or a `/gallery` page if it grows), each photo or still in a plate with a caption, like Plates I and II.
- **The short video:** a poster frame, no autoplay, `preload="none"`, captions in a WebVTT file (`<track kind="captions">`) and a transcript beneath.
- **Hosting:** use a video host (YouTube in privacy-enhanced mode behind a click-to-play poster, Vimeo, Cloudflare Stream or Mux) rather than the repo, so the repository and the static site stay light. Grade stills with `npm run photos` so they match the palette.

### Open items from the copy

- [ ] FIDE rating: set `fideRating` in `src/site.config.ts`.
- [ ] One outcome metric for Trybe, once there is a real number to quote.
- [ ] Role labels: check Trybe "Engineering Lead" and Kite "Data & ML Engineer" against the CV and LinkedIn.
- [ ] Lab line in `src/sections/Research.astro`: check that "working with XPS, XRD, and SEM" matches the hands-on work.
- [ ] Domain: point `willnovus.com` at Render (DNS records below).

## Deploy on Render

The Blueprint is at the **repo root** in [`../render.yaml`](../render.yaml). It defines one free static site, built from `site/` on the **`website` branch**, with security headers, long-lived caching for `/_astro/*` and the custom domain. The repo's `main` branch (the GitHub profile README) is untouched.

1. Push the `website` branch to GitHub.
2. In Render: **New → Blueprint**, connect `WillNovus/WillNovus`, choose the **`website`** branch (the Blueprint file lives there), and apply. The first build runs `npm ci && npm run build` and publishes `dist/`.
3. Point the domain at Render. The Blueprint adds `willnovus.com`, and Render adds `www.willnovus.com` itself and redirects it to the root. In Namecheap: **Domain List → Manage → Advanced DNS**.

   First delete the parking records: the `www` CNAME to `parkingpage.namecheap.com`, the URL Redirect record on `@`, and any other `A`, `AAAA` or `CNAME` records on `@` or `www`. Leave `MX` and `TXT` records alone. Then add:

   | Type  | Host  | Value                       | TTL   |
   |-------|-------|-----------------------------|-------|
   | A     | `@`   | `216.24.57.1`               | 1 min |
   | CNAME | `www` | `willnovus-ai.onrender.com` | 1 min |

   Check both values against the service's **Settings → Custom Domains** page in Render, which shows the exact records (the `.onrender.com` hostname gets a suffix if the name was taken). Render uses IPv4 only, so leave out `AAAA` records. Once DNS resolves, click **Verify**. Render then issues the TLS certificates. A 502 in the first few minutes after verification is normal.
4. Every push to `website` that touches `site/` redeploys. Pushes elsewhere in the repo are ignored.

To deploy from `main` later, merge `website` into `main` and change `branch` in `render.yaml` (or delete it: Render defaults to the repo's default branch).

**Changing the domain:** update `domains` and `SITE_URL` in `render.yaml`, the fallback in `astro.config.mjs` and `.env.example`, `domain` in `src/site.config.ts`, and the footer line in `scripts/og.html`. Then run `npm run build && npm run og`. A subdomain such as `ai.willnovus.com` needs only a CNAME to the `.onrender.com` hostname, and Render adds no `www` for it.

Render serves `404.html` automatically for unknown paths. No rewrite rules are needed.
