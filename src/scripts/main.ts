import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createNetwork } from './network';

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* плавный скролл */
if (!reduced) {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const el = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70, duration: 1.3 }); }
    }),
  );
}

/* шапка */
const header = document.getElementById('header')!;
const onScroll = () => header.classList.toggle('is-stuck', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* мобильное меню */
const burger = document.getElementById('burger');
const mnav = document.getElementById('mnav');
if (burger && mnav) {
  const setMenu = (open: boolean) => {
    mnav.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(mnav.hidden));
  mnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('resize', () => { if (innerWidth > 760) setMenu(false); });
}

/* меню языка */
const lang = document.getElementById('lang')!;
const langBtn = document.getElementById('lang-btn')!;
langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = lang.classList.toggle('open');
  langBtn.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', () => { lang.classList.remove('open'); langBtn.setAttribute('aria-expanded', 'false'); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') lang.classList.remove('open'); });

/* фон: сеть узлов на всю страницу, дальше от hero она тише */
const netEl = document.getElementById('net') as HTMLCanvasElement;
const net = createNetwork(netEl, () => ({ x: innerWidth / 2, y: innerHeight * 0.38 }));
net.setEnergy(0.4);
const hasHero = !!document.getElementById('top');
const dim = () => { netEl.style.opacity = hasHero ? String(Math.max(0.3, 1 - scrollY / (innerHeight * 0.9))) : '0.3'; };
addEventListener('scroll', dim, { passive: true });
dim();
if (!reduced && hasHero) setTimeout(() => net.burst(), 500);

/* hero: заголовок печатается по букве, остальное проявляется следом */
function typeTitle(): number {
  const lines = [...document.querySelectorAll<HTMLElement>('[data-tw]')];
  const word = document.documentElement.lang === 'fa'; // персидские буквы соединяются, поэтому печатаем словами
  const units: HTMLElement[] = [];
  for (const el of lines) {
    const text = el.textContent ?? '';
    el.textContent = '';
    const parts = word ? text.split(/(s+)/) : Array.from(text);
    for (const p of parts) {
      const s = document.createElement('span');
      s.textContent = p;
      if (/^s+$/.test(p)) { el.append(s); continue; }
      s.className = 'tw-c';
      el.append(s);
      units.push(s);
    }
    el.style.visibility = 'visible';
  }
  const caret = document.createElement('i');
  caret.className = 'caret';
  const step = word ? 150 : 52;
  units.forEach((u, i) => setTimeout(() => {
    u.classList.add('on');
    u.after(caret);
    if (i === units.length - 1) caret.classList.add('done');
  }, 350 + i * step));
  setTimeout(() => caret.remove(), 350 + units.length * step + 2600);
  return 350 + units.length * step;
}

if (!hasHero) {
  /* без hero ничего не анимируем */
} else if (!reduced) {
  const done = typeTitle();
  gsap.fromTo(
    '#top [data-hero]',
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: Math.min(done, 1800) / 1000 - 0.2 },
  );
} else {
  document.querySelectorAll<HTMLElement>('[data-hero]').forEach((el) => (el.style.opacity = '1'));
}
