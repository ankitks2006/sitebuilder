import React from 'react';

const FONTS = [
  { label: 'Syne (Modern)', value: 'Syne, sans-serif' },
  { label: 'Outfit (Clean)', value: 'Outfit, sans-serif' },
  { label: 'Inter (Business)', value: 'Inter, sans-serif' },
  { label: 'Georgia (Classic)', value: 'Georgia, serif' },
  { label: 'Space Mono (Tech)', value: 'Space Mono, monospace' },
];

const THEMES = [
  { name: 'Midnight', primary: '#6c63ff', bg: '#0a0a0f', text: '#e8e8f0', icon: '🌌' },
  { name: 'Cyber', primary: '#ff6584', bg: '#0f0a0c', text: '#f0e8ea', icon: '🎆' },
  { name: 'Arctic', primary: '#00d2ff', bg: '#f8fbfc', text: '#1a1d21', icon: '❄️' },
  { name: 'Forest', primary: '#43e97b', bg: '#0a0f0c', text: '#e8f0ea', icon: '🌲' },
  { name: 'Gold', primary: '#f9d423', bg: '#111111', text: '#ffffff', icon: '🏆' },
];

export default function SiteSettings({ settings, onChange }) {
  const s = settings || {};
  const set = (key, val) => onChange({ ...s, [key]: val });

  const applyTheme = (t) => {
    onChange({ 
      ...s, 
      primaryColor: t.primary, 
      bgColor: t.bg, 
      textColor: t.text 
    });
  };

  const ColorField = ({ label, field }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 10, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.1em' }}>{label}</label>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 44, height: 44, borderRadius: 12, overflow: 'hidden', border: '2px solid var(--border)', background: s[field] || '#fff' }}>
            <input type="color" value={s[field] || '#ffffff'} onChange={e => set(field, e.target.value)}
              style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', cursor: 'pointer', border: 'none', padding: 0 }} />
        </div>
        <input type="text" value={s[field] || ''} onChange={e => set(field, e.target.value)} placeholder="#HEX"
          style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontFamily: 'monospace', fontSize: 13, padding: '10px 14px', outline: 'none' }} />
      </div>
    </div>
  );

  return (
    <div style={{ padding: '0 20px 32px' }}>
      <div style={{ padding: '10px 0 24px', fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.15em', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 12, height: 2, background: 'var(--accent)' }} />
        Quick Themes
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 32 }}>
        {THEMES.map(t => (
          <button key={t.name} onClick={() => applyTheme(t)}
            style={{ 
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '12px 4px', 
                background: s.primaryColor === t.primary ? 'hsla(245, 100%, 70%, 0.1)' : 'var(--surface)', 
                border: `1px solid ${s.primaryColor === t.primary ? 'var(--accent)' : 'var(--border)'}`, 
                borderRadius: 12, cursor: 'pointer', transition: 'all .25s' 
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = s.primaryColor === t.primary ? 'var(--accent)' : 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <span style={{ fontSize: 20 }}>{t.icon}</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: s.primaryColor === t.primary ? 'var(--text)' : 'var(--text-muted)' }}>{t.name}</span>
          </button>
        ))}
      </div>

      <div style={{ height: 1, background: 'var(--border)', marginBottom: 24 }} />

      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: 10, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.1em' }}>Site Identity</label>
        <input value={s.siteName || ''} onChange={e => set('siteName', e.target.value)} placeholder="Enter site name..."
          style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: 14, padding: '12px 16px', outline: 'none' }} />
      </div>

      <ColorField label="Accent Color" field="primaryColor" />
      <ColorField label="Background" field="bgColor" />
      <ColorField label="Typography" field="textColor" />

      <div style={{ marginBottom: 24 }}>
        <label style={{ display: 'block', fontSize: 10, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.1em' }}>Primary Font</label>
        <select value={s.fontFamily || 'Syne, sans-serif'} onChange={e => set('fontFamily', e.target.value)}
          style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', fontSize: 14, padding: '12px 16px', outline: 'none', cursor: 'pointer' }}>
          {FONTS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
        </select>
      </div>

      <div className="glass-card" style={{ padding: '20px', background: 'hsla(0, 0%, 100%, 0.03)', borderRadius: 16 }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase' }}>Visual Check</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: s.primaryColor || '#6c63ff', boxShadow: `0 8px 16px ${s.primaryColor}33` }} />
          <div style={{ width: 40, height: 40, borderRadius: 12, background: s.bgColor || '#ffffff', border: '1px solid var(--border)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', fontFamily: s.fontFamily || 'Syne, sans-serif' }}>Headline</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{(s.fontFamily||'Syne').split(',')[0]} Regular</div>
          </div>
        </div>
      </div>
    </div>
  );
}
