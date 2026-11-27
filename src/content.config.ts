// Defines the three kinds of content on the site and the fields each file needs.
// If a file is missing a required field, `npm run build` tells you exactly which one.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Articles: src/content/notes/*.mdx → /notes/<file-name>/
const notes = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),              // shown on cards and in search/social previews
    kicker: z.string().optional(),    // small handwritten label above the title
    order: z.number(),                // lower numbers come first
    thumbnail: z.string().optional(), // a sketch name from src/sketches/ (shown on the card)
    // Where the card appears on the home page: the "What drives me" grid or the Teaching section.
    placement: z.enum(['notes', 'teaching']).default('notes'),
    published: z.string().optional(), // e.g. "2026-11-25"
    draft: z.boolean().default(false),// true = hidden from the site
  }),
});

// Jobs: src/content/experience/*.mdx (shown in the Professional Experience section)
const experience = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    kind: z.enum(['full-time', 'internship', 'contract', 'part-time']).optional(),
    contribution: z.string(),
    start: z.string().optional(), // "2023-07-17"
    end: z.string().optional(),   // leave out for "Present"
    impact: z.string().optional(), // one-line result, highlighted under the intro
    order: z.number(),
  }),
});

// Small-business work: src/content/projects/*.md (cards in the "Now" section)
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    client: z.string(),  // small grey line above the title
    title: z.string(),
    impact: z.string().optional(), // one-line result, highlighted at the bottom of the card
    order: z.number(),
  }),
});

export const collections = { notes, experience, projects };
