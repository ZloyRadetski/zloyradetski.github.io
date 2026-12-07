import type { APIRoute } from 'astro';
import { href } from '../i18n';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site!.origin}${href('sitemap.xml')}\n`);
