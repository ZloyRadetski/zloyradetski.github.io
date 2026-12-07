import type { APIRoute } from 'astro';
import { LANGS, href } from '../i18n';
import { docsFor } from '../lib/docs';

export const GET: APIRoute = ({ site }) => {
  const url = (lang: string, path: string) => `${site!.origin}${href(`${lang}/${path}`)}`;
  const paths = ['', 'docs/', ...docsFor('ru').map((p) => `docs/${p.slug}/`), 'tools/', 'changelog/'];
  const entries = paths.flatMap((path) =>
    LANGS.map((lang) => {
      const alternates = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, path)}"/>`).join('');
      return `<url><loc>${url(lang, path)}</loc>${alternates}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
