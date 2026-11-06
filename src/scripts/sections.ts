const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ── появление блоков при прокрутке (IntersectionObserver + CSS-переход) ── */
(() => {
  const els = $$('[data-reveal]');
  if (!els.length) return;
  if (reduced || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.transitionDelay = `${n++ * 70}ms`;
        el.classList.add('in');
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((e) => io.observe(e));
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
    el.style.top = `${4 + Math.floor(Math.random() * 3) * 32}px`;
    flow!.appendChild(el);
    // Web Animations API: анимация идёт на композиторе, без покадрового JS
    const anim = el.animate(
      [{ transform: `translateX(${-el.offsetWidth}px)` }, { transform: `translateX(${flow!.clientWidth}px)` }],
      { duration: 3400, easing: 'linear' },
    );
    anim.onfinish = () => el.remove();
    setTimeout(() => {
      lis.forEach((li, i) => li.classList.toggle('hit', i === idx));
      el.classList.add(action);
      counts[action]++;
      const c = $(`#c-${action}`)!;
      c.textContent = String(counts[action]);
      const lane = c.parentElement as HTMLElement;
      lane.classList.remove('pulse');
      void lane.offsetWidth;
      lane.classList.add('pulse');
    }, 1500);
  }

  if (reduced) { lis[4]?.classList.add('hit'); return; }
  // работает только пока демо на экране
  new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting) { spawn(); timer = window.setInterval(spawn, 900); }
  }, { threshold: 0.15 }).observe(root);
})();

/* ── липкий телефон: шаг -> скриншот ── */
(() => {
  const steps = $$('.step');
  const imgs = $$('.show-sticky .phone img');
  const dots = $$('.dots i');
  if (!steps.length) return;
  let cur = -1;
  const activate = (i: number) => {
    if (i === cur) return;
    cur = i;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    imgs.forEach((im, k) => im.classList.toggle('on', k === i));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  };
  const io = new IntersectionObserver(
    (entries) => { for (const e of entries) if (e.isIntersecting) activate(Number((e.target as HTMLElement).dataset.i)); },
    { rootMargin: '-40% 0px -40% 0px' },
  );
  steps.forEach((s) => io.observe(s));
  activate(0);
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
