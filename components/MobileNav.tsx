'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

type Item = { href: string; label: string };

/** Drawer navigation for narrow screens (< 980px). Closes on Esc, link click, or backdrop. */
export function MobileNav({
  items,
  langHref,
  langLabel,
  cta,
  openLabel,
  closeLabel,
  whatsapp
}: {
  items: Item[];
  langHref: string;
  langLabel: string;
  cta: Item;
  openLabel: string;
  closeLabel: string;
  /** Only passed when a real WhatsApp number exists. */
  whatsapp?: Item;
}) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    btn.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a,button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('nav-open');
    panel.current?.querySelector<HTMLElement>('a')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('nav-open');
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={btn}
        className="menubtn"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`burger${open ? ' x' : ''}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <div className={`drawer-backdrop${open ? ' on' : ''}`} onClick={close} aria-hidden="true" />
      <div id="mobile-nav" ref={panel} className={`drawer${open ? ' on' : ''}`} hidden={!open}>
        <nav aria-label={openLabel}>
          {items.map((it) => (
            <Link key={it.href} href={it.href} onClick={() => setOpen(false)}>
              {it.label}
            </Link>
          ))}
          <Link href={langHref} onClick={() => setOpen(false)} className="drawer-lang">
            {langLabel}
          </Link>
        </nav>
        <a className="btn primary block" href={cta.href} onClick={() => setOpen(false)}>
          {cta.label}
        </a>
        {whatsapp ? (
          <a className="btn wa block" href={whatsapp.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <WhatsAppIcon />
            {whatsapp.label}
          </a>
        ) : null}
      </div>
    </>
  );
}
