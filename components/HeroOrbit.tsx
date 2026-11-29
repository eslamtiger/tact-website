'use client';
import { useEffect, useState } from 'react';
import { flow } from '@/lib/flow';
import type { Locale } from '@/lib/routing';

const N = flow.length;
const CYCLE = 4300; // ms per stage: ring turns and vanishes, then the phrase appears and fades

/** For each stage: the ring of five nodes spins in, turns and disappears, then that stage's phrase appears and fades. */
export function HeroOrbit({ locale }: { locale: Locale }) {
  const [n, setN] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    const t = setInterval(() => setN((v) => v + 1), CYCLE);
    return () => clearInterval(t);
  }, []);
  const k = n % N;
  const cur = flow[k];
  return (
    <div className="orbit" role="img" aria-label={flow.map((s) => s.title[locale]).join(' ← ')}>
      <div className={'orbit-spin' + (still ? ' still' : '')} key={'r' + n}>
        <div className="orbit-ring" />
        {flow.map((s, i) => {
          const a = (-90 + i * (360 / N)) * (Math.PI / 180);
          return (
            <span
              key={s.n}
              className={'orbit-node' + (i === k && !still ? ' act' : '')}
              style={{ left: `${50 + 41 * Math.cos(a)}%`, top: `${50 + 41 * Math.sin(a)}%` }}
            >{s.n}</span>
          );
        })}
      </div>
      {still ? (
        <div className="orbit-word still"><b>{N + ' ' + (locale === 'ar' ? 'خطوات' : 'steps')}</b></div>
      ) : (
        <div className="orbit-word" key={'w' + n}>
          <span className="orbit-num">{cur.n}</span>
          <b>{cur.title[locale]}</b>
          <small>{cur.out[locale]}</small>
        </div>
      )}
    </div>
  );
}
