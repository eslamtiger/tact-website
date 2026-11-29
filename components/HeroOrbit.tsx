'use client';
import { useEffect, useState } from 'react';
import { flow } from '@/lib/flow';
import type { Locale } from '@/lib/routing';

/** Hero animation: five stage nodes on a ring light up in turn; the centre names the current one. */
export function HeroOrbit({ locale }: { locale: Locale }) {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    const t = setInterval(() => setI((v) => (v + 1) % flow.length), 2200);
    return () => clearInterval(t);
  }, []);
  const cur = flow[i];
  return (
    <div className="orbit" role="img" aria-label={flow.map((s) => s.title[locale]).join(' ← ')}>
      <div className="orbit-ring" />
      <div className="orbit-pulse" key={i} />
      {flow.map((s, k) => {
        const a = (-90 + k * 72) * (Math.PI / 180);
        return (
          <span
            key={s.n}
            className={'orbit-node' + (k === i && !still ? ' act' : '') + (k < i ? ' done' : '')}
            style={{ left: `${50 + 41 * Math.cos(a)}%`, top: `${50 + 41 * Math.sin(a)}%`, ['--d' as string]: `${k * 0.18}s` }}
          >{s.n}</span>
        );
      })}
      <div className="orbit-center" key={'c' + i}>
        <b>{still ? flow.length + ' ' + (locale === 'ar' ? 'خطوات' : 'steps') : cur.title[locale]}</b>
        {!still && <small>{cur.out[locale]}</small>}
      </div>
    </div>
  );
}
