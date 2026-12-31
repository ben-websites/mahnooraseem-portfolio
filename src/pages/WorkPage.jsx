import { useEffect, useMemo, useRef, useState } from 'react';
import { DISCIPLINES, PROJECTS } from '../data/portfolioData';
import { ArrowButton, Heading, Plate, discLabel, pad } from '../utils/ui';

export default function WorkPage() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('new');
  const [activeSlug, setActiveSlug] = useState(PROJECTS[0].slug);
  const [prevSlug, setPrevSlug] = useState(null);
  const rowRefs = useRef({});

  const visible = useMemo(() => {
    const list = PROJECTS.filter((p) => filter === 'All' || p.disciplines.includes(filter));
    return list.slice().sort((a, b) => {
      if (sort === 'az') return a.title.localeCompare(b.title);
      if (sort === 'old') return a.year - b.year || PROJECTS.indexOf(a) - PROJECTS.indexOf(b);
      return b.year - a.year || PROJECTS.indexOf(a) - PROJECTS.indexOf(b);
    });
  }, [filter, sort]);

  useEffect(() => {
    if (!visible.some((p) => p.slug === activeSlug) && visible[0]) {
      setPrevSlug(activeSlug);
      setActiveSlug(visible[0].slug);
    }
  }, [visible, activeSlug]);

  const setActive = (slug) => {
    if (slug === activeSlug) return;
    setPrevSlug(activeSlug);
    setActiveSlug(slug);
    setTimeout(() => setPrevSlug(null), 1000);
  };

  // Update sticky stage on scroll
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth <= 760 || window.scrollY <= 40) return;
      const vh = window.innerHeight;
      let best = null;
      let bd = 1e9;
      visible.forEach((p) => {
        const el = rowRefs.current[p.slug];
        if (!el) return;
        const b = el.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - vh * 0.45);
        if (d < bd) {
          bd = d;
          best = p.slug;
        }
      });
      if (best) setActive(best);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [visible, activeSlug]);

  const counts = { All: PROJECTS.length };
  DISCIPLINES.forEach((d) => {
    counts[d] = PROJECTS.filter((p) => p.disciplines.includes(d)).length;
  });

  const activeIdx = Math.max(0, visible.findIndex((p) => p.slug === activeSlug));
  const activeProject = visible[activeIdx] || PROJECTS[0];

  return (
    <>
      <section className="wk-head wrap">
        <div className="g12">
          <Heading tag="h1" className="mega" text={'Posters, web UI\n& video craft.'} label="Archive" />
          <p className="st wk-dek" data-rv="">
            A complete selection of posters, outdoor billboards, product studies, and cinematic movie key art. Filter by discipline or hover a title to bring its plate forward.
          </p>
        </div>

        <div className="wk-bar" data-rv="">
          <div className="ix-row wk-filters" role="group" aria-label="Discipline">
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

          <div className="ix-row wk-sort" role="group" aria-label="Sort">
            <span className="cap-r" style={{ color: 'var(--ink-3)' }}>Sort</span>
            {[
              { id: 'new', label: 'Featured' },
              { id: 'old', label: 'Reverse' },
              { id: 'az', label: 'A–Z' },
            ].map((s) => (
              <button
                key={s.id}
                className={`ix-btn ${sort === s.id ? 'is-on' : ''}`}
                type="button"
                onClick={() => setSort(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="wk-split g12 wrap">
        <div className="wk-sticky">
          <div className="wk-stage">
            {PROJECTS.map((p) => (
              <Plate
                key={p.slug}
                src={p.heroImage}
                videoSrc={p.videoSrc}
                alt={p.title}
                manual
                contain
                className={`${p.slug === activeSlug ? 'is-on in' : ''} ${p.slug === prevSlug ? 'is-prev' : ''}`}
              />
            ))}
          </div>
          <div className="wk-stage-cap">
            <span className="cap num">
              {visible.length ? `${pad(activeIdx + 1)} / ${pad(visible.length)}` : '00 / 00'}
            </span>
            <span className="cap-r">
              {visible.length ? `${activeProject.client} — ${activeProject.year}` : `${filter} — Coming soon`}
            </span>
          </div>
        </div>

        <div className={`wk-list ${visible.length ? 'has-active' : ''}`}>
          {visible.length === 0 ? (
            <div className="ix-soon" style={{ margin: 0 }}>
              <span className="cap paren">{filter} — Adobe Premiere Pro</span>
              <h3 className="disp h2">Commercial video ads coming soon.</h3>
              <p className="st" style={{ maxWidth: '34em' }}>
                Promotional commercial edits, motion graphics, and reels crafted in Adobe Premiere Pro &amp; After Effects will be uploaded here soon.
              </p>
              <ArrowButton label="Ask for a reel preview" href="#contact" className="ab-pill" />
            </div>
          ) : (
            visible.map((p, i) => (
              <a
                key={p.slug}
                ref={(el) => {
                  rowRefs.current[p.slug] = el;
                }}
                className={`wk-row ${p.slug === activeSlug ? 'is-on' : ''}`}
                href={`#case/${p.slug}`}
                data-cur="Read"
                onPointerEnter={() => {
                  if (window.innerWidth > 760) setActive(p.slug);
                }}
              >
                <Plate src={p.heroImage} videoSrc={p.videoSrc} alt={p.title} contain />
                <span className="wk-row-n">{pad(i + 1)}</span>
                <span className="wk-row-b">
                  <span className="cap">{p.client}</span>
                  <span className="wk-row-t">{p.title}</span>
                  <span className="wk-row-m">
                    <span className="cap-r">{discLabel(p)}</span>
                    <span className="cap-r">{p.format}</span>
                    <span className="cap-r num">{p.year}</span>
                  </span>
                  <ArrowButton as="span" label={p.mediaType === 'video' ? 'Watch prototype' : 'View artwork'} />
                </span>
              </a>
            ))
          )}
        </div>
      </section>
    </>
  );
}
