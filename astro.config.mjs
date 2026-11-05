// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL / SITE_BASE переопределяются в CI (например, для своего домена).
const site = process.env.SITE_URL ?? 'https://zloyradetski.github.io';
const base = process.env.SITE_BASE ?? '/skipi-web';

export default defineConfig({ site, base, trailingSlash: 'always' });
