'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#states', label: 'Keys' },
  { href: '#modes', label: 'Modes' },
  { href: '#chords', label: 'Chords' },
  { href: '#editions', label: 'Finishes' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: top bar: wordmark, section links, Pre-order button; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const first = useRef(true);

  // The phone menu covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      closeButton.current?.focus();
    } else window.motionKit?.wheel?.start();
  }, [open]);

  // While open: Escape closes, Tab stays inside the menu, and widening the window past the phone layout closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); return; }
      if (event.key !== 'Tab' || !menu.current) return;
      const focusable = [...menu.current.querySelectorAll<HTMLElement>('a, button')];
      const firstEl = focusable[0], lastEl = focusable[focusable.length - 1];
      if (!firstEl || !lastEl) return;
      if (event.shiftKey && document.activeElement === firstEl) { event.preventDefault(); lastEl.focus(); }
      else if (!event.shiftKey && document.activeElement === lastEl) { event.preventDefault(); firstEl.focus(); }
    };
    const narrow = window.matchMedia('(max-width: 899px)');
    const onResize = () => { if (!narrow.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    narrow.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      narrow.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header id="nav" className="nav" data-8b-section="navigation" data-open={open ? '' : undefined}>
      <div className="nav__bar m-surface">
        <a className="nav__brand" href="#hero">HUSHKEY</a>
        {" "}
        <nav className="nav__links" id="menu" aria-label="Main" ref={menu}>
          <div className="nav__menu-head">
            <span className="nav__menu-title" aria-hidden="true">HUSHKEY</span>
            {" "}
            <button className="m-key nav__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
              <span className="m-key__cap" aria-hidden="true">
                <span className="m-key__dent" />
              </span>
              <span className="m-key__label" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6.3 4.9 12 10.6l5.7-5.7 1.4 1.4-5.7 5.7 5.7 5.7-1.4 1.4-5.7-5.7-5.7 5.7-1.4-1.4 5.7-5.7-5.7-5.7z" />
                </svg>
              </span>
            </button>
          </div>
          <ul data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link" href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#editions">
          <span className="m-btn__dent" aria-hidden="true" />
          <span className="m-btn__label">Pre-order</span>
        </a>
        {" "}
        <button className="m-key nav__open" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open menu" ref={openButton} onClick={() => setOpen(true)}>
          <span className="m-key__cap" aria-hidden="true">
            <span className="m-key__dent" />
          </span>
          <span className="m-key__label" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 7.5h16v2H4zm0 7h16v2H4z" />
            </svg>
          </span>
        </button>
      </div>
    </header>
  );
}
