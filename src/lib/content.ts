// Small helpers so every page lists content the same way (drafts hidden, sorted by `order`).
import { getCollection } from 'astro:content';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function getNotes() {
  return (await getCollection('notes', ({ data }) => !data.draft)).sort(byOrder);
}
export async function getExperience() {
  return (await getCollection('experience')).sort(byOrder);
}
export async function getProjects() {
  return (await getCollection('projects')).sort(byOrder);
}
export const noteUrl = (id: string) => `${import.meta.env.BASE_URL}notes/${id}/`;
