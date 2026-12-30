import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { PROJECTS } from './data/portfolioData';
import { Footer, Header, Ledger, MobileMenu } from './components/Layout';
import { SplitText, clamp, pad } from './utils/ui';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import BrandingPage from './pages/BrandingPage';
import CasePage from './pages/CasePage';
import AboutPage from './pages/AboutPage';
import JournalPage from './pages/JournalPage';
import ContactPage from './pages/ContactPage';

function parseHash() {
  const h = (window.location.hash || '').replace(/^#\/?/, '');
  if (!h || h === 'home') return { name: 'home' };
  if (h === 'work') return { name: 'work' };
  if (h === 'branding' || h === 'logos') return { name: 'branding' };
  if (h === 'about' || h === 'studio' || h === 'profile') return { name: 'about' };
  if (h === 'journal' || h === 'notes') return { name: 'journal' };
  const jm = h.match(/^(?:journal|notes)\/([\w-]+)$/);
  if (jm) return { name: 'journal', slug: jm[1] };
  if (h === 'contact') return { name: 'contact' };
  const cm = h.match(/^case\/([\w-]+)$/);
  if (cm) {
    const p = PROJECTS.find((x) => x.slug === cm[1]);
    return p ? { name: 'case', p } : { name: 'work' };
  }
  return { name: 'home' };
}

function routeLabel(r) {
  if (r.name === 'home') return ['Index', 'Mahnoor Aseem'];
  if (r.name === 'work') return ['Archive', 'The work'];
  if (r.name === 'branding') return ['Branding', 'Five identities'];
  if (r.name === 'about') return ['Profile', 'About Mahnoor'];
  if (r.name === 'journal') return ['Notes', r.slug ? 'Essay' : 'Journal'];
  if (r.name === 'contact') return ['Contact', 'Say hello'];
  const idx = PROJECTS.findIndex((x) => x.slug === r.p.slug);
  return [`Case ${pad(idx + 1)}`, r.p.client];
}

function routeTitle(r) {
  if (r.name === 'case') return `MAHNOOR ASEEM — ${r.p.client}: ${r.p.title}`;
  const map = {
    home: 'Graphic Designer & Visual Storyteller',
    work: 'Work Archive',
    branding: 'Logo & Brand Identity Systems',
    about: 'Profile & Toolkit',
    journal: 'Notes on the Craft',
    contact: 'Contact',
  };
  return `MAHNOOR ASEEM — ${map[r.name] || 'Portfolio'}`;
}

export default function App() {
  const [route, setRoute] = useState(() => parseHash());
  const [menuOpen, setMenuOpen] = useState(false);
  const [hdrDark, setHdrDark] = useState(false);
  const [ledgerDark, setLedgerDark] = useState(false);
  const [ledgerHidden, setLedgerHidden] = useState(false);
  const [progress, setProgress] = useState(0);

  const [curtainClass, setCurtainClass] = useState('curtain is-cover');
  const [curtainLab, setCurtainLab] = useState(['Index', 'Mahnoor Aseem']);
  const [curtainIn, setCurtainIn] = useState(false);

  const viewRef = useRef(null);
  const curRef = useRef(null);
  const curTRef = useRef(null);
  const floatRef = useRef(null);
  const floatImgRef = useRef(null);
  const busyRef = useRef(false);
  const pendingRef = useRef(false);
  const lenisRef = useRef(null);

  // Smooth inertial scrolling via Lenis
  useEffect(() => {
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      infinite: false,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  // Pause smooth scroll while mobile menu is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (menuOpen) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [menuOpen]);

  // Initial reveal curtain
  useEffect(() => {
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.title = routeTitle(route);
    if (rm) {
      setCurtainClass('curtain');
      startReveals();
      return;
    }
    requestAnimationFrame(() => setCurtainIn(true));
    const t1 = setTimeout(() => {
      setCurtainClass('curtain is-cover anim-out');
      setTimeout(startReveals, 140);
      setTimeout(() => setCurtainClass('curtain'), 940);
    }, 680);
    return () => clearTimeout(t1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll reveals helper
  const startReveals = () => {
    const root = viewRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll('.lt, [data-rv], .plate, .rule')).filter(
      (el) => !el.hasAttribute('data-manual')
    );
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (rm || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0 }
    );
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    });
    return () => io.disconnect();
  };

  // Re-run reveals when route changes
  useEffect(() => {
    const cleanup = startReveals();
    return cleanup;
  }, [route]);

  // Hash navigation with curtain transition
  useEffect(() => {
    const handleHash = () => {
      const next = parseHash();
      setMenuOpen(false);
      const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (rm) {
        setRoute(next);
        document.title = routeTitle(next);
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
        return;
      }
      if (busyRef.current) {
        pendingRef.current = true;
        return;
      }
      busyRef.current = true;
      setCurtainIn(false);
      setCurtainLab(routeLabel(next));
      setCurtainClass('curtain anim-in');
      requestAnimationFrame(() => requestAnimationFrame(() => setCurtainIn(true)));

      setTimeout(() => {
        setRoute(next);
        document.title = routeTitle(next);
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
        setTimeout(() => {
          setCurtainClass('curtain anim-in anim-out');
          setTimeout(startReveals, 140);
          setTimeout(() => {
            setCurtainClass('curtain');
            busyRef.current = false;
            if (pendingRef.current) {
              pendingRef.current = false;
              handleHash();
            }
          }, 920);
        }, 180);
      }, 860);
    };

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Scroll polarity & progress bar
  useEffect(() => {
    let raf;
    const update = () => {
      const y = window.scrollY || 0;
      const vh = window.innerHeight;
      const root = viewRef.current;
      if (root) {
        const darkEls = root.querySelectorAll('[data-dark]');
        let hd = false;
        let ld = false;
        darkEls.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= 30 && r.bottom >= 30) hd = true;
          if (r.top <= vh - 22 && r.bottom >= vh - 22) ld = true;
        });
        setHdrDark(hd);
        setLedgerDark(ld);
        const ft = root.querySelector('.ft');
        setLedgerHidden(!!(ft && ft.getBoundingClientRect().top < vh - 16));
      }
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      setProgress(Math.round(clamp(y / max, 0, 1) * 100));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);

  // Custom cursor, floating preview & magnetic hover loop
  useEffect(() => {
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx, cy = my, fx = mx, fy = my;
    let curOn = false, floatOn = false;
    let hoverEl = null, magEl = null;
    let raf;

    const resetMag = (el) => {
      if (!el) return;
      const pl = el.querySelector('.plate');
      if (pl) {
        pl.classList.remove('zoom');
        const img = pl.querySelector('img');
        if (img) {
          img.style.removeProperty('--mx');
          img.style.removeProperty('--my');
        }
      }
    };

    const setHover = (el) => {
      if (el === hoverEl) return;
      resetMag(hoverEl);
      hoverEl = el;
      if (!el) {
        curRef.current?.classList.remove('is-on');
        floatRef.current?.classList.remove('is-on');
        curOn = floatOn = false;
        return;
      }
      const ix = el.closest('.ix');
      const indexMode = ix && ix.getAttribute('data-view') === 'index' && el.classList.contains('it');
      const fl = indexMode ? el.getAttribute('data-media') : el.getAttribute('data-float');
      if (fl && floatImgRef.current && floatRef.current) {
        floatImgRef.current.src = fl;
        if (!floatOn) {
          fx = mx;
          fy = my;
        }
        floatRef.current.classList.add('is-on');
        floatOn = true;
      } else {
        floatRef.current?.classList.remove('is-on');
        floatOn = false;
      }

      const lab = el.getAttribute('data-cur');
      if (lab && !indexMode && curRef.current && curTRef.current) {
        curTRef.current.textContent = lab;
        curRef.current.classList.toggle('on-dark', !!el.closest('[data-dark]'));
        if (!curOn) {
          cx = mx;
          cy = my;
        }
        curRef.current.classList.add('is-on');
        curOn = true;
      } else {
        curRef.current?.classList.remove('is-on');
        curOn = false;
      }
      if (!indexMode && (el.classList.contains('it') || el.classList.contains('hs-it'))) {
        el.querySelector('.plate')?.classList.add('zoom');
      }
    };

    const onOver = (e) => {
      const t = e.target?.closest ? e.target.closest('[data-cur],[data-float]') : null;
      setHover(t);
    };
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (hoverEl && (hoverEl.classList.contains('it') || hoverEl.classList.contains('hs-it'))) {
        const ix = hoverEl.closest('.ix');
        if (!(ix && ix.getAttribute('data-view') === 'index')) {
          const pl = hoverEl.querySelector('.plate');
          const img = pl?.querySelector('img');
          if (pl && img) {
            const r = pl.getBoundingClientRect();
            const dx = clamp((mx - (r.left + r.width / 2)) / r.width, -0.5, 0.5);
            const dy = clamp((my - (r.top + r.height / 2)) / r.height, -0.5, 0.5);
            img.style.setProperty('--mx', `${(dx * 18).toFixed(1)}px`);
            img.style.setProperty('--my', `${(dy * 18).toFixed(1)}px`);
          }
        }
      }
      const m = e.target?.closest ? e.target.closest('[data-mag]') : null;
      if (magEl && magEl !== m) {
        magEl.style.transform = '';
        magEl = null;
      }
      if (m) {
        magEl = m;
        const rr = m.getBoundingClientRect();
        m.style.transform = `translate3d(${((mx - rr.left - rr.width / 2) * 0.22).toFixed(1)}px,${((my - rr.top - rr.height / 2) * 0.32).toFixed(1)}px,0)`;
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setHover(null);
      }
    };

    const tick = () => {
      if (curOn && curRef.current) {
        cx += (mx - cx) * 0.22;
        cy += (my - cy) * 0.22;
        curRef.current.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      }
      if (floatOn && floatRef.current) {
        fx += (mx - fx) * 0.14;
        fy += (my - fy) * 0.14;
        const fw = floatRef.current.offsetWidth || 260;
        const fh = floatRef.current.offsetHeight || 320;
        let x = fx + 32;
        let yy = fy - fh / 2;
        if (x + fw > window.innerWidth - 12) x = fx - fw - 32;
        yy = clamp(yy, 12, window.innerHeight - fh - 12);
        floatRef.current.style.transform = `translate3d(${x.toFixed(1)}px,${yy.toFixed(1)}px,0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', () => setHover(null));
    document.addEventListener('keydown', onKey);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const renderPage = () => {
    if (route.name === 'work') return <WorkPage />;
    if (route.name === 'branding') return <BrandingPage />;
    if (route.name === 'case') return <CasePage project={route.p} />;
    if (route.name === 'about') return <AboutPage />;
    if (route.name === 'journal') return <JournalPage slug={route.slug} />;
    if (route.name === 'contact') return <ContactPage />;
    return <HomePage />;
  };

  return (
    <>
      <a className="skip" href="#view">
        Skip to content
      </a>

      <Header route={route} menuOpen={menuOpen} setMenuOpen={setMenuOpen} onDark={hdrDark} />
      <MobileMenu open={menuOpen} close={() => setMenuOpen(false)} />

      <main id="view" ref={viewRef} tabIndex={-1} data-route={route.name}>
        {renderPage()}
        <Footer />
      </main>

      <Ledger onDark={ledgerDark} hidden={ledgerHidden} progress={progress} />

      <div className="float" ref={floatRef} aria-hidden="true">
        <img ref={floatImgRef} alt="" />
      </div>

      <div className="cur" ref={curRef} aria-hidden="true">
        <span className="cur-b">
          <span className="cur-t" ref={curTRef}>
            Open
          </span>
        </span>
      </div>

      <div className={curtainClass} aria-hidden="true">
        <div className="curtain-l">
          <span className={`disp lt ${curtainIn ? 'in' : ''}`}>
            {curtainLab[0] ? (
              <>
                <span className="lbl-inline paren">{curtainLab[0]}</span>{' '}
              </>
            ) : null}
            <SplitText text={curtainLab[1]} />
          </span>
        </div>
      </div>
    </>
  );
}
