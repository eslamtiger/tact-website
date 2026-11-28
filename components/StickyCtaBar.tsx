'use client';

import { useEffect, useState, type ReactNode } from 'react';

/**
 * Shows the mobile action bar only after the page's first .hero / .page-hero has scrolled out of view,
 * and hides it again while #contact is on screen. Without JS the CSS keeps the bar visible (prefers `scripting: enabled` to hide it).
 */
export function StickyCtaBar({ children }: { children: ReactNode }) {
  const [heroPast, setHeroPast] = useState(false);
  const [inContact, setInContact] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero, .page-hero');
    const contact = document.getElementById('contact');
    if (typeof IntersectionObserver === 'undefined') {
      setHeroPast(true);
      return;
    }
    const observers: IntersectionObserver[] = [];
    if (hero) {
      const o = new IntersectionObserver(([e]) => setHeroPast(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
      o.observe(hero);
      observers.push(o);
    } else {
      setHeroPast(true);
    }
    if (contact) {
      const o = new IntersectionObserver(([e]) => setInContact(e.isIntersecting), { threshold: 0 });
      o.observe(contact);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return <div className={`sticky-cta${heroPast && !inContact ? ' is-on' : ''}`}>{children}</div>;
}
