import { useState, useEffect, useRef, useCallback } from 'react';
import { Zap, BellRing, Shield, LayoutDashboard, RefreshCw, Box, Lock, Users, BarChart3 } from 'lucide-react';

const ICON_MAP = { Zap, BellRing, Shield, LayoutDashboard, RefreshCw, Box } as const;

// ─── Types ────────────────────────────────────────────────────────────────────

interface Slide {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  headline: string;
  sub: string;
  grad: string;
}

interface Feature {
  icon: keyof typeof Icons;
  title: string;
  desc: string;
  bg: string;
}

interface Step {
  n: string;
  title: string;
  desc: string;
  role: string;
  rc: string;
  rt: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SLIDES: Slide[] = [
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=85&fit=crop',
    headline: 'IT Support,\nReinvented.',
    sub: 'A unified helpdesk platform built for modern IT teams. Submit, track, and resolve tickets at the speed of thought.',
    grad: 'linear-gradient(135deg,#3b82f6,#7c3aed)',
  },
  {
    type: 'video',
    src: 'https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&fit=crop',
    headline: 'Resolve Faster.\nEscalate Smarter.',
    sub: 'Intelligent auto-assignment routes tickets to the right expert instantly. No bottlenecks, no delays.',
    grad: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&q=85&fit=crop',
    headline: 'Full Visibility.\nTotal Control.',
    sub: 'Real-time dashboards give IT managers a complete picture of team workload, ticket trends and resolution metrics.',
    grad: 'linear-gradient(135deg,#06b6d4,#10b981)',
  },
  {
    type: 'video',
    src: 'https://videos.pexels.com/video-files/4974678/4974678-hd_1920_1080_24fps.mp4',
    poster: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=80&fit=crop',
    headline: 'Built for\nEvery Role.',
    sub: 'Staff, IT experts, and managers each get a tailored experience designed around their specific workflow.',
    grad: 'linear-gradient(135deg,#10b981,#2563eb)',
  },
];

const FEATURES: Feature[] = [
  {
    icon: 'Zap',
    title: 'Auto-Assignment Engine',
    desc: 'Tickets are intelligently routed to the right IT expert based on category, priority, and configurable rules. No manual triage needed.',
    bg: 'linear-gradient(135deg,#eff6ff,#f5f3ff)',
  },
  {
    icon: 'BellRing',
    title: 'Real-Time Notifications',
    desc: 'WebSocket-powered push notifications keep every stakeholder informed the moment something changes — no refreshing required.',
    bg: 'linear-gradient(135deg,#f5f3ff,#fdf4ff)',
  },
  {
    icon: 'Shield',
    title: 'Enterprise-Grade Security',
    desc: 'JWT + refresh token rotation, token blacklisting, rate limiting, account lockout, and full audit logging baked in from day one.',
    bg: 'linear-gradient(135deg,#fdf4ff,#fff1f2)',
  },
  {
    icon: 'LayoutDashboard',
    title: 'Role-Based Dashboards',
    desc: 'Staff see their ticket history. Experts see their queue. Managers see everything — team workload, trends, and resolution metrics.',
    bg: 'linear-gradient(135deg,#fffbeb,#fff7ed)',
  },
  {
    icon: 'RefreshCw',
    title: 'Full Ticket Lifecycle',
    desc: 'Open → Assign → In Progress → Resolve → Close. With escalation, reopening, satisfaction ratings, and auto-close built in.',
    bg: 'linear-gradient(135deg,#ecfdf5,#ecfeff)',
  },
  {
    icon: 'Box',
    title: 'Domain-Driven Architecture',
    desc: 'Built with strict DDD — each domain is fully self-contained. Clean, scalable, and ready to grow with your organisation.',
    bg: 'linear-gradient(135deg,#ecfeff,#eff6ff)',
  },
];

