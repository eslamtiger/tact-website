'use client';
import { useEffect, useRef } from 'react';
import { flow } from '@/lib/flow';
import type { Locale } from '@/lib/routing';

/** Animated path: a line draws through five nodes as it scrolls into view. CSS-only motion, reduced-motion safe. */
export function ProcessFlow({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('on');
      return;
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('on'); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ol className="flow" ref={ref}>
      {flow.map((s, i) => (
        <li className="flow-step" style={{ ['--i' as string]: i }} key={s.n}>
          <span className="flow-dot" aria-hidden="true">{s.n}</span>
          <h3>{s.title[locale]}</h3>
          <p>{s.text[locale]}</p>
          <p className="flow-out">{s.out[locale]}</p>
        </li>
      ))}
    </ol>
  );
}
