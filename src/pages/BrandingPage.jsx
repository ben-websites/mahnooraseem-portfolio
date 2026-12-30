import { useState } from 'react';
import { BRANDINGS } from '../data/portfolioData';
import { ArrowButton, Heading } from '../utils/ui';
import { Lightbox } from '../components/Layout';

export default function BrandingPage() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <>
      <section className="bp-head wrap">
        <div className="g12">
          <Heading
            tag="h1"
            className="mega"
            text={'Five marks,\nfull identity.'}
            label="Brand Systems"
          />
          <p className="st bp-dek" data-rv="">
            Complete logo and brand identity systems — pairing custom marks, typography, and color palettes with stationery, packaging, signage, and real-world mockups. Click any board to inspect full-size.
          </p>
        </div>
      </section>

      <section className="bp-list wrap">
        {BRANDINGS.map((b) => (
          <article key={b.slug} className="bp-item">
            <div className="bp-item-top">
              <span className="cap num">{b.n}</span>
              <div className="bp-item-title">
                <h2 className="disp h2">{b.name}</h2>
                <span className="bi-tag" style={{ margin: 0 }}>“{b.tagline}”</span>
              </div>
              <div className="bp-item-meta">
                <div className="bi-swatches">
                  {b.palette.map((c) => (
                    <span key={c.hex} className="bi-swatch" title={`${c.label} (${c.hex})`}>
                      <span className="bi-dot" style={{ background: c.hex }} />
                      <span className="cap-r num">{c.hex}</span>
                    </span>
                  ))}
                </div>
                <span className="cap-r" style={{ color: 'var(--ink-2)' }}>{b.font}</span>
              </div>
            </div>

            <div className="bp-media">
              <button
                type="button"
                className="bp-stationery"
                data-cur="Zoom"
                onClick={() =>
                  setLightboxItem({
                    src: b.stationery,
                    title: `${b.name} — Stationery & Business Cards`,
                    caption: `${b.category} · ${b.font} · ${b.palette.map((p) => p.hex).join(' / ')}`,
                  })
                }
              >
                <img src={b.stationery} alt={`${b.name} stationery and business cards`} loading="lazy" />
              </button>

              <button
                type="button"
                className="bp-board"
                data-cur="Board"
                onClick={() =>
                  setLightboxItem({
                    src: b.board,
                    title: `${b.name} — Full Brand Identity Board`,
                    caption: `${b.tagline} · Complete logo variations, typography, palette & mockups`,
                  })
                }
              >
                <img src={b.board} alt={`${b.name} full brand board`} loading="lazy" />
                <span className="bp-board-badge cap">Inspect full board ↗</span>
              </button>
            </div>

            <div className="bp-item-foot">
              <span className="cap-r" style={{ color: 'var(--ink-2)' }}>{b.category}</span>
              <p className="bi-dek">{b.dek}</p>
              <div className="bp-deliv">
                {b.deliverables.map((d) => (
                  <span key={d} className="cap-r">{d}</span>
                ))}
              </div>
            </div>
          </article>
        ))}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20, borderTop: 'var(--hair)', paddingTop: 32 }}>
          <span className="st" style={{ maxWidth: '28em' }}>
            Looking for a cohesive logo, stationery suite, or full visual identity for your brand?
          </span>
          <ArrowButton label="Start a brief" href="#contact" className="ab-pill" />
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
