'use client';

import { useEffect } from 'react';

/* Patient photos are blurred until a visitor presses "View" (class
   .rv-private around the picture, a .rv-view button on top). One listener
   serves every such photo outside the gallery, including the cloned slides of
   the landing page carousel. The gallery page does the same in React itself. */
export function PrivacyReveal() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const box = (e.target as Element | null)?.closest?.('.rv-view')?.closest('.rv-private');
      if (!box) return;
      box.classList.add('is-open');
      e.preventDefault();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
