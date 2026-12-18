import { useState } from 'react';
import { JOURNAL } from '../data/portfolioData';
import { Heading, Plate, pad } from '../utils/ui';

export default function JournalPage({ slug }) {
  const [topic, setTopic] = useState('All');
  const topics = ['All', 'Campaigns', 'Manipulation', 'Outdoor', 'Workflow'];
  const active = slug ? JOURNAL.find((j) => j.slug === slug) : null;

  if (active) {
    const idx = JOURNAL.indexOf(active);
    const next = JOURNAL[(idx + 1) % JOURNAL.length];
    return (
      <section className="jn-read wrap">
        <div className="jn-read-bar">
          <a className="cap ul" href="#journal">
            ← All notes
          </a>
          <span className="cap-r">
            {active.city} — {active.date} · {active.readMin} min read
          </span>
        </div>

        <div className="g12 jn-read-head">
          <div className="jn-read-title">
            <Heading
              tag="h1"
              className="h1"
              text={active.title}
              label={`No. ${active.n} — ${active.topic}`}
            />
          </div>
          <p className="st jn-read-dek" data-rv="">
            {active.dek}
          </p>
        </div>

        <div className="jn-read-hero">
          <Plate src={active.media} alt={active.title} contain />
        </div>

        <div className="g12 jn-read-body">
          <aside className="jn-read-meta">
            <span className="cap">Written by</span>
            <span className="cap-r">{active.author}</span>
            <span className="cap" style={{ marginTop: 16 }}>Location</span>
            <span className="cap-r">{active.city}</span>
            <span className="cap" style={{ marginTop: 16 }}>Filed under</span>
            <span className="cap-r">{active.topic}</span>
          </aside>

          <div className="jn-read-prose" data-rv="">
            <p className="jn-lead">{active.body[0]}</p>
            <blockquote className="jn-quote disp h2">“{active.pullQuote}”</blockquote>
            {active.body.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="rule" />

        <a className="jn-next" href={`#journal/${next.slug}`} data-cur="Read">
          <span className="cap paren">Next note</span>
          <span className="disp h2">{next.title}</span>
          <span className="cap-r">
            {next.author} — {next.city}, {next.date}
          </span>
        </a>
      </section>
    );
  }

  const lead = JOURNAL[0];
  const filtered = JOURNAL.filter((e) => topic === 'All' || e.topic === topic);

  return (
    <>
      <section className="jn-head wrap">
        <div className="g12">
          <Heading tag="h1" className="mega" text={'Notes on\nthe craft.'} label="Journal" />
          <p className="st jn-dek" data-rv="">
            Process notes on typography, Photoshop manipulation, outdoor billboard hierarchy, and moving from still posters to short-form reels.
          </p>
        </div>

        <div className="wk-bar" data-rv="">
          <div className="ix-row jn-filters" role="group" aria-label="Topic">
            {topics.map((t) => {
              const cnt =
                t === 'All' ? JOURNAL.length : JOURNAL.filter((x) => x.topic === t).length;
              return (
                <button
                  key={t}
                  className={`ix-btn ${topic === t ? 'is-on' : ''}`}
                  type="button"
                  onClick={() => setTopic(t)}
                >
                  {t}
                  <sup>{pad(cnt)}</sup>
                </button>
              );
            })}
          </div>
          <span className="cap-r" style={{ color: 'var(--ink-2)' }}>
            Karachi, Pakistan — 2026
          </span>
        </div>
      </section>

      {lead ? (
        <section className="jn-feat wrap">
          <a className="jn-feat-card g12" href={`#journal/${lead.slug}`} data-cur="Read">
            <div className="jn-feat-img">
              <Plate src={lead.media} alt={lead.title} contain style={{ '--ar': '4 / 3' }} />
            </div>
            <div className="jn-feat-txt">
              <span className="cap paren">Lead note — {lead.topic}</span>
              <h2 className="disp h2">{lead.title}</h2>
              <p className="st">{lead.dek}</p>
              <div className="jn-feat-meta">
                <span className="cap-r">
                  {lead.author} · {lead.city}
                </span>
                <span className="cap-r">{lead.readMin} min read →</span>
              </div>
            </div>
          </a>
        </section>
      ) : null}

      <section className="jn-list wrap">
        {filtered.map((e) => (
          <a
            key={e.slug}
            className="jn-row"
            href={`#journal/${e.slug}`}
            data-float={e.media}
            data-cur="Read"
          >
            <span className="cap-r num">({e.n})</span>
            <span className="jn-row-t disp h3">{e.title}</span>
            <span className="cap-r">{e.topic}</span>
            <span className="cap-r">{e.city}</span>
            <span className="cap-r num">{e.readMin} min</span>
          </a>
        ))}
      </section>
    </>
  );
}
