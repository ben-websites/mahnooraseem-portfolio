import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ArrowButton, CountUp, Heading, Plate, clamp, pad } from '../utils/ui';
import { Lightbox } from '../components/Layout';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export default function CasePage({ project }) {
  const [lightboxItem, setLightboxItem] = useState(null);
  const [activeCh, setActiveCh] = useState(0);
  const [railP, setRailP] = useState(0);
  const contentRef = useRef(null);
  const chRefs = useRef([]);

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const related = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.disciplines.some((d) => project.disciplines.includes(d))
  ).slice(0, 3);
  const metaRows = Object.entries(project.meta);

  useEffect(() => {
    setActiveCh(0);
    setRailP(0);
    const onScroll = () => {
      if (!contentRef.current) return;
      const vh = window.innerHeight;
      const c = contentRef.current.getBoundingClientRect();
      setRailP(clamp((vh * 0.45 - c.top) / Math.max(1, c.height), 0, 1));
      let on = 0;
      chRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < vh * 0.5) on = i;
      });
      setActiveCh(on);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [project]);

  const scrollToCh = (i) => {
    const el = chRefs.current[i];
    if (!el) return;
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (window.__lenis && !rm) {
      window.__lenis.scrollTo(el, { offset: -110, duration: 1.2 });
    } else {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 110,
        behavior: rm ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <>
      <section className="cs-head wrap">
        <div className="g12">
          <Heading
            tag="h1"
            className="mega"
            text={project.title}
            label={`Artwork ${pad(idx + 1)} / ${pad(PROJECTS.length)}`}
          />
        </div>
        <div className="cs-meta g12" data-rv="">
          {metaRows.map(([k, v]) => (
            <div key={k}>
              <span className="cap">{k}</span>
              <span className="cap-r">{v}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cs-showcase wrap">
        <div className="cs-showcase-grid">
          {project.mediaType === 'video' ? (
            <div className="cs-showcase-media" style={{ cursor: 'default' }}>
              <video
                src={project.videoSrc}
                controls
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', maxHeight: '78vh', borderRadius: 4, background: '#000' }}
              />
            </div>
          ) : (
            <button
              type="button"
              className="cs-showcase-media"
              data-cur="Zoom"
              onClick={() =>
                setLightboxItem({
                  src: project.heroImage,
                  title: `${project.client} — ${project.title}`,
                  caption: project.dek,
                })
              }
            >
              <img src={project.heroImage} alt={project.title} />
            </button>
          )}

          <div className="cs-showcase-info" data-rv="">
            <a className="cap ul" href="#work" style={{ width: 'max-content' }}>
              ← All {PROJECTS.length} artworks
            </a>
            <span className="cap paren" style={{ marginTop: 12 }}>
              {project.client} — {project.year}
            </span>
            <p className="st" style={{ maxWidth: 'none' }}>
              {project.dek}
            </p>
            <p className="cs-showcase-note">{project.summary}</p>
            <div className="cs-showcase-actions">
              <ArrowButton
                as="button"
                label={project.mediaType === 'video' ? 'Expand video' : 'View full size'}
                className="ab-pill"
                onClick={() =>
                  setLightboxItem({
                    src: project.mediaType === 'video' ? project.videoSrc : project.heroImage,
                    type: project.mediaType === 'video' ? 'video' : 'image',
                    title: `${project.client} — ${project.title}`,
                    caption: project.dek,
                  })
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section className="cs-body g12 wrap">
        <aside className="cs-rail" aria-label="Chapters">
          <div className="cs-rail-line">
            <span style={{ '--p': railP.toFixed(3) }} />
          </div>
          <div>
            <span className="cap paren" style={{ display: 'block', marginBottom: 16 }}>
              Chapters
            </span>
            <ol>
              {project.chapters.map((c, i) => (
                <li key={c.label}>
                  <button
                    className={`cap-r ${activeCh === i ? 'is-on' : ''}`}
                    type="button"
                    onClick={() => scrollToCh(i)}
                  >
                    {ROMAN[i]}. {c.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="cs-content" ref={contentRef}>
          {project.chapters.map((c, i) => (
            <article
              key={c.label}
              className="cs-ch"
              ref={(el) => {
                chRefs.current[i] = el;
              }}
            >
              <span className="cap paren">
                {ROMAN[i]} — {c.label}
              </span>
              <Heading tag="h2" className="h2" text={c.title} />
              <div className="cs-cols" data-rv="">
                {c.body.map((para, pi) => (
                  <p key={pi}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cs-quote">
        <Heading tag="blockquote" className="h1" text={`“${project.quote.text}”`} />
        <span className="cap-r" data-rv="">
          {project.quote.by}
        </span>
      </section>

      <section className="wrap">
        <div className="cs-out g12">
          {project.outcomes.map((o) => (
            <div key={o.label}>
              <CountUp value={o.n} unit={o.unit} />
              <span className="cap">{o.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cs-credits g12 wrap">
        <span className="cap paren">Credits</span>
        <ul>
          {project.credits.map((c) => (
            <li key={c} className="cap-r">
              {c}
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 ? (
        <section className="cs-gallery wrap">
          <div className="cs-gal-head">
            <span className="cap paren">More in {project.disciplines[0]}</span>
            <a className="cap-r ul" href="#work">
              See all {PROJECTS.length} artworks →
            </a>
          </div>
          <div className="cs-gal-grid cs-gal-grid-3">
            {related.map((r) => (
              <a
                key={r.slug}
                href={`#case/${r.slug}`}
                className="cs-gal-item"
                data-cur="Open"
              >
                <Plate src={r.heroImage} videoSrc={r.videoSrc} alt={r.title} contain style={{ '--ar': '4 / 5' }} />
                <div className="cs-gal-cap">
                  <span className="cap">{r.client}</span>
                  <p>{r.title}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <a
        className="cs-next"
        href={`#case/${next.slug}`}
        data-cur="Next"
        data-float={next.mediaType === 'video' ? undefined : next.heroImage}
      >
        <span className="cap paren">
          Next artwork ({pad(((idx + 1) % PROJECTS.length) + 1)} / {pad(PROJECTS.length)})
        </span>
        <Heading tag="span" className="mega" text={next.title} />
        <span className="cap-r" style={{ display: 'block', marginTop: '3vh' }}>
          {next.client} — {next.year}
        </span>
      </a>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