const STEPS: Step[] = [
  {
    n: '01', title: 'Staff submits a ticket',
    desc: 'Any staff member fills out a simple form describing their issue, selects a category and priority, and hits submit.',
    role: 'Staff', rc: '#dbeafe', rt: '#1d4ed8',
  },
  {
    n: '02', title: 'Auto-assignment routes it',
    desc: 'The system matches the ticket to the right IT expert based on pre-configured rules. If no rule matches, the IT Manager is notified.',
    role: 'System', rc: '#ede9fe', rt: '#6d28d9',
  },
  {
    n: '03', title: 'Expert resolves the issue',
    desc: 'The assigned expert picks it up, updates status in real time, adds comments, and marks it resolved with full notes.',
    role: 'IT Expert', rc: '#d1fae5', rt: '#065f46',
  },
  {
    n: '04', title: 'Staff confirms resolution',
    desc: 'The submitter receives a notification, confirms the fix, rates satisfaction. Ticket closes. Metrics update instantly.',
    role: 'Staff', rc: '#dbeafe', rt: '#1d4ed8',
  },
];

const STATS = [
  { v: '< 2min',    l: 'Avg auto-assignment time' },
  { v: '100%',      l: 'Ticket visibility for managers' },
  { v: 'SOC 2',     l: 'Enterprise-grade security' },
  { v: 'Real-time', l: 'WebSocket notifications' },
];

