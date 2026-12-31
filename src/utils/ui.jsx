import { useEffect, useState } from 'react';

export function pad(n, len = 2) {
  let s = String(n);
  while (s.length < len) s = '0' + s;
  return s;
}

export function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

export function discLabel(p) {
  return p.disciplines.join(' + ');
}

export function SplitText({ text, mult = 1 }) {
  let idx = 0;
  const lines = String(text).split('\n');
  return lines.map((line, li) => (
    <span key={li}>
      {line
        .split(' ')
        .filter(Boolean)
        .map((word, wi, arr) => (
          <span key={wi}>
            <span className="wd">
              {Array.from(word).map((ch, ci) => {
                const i = idx++ * mult;
                return (
                  <span key={ci} className="ch" style={{ '--i': i }}>
                    {ch}
                  </span>
                );
              })}
            </span>
            {wi < arr.length - 1 ? ' ' : null}
          </span>
        ))}
      {li < lines.length - 1 ? (
        <>
          {' '}
          <br />
        </>
      ) : null}
    </span>
  ));
}

export function Heading({ tag: Tag = 'h2', className = 'h2', text, label }) {
  const plain = String(text).replace(/\n/g, ' ');
  return (
    <Tag className={`disp lt ${className}`} aria-label={plain}>
      {label ? (
        <>
          <span className="lbl-inline paren" aria-hidden="true">
            {label}
          </span>{' '}
        </>
      ) : null}
      <span aria-hidden="true">
        <SplitText text={text} />
      </span>
    </Tag>
  );
}

const ArrowSvg = () => (
  <svg viewBox="0 0 16 10">
    <path d="M0 5h14M10 1l4 4-4 4" />
  </svg>
);

export function ArrowButton({ label, href, className = '', onClick, type, as = 'a', ...rest }) {
  const isPill = className.includes('ab-pill');
  const inner = (
    <>
      <span className="ab-t">{label}</span>
      <span className="ab-i" aria-hidden="true">
        <ArrowSvg />
        <ArrowSvg />
      </span>
    </>
  );

  if (as === 'button') {
    return (
      <button
        type={type || 'button'}
        className={`ab ${className}`}
        data-mag={isPill ? '' : undefined}
        onClick={onClick}
        {...rest}
      >
        {inner}
      </button>
    );
  }
  if (as === 'span') {
    return (
      <span className={`ab ${className}`} {...rest}>
        {inner}
      </span>
    );
  }
  return (
    <a
      href={href}
      className={`ab ${className}`}
      data-mag={isPill ? '' : undefined}
      onClick={onClick}
      {...rest}
    >
      {inner}
    </a>
  );
}

export function Plate({ src, videoSrc, alt = '', className = '', style, manual = false, contain = false, ...rest }) {
  const isVideo = Boolean(videoSrc || (typeof src === 'string' && /\.(mp4|webm|mov)$/i.test(src)));
  const mediaSrc = videoSrc || src;
  return (
    <div
      className={`plate ${contain ? 'contain ' : ''}${className}`}
      data-manual={manual ? '' : undefined}
      style={style}
      {...rest}
    >
      {isVideo ? (
        <video src={mediaSrc} autoPlay muted loop playsInline preload="metadata" aria-label={alt} />
      ) : (
        <img src={mediaSrc} alt={alt} loading="lazy" />
      )}
    </div>
  );
}

export function getTimeParts(tz = 'Asia/Karachi') {
  const d = new Date();
  let h = d.getHours();
  let m = d.getMinutes();
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: false,
      timeZone: tz,
    });
    const parts = fmt.format(d).replace(/[^\d:]/g, '').split(':');
    h = parseInt(parts[0], 10) % 24;
    m = parseInt(parts[1], 10);
  } catch {
    // fallback to local time
  }
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { h, m, t: `${h12}:${pad(m)}`, ap: h < 12 ? 'AM' : 'PM' };
}

export function useLiveClock(tz = 'Asia/Karachi') {
  const [time, setTime] = useState(() => getTimeParts(tz));
  useEffect(() => {
    const id = setInterval(() => {
      setTime((prev) => {
        const next = getTimeParts(tz);
        return next.m !== prev.m || next.h !== prev.h ? next : prev;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [tz]);
  return time;
}

export function CountUp({ value, unit = '' }) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const rm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (rm) {
      setDisplay(value);
      return;
    }
    const t0 = performance.now();
    const D = 1400;
    let raf;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / D);
      const e = k < 0.5 ? 16 * Math.pow(k, 5) : 1 - Math.pow(-2 * k + 2, 5) / 2;
      setDisplay(Math.round(value * e));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, value]);

  return (
    <span
      className="disp mega"
      ref={(el) => {
        if (!el || started) return;
        const io = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              setStarted(true);
              io.disconnect();
            }
          },
          { threshold: 0.1 }
        );
        io.observe(el);
      }}
    >
      <span>{display >= 1000 ? display.toLocaleString('en-US') : display}</span>
      {unit ? <sub>{unit}</sub> : null}
    </span>
  );
}
