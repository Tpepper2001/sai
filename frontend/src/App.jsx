import { useState, useRef, useEffect } from 'react';

// ── Inline styles as JS objects ──────────────────────────────────────────────

const S = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0 20px 80px',
    position: 'relative',
    overflow: 'hidden',
  },
  glow: {
    position: 'fixed',
    top: '-30vh',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '80vw',
    height: '80vw',
    maxWidth: '900px',
    maxHeight: '900px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(124,106,247,0.12) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  glow2: {
    position: 'fixed',
    bottom: '-20vh',
    right: '-10vw',
    width: '60vw',
    height: '60vw',
    maxWidth: '600px',
    maxHeight: '600px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(232,106,247,0.08) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  header: {
    width: '100%',
    maxWidth: '760px',
    textAlign: 'center',
    paddingTop: '72px',
    paddingBottom: '56px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(124,106,247,0.12)',
    border: '1px solid rgba(124,106,247,0.3)',
    borderRadius: '100px',
    padding: '5px 14px',
    fontSize: '11px',
    fontFamily: "'Space Mono', monospace",
    letterSpacing: '0.1em',
    color: '#a99cfa',
    marginBottom: '28px',
    textTransform: 'uppercase',
  },
  h1: {
    fontSize: 'clamp(40px, 7vw, 76px)',
    fontWeight: 800,
    lineHeight: 1.05,
    letterSpacing: '-2px',
    background: 'linear-gradient(135deg, #e8e4ff 0%, #a99cfa 50%, #e86af7 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '20px',
  },
  subtitle: {
    fontSize: '17px',
    color: '#8b85a8',
    lineHeight: 1.6,
    maxWidth: '520px',
    margin: '0 auto',
    fontWeight: 400,
  },
  card: {
    width: '100%',
    maxWidth: '680px',
    background: 'rgba(22, 19, 42, 0.8)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(42, 37, 69, 0.9)',
    borderRadius: '20px',
    padding: '44px',
    boxShadow: '0 0 0 1px rgba(124,106,247,0.05), 0 40px 80px rgba(0,0,0,0.4)',
  },
  label: {
    display: 'block',
    fontSize: '12px',
    fontFamily: "'Space Mono', monospace",
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#6b6492',
    marginBottom: '10px',
  },
  inputWrap: {
    position: 'relative',
    marginBottom: '20px',
  },
  input: {
    width: '100%',
    background: 'rgba(10, 9, 16, 0.6)',
    border: '1px solid rgba(42, 37, 69, 0.9)',
    borderRadius: '12px',
    padding: '14px 18px',
    fontSize: '15px',
    color: '#e8e4ff',
    fontFamily: "'Syne', sans-serif",
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  },
  inputFocus: {
    borderColor: 'rgba(124,106,247,0.6)',
    boxShadow: '0 0 0 3px rgba(124,106,247,0.1)',
  },
  sourcesRow: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '32px',
    marginTop: '4px',
  },
  sourceChip: (active) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '7px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    fontFamily: "'Space Mono', monospace",
    cursor: 'pointer',
    transition: 'all 0.15s',
    border: `1px solid ${active ? 'rgba(124,106,247,0.5)' : 'rgba(42,37,69,0.9)'}`,
    background: active ? 'rgba(124,106,247,0.15)' : 'rgba(10,9,16,0.4)',
    color: active ? '#c4b8fa' : '#6b6492',
  }),
  divider: {
    height: '1px',
    background: 'rgba(42,37,69,0.8)',
    margin: '32px 0',
  },
  button: (loading) => ({
    width: '100%',
    padding: '16px',
    borderRadius: '12px',
    border: 'none',
    background: loading
      ? 'rgba(124,106,247,0.3)'
      : 'linear-gradient(135deg, #7c6af7, #a86af7)',
    color: loading ? '#8b85a8' : '#fff',
    fontSize: '15px',
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    letterSpacing: '0.02em',
    cursor: loading ? 'not-allowed' : 'pointer',
    transition: 'opacity 0.2s, transform 0.1s',
    boxShadow: loading ? 'none' : '0 4px 24px rgba(124,106,247,0.35)',
  }),
  toast: (type) => ({
    marginTop: '20px',
    padding: '16px 20px',
    borderRadius: '12px',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    border: `1px solid ${type === 'success' ? 'rgba(74,247,176,0.3)' : 'rgba(247,106,106,0.3)'}`,
    background: type === 'success' ? 'rgba(74,247,176,0.06)' : 'rgba(247,106,106,0.06)',
    color: type === 'success' ? '#4af7b0' : '#f7a0a0',
    lineHeight: 1.5,
  }),
  statsRow: {
    display: 'flex',
    gap: '1px',
    marginTop: '56px',
    width: '100%',
    maxWidth: '680px',
    overflow: 'hidden',
    borderRadius: '14px',
    border: '1px solid rgba(42,37,69,0.8)',
  },
  stat: {
    flex: 1,
    padding: '20px 16px',
    background: 'rgba(16,14,30,0.7)',
    textAlign: 'center',
    borderRight: '1px solid rgba(42,37,69,0.6)',
  },
  statNum: {
    fontSize: '28px',
    fontWeight: 800,
    fontFamily: "'Space Mono', monospace",
    background: 'linear-gradient(135deg, #7c6af7, #e86af7)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  statLabel: {
    fontSize: '11px',
    color: '#6b6492',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginTop: '4px',
    fontFamily: "'Space Mono', monospace",
  },
};

