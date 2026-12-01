# Status

Newest update first. Add a new dated section at the top each time work is shipped.

## 2026-11-30

**Live at:** https://nafyou.github.io/nafew-portfolio/ (GitHub Pages; every push to `main` redeploys through `.github/workflows/deploy.yml`).

### Shipped in this update

- **Hobbies section** on the home page, with two small puzzles: a word ladder (HOLD → HARD) and a five-by-five ice-sliding puzzle. It also has a "Hobbies" link in the menu and an invitation to email a puzzle idea. Code: `src/components/HobbyGames.astro`.
- **"Thoughts & Beliefs" is now "Essays"** in the menu, the home page, `CONTENT.md` and the README.
- **Restaurant sites card:** reworded the result line in `src/content/projects/local-sites.md`.
- `CONTENT_EXPORT.md` regenerated so it matches the site.

### Done before this update

- Astro site with the stick-figure job stories, small-business projects, teaching section, four articles, résumé page, RSS and sitemap.
- Hero proof strip and result lines on jobs and projects.
- Click-to-edit text editor that runs only under `npm run dev`.
- GitHub repo and GitHub Pages deploy; scroll-linked motion fixed for the production build.

### Next

1. **Confirm the LinkedIn address.** The link was changed to `https://www.linkedin.com/in/nafew-mustafa/` (it was missing `/in/`). The `nafew-mustafa` part was kept from the old link and has not been checked against the real profile.
2. ~~Add the GitHub link~~ Done: the footer now links to `https://github.com/Nafyou`.
3. **Add dates for Rivr and Prescient** (`start:` / `end:` are still commented out in `src/content/experience/rivr.mdx` and `prescient.mdx`).
4. **Set up the name-suggestion form** (optional): paste a Formspree endpoint into `formEndpoint`. Until then the form opens the reader's email app.
5. **Proofread** `CONTENT_EXPORT.md` end to end.
6. **Play both puzzles on a phone** and with a keyboard; they were checked by reading the code and by a passing build, not in a browser.

### Loose ends

- `public/fonts/Excalifont-Regular.woff2` is on disk but not committed. Nothing uses it: the body font is still Nunito. Either delete it or switch `--font-body` in `src/styles/global.css`.
- The repo has an old `gh-pages` branch from the earlier Vite site (last touched 2026-02-03). The deploy no longer uses it, so it can be deleted.
- On this machine `npm` is not on the default PATH; use `/opt/homebrew/bin` (Node 23).
