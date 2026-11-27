# Nafew Mustafa — portfolio site

A warm, hand-drawn portfolio: stick-figure stories about my engineering work, small-business projects and teaching, plus short illustrated articles.

- **Fast and always up.** The site builds to plain static files with no server or database, so any CDN can host it for free and it handles traffic spikes without effort.
- **Easy to edit.** Every word lives in a Markdown file or one data file. You never touch layout code to change text.
- **Easy to draw.** Each sketch is one small file. Drop it into any article with `<Sketch name="..." />`.
- **Interactive.** Readers can suggest names for interactive AI-based games, share stories with one tap, and follow new notes by RSS.

Built with [Astro](https://astro.build) and MDX (Markdown that can include sketches).

---

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install        # once
npm run dev        # live preview at http://localhost:4321 — edits show up instantly
npm run build      # makes the finished site in dist/
npm run preview    # serve dist/ locally to double-check the build
```

### Edit text right on the page

Run `npm run dev`, open the site, and click **✎ Edit** in the bottom-right corner. Every piece of text you can change gets a dashed outline on hover. Click it, type, then click away or press **Enter** to save (**Esc** cancels). The change is written straight into the source file (`src/data/home.json`, a file's frontmatter, or the Markdown paragraph itself) and the page reloads with it. In paragraphs, **Cmd+B** / **Cmd+I** make bold and italic.

This only exists under `npm run dev`. The built site has no editor, no edit endpoint and no extra markup. Things it can't edit (sketches, dates, links, adding or deleting paragraphs) are still edited in the files.

---

## Where everything lives

```
src/
├── site.config.ts          ← your name, email, links, site URL, form endpoint
├── data/home.json          ← home-page words (hero, numbers, teaching, contact…)
├── content/
│   ├── experience/*.mdx    ← one file per job (AT&T, Rivr, Prescient)
│   ├── projects/*.md       ← small-business project cards
│   └── notes/*.mdx         ← articles → /notes/<file-name>/
├── sketches/*.astro        ← one file per stick-figure drawing (auto-registered)
├── components/             ← building blocks (cards, captions, the name form…)
│   └── sketch/             ← Sketch wrapper, Stick figure helper, wobble filter
├── styles/global.css       ← colours, fonts, spacing (design tokens at the top)
├── layouts/BaseLayout.astro← <head>, header, footer shared by every page
└── pages/                  ← routes: home, /notes/, each article, 404, rss.xml
scripts/                    ← helpers: new sketch, new note, export all text
CONTENT.md                  ← map of every section and the file that holds its text
```

### "I want to change…"

| What | Edit this |
|---|---|
| My name, email, LinkedIn, GitHub, site address | `src/site.config.ts` |
| Hero headline, numbers row, Teaching blurbs, contact line | `src/data/home.json` |
| The small-business pitchfork story captions | `src/data/home.json` → `now.story` |
| A job's description, dates or sketches | `src/content/experience/<job>.mdx` |
| A small-business project card | `src/content/projects/<project>.md` |
| An article | `src/content/notes/<article>.mdx` |
| A drawing | `src/sketches/<SketchName>.astro` |
| Colours or fonts site-wide | top of `src/styles/global.css` |
| The menu | `src/components/Header.astro` |

To read every word on the site in one place (to proofread or share with a reviewer), run `npm run content:export`. It writes **`CONTENT_EXPORT.md`**.

---

## Writing an article

```bash
npm run new:note "Why I tutor on weekends"
```

This creates `src/content/notes/why-i-tutor-on-weekends.mdx` as a **draft**, which stays hidden from the live site. Open it, write, preview with `npm run dev`, then set `draft: false` to publish.

The top of every article (the "front matter") controls how it appears:

```yaml
---
title: Why I tutor on weekends
summary: One or two sentences for the card on the home page.
kicker: notes                 # small handwritten label above the title
order: 5                      # lower numbers come first
thumbnail: TeachTangent       # sketch shown on the card (any name in src/sketches/)
placement: notes              # "notes" = Thoughts & Beliefs grid, "teaching" = Teaching section
published: "2026-11-25"
draft: false
---
```

Below that, write normal Markdown: `**bold**`, `*italics*`, `[links](https://…)`, `## headings`, lists. You can also use these components anywhere, with no import line:

```mdx
<Sketch name="TeachRadium" />

<Caption>A handwritten line between sketches, with an **orange** highlight.</Caption>

<NameSuggestions question="What should we call these?" starters={['PLAI', 'Quest Lessons']} topic="Name ideas" />
```

If you forget a required field or misspell a sketch name, `npm run dev` and `npm run build` tell you exactly what's wrong.

**Adding a job or project:** copy an existing file in `src/content/experience/` or `src/content/projects/`, rename it and edit it. For an ongoing job, leave out `end:` and it shows "Present".

---

## Making a stick-figure sketch

### Option A: start from the template (recommended)

```bash
npm run new:sketch TutorsLevelUp
```

Open `src/sketches/TutorsLevelUp.astro`:

```astro
<Sketch viewBox="0 0 1000 300" label="Sketch: a tutor high-fives a student holding an A+ test">
  <g class="ink">                                   <!-- everything in here looks hand-drawn -->
    <Stick x={150} y={100} mood="happy" arms="wave" />
    <Stick x={320} y={110} size={0.8} mood="cool" arms="up" />
    <rect x="420" y="70" width="200" height="130" rx="10" fill="#FFFFFF" />
  </g>
  <text x="440" y="140" font-size="26" fill="#1E1E1E">A+</text>  <!-- words go OUTSIDE the ink group -->
</Sketch>
```

Then use it in any article: `<Sketch name="TutorsLevelUp" />`.

**`<Stick>` options**

| Prop | Values | Default |
|---|---|---|
| `x`, `y` | centre of the head | required |
| `size` | `1` = normal (about 180 units tall), `0.6` = small | `1` |
| `mood` | `happy` `sad` `angry` `sleepy` `cool` (sunglasses) `neutral` | `happy` |
| `arms` | `down` `up` `wave` `point-right` `point-left` `crossed` `hold-right` | `down` |
| `fill` | head colour | `#FFE38F` (yellow) |

**House palette:** ink `#1E1E1E`, yellow `#FFE38F`, sun `#FFC94D`, orange labels `#B4410F`, green `#2F9E44`, red `#E03131`, grey `#868E96`, white `#FFFFFF`.

**Rules of thumb**
- `viewBox="0 0 1000 300"` is a wide strip, and `0 0 640 320` suits a single scene. Coordinates run from the top-left corner.
- Always write a real `label`. It's what screen readers say instead of showing the picture.
- Use one idea per sketch, two panels at most (before | after) with a dashed divider: `<path d="M500 40 V280" stroke-dasharray="8 10" stroke="#868E96" />`.

### Option B: draw it in Excalidraw

1. Draw in [excalidraw.com](https://excalidraw.com), then use **Export image → SVG** with the background turned off.
2. For a quick result, save it as `public/sketches/my-drawing.svg` and put `<img src="/sketches/my-drawing.svg" alt="what it shows" />` in your article.
3. To match the site's style exactly, open the SVG, copy the `<path>` elements into a new sketch file's `<g class="ink">`, and set the `viewBox` to the one in the exported file.

### Option C: copy a sketch that's close

All 19 existing sketches are in `src/sketches/`. Copy one, rename it and change what you need.

To make the hand-drawn wobble stronger or weaker everywhere, change `scale` in `src/components/sketch/SketchFilter.astro`.

---

## Reader interaction

| Feature | Where | Notes |
|---|---|---|
| **Name-suggestion form** | "Every new teaching tool…" article | See setup below |
| **Share button** | bottom of every article | Uses the phone's share sheet; on desktop it copies the link |
| **RSS feed** | `/rss.xml`, linked in the footer | Readers get new notes automatically |
| **Sitemap** | `/sitemap-index.xml` | Helps search engines find every page |

**Set up the name-suggestion form (5 minutes):** create a free form at [formspree.io](https://formspree.io) and paste its endpoint into `formEndpoint` in `src/site.config.ts`. Suggestions then land in your inbox and Formspree dashboard, and readers see "Thank you!". Until you do this, the form opens the reader's email app with their ideas filled in, addressed to `email`.

**Ideas for more interaction later**
- Comments on articles with [Giscus](https://giscus.app), which is free and stores comments in GitHub Discussions.
- A teacher-newsletter signup (Buttondown or ConvertKit), embedded with a small form like `NameSuggestions`.
- Privacy-friendly analytics ([Plausible](https://plausible.io) or Cloudflare Web Analytics) to see which stories people read. It's one `<script>` line in `BaseLayout.astro`.
- A "which name do you like best?" poll that reuses `NameSuggestions` with fixed options.

---

## Publishing the site

First set `url` in `src/site.config.ts` to your real address. The sitemap, RSS feed and share links depend on it.

| Host | Steps |
|---|---|
| **Netlify** | Push to GitHub → "Add new site" → pick the repo. `netlify.toml` already has the settings. |
| **Vercel** | Push to GitHub → "New Project" → pick the repo. It detects Astro automatically. |
| **Cloudflare Pages** | Connect the repo; build command `npm run build`, output folder `dist`. |
| **GitHub Pages** | Push to `main`; in repo Settings → Pages, choose **GitHub Actions**. `.github/workflows/deploy.yml` handles the rest. For a `username.github.io/repo` address, set `basePath: '/repo'` in `site.config.ts`. |

All four give you free HTTPS, a global CDN and automatic redeploys on every push. Add a custom domain in the host's dashboard.

### Why this setup scales
- **No server to go down.** Pages are pre-built HTML served from CDN edges worldwide.
- **Fonts are bundled** through `@fontsource`, so the site doesn't depend on Google Fonts and loads fast.
- **Light pages.** Sketches are inline SVG (a few KB each, no image requests), and only the name form and share button ship JavaScript.
- **Content scales.** A 50th article is just another `.mdx` file, and the home page, notes index, article links, RSS and sitemap all update themselves.
- **Built-in safety net.** The build checks every content file's fields and every sketch name before anything goes live.

---

## Before launch checklist

- [ ] `src/site.config.ts`: `url`, `email`, `links.linkedin`, `links.github`
- [ ] `src/content/experience/rivr.mdx` and `prescient.mdx`: add `start:` / `end:` dates
- [ ] `formEndpoint` set up (optional, but makes the name form store responses)
- [ ] Run `npm run content:export` and proofread `CONTENT_EXPORT.md`
- [ ] `npm run build` passes
