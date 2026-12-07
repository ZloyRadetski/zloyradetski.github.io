import type { Lang } from '../i18n';

export interface Heading { depth: number; slug: string; text: string }
export type Group = 'start' | 'app' | 'reference';

export interface DocEntry {
  slug: string;
  title: string;
  desc: string;
  order: number;
  group: Group;
  headings: Heading[];
  raw: string;
  Content: any;
}

export const GROUPS: Group[] = ['start', 'app', 'reference'];

const files = import.meta.glob('../docs/*/*.md', { eager: true }) as Record<string, any>;
const sources = import.meta.glob('../docs/*/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;

/** Страницы документации выбранного языка: по группам, внутри группы по `order`. */
export function docsFor(lang: Lang): DocEntry[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/docs/${lang}/`))
    .map(([path, mod]) => ({
      slug: path.split('/').pop()!.replace(/\.md$/, ''),
      title: mod.frontmatter.title,
      desc: mod.frontmatter.desc,
      order: mod.frontmatter.order ?? 99,
      group: (mod.frontmatter.group ?? 'reference') as Group,
      headings: mod.getHeadings() as Heading[],
      raw: sources[path],
      Content: mod.Content,
    }))
    .sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.order - b.order);
}
