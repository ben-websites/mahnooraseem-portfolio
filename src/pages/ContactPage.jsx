import { useEffect, useRef, useState } from 'react';
import { FAQ, PROFILE } from '../data/portfolioData';
import { ArrowButton, Heading, pad, useLiveClock } from '../utils/ui';

const HELP_OPTIONS = ['a poster series', 'brand visuals', 'social media', 'video/photo editing', 'an internship'];
const TIMELINE_OPTIONS = ['right away', 'this month', 'when the brief is ready'];

export default function ContactPage() {
  const clock = useLiveClock(PROFILE.tz);
  const [form, setForm] = useState({ name: '', role: '', company: '', brief: '', email: '' });
  const [help, setHelp] = useState([]);
  const [timeline, setTimeline] = useState('');
  const [err, setErr] = useState('');
  const [badFields, setBadFields] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const formRef = useRef(null);
  const measureRef = useRef(null);
  const inputRefs = useRef({});

  const fitInput = (key) => {
    const inp = inputRefs.current[key];
    const meas = measureRef.current;
    const frm = formRef.current;
    if (!inp || !meas || !frm) return;
    meas.textContent = inp.value || inp.placeholder;
    const maxW = Math.max(120, frm.clientWidth - 8);
    inp.style.width = `${Math.min(maxW, meas.offsetWidth + 12)}px`;
  };

  useEffect(() => {
    const fitAll = () => Object.keys(form).forEach(fitInput);
    fitAll();
    document.fonts?.ready.then(fitAll);
    window.addEventListener('resize', fitAll);
    return () => window.removeEventListener('resize', fitAll);
  }, [form, sent]);

  const toggleHelp = (item) => {
    setErr('');
    setHelp((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bad = [];
    const badMap = {};
    if (!form.name.trim()) {
      bad.push('your name');
      badMap.name = true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      bad.push('a valid email');
      badMap.email = true;
    }
    if (!help.length) {
      bad.push('what you need help with');
    }
    setBadFields(badMap);
    if (bad.length) {
      setErr(`Almost — please add ${bad.join(', ')}.`);
      return;
    }
    setSent(true);
  };

  const resetForm = () => {
    setForm({ name: '', role: '', company: '', brief: '', email: '' });
    setHelp([]);
    setTimeline('');
    setErr('');
    setBadFields({});
    setSent(false);
  };

  const firstName = form.name.trim().split(' ')[0] || 'there';

  return (
    <>
      <section className="ct-head wrap">
        {!sent ? (
          <form className="ct-form" ref={formRef} onSubmit={handleSubmit} noValidate>
            <span className="lbl-inline paren">Dear Mahnoor</span> Hello, my name is{' '}
            <input
              ref={(el) => (inputRefs.current.name = el)}
              className={`ct-in ${badFields.name ? 'is-err' : ''}`}
              name="name"
              placeholder="your name"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                setBadFields({ ...badFields, name: false });
              }}
              aria-label="Your name"
            />{' '}
            and I am a{' '}
            <input
              ref={(el) => (inputRefs.current.role = el)}
              className="ct-in"
              name="role"
              placeholder="role or title"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              aria-label="Your role"
            />{' '}
            at{' '}
            <input
              ref={(el) => (inputRefs.current.company = el)}
              className="ct-in"
              name="company"
              placeholder="agency or brand"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              aria-label="Company"
            />
            . I would love to talk about{' '}
            <span className="ct-chips">
              {HELP_OPTIONS.map((item, i) => (
                <span key={item}>
                  {i > 0 ? <span className="ct-slash">/</span> : null}
                  <button
                    type="button"
                    className={`ct-chip ${help.includes(item) ? 'is-on' : ''}`}
                    aria-pressed={help.includes(item)}
                    onClick={() => toggleHelp(item)}
                  >
                    {item}
                  </button>
                </span>
              ))}
            </span>
            , ideally starting{' '}
            <span className="ct-chips">
              {TIMELINE_OPTIONS.map((item, i) => (
                <span key={item}>
                  {i > 0 ? <span className="ct-slash">/</span> : null}
                  <button
                    type="button"
                    className={`ct-chip ${timeline === item ? 'is-on' : ''}`}
                    aria-pressed={timeline === item}
                    onClick={() => setTimeline(timeline === item ? '' : item)}
                  >
                    {item}
                  </button>
                </span>
              ))}
            </span>
            . A quick note:{' '}
            <input
              ref={(el) => (inputRefs.current.brief = el)}
              className="ct-in"
              name="brief"
              placeholder="tell me about the project"
              value={form.brief}
              onChange={(e) => setForm({ ...form, brief: e.target.value })}
              aria-label="Brief"
            />
            . Reach me at{' '}
            <input
              ref={(el) => (inputRefs.current.email = el)}
              className={`ct-in ${badFields.email ? 'is-err' : ''}`}
              type="email"
              name="email"
              placeholder="your email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                setBadFields({ ...badFields, email: false });
              }}
              aria-label="Email"
            />
            .
            <span className="ct-measure" ref={measureRef} aria-hidden="true" />
            <span className="ct-actions">
              <ArrowButton as="button" type="submit" label="Seal and send" className="ab-pill" />
              <span className="cap-r" style={{ maxWidth: '30em' }}>
                Replies go directly to {PROFILE.email}. You can also call {PROFILE.phone}.
              </span>
            </span>
            <span className="ct-err cap" role="alert" style={{ display: 'block', marginTop: 18 }}>
              {err}
            </span>
          </form>
        ) : (
          <div className="ct-done" aria-live="polite">
            <Heading
              tag="h2"
              className="h1"
              text={`Thank you, ${firstName}. Your note is ready to send.`}
              label="Received"
            />
            <p className="st in" style={{ marginTop: '4vh' }}>
              For fastest reply, email {PROFILE.email} directly or message {PROFILE.phone} on WhatsApp.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: '5vh' }}>
              <ArrowButton
                label="Open in email app"
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  `Project / Internship Inquiry from ${form.name}`
                )}&body=${encodeURIComponent(
                  `Hi Mahnoor,\n\nMy name is ${form.name}${form.role ? ` (${form.role})` : ''}${
                    form.company ? ` at ${form.company}` : ''
                  }.\nInterested in: ${help.join(', ')}\nTimeline: ${timeline || 'Flexible'}\n\nNote: ${
                    form.brief || '—'
                  }\nReply to: ${form.email}`
                )}`}
                className="ab-pill"
              />
              <ArrowButton as="button" label="Write another" onClick={resetForm} className="ab-pill" />
            </div>
          </div>
        )}
      </section>

      <section className="wrap">
        <div className="ct-studios g12">
          <div className="ct-studio">
            <span className="cap paren">{PROFILE.cityShort}</span>
            <span className="disp h3">{PROFILE.city}</span>
            <span className="cap-r">{PROFILE.country}</span>
            <a className="cap-r ul" style={{ width: 'max-content' }} href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}>
              {PROFILE.phone}
            </a>
            <span className="cap-r ct-studio-time">
              Local time <b className="num">{clock.t} {clock.ap}</b>
            </span>
          </div>

          <div className="ct-studio">
            <span className="cap paren">Email &amp; Web</span>
            <span className="disp h3">Direct</span>
            <a className="cap-r ul" style={{ width: 'max-content' }} href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <span className="cap-r">{PROFILE.website}</span>
          </div>

          <div className="ct-studio">
            <span className="cap paren">Status</span>
            <span className="disp h3">Open</span>
            <span className="cap-r">Internships &amp; freelance design work.</span>
            <span className="cap-r" style={{ color: 'var(--ink-2)' }}>Available Karachi &amp; remote.</span>
            <a
              className="cap ul"
              style={{ width: 'max-content', marginTop: 4 }}
              href="/Mahnoor_Aseem_CV.docx"
              download="Mahnoor_Aseem_CV.docx"
            >
              Download CV (.docx) ↓
            </a>
          </div>
        </div>
      </section>

      <section className="ct-faq">
        <div className="wrap ct-faq-head">
          <Heading tag="h2" className="h2" text="Before you write." label="Notes" />
        </div>
        <div className="ct-faq-list">
          {FAQ.map((f, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={f.q} className={`qa ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="qa-q"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                >
                  <span className="cap num">{pad(i + 1)}</span>
                  <span className="disp h3">{f.q}</span>
                  <span className="qa-plus" aria-hidden="true" />
                </button>
                <div className="qa-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
