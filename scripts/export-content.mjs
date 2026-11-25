// Usage: npm run content:export
// Writes CONTENT_EXPORT.md: every word on the site, in page order, in one file.
// Handy for proofreading, sharing with a reviewer, or pasting into an application.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const home = JSON.parse(readFileSync('src/data/home.json', 'utf8'));
import { site } from '../src/site.config.ts';

const read = (dir) =>
  readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const raw = readFileSync(`${dir}/${f}`, 'utf8');
      const [, fm = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
      const meta = Object.fromEntries(
        fm.split('\n').filter((l) => /^\w+:/.test(l))
          .map((l) => { const i = l.indexOf(':'); return [l.slice(0, i), l.slice(i + 1).split(' #')[0].trim().replace(/^["']|["']$/g, '')]; }),
      );
      return { file: `${dir}/${f}`, meta, body: body.trim() };
    })
    .sort((a, b) => Number(a.meta.order) - Number(b.meta.order));

// Turn MDX components into readable placeholders.
const clean = (s) => s
  .replace(/<Sketch name="(\w+)"\s*\/>/g, '[sketch: $1]')
  .replace(/<Caption>([\s\S]*?)<\/Caption>/g, '> $1')
  .replace(/<NameSuggestions[\s\S]*?\/>/g, '[name-suggestion form]')
  .replace(/<p class="lede">([\s\S]*?)<\/p>/g, '_$1_');
const strip = (s) => s.replace(/<[^>]+>/g, '');

const out = [];
const h = (n, t) => out.push(`${'#'.repeat(n)} ${t}\n`);
const p = (t) => out.push(`${t}\n`);

h(1, `${site.name} — all site text`);
p(`_Generated ${new Date().toISOString().slice(0, 10)} by \`npm run content:export\`. Edit the source files listed, not this file._\n`);

h(2, 'Home page'); p('_Source: src/data/home.ts unless noted._\n');
h(3, 'Hero'); p(`**${home.hero.kicker}**\n\n**${home.hero.heading}**\n\n${home.hero.blurb}\n\n[sketch: ${home.hero.sketch}]`);
h(4, 'Proof strip'); home.hero.proof.forEach((x) => p(`- **${x.big}** ${x.small}`));
h(3, `${home.experience.kicker}: ${home.experience.heading}`); p('_Source: src/content/experience/_\n');
for (const j of read('src/content/experience')) {
  h(4, `${j.meta.company} · ${j.meta.role} (${j.meta.kind}${j.meta.start ? `, ${j.meta.start} → ${j.meta.end || 'present'}` : ''})`);
  p(`_${j.file}_\n\n${j.meta.impact ? `**Result:** ${j.meta.impact}\n\n` : ''}${clean(j.body)}`);
}
h(3, `${home.now.kicker}: ${home.now.heading}`); p(home.now.blurb);
home.now.story.forEach((s) => p(`[sketch: ${s.sketch}]\n\n> ${strip(s.caption)}`));
p('_Project cards — source: src/content/projects/_\n');
for (const pr of read('src/content/projects')) { h(4, pr.meta.title); p(`_${pr.meta.client} — ${pr.file}_\n\n${pr.body}${pr.meta.impact ? `\n\n**Result:** ${pr.meta.impact}` : ''}`); }
h(3, `${home.teaching.kicker}: ${home.teaching.heading}`); p(home.teaching.blurb);
h(4, home.teaching.feature.title); p(home.teaching.feature.intro); p(`**Result:** ${home.teaching.feature.impact}`); home.teaching.feature.steps.forEach((s) => p(`- **${s.name}** ${s.text}`)); p(`**Next:** ${home.teaching.feature.next}`);
home.teaching.side.forEach((c) => { h(4, c.title); p(c.text); });
h(3, `${home.notes.kicker}: ${home.notes.heading}`); p('_Cards link to the articles below._');
h(3, 'Contact'); p(`**${home.contact.heading}**\n\n${home.contact.blurb}\n\n${site.email} · ${site.links.linkedin} · ${site.links.github}`);

h(2, 'Articles'); p('_Source: src/content/notes/ — each becomes /notes/<file-name>/_\n');
for (const n of read('src/content/notes')) {
  h(3, `${n.meta.title}${n.meta.draft === 'true' ? ' (DRAFT)' : ''}`);
  p(`_${n.file} · shown in: ${n.meta.placement || 'notes'} · card summary: ${n.meta.summary}_\n`);
  p(clean(n.body));
}

writeFileSync('CONTENT_EXPORT.md', out.join('\n'));
console.log('Wrote CONTENT_EXPORT.md');