// ── Source config ─────────────────────────────────────────────────────────────

const SOURCES = [
  { id: 'arxiv',    label: 'arXiv',             icon: '⚗️' },
  { id: 'semantic', label: 'Semantic Scholar',   icon: '🧠' },
  { id: 'core',     label: 'CORE',               icon: '📦' },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function App() {
  const [keyword, setKeyword]       = useState('');
  const [email, setEmail]           = useState('');
  const [sources, setSources]       = useState(['arxiv', 'semantic']);
  const [maxResults, setMaxResults] = useState(5);
  const [loading, setLoading]       = useState(false);
  const [toast, setToast]           = useState(null); // { type, message }
  const [kwFocus, setKwFocus]       = useState(false);
  const [emFocus, setEmFocus]       = useState(false);

  const toastTimer = useRef(null);

  function showToast(type, message) {
    setToast({ type, message });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 7000);
  }

  function toggleSource(id) {
    setSources((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  async function handleSubmit() {
    if (!keyword.trim()) return showToast('error', 'Please enter a search keyword.');
    if (!email.trim())   return showToast('error', 'Please enter your email address.');
    if (sources.length === 0) return showToast('error', 'Select at least one source.');

    setLoading(true);
    setToast(null);

    try {
      const res = await fetch('/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword: keyword.trim(), email: email.trim(), sources, maxResults }),
      });

      const data = await res.json();

      if (!res.ok) {
        showToast('error', data.error || 'Something went wrong.');
      } else {
        showToast('success', data.message || 'Email sent successfully!');
      }
    } catch (err) {
      showToast('error', 'Could not reach the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }

  // Keyboard submit
  function handleKeyDown(e) {
    if (e.key === 'Enter' && !loading) handleSubmit();
  }

  return (
    <div style={S.page}>
      {/* Background glows */}
      <div style={S.glow} />
      <div style={S.glow2} />

      {/* Header */}
      <header style={S.header}>
        <div style={S.badge}>
          <span>✦</span>
          <span>AI-Powered Research Discovery</span>
        </div>
        <h1 style={S.h1}>ScholarFetch<br />AI</h1>
        <p style={S.subtitle}>
          Search across arXiv, Semantic Scholar & CORE simultaneously.
          Get curated papers with PDF links delivered to your inbox.
        </p>
      </header>

      {/* Main card */}
      <div style={S.card}>

        {/* Keyword */}
        <label style={S.label} htmlFor="keyword">Research Topic</label>
        <div style={S.inputWrap}>
          <input
            id="keyword"
            style={{ ...S.input, ...(kwFocus ? S.inputFocus : {}) }}
            type="text"
            placeholder="e.g. quantum error correction, LLM fine-tuning..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onFocus={() => setKwFocus(true)}
            onBlur={() => setKwFocus(false)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>

        {/* Email */}
        <label style={S.label} htmlFor="email">Deliver Results To</label>
        <div style={S.inputWrap}>
          <input
            id="email"
            style={{ ...S.input, ...(emFocus ? S.inputFocus : {}) }}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setEmFocus(true)}
            onBlur={() => setEmFocus(false)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>

        {/* Sources */}
        <label style={{ ...S.label, marginBottom: '12px' }}>Sources</label>
        <div style={S.sourcesRow}>
          {SOURCES.map((s) => (
            <button
              key={s.id}
              style={S.sourceChip(sources.includes(s.id))}
              onClick={() => toggleSource(s.id)}
              disabled={loading}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Max results slider */}
        <label style={S.label}>
          Papers per source — <span style={{ color: '#a99cfa', fontFamily: "'Space Mono', monospace" }}>{maxResults}</span>
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={maxResults}
          onChange={(e) => setMaxResults(Number(e.target.value))}
          disabled={loading}
          style={{
            width: '100%',
            accentColor: '#7c6af7',
            marginBottom: '32px',
            cursor: 'pointer',
          }}
        />

        <div style={S.divider} />

        {/* Submit */}
        <button
          style={S.button(loading)}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <span>⏳ Fetching papers…</span>
          ) : (
            <span>✦ Fetch &amp; Email Papers</span>
          )}
        </button>

        {/* Toast */}
        {toast && (
          <div style={S.toast(toast.type)}>
            <span style={{ fontSize: '18px', lineHeight: 1 }}>
              {toast.type === 'success' ? '✓' : '✕'}
            </span>
            <span>{toast.message}</span>
          </div>
        )}
      </div>

      {/* Stats row */}
      <div style={S.statsRow}>
        {[
          { num: '3',   label: 'Sources' },
          { num: '∞',   label: 'Papers' },
          { num: '~10s',label: 'Avg. Time' },
        ].map((s, i) => (
          <div key={i} style={{ ...S.stat, ...(i === 2 ? { borderRight: 'none' } : {}) }}>
            <div style={S.statNum}>{s.num}</div>
            <div style={S.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer style={{
        marginTop: '48px',
        fontSize: '12px',
        fontFamily: "'Space Mono', monospace",
        color: '#3d3862',
        letterSpacing: '0.05em',
        textAlign: 'center',
      }}>
        SCHOLARFETCH AI — OPEN SOURCE ACADEMIC DISCOVERY
      </footer>
    </div>
  );
}
