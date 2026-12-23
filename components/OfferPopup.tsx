'use client';

import { useEffect, useState } from 'react';

/* Christmas offer: a picture shown once per visit when a page loads, and gone
   by itself after 25 December (Indian time). Delete this file and its line in
   app/[[...path]]/page.tsx when it is no longer needed. */

const ENDS_AT = Date.parse('2026-12-26T00:00:00+05:30'); // the end of 25 December
const KEY = 'rv_offer_xmas26';

export function OfferPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (Date.now() >= ENDS_AT) return;
    try {
      if (sessionStorage.getItem(KEY) === '1') return;
    } catch {
      /* storage blocked: it may show again, which is fine */
    }
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  };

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
