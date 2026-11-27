// RSS feed of the notes, so readers can follow along: /rss.xml
import rss from '@astrojs/rss';
import { site } from '../site.config.ts';
import { home } from '../data/home.ts';
import { getNotes } from '../lib/content.ts';

export async function GET(context) {
  const notes = await getNotes();
  return rss({
    title: `${site.name} — ${home.notes.heading}`,
    description: site.description,
    site: context.site ?? site.url,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.summary,
      link: `${import.meta.env.BASE_URL}notes/${n.id}/`,
      pubDate: n.data.published ? new Date(n.data.published) : undefined,
    })),
  });
}
