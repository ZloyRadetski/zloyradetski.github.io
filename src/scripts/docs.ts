// Документация: поиск, кнопки «Копировать», ссылки на разделы и подсветка оглавления.
import { copyText } from './copy';

const prose = document.querySelector<HTMLElement>('.prose');
const root = document.querySelector<HTMLElement>('.docs');
const labels = root?.dataset ?? {};

/* ── поиск ── */
interface Entry { url: string; page: string; heading: string; text: string }
const input = document.querySelector<HTMLInputElement>('#doc-search');
const results = document.querySelector<HTMLElement>('#doc-results');
if (input && results) {
  let index: Promise<(Entry & { head: string; body: string })[]> | undefined;
  // одна длина до и после, чтобы позиции в тексте совпадали: ё/е, арабские и персидские варианты букв, ZWNJ
  const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/‌/g, ' ');
  const load = () =>
    (index ??= fetch(input.dataset.index!)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Entry[]>; })
      .then((list) => list.map((e) => ({ ...e, head: norm(`${e.page} ${e.heading}`), body: norm(e.text) })))
      .catch((error) => { index = undefined; throw error; }));

  const run = async () => {
    const words = norm(input.value).split(/\s+/).filter(Boolean);
    results.replaceChildren();
    results.hidden = !words.length;
    if (!words.length) return;
    const list = await load();
    if (norm(input.value).split(/\s+/).filter(Boolean).join(' ') !== words.join(' ')) return;
    const found = list
      .filter((e) => words.every((w) => e.head.includes(w) || e.body.includes(w)))
      .map((e) => ({ e, score: words.filter((w) => e.head.includes(w)).length }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
    results.replaceChildren(
      ...found.map(({ e }) => {
        const a = document.createElement('a');
        a.href = e.url;
        const title = document.createElement('b');
        title.textContent = e.heading ? `${e.page} / ${e.heading}` : e.page;
        const at = Math.max(0, e.body.indexOf(words.find((w) => e.body.includes(w)) ?? '') - 40);
        const snippet = document.createElement('span');
        snippet.textContent = `${at ? '…' : ''}${e.text.slice(at, at + 130)}…`;
        a.append(title, snippet);
        return a;
      }),
    );
    if (!found.length) results.textContent = input.dataset.empty!;
  };
  input.addEventListener('focus', () => void load().catch(() => {}), { once: true });
  input.addEventListener('input', () => void run().catch(() => { results.textContent = input.dataset.empty!; }));
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { input.value = ''; results.hidden = true; }
    if (ev.key === 'Enter') results.querySelector('a')?.click();
  });
}

if (prose) {
  /* ── копирование кода ── */
  for (const pre of prose.querySelectorAll('pre')) {
    const box = document.createElement('div');
    box.className = 'code-box';
    pre.replaceWith(box);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = labels.copy!;
    button.addEventListener('click', () => copyText(pre.textContent!.replace(/\n$/, ''), button, labels.copied!));
    box.append(button, pre);
  }

  /* ── ссылки на разделы ── */
  const headings = [...prose.querySelectorAll<HTMLElement>('h2[id], h3[id]')];
  for (const h of headings) {
    const a = document.createElement('a');
    a.className = 'anchor';
    a.href = `#${h.id}`;
    a.textContent = '#';
    a.setAttribute('aria-label', `${labels.anchor}: ${h.textContent}`);
    h.append(a);
  }

  /* ── текущий раздел в оглавлении ── */
  const toc = [...document.querySelectorAll<HTMLAnchorElement>('.toc a')];
  if (toc.length) {
    let queued = false;
    const update = () => {
      queued = false;
      const current = headings.filter((h) => h.getBoundingClientRect().top <= 120).at(-1) ?? headings[0];
      for (const a of toc) a.classList.toggle('active', decodeURIComponent(a.hash.slice(1)) === current?.id);
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
}
