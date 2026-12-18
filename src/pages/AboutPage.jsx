import { useEffect, useRef, useState } from 'react';
import { EDUCATION, PRINCIPLES, PROFILE, STRENGTHS, TOOLKIT } from '../data/portfolioData';
import { ArrowButton, Heading, Plate, pad, useLiveClock } from '../utils/ui';

const MANIFESTO = [
  'Mahnoor Aseem is a graphic designer and visual storyteller',
  { img: '/work/mood-serum.jpg' },
  'working across the Adobe Creative Cloud suite from Karachi, Pakistan.',
  { img: '/work/alkaram-billboard.jpg' },
  'Turning raw ideas, photography, and type into clean posters, billboards,',
  { img: '/work/the-last-departure.jpg' },
  'social campaigns, and short-form reels',
  { img: '/work/starbucks-latte.jpg' },
  '— built with patience, color discipline, and sharp attention to detail.',
];

const PR_LAYOUT = [
  ['1 / span 1', '2 / span 9'],
  ['4 / span 1', '5 / span 8'],
  ['2 / span 1', '3 / span 9'],
  ['6 / span 1', '7 / span 6'],
  ['1 / span 1', '2 / span 10'],
];

export default function AboutPage() {
  const [toolFilter, setToolFilter] = useState('All');
  const manRef = useRef(null);
  const clock = useLiveClock(PROFILE.tz);

  // Scroll-lit manifesto words & inline mini plates
  useEffect(() => {
    const el = manRef.current;
    if (!el) return;
    const parts = el.querySelectorAll('.mw, .inl');
    const onScroll = () => {
      const line = window.innerHeight * 0.82;
      parts.forEach((p) => {
        const on = p.getBoundingClientRect().top < line;
        p.classList.toggle('ink', on);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const categories = ['All', 'Design', 'Photo', 'Motion'];
  const filteredTools = TOOLKIT.filter(
    (t) => toolFilter === 'All' || t.category === toolFilter
  );

  // Daylight arc calculation for Karachi
  const hr = clock.h + clock.m / 60;
  const rise = 6.5;
  const set = 18.5;
  const isDay = hr >= rise && hr <= set;
  const k = isDay
    ? (hr - rise) / (set - rise)
    : ((hr < rise ? hr + 24 : hr) - set) / (24 - (set - rise));
  const ang = Math.PI - k * Math.PI;
  const cx = 200 + 190 * Math.cos(ang);
  const cy = 200 - 190 * Math.sin(ang);
  const left = isDay ? set - hr : hr < rise ? rise - hr : 24 - hr + rise;
  const lh = Math.floor(left);
  const lm = Math.round((left - lh) * 60);

  return (
    <>
      <section className="so-open wrap">
        <p className="so-man" ref={manRef}>
          {MANIFESTO.map((part, idx) => {
            if (typeof part === 'object') {
              return (
                <span key={idx} className="inl" aria-hidden="true">
                  <img src={part.img} alt="" />
                </span>
              );
            }
            return part.split(' ').map((w, wi) => (
              <span key={`${idx}-${wi}`}>
                <span className="mw">{w}</span>{' '}
              </span>
            ));
          })}
        </p>
        <div style={{ marginTop: '6vh' }}>
          <ArrowButton
            label="Download CV (.docx)"
            href="/Mahnoor_Aseem_CV.docx"
            className="ab-pill"
            download="Mahnoor_Aseem_CV.docx"
          />
        </div>
      </section>

      <section className="so-ppl">
        <div className="so-ppl-head g12 wrap">
          <Heading tag="h2" className="h2" text={'Adobe Creative\nCloud toolkit.'} />
          <div className="ix-row so-filters" role="group" aria-label="Category" data-rv="">
            {categories.map((c) => {
              const cnt =
                c === 'All'
                  ? TOOLKIT.length
                  : TOOLKIT.filter((t) => t.category === c).length;
              return (
                <button
                  key={c}
                  className={`ix-btn ${toolFilter === c ? 'is-on' : ''}`}
                  type="button"
                  onClick={() => setToolFilter(c)}
                >
                  {c}
                  <sup>{pad(cnt)}</sup>
                </button>
              );
            })}
          </div>
        </div>

        <div className="so-list">
          {filteredTools.map((t, i) => (
            <div key={t.name} className="so-row" data-float={t.media}>
              <span className="cap-r num">{pad(i + 1)}</span>
              <Plate src={t.media} alt={t.name} />
              <span className="so-row-name">{t.name}</span>
              <span className="cap-r">{t.role}</span>
              <span className="cap-r so-row-city">{t.category}</span>
            </div>
          ))}
        </div>
        <p className="cap-r wrap" style={{ marginTop: 22, color: 'var(--ink-2)' }}>
          Freelance &amp; Student Graphic Designer — Pace College, Karachi (Computer Science).
        </p>
      </section>

      <section className="so-edu">
        <div className="wrap">
          <span className="cap paren">Education &amp; Background</span>
        </div>
        <div className="so-edu-grid">
          {EDUCATION.map((e) => (
            <div key={e.degree} className="so-edu-row">
              <span className="cap num">{e.period}</span>
              <span className="disp h3">{e.degree}</span>
              <div>
                <span className="cap" style={{ display: 'block', marginBottom: 6 }}>{e.school}</span>
                <span className="cap-r" style={{ color: 'var(--ink-2)' }}>{e.note}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="so-cities dark" data-dark="">
        <div className="wrap" style={{ marginBottom: '8vh' }}>
          <Heading tag="h2" className="h2" text={'Working from\nKarachi, Pakistan.'} />
        </div>
        <div className="so-cities-grid">
          <div className="so-city">
            <span className="cap paren">{PROFILE.city} · PKT (UTC+5)</span>
            <div className="so-time">
              <span>{clock.t}</span>
              <small>{clock.ap}</small>
            </div>
            <svg className="so-arc" viewBox="0 0 400 210" aria-hidden="true">
              <path className="arc" d="M10 200 A190 190 0 0 1 390 200" />
              <path className="trail" d={`M10 200 A190 190 0 0 1 ${cx.toFixed(1)} ${cy.toFixed(1)}`} />
              <line className="hz" x1="0" y1="200" x2="400" y2="200" />
              <circle
                className={`sun ${!isDay ? 'is-night' : ''}`}
                r="7"
                cx={cx.toFixed(1)}
                cy={cy.toFixed(1)}
              />
            </svg>
            <span className="cap">
              {isDay
                ? `Daylight — ${lh}h ${pad(lm)}m left`
                : `After dark — sunrise in ${lh}h ${pad(lm)}m`}
            </span>
          </div>

          <div className="so-status">
            <span className="cap paren">Current Focus</span>
            <p className="disp h3" style={{ maxWidth: '14em' }}>
              Seeking Graphic Design &amp; Video/Photo Editing internships.
            </p>
            <span className="cap-r" style={{ color: 'var(--on-night-2)' }}>
              {PROFILE.email}
            </span>
            <span className="cap-r" style={{ color: 'var(--on-night-2)' }}>
              {PROFILE.phone} · {PROFILE.website}
            </span>
            <a
              className="cap ul"
              href="/Mahnoor_Aseem_CV.docx"
              download="Mahnoor_Aseem_CV.docx"
              style={{ width: 'max-content', marginTop: 8 }}
            >
              Download CV (.docx) ↓
            </a>
          </div>
        </div>
      </section>

      <section className="so-pr">
        <div className="wrap" style={{ marginBottom: '9vh' }}>
          <span className="cap paren">Five things I hold to</span>
        </div>
        {PRINCIPLES.map((pr, i) => (
          <div
            key={pr.n}
            className="so-pr-row"
            style={{ '--nc': PR_LAYOUT[i][0], '--tc': PR_LAYOUT[i][1] }}
          >
            <span className="cap paren">{pr.n}</span>
            <Heading tag="p" className="h1" text={pr.text} />
          </div>
        ))}
      </section>

      <section className="so-cl">
        <div className="g12 wrap">
          <span className="cap paren" style={{ gridColumn: '1 / span 4' }}>
            Skills &amp; Strengths
          </span>
          <p className="st" style={{ gridColumn: '7 / span 6', margin: 0 }} data-rv="">
            A balanced toolkit combining Adobe production speed, color theory, typography, and collaborative visual storytelling.
          </p>
        </div>
        <div className="so-cl-grid">
          {STRENGTHS.map((s) => (
            <span key={s} className="cap-r">
              {s}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
