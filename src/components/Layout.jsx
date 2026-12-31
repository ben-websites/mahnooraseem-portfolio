import { useEffect } from 'react';
import { PROFILE, PROJECTS, JOURNAL, BRANDINGS } from '../data/portfolioData';
import { ArrowButton, SplitText, pad, useLiveClock } from '../utils/ui';

export function Header({ route, menuOpen, setMenuOpen, onDark }) {
  const isOn = (name) => route.name === name || (name === 'work' && route.name === 'case');
  return (
    <header className={`hdr ${onDark || menuOpen ? 'on-dark' : ''}`} id="hdr">
      <button
        className="hdr-menu"
        id="menuBtn"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className="hdr-menu-t">{menuOpen ? 'Close' : 'Menu'}</span>
      </button>

      <nav className="hdr-nav" aria-label="Primary">
        <a href="#work" className={isOn('work') ? 'is-on' : ''}>
          Work<sup>{pad(PROJECTS.length)}</sup>
        </a>
        <a href="#branding" className={isOn('branding') ? 'is-on' : ''}>
          Branding<sup>{pad(BRANDINGS.length)}</sup>
        </a>
        <a href="#about" className={isOn('about') ? 'is-on' : ''}>
          Profile
        </a>
        <a href="#journal" className={isOn('journal') ? 'is-on' : ''}>
          Notes<sup>{pad(JOURNAL.length)}</sup>
        </a>
        <a href="#contact" className={isOn('contact') ? 'is-on' : ''}>
          Contact
        </a>
      </nav>

      <a className="wordmark" href="#home" aria-label={`${PROFILE.fullName}, home`}>
        <span>MAHNOOR</span>
        <i>·</i>
        <span>ASEEM</span>
      </a>

      <ArrowButton label="Start a brief" href="#contact" className="hdr-cta" />
    </header>
  );
}

export function MobileMenu({ open, close }) {
  const clock = useLiveClock(PROFILE.tz);
  const links = [
    { href: '#home', n: '01', label: 'Home' },
    { href: '#work', n: '02', label: 'Work' },
    { href: '#branding', n: '03', label: 'Branding' },
    { href: '#about', n: '04', label: 'Profile' },
    { href: '#journal', n: '05', label: 'Notes' },
    { href: '#contact', n: '06', label: 'Contact' },
  ];
  return (
    <div className={`menu ${open ? 'is-open' : ''}`} id="menu" aria-hidden={!open}>
      <nav className="menu-nav" aria-label="Mobile">
        {links.map((l) => (
          <a key={l.n} href={l.href} onClick={() => setTimeout(close, 30)}>
            <span className="menu-n">{l.n}</span>
            <span className="menu-l">{l.label}</span>
          </a>
        ))}
      </nav>
      <div className="menu-foot">
        <span>
          {PROFILE.cityShort} <b className="num">{clock.t} {clock.ap}</b>
        </span>
        <span>{PROFILE.phone}</span>
      </div>
    </div>
  );
}

export function Ledger({ onDark, hidden, progress }) {
  const clock = useLiveClock(PROFILE.tz);
  return (
    <div
      className={`ledger ${onDark ? 'on-dark' : ''} ${hidden ? 'is-hidden' : ''}`}
      id="ledger"
      aria-hidden="true"
    >
      <span className="ledger-c">
        {PROFILE.cityShort} <b className="num">{clock.t} {clock.ap}</b>
      </span>
      <span className="ledger-p">
        <b className="num">{pad(progress, 3)}</b>
      </span>
    </div>
  );
}

export function Footer() {
  const clock = useLiveClock(PROFILE.tz);
  const scrollTop = () => {
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (window.__lenis && !rm) {
      window.__lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer className="ft">
      <div className="rule" />
      <div className="g12 wrap ft-top">
        <div className="ft-col">
          <span className="cap paren">{PROFILE.city}</span>
          <span className="cap-r">{PROFILE.country}</span>
          <span className="cap-r">{PROFILE.phone}</span>
          <span className="cap-r">
            Local time <b className="num">{clock.t} {clock.ap}</b>
          </span>
        </div>

        <div className="ft-col">
          <span className="cap paren">Availability</span>
          <span className="cap-r">Graphic Design</span>
          <span className="cap-r">Photo &amp; Video Editing</span>
          <span className="cap-r">Internships &amp; Freelance</span>
        </div>

        <div className="ft-col">
          <span className="cap paren">Index</span>
          <a className="cap-r ul" href="#home">Index</a>
          <a className="cap-r ul" href="#work">Work</a>
          <a className="cap-r ul" href="#branding">Branding</a>
          <a className="cap-r ul" href="#about">Profile</a>
          <a className="cap-r ul" href="#journal">Notes</a>
          <a className="cap-r ul" href="#contact">Contact</a>
          <a className="cap-r ul" href="/Mahnoor_Aseem_CV.docx" download="Mahnoor_Aseem_CV.docx">Download CV ↓</a>
        </div>

        <div className="ft-col">
          <span className="cap paren">Write to me</span>
          <a className="ft-mail ul" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <span className="cap-r">{PROFILE.website}</span>
        </div>
      </div>

      <div className="ft-word" aria-label={PROFILE.fullName}>
        <span className="ft-word-in lt" aria-hidden="true">
          <SplitText text="MAHNOOR" mult={10} /> <i>·</i> <SplitText text="ASEEM" mult={10} />
        </span>
      </div>

      <div className="wrap">
        <div className="ft-base">
          <span className="cap-r">
            © 2026 {PROFILE.fullName} — Graphic Designer, Adobe Creative Specialist &amp; Video/Photo Editor.
          </span>
          <button className="cap-r ul" type="button" onClick={scrollTop}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

export function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) {
      document.body.style.overflow = '';
      window.__lenis?.start();
      return;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [item, onClose]);

  if (!item) return null;
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="lb-top" onClick={(e) => e.stopPropagation()}>
        <span className="cap">{item.title}</span>
        <button className="lb-close" type="button" onClick={onClose}>
          Close (Esc)
        </button>
      </div>
      <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
        {item.type === 'video' || /\.(mp4|webm|mov)$/i.test(item.src || '') ? (
          <video src={item.src} controls autoPlay loop playsInline style={{ maxHeight: '76vh', maxWidth: '92vw', borderRadius: 4, background: '#000' }} />
        ) : (
          <img src={item.src} alt={item.title} />
        )}
      </div>
      <div className="lb-bot" onClick={(e) => e.stopPropagation()}>
        <span className="cap-r">{item.caption}</span>
        <span className="cap-r" style={{ opacity: 0.65 }}>Click outside or press Esc to close</span>
      </div>
    </div>
  );
}
