import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScramble } from './scramble';

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* плавный скролл только с мышью: на телефоне работает родной скролл */
if (!reduced && finePointer) {
  const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const el = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70, duration: 1.2 }); }
    }),
  );
}

/* шапка */
const header = document.getElementById('header')!;
const onScroll = () => header.classList.toggle('is-stuck', scrollY > 16);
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
  addEventListener('resize', () => { if (innerWidth > 960) setMenu(false); });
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

/* символы -> буквы */
initScramble(reduced);

/* hero: остальное проявляется после заголовка */
if (document.getElementById('top')) {
  if (reduced) {
    document.querySelectorAll<HTMLElement>('[data-hero]').forEach((el) => (el.style.opacity = '1'));
  } else {
    gsap.fromTo('#top [data-hero]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12, delay: 0.9 });
  }
}
