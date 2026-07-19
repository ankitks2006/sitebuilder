import React, { useState } from 'react';

const Field = ({ label, value, onChange, type = 'text', placeholder = '' }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>{label}</label>
    {type === 'textarea' ? (
      <textarea value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', minHeight: 80, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, padding: '8px 12px', resize: 'vertical', outline: 'none' }} />
    ) : (
      <input type={type} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, padding: '8px 12px', outline: 'none' }} />
    )}
  </div>
);

const ColorField = ({ label, value, onChange }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>{label}</label>
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <input type="color" value={value || '#ffffff'} onChange={e => onChange(e.target.value)}
        style={{ width: 40, height: 32, padding: 2, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, cursor: 'pointer' }} />
      <input type="text" value={value || '#ffffff'} onChange={e => onChange(e.target.value)}
        style={{ flex: 1, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontFamily: 'monospace', fontSize: 13, padding: '7px 10px', outline: 'none' }} />
    </div>
  </div>
);

const ElementLayout = ({ label, settings = {}, onChange }) => (
  <div style={{ background: 'hsla(245, 100%, 70%, 0.03)', borderRadius: 12, padding: 12, marginBottom: 12, border: '1px solid hsla(245, 100%, 70%, 0.1)' }}>
    <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 10 }}>{label}</div>
    <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
      <div style={{ flex: 1 }}>
        <label style={{ display: 'block', fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>Align</label>
        <div style={{ display: 'flex', gap: 4 }}>
          {['left', 'center', 'right'].map(a => (
            <button key={a} onClick={() => onChange({ ...settings, align: a })}
              style={{ flex: 1, padding: '4px', background: settings.align === a ? 'var(--accent)' : 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4, color: settings.align === a ? 'white' : 'var(--text)', fontSize: 10, cursor: 'pointer' }}>
              {a[0].toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
    <div style={{ display: 'flex', gap: 10 }}>
      <div style={{ flex: 1 }}>
        <label style={{ display: 'block', fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>Top Space</label>
        <input type="text" value={settings.marginTop || ''} onChange={e => onChange({ ...settings, marginTop: e.target.value })} placeholder="0px"
          style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 11, padding: '4px 8px', outline: 'none' }} />
      </div>
      <div style={{ flex: 1 }}>
        <label style={{ display: 'block', fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>Bottom Space</label>
        <input type="text" value={settings.marginBottom || ''} onChange={e => onChange({ ...settings, marginBottom: e.target.value })} placeholder="0px"
          style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 11, padding: '4px 8px', outline: 'none' }} />
      </div>
    </div>
  </div>
);

const MediaPicker = ({ label, value, onChange, media, type = 'image' }) => {
  const filtered = media.filter(m => m.type === type || (type === 'image' && m.type === 'image'));
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>{label}</label>
      <input type="text" value={value || ''} onChange={e => onChange(e.target.value)} placeholder="URL or pick below"
        style={{ width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, padding: '8px 12px', outline: 'none', marginBottom: 8 }} />
      {filtered.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, maxHeight: 180, overflowY: 'auto' }}>
          {filtered.map(m => (
            <div key={m._id} onClick={() => onChange(m.url)}
              style={{ aspectRatio: '1', background: 'var(--surface2)', borderRadius: 6, overflow: 'hidden', cursor: 'pointer', border: value === m.url ? '2px solid var(--accent)' : '2px solid transparent', transition: 'border-color .15s' }}>
              {type === 'video'
                ? <video src={m.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <img src={m.url} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            </div>
          ))}
        </div>
      )}
      {filtered.length === 0 && <p style={{ fontSize: 11, color: 'var(--muted)' }}>Upload media in the Media tab first</p>}
    </div>
  );
};

export default function BlockSettings({ block, onChange, onDelete, media = [] }) {
  const [tab, setTab] = useState('content');
  if (!block) return (
    <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>👆</div>
      <p style={{ fontSize: 14 }}>Click any block in the canvas to edit it</p>
    </div>
  );

  const c = block.content || {};
  const s = block.styles || {};
  const set = (key, val) => onChange({ ...block, content: { ...c, [key]: val } });
  const setStyle = (key, val) => onChange({ ...block, styles: { ...s, [key]: val } });

  const renderContentFields = () => {
    switch (block.type) {
      case 'navbar':
        return <>
          <Field label="Logo Text" value={c.logo} onChange={v => set('logo', v)} placeholder="My Site" />
          <ColorField label="Background Color" value={c.bgColor} onChange={v => set('bgColor', v)} />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Nav Links</label>
            {(c.links || []).map((link, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <input value={link.label} onChange={e => { const links = [...(c.links||[])]; links[i] = {...links[i], label: e.target.value}; set('links', links); }}
                  placeholder="Label" style={{ flex: 1, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 12, padding: '6px 10px', outline: 'none' }} />
                <input value={link.url} onChange={e => { const links = [...(c.links||[])]; links[i] = {...links[i], url: e.target.value}; set('links', links); }}
                  placeholder="#url" style={{ flex: 1, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 12, padding: '6px 10px', outline: 'none' }} />
                <button onClick={() => set('links', (c.links||[]).filter((_,j)=>j!==i))}
                  style={{ background: 'rgba(255,101,132,.1)', border: 'none', borderRadius: 6, color: 'var(--accent2)', cursor: 'pointer', padding: '0 8px', fontSize: 14 }}>×</button>
              </div>
            ))}
            <button onClick={() => set('links', [...(c.links||[]), { label: 'Link', url: '#' }])}
              style={{ background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 6, color: 'var(--muted)', cursor: 'pointer', padding: '6px 12px', fontSize: 12, width: '100%', marginTop: 4 }}>
              + Add Link
            </button>
          </div>
        </>;

      case 'hero':
        return <>
          <Field label="Headline" value={c.title} onChange={v => set('title', v)} placeholder="Your Big Headline" />
          <Field label="Subtitle" value={c.subtitle} onChange={v => set('subtitle', v)} type="textarea" placeholder="Supporting text..." />
          <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
            <div style={{ flex: 1 }}>
              <Field label="Button Text" value={c.btnText} onChange={v => set('btnText', v)} placeholder="Get Started" />
            </div>
            <div style={{ flex: 1 }}>
              <Field label="Button Link" value={c.btnLink} onChange={v => set('btnLink', v)} placeholder="#" />
            </div>
          </div>
          
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Layout</label>
            <div style={{ display: 'flex', gap: 6 }}>
              {['center', 'split'].map(l => (
                <button key={l} onClick={() => set('layout', l)}
                  style={{ flex: 1, padding: '7px', background: c.layout === l ? 'var(--accent)' : 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: c.layout === l ? 'white' : 'var(--text)', fontSize: 12, cursor: 'pointer', textTransform: 'capitalize', fontWeight: 600 }}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          <MediaPicker label="Background Image" value={c.bgImage} onChange={v => set('bgImage', v)} media={media} />
          
          <div style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10, padding: '12px', background: 'hsla(245, 100%, 70%, 0.05)', borderRadius: 10, border: '1px solid hsla(245, 100%, 70%, 0.1)' }}>
             <input type="checkbox" checked={c.showSearch} onChange={e => set('showSearch', e.target.checked)} id="hero_search" style={{ width: 18, height: 18, accentColor: 'var(--accent)' }} />
             <label htmlFor="hero_search" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', cursor: 'pointer' }}>Show Property Search Bar</label>
          </div>

          {c.bgImage && (
            <div style={{ marginBottom: 14 }}>
               <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Overlay Opacity ({c.overlayOpacity || 0.4})</label>
               <input type="range" min="0" max="0.9" step="0.1" value={c.overlayOpacity || 0.4} onChange={e => set('overlayOpacity', parseFloat(e.target.value))} style={{ width: '100%', accentColor: 'var(--accent)' }} />
            </div>
          )}
          
          {c.layout === 'split' ? (
             <MediaPicker label="Side Image" value={c.sideImage} onChange={v => set('sideImage', v)} media={media} />
          ) : (
             <MediaPicker label="Icon / Secondary Image" value={c.secondaryImage} onChange={v => set('secondaryImage', v)} media={media} />
          )}
          
          <ColorField label="Fallover Background" value={c.bgColor} onChange={v => set('bgColor', v)} />
        </>;

      case 'text':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Section Title" />
          <Field label="Body Text" value={c.text} onChange={v => set('text', v)} type="textarea" placeholder="Your content here..." />
        </>;

      case 'image':
        return <>
          <MediaPicker label="Image" value={c.src} onChange={v => set('src', v)} media={media} />
          <Field label="Alt Text" value={c.alt} onChange={v => set('alt', v)} placeholder="Describe the image" />
          <Field label="Caption" value={c.caption} onChange={v => set('caption', v)} placeholder="Optional caption" />
        </>;

      case 'video':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Video Title (optional)" />
          <MediaPicker label="Video" value={c.src} onChange={v => set('src', v)} media={media} type="video" />
        </>;

      case 'gallery':
        return <>
          <Field label="Section Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Gallery" />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Columns</label>
            <select value={c.cols||3} onChange={e => set('cols', Number(e.target.value))}
              style={{ width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 13, padding: '8px 12px', outline: 'none' }}>
              {[2,3,4].map(n => <option key={n} value={n}>{n} Columns</option>)}
            </select>
          </div>
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Images</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginBottom: 8, maxHeight: 200, overflowY: 'auto' }}>
            {media.filter(m => m.type === 'image').map(m => {
              const selected = (c.images||[]).includes(m.url);
              return (
                <div key={m._id} onClick={() => {
                  const imgs = c.images || [];
                  set('images', selected ? imgs.filter(u => u !== m.url) : [...imgs, m.url]);
                }}
                  style={{ aspectRatio: '1', borderRadius: 6, overflow: 'hidden', cursor: 'pointer', border: `2px solid ${selected ? 'var(--accent)' : 'transparent'}`, position: 'relative' }}>
                  <img src={m.url} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {selected && <div style={{ position: 'absolute', top: 3, right: 3, background: 'var(--accent)', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: 'white' }}>✓</div>}
                </div>
              );
            })}
          </div>
        </>;

      case 'features':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Features" />
          <Field label="Subtext" value={c.subtext} onChange={v => set('subtext', v)} placeholder="Why choose us?" />
          <ColorField label="Background Color" value={c.bgColor} onChange={v => set('bgColor', v)} />
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Feature Items</label>
          {(c.items||[]).map((item, i) => (
            <div key={i} style={{ background: 'var(--surface2)', borderRadius: 8, padding: 12, marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <input value={item.icon} onChange={e => { const items=[...(c.items||[])]; items[i]={...items[i],icon:e.target.value}; set('items',items); }}
                  placeholder="Icon" style={{ width: 60, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 18, padding: '4px 8px', outline: 'none', textAlign: 'center' }} />
                <input value={item.title} onChange={e => { const items=[...(c.items||[])]; items[i]={...items[i],title:e.target.value}; set('items',items); }}
                  placeholder="Title" style={{ flex:1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 13, padding: '4px 10px', outline: 'none' }} />
                <button onClick={() => set('items', (c.items||[]).filter((_,j)=>j!==i))}
                  style={{ background: 'rgba(255,101,132,.1)', border: 'none', borderRadius: 6, color: 'var(--accent2)', cursor: 'pointer', padding: '0 8px' }}>×</button>
              </div>
              <textarea value={item.desc} onChange={e => { const items=[...(c.items||[])]; items[i]={...items[i],desc:e.target.value}; set('items',items); }}
                placeholder="Description" rows={2} style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 12, padding: '6px 10px', outline: 'none', resize: 'none' }} />
            </div>
          ))}
          <button onClick={() => set('items', [...(c.items||[]), { icon: '⭐', title: 'New Feature', desc: 'Description here.' }])}
            style={{ background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 6, color: 'var(--muted)', cursor: 'pointer', padding: '7px 12px', fontSize: 12, width: '100%' }}>
            + Add Feature
          </button>
        </>;
      
      case 'divider':
        return <>
          <ColorField label="Line Color" value={c.color} onChange={v => set('color', v)} />
          <Field label="Thickness (e.g. 2px)" value={c.thickness} onChange={v => set('thickness', v)} placeholder="1px" />
          <Field label="Padding (e.g. 20px)" value={c.padding} onChange={v => set('padding', v)} placeholder="20px" />
        </>;

      case 'spacer':
        return <Field label="Height (e.g. 60px)" value={c.height} onChange={v => set('height', v)} placeholder="60px" />;

      case 'contact':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Get In Touch" />
          <Field label="Subtext" value={c.subtext} onChange={v => set('subtext', v)} type="textarea" placeholder="Supporting text..." />
          
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Layout</label>
            <div style={{ display: 'flex', gap: 6 }}>
              {['center', 'split'].map(l => (
                <button key={l} onClick={() => set('layout', l)}
                  style={{ flex: 1, padding: '7px', background: c.layout === l ? 'var(--accent)' : 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: c.layout === l ? 'white' : 'var(--text)', fontSize: 12, cursor: 'pointer', textTransform: 'capitalize', fontWeight: 600 }}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          <Field label="Address" value={c.address} onChange={v => set('address', v)} placeholder="123 Street Name, City" />
          <div style={{ display: 'flex', gap: 12 }}>
             <div style={{ flex: 1 }}><Field label="Phone" value={c.phone} onChange={v => set('phone', v)} placeholder="+1..." /></div>
             <div style={{ flex: 1 }}><Field label="Hours" value={c.hours} onChange={v => set('hours', v)} placeholder="Mon-Fri 9-5" /></div>
          </div>
          
          <Field label="Google Maps Embed URL" value={c.mapEmbed} onChange={v => set('mapEmbed', v)} placeholder="https://www.google.com/maps/embed?..." />
          <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: -8, marginBottom: 14 }}>Paste the 'src' from the Google Maps iframe code.</p>

          <Field label="Button Text" value={c.btnText} onChange={v => set('btnText', v)} placeholder="Send Message" />
          <ColorField label="Section Background" value={c.bgColor} onChange={v => set('bgColor', v)} />
        </>;

      case 'card3d':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Our Services" />
          <ColorField label="Background" value={c.bgColor} onChange={v => set('bgColor', v)} />
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em' }}>3D Cards</label>
          {(c.items || []).map((it, i) => (
            <div key={i} style={{ background: 'var(--surface2)', borderRadius: 12, padding: 12, marginBottom: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                <input value={it.icon} onChange={e => { const list=[...c.items]; list[i]={...it, icon:e.target.value}; set('items', list); }} style={{ width: 40, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, textAlign: 'center', fontSize: 18 }} />
                <input value={it.title} onChange={e => { const list=[...c.items]; list[i]={...it, title:e.target.value}; set('items', list); }} placeholder="Title" style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 13, padding: '7px 10px' }} />
                <button onClick={() => set('items', c.items.filter((_,j)=>j!==i))} style={{ color: 'var(--accent2)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</button>
              </div>
              <textarea value={it.desc} onChange={e => { const list=[...c.items]; list[i]={...it, desc:e.target.value}; set('items', list); }} placeholder="Description" style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12, padding: '8px', minHeight: 60, resize: 'none' }} />
              <div style={{ marginTop: 8 }}>
                <ColorField label="Accent Color" value={it.color} onChange={v => { const list=[...c.items]; list[i]={...it, color:v}; set('items', list); }} />
              </div>
            </div>
          ))}
          <button onClick={() => set('items', [...(c.items||[]), { title: 'New Card', desc: 'Description here', icon: '⭐', color: '#6c63ff' }])}
            style={{ width: '100%', padding: 10, background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 10, color: 'var(--muted)', cursor: 'pointer', fontSize: 12 }}>+ Add Card</button>
        </>;

      case 'pricing':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Pricing Plans" />
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 700, textTransform: 'uppercase' }}>Theme</label>
            <div style={{ display: 'flex', gap: 6 }}>
              {['light', 'dark'].map(t => (
                <button key={t} onClick={() => set('theme', t)} style={{ flex: 1, padding: 8, borderRadius: 8, border: '1px solid var(--border)', background: c.theme === t ? 'var(--accent)' : 'var(--surface2)', color: c.theme === t ? '#fff' : 'var(--text)', textTransform: 'capitalize', cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
          </div>
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 700, textTransform: 'uppercase' }}>Tiers</label>
          {(c.tiers || []).map((t, i) => (
            <div key={i} style={{ background: 'var(--surface2)', borderRadius: 12, padding: 12, marginBottom: 12, border: t.featured ? '1px solid var(--accent)' : '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <input value={t.name} onChange={e => { const list=[...c.tiers]; list[i]={...t, name:e.target.value}; set('tiers', list); }} style={{ fontWeight: 800, background: 'none', border: 'none', color: 'var(--text)', outline: 'none' }} />
                <button onClick={() => set('tiers', c.tiers.filter((_,j)=>j!==i))} style={{ color: 'var(--accent2)', background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <Field label="Price" value={t.price} onChange={v => { const list=[...c.tiers]; list[i]={...t, price:v}; set('tiers', list); }} />
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 4 }}>
                   <input type="checkbox" checked={t.featured} onChange={e => { const list=[...c.tiers]; list[i]={...t, featured:e.target.checked}; set('tiers', list); }} />
                   <label style={{ fontSize: 10 }}>Featured</label>
                </div>
              </div>
              <Field label="Description" value={t.desc} onChange={v => { const list=[...c.tiers]; list[i]={...t, desc:v}; set('tiers', list); }} />
            </div>
          ))}
          <button onClick={() => set('tiers', [...(c.tiers||[]), { name: 'New Plan', price: '19', desc: 'Summary', features: [], btnText: 'Buy Now' }])}
            style={{ width: '100%', padding: 10, background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 10, color: 'var(--muted)', cursor: 'pointer', fontSize: 12 }}>+ Add Tier</button>
        </>;

      case 'faq':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="FAQ" />
          <ColorField label="Background" value={c.bgColor} onChange={v => set('bgColor', v)} />
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 700, textTransform: 'uppercase' }}>Questions</label>
          {(c.items || []).map((it, i) => (
            <div key={i} style={{ background: 'var(--surface2)', borderRadius: 10, padding: 10, marginBottom: 8, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <input value={it.q} onChange={e => { const list=[...c.items]; list[i]={...it, q:e.target.value}; set('items', list); }} placeholder="Question" style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: 6, fontSize: 12, color: 'var(--text)' }} />
                <button onClick={() => set('items', c.items.filter((_,j)=>j!==i))} style={{ color: 'var(--accent2)', background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
              </div>
              <textarea value={it.a} onChange={e => { const list=[...c.items]; list[i]={...it, a:e.target.value}; set('items', list); }} placeholder="Answer" style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: 6, fontSize: 11, color: 'var(--text)', minHeight: 40, resize: 'none' }} />
            </div>
          ))}
          <button onClick={() => set('items', [...(c.items||[]), { q: 'Question?', a: 'Answer.' }])}
            style={{ width: '100%', padding: 10, background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 10, color: 'var(--muted)', cursor: 'pointer', fontSize: 12 }}>+ Add FAQ</button>
        </>;

      case 'properties':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Our Projects" />
          <ColorField label="Background" value={c.bgColor} onChange={v => set('bgColor', v)} />
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 700, textTransform: 'uppercase' }}>Listings</label>
          {(c.items || []).map((it, i) => (
            <div key={i} style={{ background: 'var(--surface2)', borderRadius: 12, padding: 12, marginBottom: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <input value={it.title} onChange={e => { const list=[...c.items]; list[i]={...it, title:e.target.value}; set('items', list); }} style={{ fontWeight: 800, background: 'none', border: 'none', color: 'var(--text)', outline: 'none', flex: 1 }} />
                <button onClick={() => set('items', c.items.filter((_,j)=>j!==i))} style={{ color: 'var(--accent2)', background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
              </div>
              <MediaPicker label="Image" value={it.image} onChange={v => { const list=[...c.items]; list[i]={...it, image:v}; set('items', list); }} media={media} />
              <Field label="Location" value={it.location} onChange={v => { const list=[...c.items]; list[i]={...it, location:v}; set('items', list); }} />
              <div style={{ display: 'flex', gap: 8 }}>
                <Field label="Price" value={it.price} onChange={v => { const list=[...c.items]; list[i]={...it, price:v}; set('items', list); }} />
                <Field label="Status" value={it.status} onChange={v => { const list=[...c.items]; list[i]={...it, status:v}; set('items', list); }} />
              </div>
            </div>
          ))}
          <button onClick={() => set('items', [...(c.items||[]), { title: 'New Project', location: 'City, State', price: '₹ 20 Lac', status: 'Available', image: '' }])}
            style={{ width: '100%', padding: 10, background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 10, color: 'var(--muted)', cursor: 'pointer', fontSize: 12 }}>+ Add Property</button>
        </>;

      case 'stats':
        return <>
          <ColorField label="Background" value={c.bgColor} onChange={v => set('bgColor', v)} />
          <ColorField label="Text Color" value={c.textColor} onChange={v => set('textColor', v)} />
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 700, textTransform: 'uppercase' }}>Stat Items</label>
          {(c.items || []).map((it, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <input value={it.value} onChange={e => { const list=[...c.items]; list[i]={...it, value:e.target.value}; set('items', list); }} placeholder="Value (e.g. 15)" style={{ width: 80, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: 8, fontSize: 13, color: 'var(--text)' }} />
              <input value={it.label} onChange={e => { const list=[...c.items]; list[i]={...it, label:e.target.value}; set('items', list); }} placeholder="Label (e.g. Years)" style={{ flex: 1, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: 8, fontSize: 13, color: 'var(--text)' }} />
              <button onClick={() => set('items', c.items.filter((_,j)=>j!==i))} style={{ color: 'var(--accent2)', background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
            </div>
          ))}
          <button onClick={() => set('items', [...(c.items||[]), { value: '10', label: 'New Stat' }])}
            style={{ width: '100%', padding: 8, background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 10, color: 'var(--muted)', cursor: 'pointer', fontSize: 12 }}>+ Add Stat</button>
        </>;

      case 'prop_cats':
        return <>
          <Field label="Heading" value={c.heading} onChange={v => set('heading', v)} placeholder="Categories" />
          <ColorField label="Background" value={c.bgColor} onChange={v => set('bgColor', v)} />
          <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 700, textTransform: 'uppercase' }}>Categories</label>
          {(c.items || []).map((it, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, background: 'var(--surface2)', padding: 10, borderRadius: 10, border: '1px solid var(--border)' }}>
              <input value={it.icon} onChange={e => { const list=[...c.items]; list[i]={...it, icon:e.target.value}; set('items', list); }} style={{ width: 40, textAlign: 'center', fontSize: 20, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8 }} />
              <input value={it.label} onChange={e => { const list=[...c.items]; list[i]={...it, label:e.target.value}; set('items', list); }} style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '7px 10px', fontSize: 13, color: 'var(--text)' }} />
              <button onClick={() => set('items', c.items.filter((_,j)=>j!==i))} style={{ color: 'var(--accent2)', background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
            </div>
          ))}
          <button onClick={() => set('items', [...(c.items||[]), { label: 'New Category', icon: '🏡' }])}
            style={{ width: '100%', padding: 10, background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 10, color: 'var(--muted)', cursor: 'pointer', fontSize: 12 }}>+ Add Category</button>
        </>;

      case 'footer':
        return <>
          <Field label="Logo / Brand Name" value={c.logo} onChange={v => set('logo', v)} />
          <Field label="Description" value={c.description} onChange={v => set('description', v)} type="textarea" />
          <Field label="Copyright Text" value={c.text} onChange={v => set('text', v)} placeholder="© 2025 All rights reserved" />
          <ColorField label="Background Color" value={c.bgColor} onChange={v => set('bgColor', v)} />

          <div style={{ marginBottom: 20, marginTop: 20 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.05em' }}>Social Media Links</label>
            {(c.socials || []).map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                <input value={s.icon || '🔗'} onChange={e => { const list=[...(c.socials||[])]; list[i]={...list[i], icon: e.target.value}; set('socials', list); }} 
                  style={{ width: 40, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, padding: '7px', textAlign: 'center' }} />
                <input value={s.url} onChange={e => { const list=[...(c.socials||[])]; list[i]={...list[i], url: e.target.value}; set('socials', list); }} 
                  placeholder="URL" style={{ flex: 1, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12, padding: '7px 10px' }} />
                <button onClick={() => set('socials', (c.socials||[]).filter((_,j)=>j!==i))}
                  style={{ background: 'rgba(255,101,132,.1)', border: 'none', borderRadius: 8, color: 'var(--accent2)', cursor: 'pointer', padding: '0 10px' }}>×</button>
              </div>
            ))}
            <button onClick={() => set('socials', [...(c.socials||[]), { platform: '', url: '', icon: '🔗' }])}
              style={{ background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 8, color: 'var(--muted)', cursor: 'pointer', padding: '8px', fontSize: 12, width: '100%' }}>
              + Add Social
            </button>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.05em' }}>Link Columns</label>
            {(c.columns || []).map((col, i) => (
              <div key={i} style={{ background: 'var(--surface2)', borderRadius: 12, padding: 12, marginBottom: 10, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                   <input value={col.title} onChange={e => { const cols=[...(c.columns||[])]; cols[i]={...cols[i], title: e.target.value}; set('columns', cols); }}
                     placeholder="Column Title" style={{ background: 'transparent', border: 'none', color: 'var(--text)', fontWeight: 700, fontSize: 13, outline: 'none' }} />
                   <button onClick={() => set('columns', (c.columns||[]).filter((_,j)=>j!==i))}
                     style={{ background: 'none', border: 'none', color: 'var(--accent2)', cursor: 'pointer', fontSize: 14 }}>×</button>
                </div>
                {(col.links || []).map((l, j) => (
                   <div key={j} style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                      <input value={l.label} onChange={e => { const cols=[...(c.columns||[])]; const links=[...cols[i].links]; links[j]={...l, label:e.target.value}; cols[i]={...cols[i], links}; set('columns', cols); }}
                        placeholder="Label" style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 11, padding: '4px 8px' }} />
                      <input value={l.url} onChange={e => { const cols=[...(c.columns||[])]; const links=[...cols[i].links]; links[j]={...l, url:e.target.value}; cols[i]={...cols[i], links}; set('columns', cols); }}
                        placeholder="URL" style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 11, padding: '4px 8px' }} />
                      <button onClick={() => { const cols=[...(c.columns||[])]; cols[i]={...cols[i], links: col.links.filter((_,k)=>k!==j)}; set('columns', cols); }}
                        style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}>×</button>
                   </div>
                ))}
                <button onClick={() => { const cols=[...(c.columns||[])]; cols[i]={...cols[i], links: [...(col.links||[]), {label:'Link', url:'#'}]}; set('columns', cols); }}
                  style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: 11, marginTop: 4, fontWeight: 700 }}>+ Add Link</button>
              </div>
            ))}
            <button onClick={() => set('columns', [...(c.columns||[]), { title: 'Column', links: [] }])}
              style={{ background: 'var(--surface2)', border: '1px dashed var(--border)', borderRadius: 8, color: 'var(--muted)', cursor: 'pointer', padding: '8px', fontSize: 12, width: '100%' }}>
              + Add Column
            </button>
          </div>
        </>;

      default:
        return <p style={{ color: 'var(--muted)', fontSize: 13 }}>No settings for this block type.</p>;
    }
  };

  return (
    <div>
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', textTransform: 'capitalize' }}>
          Edit: {block.type}
        </div>
        <button onClick={onDelete}
          style={{ background: 'rgba(255,101,132,.1)', border: 'none', borderRadius: 6, color: 'var(--accent2)', cursor: 'pointer', padding: '5px 10px', fontSize: 12, fontWeight: 600 }}>
          Delete
        </button>
      </div>

      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
        {['content', 'elements', 'styles'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex: 1, padding: '10px', background: 'none', border: 'none', color: tab === t ? 'var(--accent)' : 'var(--muted)', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 12, cursor: 'pointer', textTransform: 'capitalize', borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}` }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: 14, overflowY: 'auto', maxHeight: 'calc(100vh - 300px)' }}>
        {tab === 'content' && renderContentFields()}
        
        {tab === 'elements' && (
          <div>
            <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 16, lineHeight: 1.4 }}>Fine-tune the position and alignment of individual items inside this block.</p>
            {block.type === 'hero' && (
              <>
                <ElementLayout label="Headline" settings={c.titleSettings} onChange={v => set('titleSettings', v)} />
                <ElementLayout label="Subtitle" settings={c.subtitleSettings} onChange={v => set('subtitleSettings', v)} />
                <ElementLayout label="Button" settings={c.buttonSettings} onChange={v => set('buttonSettings', v)} />
              </>
            )}
            {block.type === 'text' && (
              <>
                <ElementLayout label="Heading" settings={c.headingSettings} onChange={v => set('headingSettings', v)} />
                <ElementLayout label="Body Text" settings={c.textSettings} onChange={v => set('textSettings', v)} />
              </>
            )}
            {block.type === 'contact' && (
              <>
                <ElementLayout label="Heading" settings={c.headingSettings} onChange={v => set('headingSettings', v)} />
                <ElementLayout label="Form" settings={c.formSettings} onChange={v => set('formSettings', v)} />
              </>
            )}
            {block.type === 'image' && (
              <ElementLayout label="Image Content" settings={c.imageSettings} onChange={v => set('imageSettings', v)} />
            )}
            {block.type === 'pricing' && (
              <ElementLayout label="Heading" settings={c.headingSettings} onChange={v => set('headingSettings', v)} />
            )}
            {block.type === 'card3d' && (
              <ElementLayout label="Heading" settings={c.headingSettings} onChange={v => set('headingSettings', v)} />
            )}
            {block.type === 'faq' && (
              <ElementLayout label="Heading" settings={c.headingSettings} onChange={v => set('headingSettings', v)} />
            )}
            {!['hero', 'text', 'contact', 'image', 'pricing', 'card3d', 'faq'].includes(block.type) && (
               <p style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center', padding: '20px 0' }}>No element controls for this block yet.</p>
            )}
          </div>
        )}

        {tab === 'styles' && (
          <div>
            <ColorField label="Background" value={s.background} onChange={v => setStyle('background', v)} />
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Padding</label>
              <input type="text" value={s.padding || ''} onChange={e => setStyle('padding', e.target.value)} placeholder="e.g. 60px 48px"
                style={{ width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, padding: '8px 12px', outline: 'none' }} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Text Align</label>
              <div style={{ display: 'flex', gap: 6 }}>
                {['left', 'center', 'right'].map(a => (
                  <button key={a} onClick={() => setStyle('textAlign', a)}
                    style={{ flex: 1, padding: '7px 4px', background: s.textAlign === a ? 'var(--accent)' : 'var(--surface2)', border: `1px solid ${s.textAlign === a ? 'var(--accent)' : 'var(--border)'}`, borderRadius: 6, color: s.textAlign === a ? 'white' : 'var(--muted)', fontSize: 12, cursor: 'pointer', textTransform: 'capitalize' }}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Border Radius</label>
              <input type="text" value={s.borderRadius || ''} onChange={e => setStyle('borderRadius', e.target.value)} placeholder="e.g. 16px"
                style={{ width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 13, padding: '8px 12px', outline: 'none' }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
