'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

/**
 * Journey page "your situation" picker (progressive enhancement).
 *
 * - <NeedScope> wraps the page sections. Server-rendered children are untouched; it only adds
 *   data-need="<id>" on its wrapper while a need is chosen and "show all" is off. CSS in journey.css
 *   hides `.prob` cards of the other needs. Without JS nothing is filtered: all 9 cards show.
 * - The choice lives in ?need=<id> (read on load, written with replaceState) so it survives reload.
 * - Every generic "#contact" CTA on the page (no service-specific data-service) gets
 *   data-service="need:<id>", which the lead form reads (W5 contract). Card CTAs keep their service id.
 */

export type NeedKey = 'grow' | 'decide' | 'speed';
const KEYS: NeedKey[] = ['grow', 'decide', 'speed'];
const isNeed = (v: string | null): v is NeedKey => !!v && (KEYS as string[]).includes(v);

type Ctx = {
  need: NeedKey | null;
  showAll: boolean;
  choose: (n: NeedKey) => void;
  setShowAll: (v: boolean) => void;
  titles: Record<NeedKey, string>;
};
const NeedCtx = createContext<Ctx | null>(null);
const useNeed = () => useContext(NeedCtx);

export function NeedScope({ titles, children }: { titles: Record<NeedKey, string>; children: ReactNode }) {
  const [need, setNeed] = useState<NeedKey | null>(null);
  const [showAll, setShowAll] = useState(false);

  // read ?need= once on load; a deep link (#p-<service>) to another need's card shows everything
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('need');
    if (!isNeed(q)) return;
    setNeed(q);
    const card = document.getElementById(window.location.hash.slice(1));
    if (card?.matches('.prob') && card.getAttribute('data-need') !== q) setShowAll(true);
  }, []);

  const choose = useCallback((n: NeedKey) => {
    setNeed(n);
    setShowAll(false);
    const url = new URL(window.location.href);
    url.searchParams.set('need', n);
    window.history.replaceState(window.history.state, '', url);
    window.dispatchEvent(new CustomEvent('tact:need', { detail: n }));
  }, []);

  // generic CTAs anywhere on the page (header, sticky bar, page buttons) carry the need
  useEffect(() => {
    const tag = (a: Element) => {
      const cur = a.getAttribute('data-service');
      if (cur && !cur.startsWith('need:')) return; // service-specific CTA: leave it
      if (need) a.setAttribute('data-service', `need:${need}`);
      else a.removeAttribute('data-service');
    };
    const SEL = 'a[href="#contact"], a[href$="#contact"]';
    document.querySelectorAll(SEL).forEach(tag);
    // CTAs mounted later (drawer, sticky bar): tag them at click time, before the form's bubble listener reads it
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(SEL);
      if (a) tag(a);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [need]);

  // following a #p-<service> link to a card the filter hides: show everything instead of a dead jump
  useEffect(() => {
    const onHash = () => {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el?.matches('.prob') && el.offsetParent === null) {
        setShowAll(true);
        requestAnimationFrame(() => el.scrollIntoView());
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const value = useMemo(() => ({ need, showAll, choose, setShowAll, titles }), [need, showAll, choose, titles]);
  const filter = need && !showAll ? need : undefined;

  return (
    <NeedCtx.Provider value={value}>
      <div className="jr" data-need={filter}>
        {children}
      </div>
    </NeedCtx.Provider>
  );
}

export type NeedOption = { id: NeedKey; title: string; question: string; services: string[] };

/** The three needs as large toggle buttons (aria-pressed). Tab reaches each; Enter/Space select. */
export function SituationPicker({
  options,
  label,
  chosenLabel,
  ctaLabel
}: {
  options: NeedOption[];
  label: string;
  chosenLabel: string;
  ctaLabel: string;
}) {
  const ctx = useNeed();
  const need = ctx?.need ?? null;
  return (
    <div className="sitpick">
      <div className="sit-opts" role="group" aria-label={label}>
        {options.map((o) => {
          const on = need === o.id;
          return (
            <button
              key={o.id}
              type="button"
              className="sit-opt"
              aria-pressed={on}
              onClick={() => ctx?.choose(o.id)}
            >
              <span className="sit-radio" aria-hidden="true" />
              <span className="sit-text">
                <b>{o.title}</b>
                <span className="sit-q">{o.question}</span>
                <span className="sit-svcs">{o.services.join(' · ')}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="sit-status" role="status" aria-live="polite">
        {need ? (
          <>
            <p className="sit-chosen">
              <span>{chosenLabel}</span> <b>{ctx?.titles[need]}</b>
            </p>
            <a className="btn primary lg" href="#contact" data-service={`need:${need}`}>
              {ctaLabel}
            </a>
          </>
        ) : null}
      </div>
    </div>
  );
}

/** Shown in the problems heading once a need is chosen: what is filtered + the show-all toggle. */
export function FilterBar({ chosenLabel, showAllLabel }: { chosenLabel: string; showAllLabel: string }) {
  const ctx = useNeed();
  if (!ctx?.need) return null;
  return (
    <div className="filterbar">
      <p className="sit-chosen">
        <span>{chosenLabel}</span> <b>{ctx.titles[ctx.need]}</b>
      </p>
      <button type="button" className="chip" aria-pressed={ctx.showAll} onClick={() => ctx.setShowAll(!ctx.showAll)}>
        <span className="chk" aria-hidden="true" />
        {showAllLabel}
      </button>
    </div>
  );
}
