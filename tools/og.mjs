// Картинки предпросмотра ссылок: public/og/<язык>/<страница>.jpg.
// Запуск: npm run og (сначала соберёт сайт). Нужны Chrome или Edge; на машине должны быть шрифты для китайского.
import fs from 'node:fs';
import { browser, serve } from './browser.mjs';

const langs = ['ru', 'en', 'zh', 'fa'];
const docs = fs.readdirSync('src/docs/ru').map((f) => f.replace(/\.md$/, ''));
const pages = [
  ['home', ''],
  ['tools', 'tools/'],
  ...docs.map((slug) => [`docs-${slug}`, `docs/${slug}/`]),
];

const site = await serve('dist');
const page = await browser();
await page.viewport(1200, 630);
for (const lang of langs) {
  for (const [key, path] of pages) {
    await page.goto(`${site.url}/${lang}/${path}`);
    await page.eval(`(async () => {
      const home = ${key === 'home'};
      const title = home ? 'SKIPI' : document.querySelector('h1').textContent.trim();
      const text = home ? document.title.replace(/^SKIPI\\s*[-–—]\\s*/, '') : document.querySelector('.docs-lead').textContent.trim();
      const el = (tag, css, content) => { const n = document.createElement(tag); n.style.cssText = css; n.textContent = content; return n; };
      const card = el('div', 'width:1200px;height:630px;box-sizing:border-box;padding:70px 80px;display:flex;flex-direction:column;justify-content:space-between;background:#0b0b0b;border-bottom:18px solid #b9f45a', '');
      const brand = el('div', 'display:flex;align-items:center;gap:22px;font:34px var(--pix);color:#ff4fa6', '');
      const icon = el('img', 'width:64px;height:64px;image-rendering:pixelated', '');
      icon.src = '/brand/icon.svg';
      brand.append(icon, home ? '' : 'SKIPI');
      const h = el('div', 'font-family:var(--pix);color:#f3f0e6;line-height:1.5;text-shadow:5px 5px 0 #2f4a0e;font-size:' + (home ? 130 : title.length > 18 ? 46 : 62) + 'px', title);
      const p = el('div', 'font:30px/1.6 var(--mono);color:#b9f45a;max-width:960px', text);
      card.append(brand, h, p);
      document.body.replaceChildren(card);
      document.body.style.minHeight = '0';
      await icon.decode();
      await document.fonts.ready;
    })()`);
    await page.sleep(120);
    await page.shot(`public/og/${lang}/${key}.jpg`);
  }
  console.log(lang, pages.length);
}
await page.close();
site.close();
