'use client';

import { useEffect, useRef, useState } from 'react';

/* Side tab on every page opens this form. On the Home page it also appears in the middle of the screen (page behind
   it blurred) once the visitor has scrolled 40% of the page. It has the same
   three fields as /contact and the same class ("contact-form"), so the site
   script sends it to /api/enquiry. Closing it (X, Esc, a click outside) or
   sending it keeps it away for the rest of the visit. */

const SHOW_AT = 0.4;
const KEY = 'rv_scrollform';

export function ScrollForm({ auto = false }: { auto?: boolean }) {
  const [open, setOpen] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!auto) return; // only the Home page opens by itself on scroll
    let done = false;
    try {
      done = sessionStorage.getItem(KEY) === '1';
    } catch {
      /* storage blocked: it may show again, which is fine */
    }
    if (done) return;

    const check = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (room > 0 && window.scrollY / room >= SHOW_AT) {
        setOpen(true);
        window.removeEventListener('scroll', check);
      }
    };
    window.addEventListener('scroll', check, { passive: true });
    check();
    return () => window.removeEventListener('scroll', check);
  }, [auto]);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  };

  // Any link marked data-open-form (e.g. the hero's Book Appointment button) opens the form; without JavaScript it goes to /contact.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const link = (e.target as Element | null)?.closest?.('[data-open-form]');
      if (!link) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // While open: Esc closes it and the page behind does not scroll.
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

  // When the site script reports "sent", close the form after a moment.
  useEffect(() => {
    const box = form.current?.querySelector('.form-status');
    if (!box) return;
    let timer: ReturnType<typeof setTimeout>;
    const seen = new MutationObserver(() => {
      if (box.classList.contains('ok')) timer = setTimeout(close, 3500);
    });
    seen.observe(box, { attributes: true, attributeFilter: ['class'] });
    return () => {
      seen.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
    <button type="button" className="rv-pf-tab" onClick={() => setOpen(true)} aria-haspopup="dialog">
      Book Appointment
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
        <path d="m9 15.2 2.2 2.2L15.5 13" />
      </svg>
    </button>
    <div className={open ? 'rv-pf is-open' : 'rv-pf'} onClick={(e) => e.target === e.currentTarget && close()} aria-hidden={!open} inert={!open}>
      <div className="rv-pf__card" role="dialog" aria-modal="true" aria-labelledby="rv-pf-title">
        <button type="button" className="rv-pf__x" onClick={close} aria-label="Close">
          ×
        </button>
        <p className="rv-pf__eyebrow">Reviva Skin &amp; Surgery Clinic</p>
        <h2 className="rv-pf__title" id="rv-pf-title">
          Quick Consultation
        </h2>
        <p className="rv-pf__text">Leave your details and our team will call you shortly.</p>
        <form className="contact-form" action="/api/enquiry" method="POST" ref={form}>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
            <input type="text" name="hp_site" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
          <label className="rv-pf__field">
            <span>Full name</span>
            <input type="text" name="full_name" placeholder="Your name" autoComplete="name" required />
          </label>
          <label className="rv-pf__field">
            <span>Phone</span>
            <input type="tel" name="phone" inputMode="numeric" placeholder="10-digit mobile number" autoComplete="tel-national" pattern="[0-9]{10}" title="Enter a 10-digit mobile number" required />
          </label>
          <label className="rv-pf__field">
            <span>Message</span>
            <textarea name="message" rows={3} placeholder="Which treatment or question do you have? Best time to call? (optional)"></textarea>
          </label>
          <button type="submit" className="rv-pf__btn">
            Request appointment
          </button>
          <p className="form-status" role="status" aria-live="polite" hidden></p>
        </form>
      </div>
    </div>
    </>
  );
}
