// Usage: npm run new:note "My article title"
// Creates src/content/notes/my-article-title.mdx as a draft (hidden until you set draft: false).
import { writeFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('Give it a title:  npm run new:note "Why I tutor on weekends"'); process.exit(1); }

const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const target = `src/content/notes/${slug}.mdx`;
if (existsSync(target)) { console.error(`${target} already exists.`); process.exit(1); }

const orders = readdirSync('src/content/notes')
  .map((f) => Number(/^order:\s*(\d+)/m.exec(readFileSync(`src/content/notes/${f}`, 'utf8'))?.[1] ?? 0));
const order = Math.max(0, ...orders) + 1;
const today = new Date().toISOString().slice(0, 10);

writeFileSync(target, `---
title: ${JSON.stringify(title)}
summary: "One or two sentences for the card on the home page."
kicker: notes
order: ${order}
# thumbnail: EngineerEncyclopedia   ← a sketch name from src/sketches/
placement: notes                    # or: teaching
published: "${today}"
draft: true                         # set to false to publish
---

<p class="lede">An opening line that sets up the story.</p>

Write in plain Markdown. **Bold**, *italics*, [links](https://example.com) and lists all work.

## A section heading

<Sketch name="TeachTangent" />

<Caption>A handwritten line, with an **orange** highlight.</Caption>
`);
console.log(`Created ${target} (draft). Preview it with: npm run dev → http://localhost:4321/notes/${slug}/`);
console.log('Drafts are hidden from the built site; set draft: false when it is ready.');
