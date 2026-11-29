'use client';
import { useEffect, useState } from 'react';
import { flow } from '@/lib/flow';
import type { Locale } from '@/lib/routing';

const N = flow.length;
const STEP = 360 / N;

/** The ring of five nodes turns one step, a word appears, it fades, the ring turns again. */
export function HeroOrbit({ locale }: { locale: Locale }) {
  const [n, setN] = useState(0);        // total steps taken (never resets, so the ring keeps turning one way)
  const [show, setShow] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    let alive = true;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(() => alive && fn(), ms));
    const cycle = () => {
      setShow(false);
      later(() => setN((v) => v + 1), 450);   // fade the word, then turn
      later(() => setShow(true), 450 + 1050); // turn takes 1s, then the word appears
      later(cycle, 450 + 1050 + 2000);        // word stays 2s
    };
    later(() => setShow(true), 900);
    later(cycle, 900 + 2000);
    return () => { alive = false; timers.forEach(clearTimeout); };
  }, []);

  const cur = flow[n % N];
  const rot = -n * STEP;
  return (
    <div className="orbit" role="img" aria-label={flow.map((s) => s.title[locale]).join(' ← ')}>
      <div className="orbit-ring" />
      <div className="orbit-spin" style={{ transform: `rotate(${rot}deg)` }}>
        {flow.map((s, k) => {
          const a = (-90 + k * STEP) * (Math.PI / 180);
          return (
            <span
              key={s.n}
              className={'orbit-node' + (k === n % N && show ? ' act' : '')}
              style={{ left: `${50 + 41 * Math.cos(a)}%`, top: `${50 + 41 * Math.sin(a)}%`, transform: `rotate(${-rot}deg)` }}
            >{s.n}</span>
          );
        })}
      </div>
      <div className={'orbit-center' + (show || still ? ' show' : '')}>
        <b>{still ? N + ' ' + (locale === 'ar' ? 'خطوات' : 'steps') : cur.title[locale]}</b>
        {!still && <small>{cur.out[locale]}</small>}
      </div>
    </div>
  );
}
