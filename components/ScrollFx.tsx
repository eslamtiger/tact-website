'use client';
import { useEffect } from 'react';

/** Fade-and-rise for section content as it enters the viewport; cards and chips appear one after another.
 *  No-JS and reduced-motion users see everything at once. */
export function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('fx');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in', 'on'); io.unobserve(e.target); } }), { threshold: 0.08 });
    document.querySelectorAll<HTMLElement>('main section:not(.hero) .wrap > *').forEach((el) => { el.classList.add('rv'); io.observe(el); });
    // cards: each appears in turn within its group
    document.querySelectorAll<HTMLElement>('main :is(.pcard-lite,.work article,.svc,.cap,.prob,.faq-item,details)').forEach((el) => {
      const idx = Array.from(el.parentElement?.children ?? []).indexOf(el);
      el.classList.add('rv');
      el.style.transitionDelay = `${Math.min(idx, 8) * 110}ms`;
      io.observe(el);
    });
    // service tiles: each one appears as it comes into view, tiles revealed together are staggered
    const tio = new IntersectionObserver((es) => {
      es.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.transitionDelay = `${i * 170}ms`;
        el.classList.add('in');
        tio.unobserve(el);
      });
    }, { threshold: 0.35 });
    document.querySelectorAll<HTMLElement>('.svx .stile').forEach((el) => tio.observe(el));
    return () => { io.disconnect(); tio.disconnect(); document.documentElement.classList.remove('fx'); };
  }, []);
  return null;
}
