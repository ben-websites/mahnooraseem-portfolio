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
  const hsRef = useRef(null);
  const ixRef = useRef(null);
  const listRef = useRef(null);

  const filtered = PROJECTS.filter(
    (p) => filter === 'All' || p.disciplines.includes(filter)
  );

  // Super smooth auto-sliding + manually draggable/scrollable infinite hero strip
  useEffect(() => {
    const hs = hsRef.current;
    const track = trackRef.current;
    if (!hs || !track) return;

    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const BASE_SPEED = rm ? 0 : 42; // gentle px/sec glide
    let offset = 0;
    let vel = 0;
    let currentSpeed = BASE_SPEED;
    let hovered = false;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let lastX = 0;
    let lastT = performance.now();
    let rafId;
    let halfW = 0;

    const measure = () => {
      halfW = track.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const wrap = (x) => {
      if (halfW <= 0) return x;
      let r = x % halfW;
      if (r < 0) r += halfW;
      return r;
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      if (!dragging) {
        const targetSpeed = hovered ? 0 : BASE_SPEED;
        currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 4.5);
        offset += currentSpeed * dt + vel * dt;
        // smooth inertial decay for manual drag/wheel throw
        vel *= Math.pow(0.06, dt);
        if (Math.abs(vel) < 0.5) vel = 0;
      }

      offset = wrap(offset);
      track.style.transform = `translate3d(${(-offset).toFixed(2)}px,0,0)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; };

    const onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      lastX = e.clientX;
      vel = 0;
      hs.classList.add('is-dragging');
      hs.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      if (Math.abs(e.clientX - startX) > 6) moved = true;
      offset = wrap(offset - dx);
      // Capture smooth throw velocity
      vel = vel * 0.65 + (-dx * 38) * 0.35;
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      hs.classList.remove('is-dragging');
      hs.releasePointerCapture?.(e.pointerId);
      if (moved) {
        // Prevent accidental link click right after dragging
        const swallowClick = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
        };
        hs.addEventListener('click', swallowClick, { capture: true, once: true });
        setTimeout(() => hs.removeEventListener('click', swallowClick, { capture: true }), 80);
      }
    };

    const onWheel = (e) => {
      // Allow horizontal trackpad scroll or Shift + wheel to glide the strip manually
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (delta === 0) return;
      e.preventDefault();
      e.stopPropagation();
      vel += delta * 2.4;
      vel = clamp(vel, -1800, 1800);
    };

    hs.addEventListener('pointerenter', onEnter);
    hs.addEventListener('pointerleave', onLeave);
    hs.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    hs.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      hs.removeEventListener('pointerenter', onEnter);
      hs.removeEventListener('pointerleave', onLeave);
      hs.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      hs.removeEventListener('wheel', onWheel);
    };
  }, []);

  // Salon vertical parallax
  useEffect(() => {
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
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
        <div className="hs" ref={hsRef}>
          <div className="hs-track" ref={trackRef}>
            {[...PROJECTS, ...PROJECTS].map((p, idx) => {
              const i = idx % PROJECTS.length;
              const isDup = idx >= PROJECTS.length;
              return (
                <a
                  key={`${p.slug}-${idx}`}
                  className="hs-it"
                  href={`#case/${p.slug}`}
                  draggable={false}
                  aria-hidden={isDup ? 'true' : undefined}
                  tabIndex={isDup ? -1 : undefined}
                  style={{ '--h': `${HS_H[i % HS_H.length]}%`, '--har': p.heroRatio }}
                  data-cur="Open"
                >
                  <Plate
                    src={p.stripImage}
                    videoSrc={p.videoSrc}
                    alt={isDup ? '' : p.title}
                    manual={isDup}
                    className={isDup ? 'in' : ''}
                    style={{ '--pd': `${Math.min(i, 8) * 60}ms` }}
                  />
                  <span className="hs-cap cap">
                    {pad(i + 1)} {p.client}
                  </span>
                </a>
              );
            })}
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
          <Heading tag="h2" className="h2" text={'Selected work,\nby category.'} label="Index" />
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
          {filtered.length === 0 ? (
            <div className="ix-soon" style={{ gridColumn: '1 / -1' }}>
              <span className="cap paren">{filter} — Adobe Premiere Pro</span>
              <h3 className="disp h2">Commercial video ads coming soon.</h3>
              <p className="st" style={{ maxWidth: '34em' }}>
                Motion edits, rhythmic cuts, color grading, and short-form promotional commercials edited in Adobe Premiere Pro &amp; After Effects will be added here shortly.
              </p>
              <ArrowButton label="Ask for a reel preview" href="#contact" className="ab-pill" />
            </div>
          ) : (
            filtered.map((p, i) => {
              const s = SALON[i % SALON.length];
              return (
                <a
                  key={p.slug}
                  className="it is-fresh"
                  href={`#case/${p.slug}`}
                  data-media={p.mediaType === 'video' ? undefined : p.heroImage}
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
                  <Plate
                    src={p.heroImage}
                    videoSrc={p.videoSrc}
                    alt={p.title}
                    className="it-plate"
                  />
                  <span className="it-cap">
                    <span className="it-no">{pad(i + 1)}</span>
                    <span className="it-client">{p.client}</span>
                    <span className="it-title">{p.title}</span>
                    <span className="it-disc">{discLabel(p)}</span>
                    <span className="it-year">{p.year}</span>
                  </span>
                </a>
              );
            })
          )}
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
