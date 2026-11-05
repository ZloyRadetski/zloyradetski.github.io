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

/* hero: сеть + кнопка питания */
const hero = document.getElementById('top')!;
const power = document.getElementById('power') as HTMLButtonElement;
const label = document.getElementById('status-label')!;
const net = createNetwork(document.getElementById('net') as HTMLCanvasElement, () => {
  const pr = power.getBoundingClientRect();
  return { x: pr.left + pr.width / 2, y: pr.top + pr.height / 2 };
});

/* сеть остаётся фоном всей страницы, дальше от hero она тише */
const netEl = document.getElementById('net') as HTMLCanvasElement;
const dim = () => { netEl.style.opacity = String(Math.max(0.32, 1 - scrollY / (innerHeight * 0.85))); };
addEventListener('scroll', dim, { passive: true });
dim();

let state: 'off' | 'connecting' | 'on' = 'off';
let timer = 0;
function setState(s: typeof state) {
  state = s;
  hero.dataset.state = s;
  hero.dataset.on = String(s === 'on');
  power.setAttribute('aria-pressed', String(s === 'on'));
  label.textContent = hero.dataset[s === 'off' ? 'lOff' : s === 'on' ? 'lOn' : 'lConnecting'] ?? '';
  net.setEnergy(s === 'on' ? 1 : s === 'connecting' ? 0.6 : 0.25);
}
power.addEventListener('click', () => {
  clearTimeout(timer);
  if (state === 'off') {
    setState('connecting');
    timer = window.setTimeout(() => { setState('on'); net.burst(); }, 1100);
  } else {
    setState('off');
  }
});

/* появление hero */
if (!reduced) {
  gsap.fromTo(
    '#top [data-reveal]',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.09, delay: 0.1 },
  );
}
