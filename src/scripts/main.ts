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

/* фон: сеть узлов на всю страницу, дальше от hero она тише */
const netEl = document.getElementById('net') as HTMLCanvasElement;
const net = createNetwork(netEl, () => ({ x: innerWidth / 2, y: innerHeight * 0.38 }));
net.setEnergy(0.4);
const dim = () => { netEl.style.opacity = String(Math.max(0.3, 1 - scrollY / (innerHeight * 0.9))); };
addEventListener('scroll', dim, { passive: true });
dim();
if (!reduced) setTimeout(() => net.burst(), 500);

/* hero: текст и веер телефонов */
if (!reduced) {
  gsap.fromTo(
    '#top [data-hero]',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.1, delay: 0.1 },
  );
} else {
  document.querySelectorAll<HTMLElement>('[data-hero]').forEach((el) => (el.style.opacity = '1'));
}
