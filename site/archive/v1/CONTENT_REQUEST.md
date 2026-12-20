# Content request: ai.willnovus.com

The site is scaffolded and builds. Everything on it today comes from your CV and GitHub README. This document lists what I still need from you, and where each answer goes.

**How to answer:** write your answers inline under each question (or as bullets), or skip this file and edit the target file directly. Every section names the file it lands in. Anything marked 🔴 blocks launch. 🟡 makes the site noticeably better. ⚪ is nice to have.

---

## 0. Launch blockers 🔴

| # | Question | Lands in | Current value |
|---|---|---|---|
| 0.1 | Which sub-domain? (`ai.`, `studio.`, `labs.`, `build.` …) | `render.yaml` (`domains`, `SITE_URL`), `astro.config.mjs`, `src/site.config.ts` (`domain`), `scripts/og.html` | `ai.willnovus.com` |
| 0.2 | Which email should appear publicly? A domain address (e.g. `hello@willnovus.com`) reads more professional than Gmail. | `src/site.config.ts` → `email` | `gabrielwill666@gmail.com` (from your README) |
| 0.3 | Booking link (Cal.com / Calendly / SavvyCal) for intro calls? Leave blank to keep "Email me". | `src/site.config.ts` → `bookingUrl` | empty |
| 0.4 | Are you open for work right now? What should the badge say? | `src/site.config.ts` → `availability` | "Taking on select engagements" |
| 0.5 | **Permission check:** can you publicly describe the Solaa AI architecture (diagram, routing, HITL, citation agent)? Is there any NDA? Same question for Kite. | `src/content/work/solaa-ai.mdx`, `kite-tech.md` | Published as written from your CV |
| 0.6 | Do you have DNS access for willnovus.com? Who hosts it? | Needed for the CNAME (see `site/README.md`) | n/a |

## 1. Confirm what I inferred 🔴

I wrote these from your CV. Please confirm or correct each one.

- [ ] **Hero stats** (`src/components/Hero.astro`): "5 specialised agents", "~33% lower cosine-similarity loss", "shipping since 2022", "Trybe live". Are these the four numbers you want to lead with? Do you have stronger ones, such as users, latency, cost saved or reports generated?
- [ ] **Bio** (`src/components/About.astro`): "I trained as an industrial chemist…" and "I care about the unglamorous parts…". I drafted this copy in your voice. Rewrite anything that doesn't sound like you.
- [ ] **Location** (`src/site.config.ts` → `location`): currently "Remote, working worldwide". Do you want a city or timezone shown (e.g. "Lagos · WAT, UTC+1")?
- [ ] **Trybe dates**: when did you start? Is it still "Now"? (`About.astro` timeline + `work/trybe.md`)
- [ ] **Trybe description**: I described it as "gets to know people through a stateful conversational intake, then recommends on personality". What does Trybe actually recommend (people, communities, events)? Fix the one-liner in `work/trybe.md`.
- [ ] **Kite project title**: shown as "Kite Financial" (from kitefinancial.io). Is that the right public name?
- [ ] **Autolytica / Eagle-Finder**: are they independent builds, or were they for a client? Any dates?
- [ ] **Your role title**: "AI Engineer" everywhere. Do you prefer "AI/ML Engineer", "Applied AI Engineer" or something else?
- [ ] **Engagement models** (`src/components/Services.astro` → `models`): Build / Audit / Embed. Do these match how you actually want to sell your time? Add, remove or rename.
- [ ] **Hero headline**: "AI systems that hold up in *production.*" Keep it, or give me alternatives.

## 2. Positioning & services 🟡

Answers here sharpen the copy in `Hero.astro` and `Services.astro`.

1. In one sentence, who is your ideal client? (stage, industry, team size, the moment they call you)
2. What are the top 3 problems clients bring you, in their words, not yours?
3. Industries you want to work in, and any you won't.
4. Pricing approach: fixed-scope, day rate, retainer, or "let's talk"? Do you want ranges on the site? (Ranges filter out bad-fit leads.)
5. Typical engagement length and how soon you can start.
6. What you **don't** do (e.g. no pure prompt-writing, no unscoped "add AI to our app").
7. Testimonials: any quotes from founders or colleagues you can publish with name + title? (Ask Edewor / Mario first.)
8. Logos you're allowed to show.

## 3. Portfolio depth 🟡

For **each** project, the more of these I have, the stronger the case study. Lands in `src/content/work/<project>.md`.

- The headline result as a number (users, accuracy, latency, cost, time saved, revenue).
- One screenshot or screen recording (drop into `src/assets/work/<project>/`).
- An architecture sketch, even a photo of a whiteboard. I'll redraw it in the site style (like the Solaa diagram).
- Repo link, if public.
- The hardest technical decision and why you made it.
- What you'd do differently.

