import type { Lang } from '../i18n';

export interface DocEntry {
  slug: string;
  title: string;
  desc: string;
  order: number;
  Content: any;
}

const files = import.meta.glob('../docs/*/*.md', { eager: true }) as Record<string, any>;

/** Страницы документации выбранного языка, по порядку. */
export function docsFor(lang: Lang): DocEntry[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/docs/${lang}/`))
    .map(([path, mod]) => ({
      slug: path.split('/').pop()!.replace(/\.md$/, ''),
      title: mod.frontmatter.title,
      desc: mod.frontmatter.desc,
      order: mod.frontmatter.order ?? 99,
      Content: mod.Content,
    }))
    .sort((a, b) => a.order - b.order);
}
