import fs from 'node:fs';

// Релизы SKIPI читаются один раз во время сборки: страница остаётся статической.
export const REPO = 'https://github.com/ZloyRadetski/skipi-box';
export const LATEST = `${REPO}/releases/latest`;
const API = 'https://api.github.com/repos/ZloyRadetski/skipi-box/releases?per_page=30';

export interface Asset { name: string; url: string; size: number; sha256?: string }
export interface Release { tag: string; url: string; date: string; prerelease: boolean; body: string; assets: Asset[] }

// последний удачный ответ: выручает при обрывах сети во время локальной сборки
const CACHE = 'node_modules/.cache/skipi-releases.json';

async function request(): Promise<any[]> {
  for (let attempt = 1; ; attempt++) {
    try {
      const token = process.env.GITHUB_TOKEN;
      const res = await fetch(API, {
        headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as any[];
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }
}

async function load(): Promise<Release[]> {
  try {
    const list = await request();
    const result = list
      .filter((r) => !r.draft)
      .map((r) => ({
        tag: r.tag_name,
        url: r.html_url,
        date: r.published_at,
        prerelease: r.prerelease,
        body: r.body ?? '',
        assets: r.assets.map((a: any) => ({
          name: a.name,
          url: a.browser_download_url,
          size: a.size,
          sha256: a.digest?.startsWith('sha256:') ? a.digest.slice(7) : undefined,
        })),
      }));
    fs.mkdirSync('node_modules/.cache', { recursive: true });
    fs.writeFileSync(CACHE, JSON.stringify(result));
    return result;
  } catch (error) {
    // Без сети сайт всё равно собирается: кнопки ведут на страницу релиза.
    console.warn(`[releases] список релизов не получен: ${(error as Error).message}`);
    try {
      return JSON.parse(fs.readFileSync(CACHE, 'utf8'));
    } catch {
      return [];
    }
  }
}

let cache: Promise<Release[]> | undefined;
export const releases = () => (cache ??= load());
export const latestStable = async () => (await releases()).find((r) => !r.prerelease);

export const formatDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale.replace('_', '-'), { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const inline = (s: string) =>
  escape(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // ссылки только на GitHub: текст релиза не должен уводить куда угодно
    .replace(/\[([^\]]+)\]\((https:\/\/github\.com\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>');

/** Небольшое безопасное подмножество Markdown: заголовки, списки, цитаты и абзацы. HTML из релиза отбрасывается. */
export function renderNotes(body: string): string {
  const text = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<p[\s\S]*?<\/p>/g, '')
    .replace(/<\/?(details|summary|p|br|img|div|sub|sup|a)\b[^>]*>/g, '');
  const out: string[] = [];
  let list = false;
  const closeList = () => { if (list) out.push('</ul>'); list = false; };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    // служебные строки шапки уже есть в заголовке карточки
    if (/^[-*]?\s*Version (name|code):/i.test(line)) continue;
    const item = /^[-*] (.+)/.exec(line);
    if (item) {
      if (!list) out.push('<ul>');
      list = true;
      out.push(`<li>${inline(item[1])}</li>`);
      continue;
    }
    closeList();
    if (!line || /^-{3,}$/.test(line)) continue;
    const head = /^#{1,6}\s+(.+)/.exec(line);
    if (head) out.push(`<h3>${inline(head[1])}</h3>`);
    else if (line.startsWith('>')) out.push(`<blockquote>${inline(line.replace(/^>\s*/, ''))}</blockquote>`);
    else out.push(`<p>${inline(line)}</p>`);
  }
  closeList();
  return out.join('\n');
}
