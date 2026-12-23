'use client';

import { useEffect, useState } from 'react';

/* Christmas offer: a picture shown when someone arrives from outside or refreshes the page (not when they click a link to another
   page of the site), and gone
   by itself after 25 December (Indian time). Delete this file and its line in
   app/[[...path]]/page.tsx when it is no longer needed. */

const ENDS_AT = Date.parse('2026-12-26T00:00:00+05:30'); // the end of 25 December
// True when the visitor arrived from outside the site (Google, WhatsApp, typed address) or pressed refresh.
function freshVisit() {
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav?.type === 'reload') return true;
  if (nav?.type === 'back_forward') return false;
  try {
    return !document.referrer || new URL(document.referrer).origin !== window.location.origin;
  } catch {
    return true;
  }
}

export function OfferPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (Date.now() >= ENDS_AT) return;
    if (!freshVisit()) return;
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = before;
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="rv-offer" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="rv-offer__box" role="dialog" aria-modal="true" aria-label="Special offer">
        <button type="button" className="rv-offer__x" onClick={close} aria-label="Close">
          ×
        </button>
        <img
          src="/assets/images/christmas-offer.jpg"
          width={989}
          height={1280}
          alt="Special Offer: 20% off on all medifacials, applicable only on 25th December, limited slots available. Noida 8595856844, Ghaziabad 7827448711. Cannot be clubbed with any other offer, cannot be availed later."
        />
      </div>
    </div>
  );
}
