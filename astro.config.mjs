// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL / SITE_BASE переопределяются в CI (например, для своего домена).
const site = process.env.SITE_URL ?? 'https://skipi.github.io';
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  markdown: { smartypants: false, syntaxHighlight: false },
});
