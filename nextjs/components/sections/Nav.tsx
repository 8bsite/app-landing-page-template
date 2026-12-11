'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: top bar: logo, section links, Get-the-app button; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const measure = () => {
      if (bar.current) document.documentElement.style.setProperty('--page-nav-h', `${Math.ceil(bar.current.getBoundingClientRect().bottom + 12)}px`);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // The menu is shown once open is true: only then can the close button take focus.
  useEffect(() => {
    if (open) close.current?.focus();
  }, [open]);

  const show = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const shut = (focusToggle = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusToggle) toggle.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') shut(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav on-dark" id="nav" data-8b-section="navigation">
      <nav className="nav__bar" aria-label="Main" ref={bar}>
        <a className="nav__brand" href="#hero" aria-label="Linea, back to top">
          {" "}
          <svg className="nav__mark" viewBox="0 0 40 28" aria-hidden="true">
            <path className="nav__mark-a" d="M3 19C10 5 17 5 21 14s11 9 16-6" />
            <path className="nav__mark-b" d="M3 10c7 13 14 13 18 4s11-10 16 5" />
          </svg>
          {" "}
          <span className="nav__word m-text-5">Linea</span>
          {" "}
        </a>
        {" "}
        <ul className="nav__links m-text-6" data-8b-items=":scope > li">
          <li>
            <a className="m-link-2" href="#listen">How it works</a>
          </li>
          <li>
            <a className="m-link-2" href="#calls">On calls</a>
          </li>
          <li>
            <a className="m-link-2" href="#rooms">In person</a>
          </li>
          <li>
            <a className="m-link-2" href="#voices">Stories</a>
          </li>
          <li>
            <a className="m-link-2" href="#faq">Questions</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn-3 nav__cta" href="#start">
          <span className="m-btn__label">Get Linea free</span>
          <span className="m-btn__wave" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </a>
        {" "}
        <button className="m-icon-btn nav__toggle" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open menu" ref={toggle} onClick={show}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </nav>
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) shut(false); }} role="dialog" aria-modal="true" aria-label="Menu">
        <button className="m-icon-btn menu__close" type="button" aria-label="Close menu" ref={close} onClick={() => shut()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {" "}
        <ul className="menu__links m-text-5" data-8b-items=":scope > li">
          <li>
            <a className="m-link-2" href="#listen">How it works</a>
          </li>
          <li>
            <a className="m-link-2" href="#calls">On calls</a>
          </li>
          <li>
            <a className="m-link-2" href="#rooms">In person</a>
          </li>
          <li>
            <a className="m-link-2" href="#voices">Stories</a>
          </li>
          <li>
            <a className="m-link-2" href="#faq">Questions</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn" href="#start">
          <span className="m-btn__label">Get Linea free</span>
          <span className="m-btn__wave" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </a>
      </div>
    </header>
  );
}
