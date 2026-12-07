// Индекс поиска: по записи на каждый раздел (заголовок h2/h3) каждой страницы.
import type { APIRoute } from 'astro';
import { docsFor } from '../../../lib/docs';
import { LANGS, href, type Lang } from '../../../i18n';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

const plain = (md: string) =>
  md
    .replace(/<[^>\n]*(src|class)=[^>\n]*>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\|?[-:| ]+\|?\s*$/gm, ' ')
    .replace(/[`*|>#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const entries = docsFor(lang).flatMap((page) => {
    const body = page.raw.replace(/^---[\s\S]*?\n---\r?\n/, '');
    const sections = [{ heading: '', anchor: '', lines: [page.desc] }];
    let fenced = false;
    let n = 0;
    for (const line of body.split(/\r?\n/)) {
      if (line.startsWith('```')) { fenced = !fenced; continue; }
      if (!fenced && /^#{1,6} /.test(line)) {
        // n-й заголовок в тексте соответствует n-му из getHeadings(), откуда берётся якорь
        const h = page.headings[n++];
        if (h) { sections.push({ heading: h.text, anchor: h.slug, lines: [] }); continue; }
      }
      sections.at(-1)!.lines.push(line);
    }
    return sections.map((s) => ({
      url: href(`${lang}/docs/${page.slug}/`) + (s.anchor ? `#${s.anchor}` : ''),
      page: page.title,
      heading: s.heading,
      text: plain(s.lines.join('\n')),
    }));
  });
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
