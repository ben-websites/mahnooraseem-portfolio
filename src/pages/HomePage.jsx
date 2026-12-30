import { useEffect, useRef, useState } from 'react';
import { BRANDINGS, DISCIPLINES, METHOD, NOW, PROFILE, PROJECTS } from '../data/portfolioData';
import { ArrowButton, Heading, Plate, clamp, discLabel, pad } from '../utils/ui';
import { Lightbox } from '../components/Layout';

const HS_H = [80, 96, 62, 74, 92, 68, 84, 58, 94, 70, 64, 78, 82, 96, 60, 74, 80, 92, 62, 76];

const SALON = [
  { c: '1 / span 5', mt: '0vw', sp: 0.6 },
  { c: '8 / span 4', mt: '8vw', sp: 1.0 },
  { c: '1 / span 6', mt: '-1vw', sp: 0.7 },
  { c: '8 / span 4', mt: '6vw', sp: 0.9 },
  { c: '2 / span 4', mt: '0vw', sp: 1.0 },
  { c: '7 / span 5', mt: '8vw', sp: 0.7 },
  { c: '1 / span 5', mt: '2vw', sp: 0.9 },
  { c: '7 / span 6', mt: '6vw', sp: 0.8 },
];

export default function HomePage() {
  const [viewMode, setViewMode] = useState('salon');
  const [filter, setFilter] = useState('All');
  const [methodIdx, setMethodIdx] = useState(0);
  const [prevMethodIdx, setPrevMethodIdx] = useState(null);
  const [methodPaused, setMethodPaused] = useState(false);
  const [brandIdx, setBrandIdx] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);

  const activeBrand = BRANDINGS[brandIdx];

  const trackRef = useRef(null);
  const ixRef = useRef(null);
  const listRef = useRef(null);

  const filtered = PROJECTS.filter(
    (p) => filter === 'All' || p.disciplines.includes(filter)
  );

  // Horizontal scroll parallax on hero strip + salon parallax
  useEffect(() => {
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        if (trackRef.current && window.innerWidth > 760) {
          trackRef.current.style.transform = `translate3d(${(-y * 0.42).toFixed(1)}px,0,0)`;
        }
        if (viewMode === 'salon' && listRef.current) {
          const vh = window.innerHeight;
          const items = listRef.current.querySelectorAll('.it');
          items.forEach((it) => {
            const p = it.querySelector('.it-plate');
            const img = p?.querySelector('img');
            if (!p || !img) return;
            const r = p.getBoundingClientRect();
            if (r.bottom < -100 || r.top > vh + 100) return;
            const prog = (r.top + r.height / 2 - vh / 2) / vh;
            const amp = Math.min(r.height * 0.05, 28);
            const sp = parseFloat(it.getAttribute('data-sp') || '1');
            img.style.setProperty('--py', `${clamp(-prog * amp * 2 * sp, -amp, amp).toFixed(1)}px`);
          });
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [viewMode, filter]);

  // Method tab transition helper
  const changeMethod = (next) => {
    if (next === methodIdx) return;
    setPrevMethodIdx(methodIdx);
    setMethodIdx(next);
    setTimeout(() => setPrevMethodIdx(null), 1000);
  };

  // Reveal newly visible plates when filter or view mode changes
  useEffect(() => {
    if (!listRef.current) return;
    const t = setTimeout(() => {
      listRef.current?.querySelectorAll('.it-plate').forEach((p) => {
        const r = p.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0 && r.left < window.innerWidth) {
          p.classList.add('in');
        }
      });
    }, 60);
    return () => clearTimeout(t);
  }, [viewMode, filter]);

  const counts = { All: PROJECTS.length };
  DISCIPLINES.forEach((d) => {
    counts[d] = PROJECTS.filter((p) => p.disciplines.includes(d)).length;
  });

  return (
    <>
      <section className="hero">
        <div className="hs">
          <div className="hs-track" ref={trackRef}>
            {PROJECTS.map((p, i) => (
              <a
                key={p.slug}
                className="hs-it"
                href={`#case/${p.slug}`}
                style={{ '--h': `${HS_H[i % HS_H.length]}%`, '--har': p.heroRatio }}
                data-cur="Open"
              >
                <Plate src={p.stripImage} alt={p.title} style={{ '--pd': `${Math.min(i, 8) * 70}ms` }} />
                <span className="hs-cap cap">
                  {pad(i + 1)} {p.client}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-txt g12">
          <Heading
            tag="h1"
            className="hero-h"
            text={'Visual craft with a\nsense of story.'}
            label="Karachi, PK"
          />
          <div className="hero-side">
            <p className="st" data-rv="">
              {PROFILE.bioShort}
            </p>
            <div data-rv="">
              <ArrowButton label="See the work" href="#work" className="ab-pill" />
            </div>
          </div>
        </div>
      </section>

      <div className="rule" />

      <section className="ix" id="ix" data-view={viewMode} ref={ixRef}>
        <div className="ix-head g12 wrap">
          <Heading tag="h2" className="h2" text={'All twenty,\nposters to film.'} label="Index" />
          <div className="ix-ctrl" data-rv="">
            <div className="ix-row ix-views" role="group" aria-label="Layout">
              {['salon', 'strip', 'index'].map((v, i) => (
                <span key={v} style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
                  {i > 0 ? <span className="sep">/</span> : null}
                  <button
                    className={`ix-btn ${viewMode === v ? 'is-on' : ''}`}
                    type="button"
                    onClick={() => {
                      setViewMode(v);
                      if (listRef.current) listRef.current.scrollLeft = 0;
                    }}
                  >
                    {v[0].toUpperCase() + v.slice(1)}
                  </button>
                </span>
              ))}
            </div>

            <div className="ix-row ix-filters" role="group" aria-label="Discipline">
              {['All', ...DISCIPLINES].map((d) => (
                <button
                  key={d}
                  className={`ix-btn ${filter === d ? 'is-on' : ''}`}
                  type="button"
                  onClick={() => setFilter(d)}
                >
                  {d}
                  <sup>{pad(counts[d])}</sup>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ix-list" id="ixList" ref={listRef}>
          {filtered.map((p, i) => {
            const s = SALON[i % SALON.length];
            return (
              <a
                key={p.slug}
                className="it is-fresh"
                href={`#case/${p.slug}`}
                data-media={p.heroImage}
                data-cur="Open"
                data-sp={s.sp}
                style={{
                  '--c': s.c,
                  '--ar': p.heroRatio || '1 / 1',
                  '--mt': s.mt,
                  '--mmt': i % 2 ? '10vw' : '0vw',
                  '--mar': p.heroRatio || '1 / 1',
                  '--sar': p.heroRatio || '1 / 1',
                }}
              >
                <Plate src={p.heroImage} alt={p.title} className="it-plate" />
                <span className="it-cap">
                  <span className="it-no">{pad(i + 1)}</span>
                  <span className="it-client">{p.client}</span>
                  <span className="it-title">{p.title}</span>
                  <span className="it-disc">{discLabel(p)}</span>
                  <span className="it-year">{p.year}</span>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="bi wrap">
        <div className="bi-head g12">
          <Heading
            tag="h2"
            className="h2"
            text={'Logo & brand\nidentity systems.'}
            label="Branding"
          />
          <div className="bi-head-side" data-rv="">
            <p className="st" style={{ maxWidth: '28em' }}>
              Five complete visual identities with custom marks, typography, color systems, stationery, and packaging mockups.
            </p>
            <ArrowButton label="See all 5 identities" href="#branding" className="ab-pill" />
          </div>
        </div>

        <div className="bi-tabs" role="tablist" aria-label="Brand identities">
          {BRANDINGS.map((b, i) => (
            <button
              key={b.slug}
              type="button"
              role="tab"
              aria-selected={brandIdx === i}
              className={`bi-tab ${brandIdx === i ? 'is-on' : ''}`}
              onClick={() => setBrandIdx(i)}
            >
              <span className="num">{b.n}</span>
              <span className="bi-tab-name">{b.name}</span>
            </button>
          ))}
        </div>

        <div className="bi-stage" key={activeBrand.slug}>
          <div className="bi-stage-media">
            <button
              type="button"
              className="bi-card"
              data-cur="Zoom"
              onClick={() =>
                setLightboxItem({
                  src: activeBrand.stationery,
                  title: `${activeBrand.name} — Stationery & Business Cards`,
                  caption: `${activeBrand.tagline} · ${activeBrand.category}`,
                })
              }
            >
              <img
                src={activeBrand.stationery}
                alt={`${activeBrand.name} stationery mockup`}
              />
            </button>
          </div>

          <div className="bi-stage-info">
            <span className="cap paren">
              {activeBrand.n} / {pad(BRANDINGS.length)} — {activeBrand.category}
            </span>
            <h3 className="disp h2">{activeBrand.name}</h3>
            <p className="bi-tag">“{activeBrand.tagline}”</p>
            <p className="bi-dek">{activeBrand.dek}</p>

            <div className="bi-specs">
              <div className="bi-spec-row">
                <span className="cap">Palette</span>
                <div className="bi-swatches">
                  {activeBrand.palette.map((c) => (
                    <span key={c.hex} className="bi-swatch">
                      <span className="bi-dot" style={{ background: c.hex }} />
                      <span className="cap-r num">
                        {c.label} · {c.hex}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="bi-spec-row">
                <span className="cap">Typography</span>
                <span className="cap-r">{activeBrand.font}</span>
              </div>
            </div>

            <div className="bi-actions">
              <ArrowButton
                as="button"
                label="View full brand board"
                className="ab-pill"
                onClick={() =>
                  setLightboxItem({
                    src: activeBrand.board,
                    title: `${activeBrand.name} — Full Brand Board`,
                    caption: `${activeBrand.tagline} · ${activeBrand.font} · ${activeBrand.palette.map((p) => p.hex).join(' / ')}`,
                  })
                }
              />
              <a className="cap ul" href="#branding">
                All 5 systems →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`md dark ${methodPaused ? 'is-paused' : ''}`}
        data-dark=""
        id="md"
        onPointerEnter={() => setMethodPaused(true)}
        onPointerLeave={() => setMethodPaused(false)}
      >
        <div className="g12 wrap md-grid">
          <div className="md-left">
            <Heading tag="h2" className="h2" text={'Four steps,\none clear frame.'} label="Process" />
            <div className="md-tabs" role="tablist">
              {METHOD.map((m, i) => (
                <button
                  key={m.n}
                  className={`md-tab ${i === methodIdx ? 'is-on' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={i === methodIdx}
                  onClick={() => changeMethod(i)}
                >
                  <span className="md-tab-n">{m.n}</span>
                  <span className="md-tab-name">{m.name}</span>
                  <span
                    className="md-tab-bar"
                    onAnimationEnd={() => {
                      if (i === methodIdx) changeMethod((i + 1) % METHOD.length);
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="md-right">
            <div className="md-stage">
              {METHOD.map((m, i) => (
                <Plate
                  key={m.n}
                  src={m.media}
                  alt={m.name}
                  manual
                  contain
                  className={`${i === methodIdx ? 'is-on in' : ''} ${i === prevMethodIdx ? 'is-prev' : ''}`}
                />
              ))}
            </div>
            <div className="md-body" id="mdBody">
              <p key={methodIdx} className="st in">
                {METHOD[methodIdx].body}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="tk">
        <div className="wrap tk-head">
          <span className="cap paren">Focused on this season</span>
        </div>
        <div className="tk-rail" aria-hidden="true">
          {[...NOW, ...NOW].map((t, i) => (
            <span key={i} className="tk-item">
              {t}
            </span>
          ))}
        </div>
        <p className="skip">{NOW.join(', ')}</p>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
