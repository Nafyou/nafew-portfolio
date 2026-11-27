import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.ts';
import inlineEditor from './src/integrations/inline-editor.mjs';

// The whole site is built to plain static files (HTML, CSS, a little JS),
// so it can be hosted on any CDN: Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3...
export default defineConfig({
  site: site.url,
  // If you host at a sub-path (e.g. username.github.io/portfolio), set base: '/portfolio'.
  base: process.env.ASTRO_BASE_PATH || site.basePath || '/',
  trailingSlash: 'always',
  // inlineEditor only does anything under `npm run dev`: click-to-edit text that saves to src/.
  integrations: [mdx(), sitemap(), inlineEditor()],
  output: 'static',
});
