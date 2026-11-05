import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ── появление блоков при прокрутке ── */
const reveal = $$('[data-reveal]').filter((el) => !el.closest('#top'));
if (reduced) {
  reveal.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
} else {
  ScrollTrigger.batch(reveal, {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(els, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
  });
}

/* ── подсветка карточек под курсором ── */
$$('[data-spot]').forEach((grid) => {
  grid.addEventListener('pointermove', (e) => {
    for (const card of grid.children as unknown as HTMLElement[]) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e as PointerEvent).clientX - r.left}px`);
      card.style.setProperty('--my', `${(e as PointerEvent).clientY - r.top}px`);
    }
  });
});

/* ── группа серверов: автовыбор по задержке ── */
(() => {
  const rows = $$('.srv');
  if (!rows.length) return;
  const base: Record<string, number> = { Amsterdam: 59, Helsinki: 48, Frankfurt: 91 };
  const paint = () => {
    const ms = rows.map((r) => {
      const c = r.dataset.city!;
      return Math.max(18, Math.round(base[c] + (Math.random() - 0.5) * 50));
    });
    const best = ms.indexOf(Math.min(...ms));
    rows.forEach((r, i) => {
      r.classList.toggle('best', i === best);
      $('.srv-ms b', r)!.textContent = String(ms[i]);
      $<HTMLElement>('.srv-bar i', r)!.style.width = `${Math.max(12, 100 - ms[i] * 0.75)}%`;
    });
  };
  paint();
  if (!reduced) setInterval(() => !document.hidden && paint(), 2400);
})();

/* ── демо маршрутизации ── */
(() => {
  const flow = $('#rt-flow');
  const root = $('#rt');
  if (!flow || !root) return;
  const lis = $$('.rt-rules li', root);
  const domains = ['github.com', 'youtube.com', 'telegram.org', 'router.lan', 'intranet.corp', 'ads.doubleclick.net', 'tracker.example', 'netflix.com', 'nas.lan', 'wikipedia.org'];
  const rules: [RegExp, string][] = [
    [/\.lan$/, 'DIRECT'], [/intranet/, 'DIRECT'], [/doubleclick\.net$/, 'REJECT'], [/tracker/, 'REJECT'], [/./, 'PROXY'],
  ];
  const counts: Record<string, number> = { DIRECT: 0, PROXY: 0, REJECT: 0 };
  let n = 0, timer = 0;

  function spawn() {
    const d = domains[n++ % domains.length];
    const idx = rules.findIndex(([re]) => re.test(d));
    const action = rules[idx][1];
    const el = document.createElement('span');
    el.className = 'req';
    el.textContent = d;
    el.style.top = `${6 + Math.floor(Math.random() * 3) * 36}px`;
    flow!.appendChild(el);
    const w = flow!.clientWidth;
    gsap.fromTo(el, { x: -el.offsetWidth }, {
      x: w, duration: 3.4, ease: 'none', onComplete: () => el.remove(),
    });
    // в середине пути запрос "проходит" правило
    gsap.delayedCall(1.5, () => {
      lis.forEach((li, i) => li.classList.toggle('hit', i === idx));
      el.classList.add(action);
      counts[action]++;
      const c = $(`#c-${action}`)!;
      c.textContent = String(counts[action]);
      c.parentElement!.classList.remove('pulse');
      void (c.parentElement as HTMLElement).offsetWidth;
      c.parentElement!.classList.add('pulse');
    });
  }

  if (reduced) { lis[4]?.classList.add('hit'); return; }
  ScrollTrigger.create({
    trigger: root, start: 'top 90%', end: 'bottom 5%',
    onToggle: (self) => {
      clearInterval(timer);
      if (self.isActive) { spawn(); timer = window.setInterval(spawn, 900); }
    },
  });
})();

/* ── липкий телефон: шаг → скриншот ── */
(() => {
  const steps = $$('.step');
  const imgs = $$('#phone img');
  const dots = $$('.dots i');
  const phone = $('#phone');
  if (!steps.length) return;
  let cur = -1;
  const activate = (i: number) => {
    if (i === cur) return;
    cur = i;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    imgs.forEach((im, k) => im.classList.toggle('on', k === i));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    if (phone && !reduced) { phone.classList.remove('swap'); void phone.offsetWidth; phone.classList.add('swap'); }
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) activate(Number((e.target as HTMLElement).dataset.i));
    },
    { rootMargin: '-40% 0px -40% 0px' },
  );
  steps.forEach((s) => io.observe(s));
  activate(0);

  // лёгкий наклон телефона за курсором
  const wrap = $('#phone-wrap');
  if (wrap && !reduced) {
    addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      wrap.style.setProperty('--ry', `${dx * 14}deg`);
      wrap.style.setProperty('--rx', `${-dy * 10}deg`);
    }, { passive: true });
  }
})();

/* ── темы ── */
(() => {
  const btns = $$<HTMLButtonElement>('[data-theme-pick]');
  const set = (name: string) => {
    if (name === 'lime') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = name;
    btns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.themePick === name)));
    try { localStorage.setItem('skipi-theme', name); } catch { /* ignore */ }
  };
  let saved = 'lime';
  try { saved = localStorage.getItem('skipi-theme') || 'lime'; } catch { /* ignore */ }
  btns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.themePick === saved)));
  btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.themePick!)));
})();

/* ── скачивание: подсветить свою систему ── */
(() => {
  const grid = $('#dl-grid');
  if (!grid) return;
  const ua = navigator.userAgent;
  const os = /android/i.test(ua) ? 'android' : /windows/i.test(ua) ? 'windows' : /macintosh|mac os/i.test(ua) && !/iphone|ipad/i.test(ua) ? 'macos' : /linux|x11/i.test(ua) ? 'linux' : '';
  const card = os && $(`[data-os="${os}"]`, grid);
  if (card) { card.classList.add('reco'); card.dataset.badge = grid.dataset.reco ?? ''; }
})();

/* ── меню: подсветка текущего раздела ── */
(() => {
  const links = $$<HTMLAnchorElement>('.nav a[href^="#"]');
  const targets = links.map((a) => $(a.getAttribute('href')!));
  if (!links.length) return;
  let queued = false;
  const update = () => {
    queued = false;
    let best = -1, bestTop = -Infinity;
    targets.forEach((t, i) => {
      if (!t) return;
      const top = t.getBoundingClientRect().top;
      if (top <= innerHeight * 0.45 && top > bestTop) { best = i; bestTop = top; }
    });
    links.forEach((a, i) => a.classList.toggle('active', i === best));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
