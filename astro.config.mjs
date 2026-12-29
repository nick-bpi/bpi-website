import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
const site = JSON.parse(readFileSync('./src/content/site.json', 'utf8'));
const legal = JSON.parse(readFileSync('./src/content/legal.json', 'utf8'));
// Empty legal pages stay out of the site map until their text is added.
const empty = Object.keys(legal).filter((k) => !legal[k].sections.length);
export default defineConfig({
  site: site.domain,
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (p) => !empty.some((k) => p.includes(`/${k}`)) })],
});
