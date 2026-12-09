import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { terms } from './legalContent';
import { BARS, WAVE_PATH } from './sonicWave';
import logo from './drip-logo.png';
import './LearnMore.css';

const Arrow = ({ strokeWidth = 2 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

function Brand() {
  const navigate = useNavigate();

  return (
    <a className="brand" href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
      <img src={logo} alt="drip..®" />
    </a>
  );
}

export function SiteHeader() {
  return (
    <nav>
      <div className="container">
        <Brand />
        <a className="pill" href="mailto:team@drip.live">
          Work With Us <Arrow />
        </a>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  const navigate = useNavigate();
  const go = (path) => (e) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer>
      <div className="container">
        <div className="frow">
          <Brand />
          <div className="vr" />
          <div className="social">
            <a href="https://instagram.com/dripdotlive" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://x.com/dripdotlive" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />
              </svg>
            </a>
            <span>@dripdotlive</span>
            <span>•</span>
            <a href="mailto:team@drip.live">team@drip.live</a>
          </div>
        </div>
        <div className="fbottom">
          <div className="legal-links">
            <a href="/terms" onClick={go('/terms')}>Terms of Use</a>
            <a href="/privacy" onClick={go('/privacy')}>Privacy Policy</a>
            <a href="/refunds" onClick={go('/refunds')}>Refund &amp; Cancellation Policy</a>
          <a href="/safety" onClick={go('/safety')}>Safety &amp; Risk Policy</a>
          </div>
          <p className="copy">
            pwrd. by DAMN, XOXO Inc. •{' '}
            <svg className="flag" viewBox="0 0 200 100" role="img" aria-label="Canada">
              <rect width="200" height="100" fill="#fff" />
              <rect width="50" height="100" fill="#d52b1e" />
              <rect x="150" width="50" height="100" fill="#d52b1e" />
              <polygon
                transform="translate(72.5 6) scale(.55 .98)"
                fill="#d52b1e"
                points="50,5 56,17 63,14 60,35 72,24 75,30 87,27 83,40 90,44 70,60 73,68 53,65 53.5,90 46.5,90 47,65 27,68 30,60 10,44 17,40 13,27 25,30 28,24 40,35 37,14 44,17"
              />
            </svg>
          </p>
        </div>
      </div>
    </footer>
  );
}

// Sign-ups go to the "drip.live - Stay in the Loop" Google Form.
// Responses: Google Forms > Responses tab (or link a Google Sheet there).
const SIGNUP_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLScb2gpk1emNLc8EttfWMxBeVaoRBHolxkdD6gMQjXBL_07khQ/formResponse';
const SIGNUP_FIELDS = {
  name: 'entry.395202723',
  email: 'entry.1253277964',
  organization: 'entry.1811096637',
  consent: 'entry.921060930',
};

function submitSignup({ name, email, organization }) {
  const body = new URLSearchParams({
    [SIGNUP_FIELDS.name]: name,
    [SIGNUP_FIELDS.email]: email,
    [SIGNUP_FIELDS.organization]: organization || '',
    [SIGNUP_FIELDS.consent]: `Accepted Terms of Use and Privacy Policy (version ${terms.updated}) at ${new Date().toISOString()}`,
  });
  // Google Forms does not send CORS headers, so the response is opaque; a network error still rejects.
  return fetch(SIGNUP_FORM, { method: 'POST', mode: 'no-cors', body });
}

function LoopForm() {
  const empty = { name: '', email: '', organization: '', accepted: false };
  const [formData, setFormData] = useState(empty);
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await submitSignup(formData);
      setFormData(empty);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" aria-label="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" aria-label="Email" value={formData.email} onChange={handleChange} required />
        <input
          type="text"
          name="organization"
          placeholder="Organization (optional)"
          aria-label="Organization"
          value={formData.organization}
          onChange={handleChange}
        />
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'SENDING…' : 'REGISTER'} <Arrow strokeWidth={2.4} />
        </button>
        <label className="consent">
          <input type="checkbox" name="accepted" checked={formData.accepted} onChange={handleChange} required />
          <span>
            I agree to the{' '}
            <a href="/terms" target="_blank" rel="noopener noreferrer">
              Terms of Use
            </a>{' '}
            and{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
            .
          </span>
        </label>
      </form>
      <p className="fine">Early access • Future beta experiences • Updates</p>
      {status === 'sent' && <p className="thanks">You're on the list.</p>}
      {status === 'error' && (
        <p className="thanks">
          Something went wrong. Please try again or email <a href="mailto:team@drip.live">team@drip.live</a>.
        </p>
      )}
    </>
  );
}

function SonicMixer() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  // Play the waveform animation once the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className={`sonic${inView ? ' in' : ''}`} ref={ref}>
      <svg className="sonic-wave" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sonicBar" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="200">
            <stop offset="0" stopColor="#a855f7" stopOpacity="0" />
            <stop offset=".5" stopColor="#b57bff" stopOpacity=".75" />
            <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sonicFade" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".3" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="sonicMask">
            <rect width="1000" height="200" fill="url(#sonicFade)" />
          </mask>
          <filter id="sonicGlow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <g mask="url(#sonicMask)">
          <g className="bars" stroke="url(#sonicBar)" strokeWidth="2">
            {BARS.map(([x, y1, y2], i) => (
              <line key={x} style={{ '--i': i }} x1={x} x2={x} y1={y1} y2={y2} />
            ))}
          </g>
          <g className="wave-lines">
            <path className="w-glow" pathLength="1" d={WAVE_PATH} fill="none" stroke="#a855f7" strokeWidth="7" filter="url(#sonicGlow)" opacity=".9" />
            <path className="w-core" pathLength="1" d={WAVE_PATH} fill="none" stroke="#e9d5ff" strokeWidth="2" />
            <path className="w-pulse" pathLength="1" d={WAVE_PATH} fill="none" stroke="#fff" strokeWidth="3.5" filter="url(#sonicGlow)" />
          </g>
        </g>
      </svg>
      <div className="container">
        <h2>Sonic Mixer</h2>
        <p>Our first performance environment, where music became the proving ground for immersive experiences.</p>
        <a className="watch" href="https://instagram.com/dripdotlive" target="_blank" rel="noopener noreferrer">
          <span className="play">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          Watch the Experience
        </a>
      </div>
    </section>
  );
}

function LearnMore() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'drip.live - Immersive Live Experiences';
  }, []);

  return (
    <div className="dl">
      <SiteHeader />

      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container">
          <div className="hero-copy">
            <h1>
              <span className="grad nowrap">Building the Future of</span>
              <br />
              <span className="accent">Immersive</span> Live
              <br />
              <span className="grad">Experiences</span>
            </h1>
            <div className="rule" />
            <p className="lead">Connecting people, spaces and culture through performance, streaming and XR.</p>
            <a className="pill" href="#signal">
              Explore the Roadmap <Arrow />
            </a>
          </div>
        </div>
      </section>

      <SonicMixer />

      <section className="why">
        <div className="container">
          <h2>Why It Matters</h2>
          <p className="sub">A step toward connected experiences where sound, space, and audience interaction converge.</p>
        </div>
      </section>

      <section className="signal" id="signal">
        <div className="container">
          <h2>Signal</h2>
          <div className="steps">
            <div className="step">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="2" y="6" width="14" height="12" rx="2.5" />
                  <path d="M17 10.5l5-3v9l-5-3z" />
                </svg>
              </div>
              <div className="num">01</div>
              <h3>A/V Capture</h3>
              <div className="status live">
                <span className="dot" />
                LIVE
              </div>
            </div>
            <div className="step">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 9.5c0-1.4 1.1-2.5 2.5-2.5h13c1.4 0 2.5 1.1 2.5 2.5v3.2c0 1.8-1.5 3.3-3.3 3.3h-1.4c-1.1 0-2.1-.6-2.6-1.6l-.5-.9a1.4 1.4 0 0 0-2.4 0l-.5.9c-.5 1-1.5 1.6-2.6 1.6H6.3C4.5 16 3 14.5 3 12.7z" />
                </svg>
              </div>
              <div className="num">02</div>
              <h3>AR Interaction</h3>
              <div className="status live">
                <span className="dot" />
                LIVE
              </div>
            </div>
            <div className="step">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1" />
                  <path d="M18.5 3v4.3h-4.3M5.5 21v-4.3h4.3" />
                </svg>
              </div>
              <div className="num">03</div>
              <h3>Synchronization</h3>
              <div className="status dev">
                <span className="dot" />
                IN DEV
              </div>
            </div>
            <div className="step">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M2.5 8.8a14 14 0 0 1 19 0M5.6 12.2a9.5 9.5 0 0 1 12.8 0M8.7 15.5a5 5 0 0 1 6.6 0" />
                  <circle cx="12" cy="19" r="1.3" fill="currentColor" />
                </svg>
              </div>
              <div className="num">04</div>
              <h3>Connectivity</h3>
              <div className="status next">
                <span className="dot" />
                NEXT
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="loop">
        <div className="container">
          <h2>Stay in the Loop</h2>
          <p className="sub">Updates on new experiences and events.</p>
          <LoopForm />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

export default LearnMore;
