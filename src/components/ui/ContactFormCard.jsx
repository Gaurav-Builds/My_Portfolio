import { useState } from 'react';
import { Check, Copy, Mail, Send, Sparkles, UserCheck } from 'lucide-react';

export default function ContactFormCard({ profile, onNotify, showStageBanner = true }) {
  const [formState, setFormState] = useState({ name: '', email: '', note: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [lastPayload, setLastPayload] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const plainMessage = `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.note}`;
    const body = encodeURIComponent(plainMessage);

    if (profile.contactEndpoint) {
      try {
        setStatus('sending');
        const res = await fetch(profile.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error('Request failed');
        setLastPayload(plainMessage);
        setStatus('sent');
        onNotify?.('Message delivered successfully!');
        setFormState({ name: '', email: '', note: '' });
        return;
      } catch {
        // Fall through cleanly to mailto if endpoint fails
      }
    }

    // Reliable zero-backend delivery: launch pre-filled email draft + keep copyable fallback
    setLastPayload(plainMessage);
    setStatus('sent');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onNotify?.(`Opening email draft to ${profile.email}`);
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(lastPayload);
      onNotify?.('Message copied to clipboard!');
    } catch {
      onNotify?.(profile.email);
    }
  };

  return (
    <div className="nf-glass" style={{ padding: '1.35rem 1.55rem', borderRadius: '16px' }}>
      {showStageBanner && (
        <div
          style={{
            position: 'relative',
            height: 112,
            borderRadius: '10px',
            overflow: 'hidden',
            marginBottom: '0.9rem',
            border: '1px solid rgba(229, 9, 20, 0.38)',
          }}
        >
          <img
            src={profile.images.stage}
            alt="Gaurav Kumar speaking on stage at Parul University"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 28%',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(9,9,12,0.92), transparent 60%)',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '0.55rem 0.75rem',
            }}
          >
            <span className="font-mono-tech" style={{ fontSize: '0.7rem', color: '#f4f4f5' }}>
              DEVELOPER, DATA SCIENCE &amp; AI PROMPT ENGINEER
            </span>
          </div>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.6rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <UserCheck size={15} color="#46d369" />
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#46d369' }}>
            {profile.statusBadge}
          </span>
        </div>
        <Sparkles size={15} color="#E50914" style={{ flexShrink: 0 }} />
      </div>

      <h3 className="font-display" style={{ margin: '0 0 0.8rem', fontSize: '1.75rem' }}>
        SEND A DIRECT EMAIL
      </h3>

      {status === 'sent' ? (
        <div
          style={{
            padding: '1.4rem 1.1rem',
            borderRadius: '12px',
            background: 'rgba(70, 211, 105, 0.1)',
            border: '1px solid rgba(70, 211, 105, 0.38)',
            textAlign: 'center',
            display: 'grid',
            gap: '0.65rem',
          }}
        >
          <div>
            <Check size={26} color="#46d369" style={{ marginBottom: 4 }} />
            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>Email Draft Ready</div>
            <p style={{ margin: '0.3rem 0 0', fontSize: '0.82rem', color: '#d4d4d8', lineHeight: 1.45 }}>
              Your mail app was prompted to send directly to <strong>{profile.email}</strong>. If it
              didn&apos;t open, copy your draft or open your preferred webmail below.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
            <button type="button" className="nf-btn-secondary" onClick={handleCopyDraft}>
              <Copy size={14} /> Copy Message
            </button>
            <a href={`mailto:${profile.email}`} className="nf-btn-red">
              <Mail size={14} /> Open Mail
            </a>
            <button
              type="button"
              className="nf-btn-secondary"
              onClick={() => {
                setStatus('idle');
                setFormState({ name: '', email: '', note: '' });
              }}
            >
              Write Another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.7rem' }}>
          <input
            type="text"
            required
            placeholder="Your Name"
            value={formState.name}
            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            style={{
              width: '100%',
              padding: '0.7rem 0.9rem',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(10,10,14,0.8)',
              color: '#ffffff',
              fontSize: '0.88rem',
              outline: 'none',
            }}
          />
          <input
            type="email"
            required
            placeholder="you@company.com"
            value={formState.email}
            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            style={{
              width: '100%',
              padding: '0.7rem 0.9rem',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(10,10,14,0.8)',
              color: '#ffffff',
              fontSize: '0.88rem',
              outline: 'none',
            }}
          />
          <textarea
            rows={3}
            required
            placeholder="Tell Gaurav about your role, cloud/DevOps project, or engineering opportunity..."
            value={formState.note}
            onChange={(e) => setFormState({ ...formState, note: e.target.value })}
            style={{
              width: '100%',
              padding: '0.7rem 0.9rem',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(10,10,14,0.8)',
              color: '#ffffff',
              fontSize: '0.88rem',
              resize: 'vertical',
              outline: 'none',
            }}
          />
          <button type="submit" disabled={status === 'sending'} className="nf-btn-red" style={{ width: '100%' }}>
            <Send size={15} />
            {status === 'sending' ? 'Sending...' : `Compose Email to ${profile.email}`}
          </button>
        </form>
      )}
    </div>
  );
}