Projects that are **hidden until you fill them in** (they're `draft: true`):

- [ ] **NYC Taxi Demand** (`work/nyc-taxi-demand.md`): data source, model, infra (which cloud / scheduler), metric, repo.
- [ ] **Enron authorship** (`work/enron-authorship.md`): number of authors, accuracy per model (RoBERTa vs BERT vs LSTM), what surprised you, repo or write-up.

Anything missing from the CV that should be here? Open-source contributions, hackathons, talks, Kaggle, papers?

## 4. Library: books & papers ⚪ → `src/content/library.yaml`

The `/library` page (and its nav link) appears automatically once there's at least one entry. Aim for 8–15 to start: quality over volume. For each, give the **title, author(s), year, link** and **one line on why it mattered to you**. That line is what makes the page interesting.

Prompts to get you going:

- **Books that shaped how you engineer.** (e.g. systems design, ML engineering, statistics)
- **Books outside tech that shaped how you think.** (Chess books count.)
- **The 3–5 papers you'd hand a new AI engineer.**
- **Papers behind your current work**: agents, memory, RAG, recommender systems, face recognition (ArcFace? RetinaFace?).
- **What you're reading right now** (`status: reading`) and **what's next** (`status: queued`).
- **Essays / blog posts** you keep coming back to.

Format (copy into `library.yaml`):

```yaml
arcface:
  kind: paper
  title: "ArcFace: Additive Angular Margin Loss for Deep Face Recognition"
  authors: Deng, Guo, Xue, Zafeiriou
  year: 2019
  url: https://arxiv.org/abs/1801.07698
  note: <why it mattered to you>
  favorite: true
```

## 5. Research frontiers: your takes ⚪ → `src/content/frontiers/<slug>.md`

The `/thinking` page shows one card per frontier: a **stance** (bullish / skeptical / watching / building), a **one-line take** and a few short paragraphs. Pick the 4–8 you have genuine opinions on. Strong, specific opinions read better than balanced surveys.

Prompts:

1. **Long-horizon agents.** Will agents reliably complete multi-hour tasks within 2 years? What's the actual bottleneck: planning, memory, tool reliability or evaluation?
2. **Agent memory.** Is "memory" a solved retrieval problem or an unsolved learning problem? What did Mem0 + Qdrant teach you?
3. **Multi-agent vs single-agent.** When is a supervisor + subgraphs worth the complexity, and when is it theatre?
4. **Reasoning models & test-time compute.** How has this changed what you build?
5. **Evals.** How should teams evaluate agentic systems? What do most teams get wrong?
6. **Hallucination & grounding.** Is citation verification a patch or the right architecture?
7. **Small / open models.** DeepSeek, distillation, on-device: where do they win in production?
8. **Recommenders + LLMs.** Will LLM embeddings replace collaborative filtering?
9. **AI in African markets.** What's different about building for users in Nigeria and across Africa (connectivity, cost, language, trust)?
10. **Interpretability.** Do you follow mechanistic interpretability? Does it matter to practitioners yet?
11. **Something we haven't listed** that you think is underrated or overrated.

Template: `src/content/frontiers/_template.md`.

## 6. Problems you want to solve ⚪ → `src/content/problems/<slug>.md`

3–5 problems you'd happily spend years on. For each: the problem in one sentence, why it matters, why now, what you've tried, and whether you're **exploring**, **building**, or **seeking collaborators**.

Prompts: What frustrates you about current AI tooling? What would you build if funding weren't a constraint? What problem from chemistry, education or chess do you think AI could crack? What does Trybe's long-term mission solve?

Template: `src/content/problems/_template.md`.

## 7. Writing ⚪ → `src/content/writing/<slug>.md`

Two **draft outlines** are already in place, built from your Solaa work. They're visible in `npm run dev` and hidden in production:

- `deterministic-routing-for-agents.md`
- `citation-agent.md`

Questions:

1. Which of those two would you write first?
2. 3–5 more post ideas you could write from experience (post-mortems are gold).
3. Cadence you can realistically sustain (monthly is plenty).
4. Do you want a newsletter signup (Buttondown / ConvertKit / Substack)? If yes, which?

## 8. Personal & brand ⚪

- [ ] Professional headshot (square, high-res, ideally B&W or neutral background). Lands in `src/assets/` + `About.astro`.
- [ ] Short bio (≤ 50 words) and long bio (≤ 200 words) for talks and press.
- [ ] Public résumé PDF for a "Download CV" button? **Use a version without your phone number and referees' names.** The current PDFs include both and should not be published as-is.
- [ ] Any talks, podcasts or community events (DSN meetups?) to list?
- [ ] Should the chess section stay? (I think it's a great human detail.) Any rating to show?

## 9. Ops & integrations ⚪

- [ ] **Analytics:** none (current), Plausible, Umami or GA? (Plausible: set `plausibleDomain` in `site.config.ts`.)
- [ ] **Contact form** instead of a mailto link? (Formspree / Basin / a small Render service.)
- [ ] **Render plan:** the static site runs on the free tier. Any reason to choose otherwise?
- [ ] **Repo:** the site currently lives in `site/` inside your GitHub profile repo. Do you want it moved to a dedicated repo (e.g. `WillNovus/ai-site`)? If so, remove `rootDir` from `render.yaml`.
- [ ] Should willnovus.com (root) link to this sub-domain?
