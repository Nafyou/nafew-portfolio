# What's on the site, and where it lives

A map of every page and section: what it says, which sketches it uses, and the file to edit.
For the **full text in one document**, run `npm run content:export` and open `CONTENT_EXPORT.md`.

## The story the site tells

1. **Who I am, with numbers.** I build AI tools for local businesses and classrooms, then teach people to use them. A proof strip of four results sits right under the hero.
3. **Proof I can ship.** AT&T, Rivr and Prescient, each told as a stick-figure story.
4. **What I do now.** I win over skeptical small businesses by showing up with something already built, then cover the projects themselves.
5. **Teaching.** The MCAT agent pipeline, lesson games, the research newsletter, and the "every new tool sounded unnecessary" article with the naming form.
6. **What drives me.** Three personal essays.
7. **Contact.**

---

## Home page `/`

| # | Section | What it says | Sketches | Edit |
|---|---|---|---|---|
| 1 | Hero | "I help the businesses and classrooms in my community put AI to work." Engineer's toolkit + 7 years teaching. | `Hero` (me at a whiteboard, tan θ = h/d) | `data/home.json` → `hero` |
| 2 | Proof strip | $2M+ in AT&T revenue · MCAT 58% → 100% · 0 → 1000s views · 3,000+ hours teaching over 7+ years. | — | `data/home.json` → `hero.proof` |
| 3 | Professional Experience | Three job stories (below). | see below | `content/experience/*.mdx` |
| 4 | Now: small businesses | Tech debt vs. AI's technical credit. A two-panel story, then four cards. | `ShopFirstKnock`, `ShopSomethingBuilt` | story: `data/home.json` → `now`; cards: `content/projects/*.md` |
| 5 | Teaching | MCAT three-agent pipeline (Auditor, Question generator, Storyteller), lesson games, research newsletter, plus a featured article card. | `ToolsThroughHistory` on the card | `data/home.json` → `teaching`; card from the article's front matter |
| 6 | What drives me | Cards for three essays. | each article's `thumbnail` | front matter in `content/notes/*.mdx` |
| 7 | Contact (footer) | "Let's bring AI to Main Street, and to the classroom." Email, LinkedIn, GitHub, RSS. | — | `data/home.json` → `contact`; links in `site.config.ts` |

### Professional Experience

| Job | Dates | Story | Sketches | File |
|---|---|---|---|---|
| AT&T · Software engineer, DevEx | July 17, 2023 – June 17, 2025 (full-time) | One API → DevEx "vortex" → a polished web UI, and the business team is happy. Silly for one API, essential at AT&T's scale: hundreds of teams, business team SUPER happy. | `AttOneApi`, `AttAtScale` | `content/experience/att.mdx` |
| Rivr Streaming · Software engineering intern | **dates needed** | Before: a streamer tangled in wires. After: one GO LIVE button (React UI I built). | `RivrBeforeAfter` | `content/experience/rivr.mdx` |
| Prescient Security · Intern | **dates needed** | Attackers try every hidden door, so the URL fuzzer tries them first, and my dashboard flags what's exposed. | `PrescientFuzzer` | `content/experience/prescient.mdx` |

### Small-business projects (cards)

| Card | Client line | File |
|---|---|---|
| A leads platform for a business that never sleeps | Mar&Mostak · 20-year construction & real estate firm | `content/projects/mar-mostak.md` |
| From typing every form to entering it instantly | Tax auditors · experimental | `content/projects/tax-auditors.md` |
| Sites and dashboards owners actually use | Restaurants, real estate, grocery | `content/projects/local-sites.md` |

---

## Articles `/notes/…`

| Article | URL | Where its card shows | Sketches | Big idea |
|---|---|---|---|---|
| Why I became an engineer | `/notes/why-i-became-an-engineer/` | What drives me | `EngineerEncyclopedia`, `EngineerPredictions`, `EngineerBystanders` | Dad's 1980s encyclopedia; things don't just happen; don't be a bystander. |
| Why I love teaching | `/notes/why-i-love-teaching/` | What drives me | `TeachTangent`, `TeachRadium`, `TeachFourier` | Tangent, radium vs calcium, bits, Fourier and bridges: education lets you see the world anew. |
| Why I make games | `/notes/why-i-make-games/` | What drives me | `GamesPainPoints`, `GamesUnknown`, `GamesSlidesVsGame` | Pain points are a limiting lens; fun points to the unknown. |
| Every new teaching tool sounded unnecessary at first | `/notes/every-new-teaching-tool/` | Teaching section | `ToolsThroughHistory`, `ToolsOwnPath`, `ToolsNameIdeas` | Writing → chalkboards → slides → AI games. Has the **name-suggestion form**. |

The full list is also at `/notes/`.

## Other pages

| Page | What | File |
|---|---|---|
| `/notes/` | All articles as cards | `pages/notes/index.astro` |
| 404 | "This page wandered off." Shrugging stick figure | `pages/404.astro` |
| `/rss.xml` | Feed of articles | `pages/rss.xml.js` |

---

## Sketch library (`src/sketches/`)

| Sketch | Shows | Used on |
|---|---|---|
| `Hero` | Me at a whiteboard working out a building's height | Home hero |
| `AttOneApi` | One API → DevEx → web UI → happy business person | AT&T |
| `AttAtScale` | Many APIs → one DevEx → many sites → SUPER happy | AT&T |
| `RivrBeforeAfter` | Tangled wires vs one GO LIVE button | Rivr |
| `PrescientFuzzer` | Sneaky attacker vs URL fuzzer + dashboard | Prescient |
| `ShopFirstKnock` | Owners with pitchforks: "another pitch?" | Home: Now |
| `ShopSomethingBuilt` | Views ↑, sales, tutors improve, pitchfork down | Home: Now |
| `EngineerEncyclopedia` | Dad hands me the encyclopedia | Engineer article + card |
| `EngineerPredictions` | Internet ✓, chess ✓, hyperloop ? | Engineer article |
| `EngineerBystanders` | "Someone will build it…" / "…so I decided to be someone." | Engineer article |
| `TeachTangent` | Measuring a building with tan θ | Teaching article |
| `TeachRadium` | Radium in a "Ca" name tag gets into the bone | Teaching article + card |
| `TeachFourier` | Messy wave = simple waves; bridge | Teaching article |
| `GamesPainPoints` | Squinting at a pain point vs playing catch | Games article + card |
| `GamesUnknown` | "Needs we've met" inside "things we don't know yet" | Games article |
| `GamesSlidesVsGame` | Sleepy slide class vs cheering game class | Games article |
| `ToolsThroughHistory` | Why write? / Why slides? / Why AI games? | Tools article + Teaching card |
| `ToolsOwnPath` | Student's own level path; teacher sees who needs what | Tools article |
| `ToolsNameIdeas` | Figures holding "IAG?", "???", "yours!" signs | Tools article |

---

## Open items

- [ ] Email, LinkedIn and GitHub links (`site.config.ts`)
- [ ] Live site URL (`site.config.ts` → `url`)
- [ ] Rivr and Prescient internship dates
- [ ] Form endpoint for name suggestions (optional)
- [ ] Decide on a name for "interactive AI-based games" once suggestions come in, then update the Tools article
