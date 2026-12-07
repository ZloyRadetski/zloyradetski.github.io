// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL / SITE_BASE переопределяются в CI (например, для своего домена).
const site = process.env.SITE_URL ?? 'https://zloyradetski.github.io';
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Без этого на Windows dev-сервер слушает только IPv6 (::1), и http://127.0.0.1:4321/ не открывается.
  server: { host: '127.0.0.1' },
  markdown: { smartypants: false, syntaxHighlight: false },
});