// ─── CSS injected once ────────────────────────────────────────────────────────

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
  .hd-root { font-family:'Inter',system-ui,sans-serif; background:#fff; color:#111827; overflow-x:hidden; }
  @keyframes kenburns { 0%{transform:scale(1)} 100%{transform:scale(1.08) translate(-1%,-1%)} }
  @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
  @keyframes slideUp  { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  .hd-kb  { animation:kenburns 9s ease-out forwards; }
  .hd-fi  { animation:fadeIn 0.7s ease-out forwards; }
  .hd-su  { animation:slideUp 0.7s ease-out forwards; }
  .hd-su1 { animation:slideUp 0.7s 0.15s ease-out both; }
  .hd-su2 { animation:slideUp 0.7s 0.30s ease-out both; }
  .hd-glass { background:rgba(255,255,255,0.09);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.18); }
  .hd-gtext { background:linear-gradient(135deg,#3b82f6,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }
  .hd-card  { transition:transform 0.25s ease,box-shadow 0.25s ease; }
  .hd-card:hover { transform:translateY(-5px);box-shadow:0 24px 64px rgba(0,0,0,0.09); }
  .hd-btn   { transition:transform 0.2s ease,box-shadow 0.2s ease; }
  .hd-btn:hover { transform:translateY(-2px); }
  .hd-nl:hover  { opacity:0.6; }
  .hd-nl        { transition:opacity 0.2s; }
  @media (max-width:767px){ .hd-nav-desktop{display:none!important} .hd-nav-toggle{display:flex!important} }
  @media (max-width:639px){ .hd-features-grid{grid-template-columns:1fr} .hd-stats-grid{grid-template-columns:repeat(2,1fr)} .hd-section{padding-left:16px!important;padding-right:16px!important} }
  @media (min-width:640px){ .hd-features-grid{grid-template-columns:repeat(2,1fr)} .hd-stats-grid{grid-template-columns:repeat(4,1fr)} .hd-intro{max-width:600px!important} }
  @media (min-width:1024px){ .hd-features-grid{grid-template-columns:repeat(3,1fr)} }
`;

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);

  const linkColor = scrolled ? '#374151' : 'rgba(255,255,255,0.85)';
  const linkHover = scrolled ? '#111827' : '#fff';

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      transition: 'all 0.4s ease',
      background: scrolled ? 'rgba(255,255,255,0.93)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
      boxShadow: scrolled ? '0 1px 24px rgba(0,0,0,0.06)' : 'none',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px',
                    height: 64, display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10,
                        background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 4px 16px rgba(37,99,235,0.38)' }}>
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 14 }}>H</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, transition: 'color 0.3s',
                          color: scrolled ? '#111827' : '#fff' }}>HelpdeskOS</span>
        </div>

        {/* Desktop nav links */}
        <div className="hd-nav-desktop" style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {['Features', 'How it works'].map(label => (
            <a key={label} href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
               className="hd-nl"
               style={{ fontSize: 14, fontWeight: 500, textDecoration: 'none',
                        transition: 'color 0.3s', color: linkColor }}>
              {label}
            </a>
          ))}
          <a href="/login" className="hd-nl"
             style={{ fontSize: 14, fontWeight: 500, textDecoration: 'none',
                      transition: 'color 0.3s', color: linkColor }}>
            Sign in
          </a>
          <a href="/register" className="hd-btn"
             style={{ fontSize: 14, fontWeight: 700, textDecoration: 'none',
                      padding: '9px 22px', borderRadius: 14,
                      background: '#fff', color: '#111827',
                      boxShadow: '0 2px 14px rgba(0,0,0,0.13)' }}>
            Get started
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="hd-nav-toggle"
                style={{ background: 'none', border: 'none', cursor: 'pointer',
                         padding: 8, display: 'none', color: linkColor }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round">
            {open
              ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              : <><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" /></>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ position: 'fixed', inset: 0, top: 64, zIndex: 49,
                      background: scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(0,0,0,0.92)',
                      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center',
                      justifyContent: 'center', gap: 32 }}>
          {['Features', 'How it works'].map(label => (
            <a key={label} href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
               onClick={() => setOpen(false)}
               style={{ fontSize: 22, fontWeight: 700, textDecoration: 'none',
                        color: scrolled ? '#111827' : '#fff' }}>
              {label}
            </a>
          ))}
          <a href="/login" onClick={() => setOpen(false)}
             style={{ fontSize: 18, fontWeight: 600, textDecoration: 'none',
                      color: scrolled ? '#374151' : 'rgba(255,255,255,0.85)' }}>
            Sign in
          </a>
          <a href="/register" onClick={() => setOpen(false)} className="hd-btn"
             style={{ fontSize: 16, fontWeight: 700, textDecoration: 'none',
                      padding: '14px 40px', borderRadius: 18,
                      background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
                      color: '#fff', boxShadow: '0 8px 32px rgba(37,99,235,0.36)' }}>
            Get started
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── Hero Carousel ─────────────────────────────────────────────────────────────

function HeroCarousel() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState(0);
  const vRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const intRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pRef  = useRef<ReturnType<typeof setInterval> | null>(null);
  const DUR = 7000;

  const goTo = useCallback((idx: number) => {
    if (busy || idx === cur) return;
    setBusy(true); setPrev(cur); setCur(idx); setProg(0);
    setTimeout(() => { setPrev(null); setBusy(false); }, 960);
  }, [cur, busy]);

  const next = useCallback(() => goTo((cur + 1) % SLIDES.length), [cur, goTo]);

  useEffect(() => {
    intRef.current = setInterval(next, DUR);
    return () => { if (intRef.current) clearInterval(intRef.current); };
  }, [next]);

  useEffect(() => {
    setProg(0);
    const step = 100 / (DUR / 50);
    pRef.current = setInterval(() => setProg(p => Math.min(p + step, 100)), 50);
    return () => { if (pRef.current) clearInterval(pRef.current); };
  }, [cur]);

  useEffect(() => {
    vRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === cur) { v.currentTime = 0; v.play().catch(() => {}); }
      else v.pause();
    });
  }, [cur]);

  const sl = SLIDES[cur];

  return (
    <section style={{ position: 'relative', height: '100vh', minHeight: 600, overflow: 'hidden' }}>
      {SLIDES.map((s, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0,
          zIndex: i === cur ? 10 : i === prev ? 5 : 0,
          opacity: i === cur ? 1 : 0,
          transition: 'opacity 0.96s ease',
        }}>
          {s.type === 'image'
            ? <img src={s.src} alt="" draggable={false}
                   className={i === cur ? 'hd-kb' : ''}
                   style={{ width: '100%', height: '100%', objectFit: 'cover', userSelect: 'none' }} />
            : <video ref={el => { vRefs.current[i] = el; }} src={s.src} poster={s.poster}
                     muted loop playsInline
                     style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          }
        </div>
      ))}

      {/* Overlays */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 20,
                    background: 'linear-gradient(95deg,rgba(0,0,0,0.74) 0%,rgba(0,0,0,0.40) 60%,rgba(0,0,0,0.16) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 20,
                    background: 'linear-gradient(180deg,rgba(0,0,0,0.18) 0%,transparent 40%,rgba(0,0,0,0.52) 100%)' }} />

      {/* Content */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 30,
                    display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px,5vw,52px)', width: '100%' }}>
          <div style={{ maxWidth: 680 }}>
            {/* Badge */}
            <div key={`${cur}-badge`} className="hd-fi hd-glass"
                 style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
                          padding: '7px 15px', borderRadius: 999, marginBottom: 28,
                          color: 'rgba(255,255,255,0.82)', fontSize: 12,
                          fontWeight: 600, letterSpacing: '0.05em' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%',
                             background: sl.grad, display: 'block' }} />
              IT Helpdesk Platform
            </div>

            {/* Headline */}
            <h1 key={`${cur}-h`} className="hd-su"
                style={{ fontSize: 'clamp(44px,6.5vw,82px)', fontWeight: 900,
                         color: '#fff', lineHeight: 1.04, letterSpacing: '-0.03em',
                         marginBottom: 24, whiteSpace: 'pre-line',
                         textShadow: '0 2px 48px rgba(0,0,0,0.38)' }}>
              {sl.headline}
            </h1>

            {/* Sub */}
            <p key={`${cur}-s`} className="hd-su1"
               style={{ fontSize: 'clamp(16px,1.6vw,19px)', fontWeight: 300,
                        color: 'rgba(255,255,255,0.70)', lineHeight: 1.68,
                        maxWidth: 520, marginBottom: 46 }}>
              {sl.sub}
            </p>

            {/* CTAs */}
            <div key={`${cur}-c`} className="hd-su2"
                 style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href="/register" className="hd-btn"
                 style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
                          padding: '14px 32px', borderRadius: 18, fontSize: 15,
                          fontWeight: 700, color: '#fff', textDecoration: 'none',
                          background: sl.grad, boxShadow: '0 8px 32px rgba(37,99,235,0.42)' }}>
                Get Started Free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor"
                        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#features" className="hd-btn hd-glass"
                 style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
                          padding: '14px 32px', borderRadius: 18, fontSize: 15,
                          fontWeight: 700, color: '#fff', textDecoration: 'none' }}>
                See Features
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div style={{ position: 'absolute', bottom: 44, left: '50%',
                    transform: 'translateX(-50%)', zIndex: 30,
                    display: 'flex', gap: 10, alignItems: 'center' }}>
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px 0' }}>
            <div style={{ position: 'relative', overflow: 'hidden', height: 2,
                          borderRadius: 9999, transition: 'width 0.4s ease',
                          width: i === cur ? 42 : 20,
                          background: i === cur ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.28)' }}>
              {i === cur && (
                <div style={{ position: 'absolute', top: 0, left: 0, height: '100%',
                              width: `${prog}%`, background: '#fff', borderRadius: 9999,
                              transition: 'width 50ms linear' }} />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Counter */}
      <div style={{ position: 'absolute', bottom: 42, right: 44, zIndex: 30,
                    color: 'rgba(255,255,255,0.38)', fontSize: 11,
                    fontFamily: 'monospace', letterSpacing: '0.18em' }}>
        {String(cur + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
      </div>
    </section>
  );
}

// ─── Stats Bar ─────────────────────────────────────────────────────────────────

function StatsBar() {
  return (
    <div style={{ background: '#030712', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 52px' }}>
        <div className="hd-stats-grid" style={{ display: 'grid' }}>
          {STATS.map((st, i) => (
            <div key={i} style={{ paddingLeft: i === 0 ? 0 : 44,
                                  borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#fff',
                            letterSpacing: '-0.03em', lineHeight: 1 }}>
                {st.v}
              </div>
              <div style={{ fontSize: 13, color: '#6b7280', marginTop: 7, fontWeight: 400 }}>
                {st.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

function FeaturesSection() {
  return (
    <section id="features" style={{ padding: '120px 0', background: '#fff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px,5vw,52px)' }}>
        <div style={{ maxWidth: 600, marginBottom: 72 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '6px 14px', borderRadius: 999,
                        background: '#eff6ff', border: '1px solid #bfdbfe',
                        color: '#2563eb', fontSize: 11, fontWeight: 700,
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                        marginBottom: 22 }}>
            Platform Features
          </div>
          <h2 style={{ fontSize: 'clamp(34px,3.5vw,52px)', fontWeight: 900,
                       color: '#111827', letterSpacing: '-0.03em',
                       lineHeight: 1.1, marginBottom: 18 }}>
            Everything your IT team{' '}
            <span className="hd-gtext">actually needs.</span>
          </h2>
          <p style={{ fontSize: 18, color: '#6b7280', lineHeight: 1.7, fontWeight: 400 }}>
            Purpose-built for IT helpdesk operations. No bloat, no learning curve —
            just clean workflows from day one.
          </p>
        </div>

        <div className="hd-features-grid" style={{ display: 'grid', gap: 20 }}>
          {FEATURES.map((f, i) => (
            <div key={i} className="hd-card"
                 style={{ borderRadius: 26, padding: 38, background: f.bg,
                          border: '1px solid rgba(0,0,0,0.05)',
                          position: 'relative', overflow: 'hidden' }}>
              {(() => {
                const Icon = ICON_MAP[f.icon];
                return Icon ? <Icon size={28} strokeWidth={1.5} /> : null;
              })()}
              <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', marginBottom: 11 }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.72, fontWeight: 400 }}>
                {f.desc}
              </p>
              <div style={{ position: 'absolute', bottom: -24, right: -24,
                            width: 88, height: 88, borderRadius: '50%',
                            background: 'rgba(0,0,0,0.03)' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How it Works ─────────────────────────────────────────────────────────────

function HowSection() {
  return (
    <section id="how-it-works"
             style={{ padding: '120px 0', background: '#030712',
                      position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.03,
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.8) 1px,transparent 1px)',
                    backgroundSize: '64px 64px' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%,-50%)', width: 800, height: 400,
                    background: 'rgba(37,99,235,0.09)', borderRadius: '50%',
                    filter: 'blur(120px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px,5vw,52px)',
                    position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 560, marginBottom: 72 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '6px 14px', borderRadius: 999,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#60a5fa', fontSize: 11, fontWeight: 700,
                        letterSpacing: '0.08em', textTransform: 'uppercase' as const,
                        marginBottom: 22 }}>
            How it works
          </div>
          <h2 style={{ fontSize: 'clamp(34px,3.5vw,52px)', fontWeight: 900,
                       color: '#fff', letterSpacing: '-0.03em',
                       lineHeight: 1.1, marginBottom: 18 }}>
            From submit to resolve{' '}
            <span style={{ background: 'linear-gradient(135deg,#60a5fa,#a78bfa)',
                           WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                           backgroundClip: 'text' }}>
              in minutes.
            </span>
          </h2>
          <p style={{ fontSize: 18, color: '#9ca3af', lineHeight: 1.7, fontWeight: 400 }}>
            A streamlined workflow that keeps every stakeholder informed
            and every ticket moving.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 39, top: 44, bottom: 44, width: 1,
                        background: 'linear-gradient(to bottom,rgba(37,99,235,0.5),rgba(124,58,237,0.5),transparent)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
            {STEPS.map((st, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 36 }}>
                <div style={{ flexShrink: 0, width: 80, height: 80, borderRadius: 22,
                              background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              boxShadow: '0 8px 32px rgba(37,99,235,0.28)' }}>
                  <span style={{ fontSize: 22, fontWeight: 900,
                                 color: 'rgba(255,255,255,0.26)' }}>{st.n}</span>
                </div>
                <div style={{ flex: 1, paddingTop: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>{st.title}</h3>
                    <span style={{ padding: '3px 11px', borderRadius: 999, fontSize: 11,
                                   fontWeight: 700, background: st.rc, color: st.rt }}>
                      {st.role}
                    </span>
                  </div>
                  <p style={{ fontSize: 15, color: '#9ca3af', lineHeight: 1.72,
                              maxWidth: 520, fontWeight: 400 }}>{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section style={{ padding: '120px 0', background: '#fff',
                      position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -160, right: -160, width: 600, height: 600,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg,#eff6ff,#f5f3ff)',
                    filter: 'blur(80px)', opacity: 0.7, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -160, left: -160, width: 500, height: 500,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg,#ecfeff,#eff6ff)',
                    filter: 'blur(80px)', opacity: 0.7, pointerEvents: 'none' }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 clamp(16px,5vw,52px)',
                    textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      width: 76, height: 76, borderRadius: 24, marginBottom: 36,
                      background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
                      boxShadow: '0 12px 44px rgba(37,99,235,0.36)' }}>
          <span style={{ color: '#fff', fontWeight: 900, fontSize: 28 }}>H</span>
        </div>

        <h2 style={{ fontSize: 'clamp(38px,5vw,64px)', fontWeight: 900, color: '#111827',
                     letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: 20 }}>
          Ready to transform your{' '}
          <span className="hd-gtext">IT support?</span>
        </h2>

        <p style={{ fontSize: 19, color: '#6b7280', lineHeight: 1.68,
                    maxWidth: 540, margin: '0 auto 52px', fontWeight: 400 }}>
          Get your team up and running in minutes. No credit card required.
          Role-based access from day one.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
                      gap: 14, flexWrap: 'wrap' }}>
          <a href="/register" className="hd-btn"
             style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '16px 36px', borderRadius: 20, fontSize: 15, fontWeight: 700,
                      color: '#fff', textDecoration: 'none',
                      background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
                      boxShadow: '0 8px 36px rgba(37,99,235,0.36)' }}>
            Create your account
            <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6"
                    strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="/login" className="hd-btn"
             style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '16px 36px', borderRadius: 20, fontSize: 15, fontWeight: 700,
                      color: '#374151', textDecoration: 'none', background: '#f3f4f6' }}>
            Sign in to existing account
          </a>
        </div>

        <div style={{ marginTop: 56, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: 44, flexWrap: 'wrap' }}>
          {([Lock, Zap, Users, BarChart3] as const).map((Icon, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center',
                                   gap: 8, color: '#9ca3af', fontSize: 14 }}>
              <Icon size={16} strokeWidth={1.5} />
              <span style={{ fontWeight: 500 }}>
                {['Enterprise Security','Real-Time Updates','Role-Based Access','Analytics Built-In'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ background: '#030712',
                     borderTop: '1px solid rgba(255,255,255,0.05)', padding: '64px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px,5vw,52px)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between',
                      alignItems: 'flex-start', gap: 48, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 300 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10,
                            background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontWeight: 900, fontSize: 14 }}>H</span>
              </div>
              <span style={{ fontWeight: 800, fontSize: 17, color: '#fff' }}>HelpdeskOS</span>
            </div>
            <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.72, fontWeight: 400 }}>
              Enterprise-grade IT helpdesk platform.  Built for purpose.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 52px' }}>
            {[['Sign In','/login'],['Register','/register'],
              ['Features','#features'],['How it works','#how-it-works']].map(([l, h]) => (
              <a key={l} href={h} className="hd-nl"
                 style={{ fontSize: 14, color: '#6b7280',
                          textDecoration: 'none', fontWeight: 400 }}>
                {l}
              </a>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 52, paddingTop: 28,
                      borderTop: '1px solid rgba(255,255,255,0.05)',
                      display: 'flex', justifyContent: 'space-between',
                      flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 12, color: '#374151' }}>
            © {new Date().getFullYear()} HelpdeskOS. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: '#374151' }}>
            Powered by{' '}
            <a href="https://www.clarikadigital.net/"
               target="_blank" rel="noopener noreferrer"
               style={{ color: '#2563eb', textDecoration: 'underline' }}>
              Teva Clarika Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page Root ────────────────────────────────────────────────────────────────

export function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <div className="hd-root">
        <Navbar scrolled={scrolled} />
        <HeroCarousel />
        <StatsBar />
        <FeaturesSection />
        <HowSection />
        <CTASection />
        <Footer />
      </div>
    </>
  );
}