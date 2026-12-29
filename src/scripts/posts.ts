import { getCollection } from 'astro:content';
export const posts = (await getCollection('blog')).sort((a, b) => a.data.order - b.data.order);
export const minutes = (p: { body?: string }) => Math.max(1, Math.ceil((p.body ?? '').split(/\s+/).length / 200));
