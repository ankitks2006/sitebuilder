import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../../utils/api';

export default function DeployModal({ site, onClose, onDeployed }) {
  const [subdomain, setSubdomain] = useState(site.subdomain || '');
  const [avail, setAvail] = useState(site.subdomain ? true : null);
  const [checking, setChecking] = useState(false);
  const [deploying, setDeploying] = useState(false);
  const [step, setStep] = useState(0); // 0=form 1=deploying 2=done
  const [deployStep, setDeployStep] = useState(0);
  const STEPS = ['Bundling files…', 'Provisioning subdomain…', 'Installing SSL…', 'Going live…'];

  useEffect(() => {
    if (site.subdomain) setAvail(true);
  }, [site]);

  let checkTimer;
  const checkSub = async val => {
    const clean = val.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30);
    setSubdomain(clean);
    setAvail(null);
    clearTimeout(checkTimer);
    if (clean.length < 3) return;
    setChecking(true);
    checkTimer = setTimeout(async () => {
      try {
        const res = await api.get(`/sites/check/${clean}`);
        setAvail(res.data.available || clean === site.subdomain);
      } catch { setAvail(null); }
      setChecking(false);
    }, 600);
  };

  const deploy = async () => {
    if (!avail || !subdomain) return;
    setStep(1);
    setDeployStep(0);

    // Animate steps
    for (let i = 0; i < STEPS.length; i++) {
      await new Promise(r => setTimeout(r, 900 + Math.random() * 500));
      setDeployStep(i + 1);
    }

    try {
      const res = await api.post(`/sites/${site._id}/publish`, { subdomain });
      setStep(2);
      onDeployed(res.data.site, res.data.url);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Deploy failed');
      setStep(0);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 480, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden', animation: 'fadeUp .3s both' }}>

        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 18 }}>
            {step === 0 ? '🚀 Deploy Site' : step === 1 ? '⏳ Deploying…' : '🎉 Live!'}
          </div>
          {step !== 1 && (
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: 22, cursor: 'pointer', lineHeight: 1 }}>×</button>
          )}
        </div>

        <div style={{ padding: 24 }}>
          {step === 0 && (
            <>
              <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>
                Choose a subdomain name to publish your site live.
              </p>
              <label style={{ display: 'block', fontSize: 11, color: 'var(--muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>Subdomain</label>
              <div style={{ display: 'flex', alignItems: 'center', background: 'var(--surface2)', border: `2px solid ${avail === true ? 'var(--accent3)' : avail === false ? 'var(--accent2)' : 'var(--border)'}`, borderRadius: 10, overflow: 'hidden', marginBottom: 8, transition: 'border-color .2s' }}>
                <span style={{ padding: '12px 14px', background: 'var(--bg)', color: 'var(--muted)', fontSize: 13, borderRight: '1px solid var(--border)', whiteSpace: 'nowrap' }}>https://</span>
                <input value={subdomain} onChange={e => checkSub(e.target.value)} placeholder="yourname" maxLength={30}
                  style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 500, padding: '12px 14px', outline: 'none' }} />
                <span style={{ padding: '12px 14px', background: 'var(--bg)', color: 'var(--muted)', fontSize: 13, borderLeft: '1px solid var(--border)', whiteSpace: 'nowrap' }}>.buildflow.app</span>
              </div>
              <div style={{ height: 20, marginBottom: 20, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                {checking && <><div className="spinner" style={{ width: 14, height: 14 }} /><span style={{ color: 'var(--muted)' }}>Checking…</span></>}
                {!checking && avail === true && subdomain.length >= 3 && <span style={{ color: 'var(--accent3)' }}>✓ {subdomain}.buildflow.app is available!</span>}
                {!checking && avail === false && <span style={{ color: 'var(--accent2)' }}>✗ "{subdomain}" is taken. Try another.</span>}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={deploy} disabled={!avail || subdomain.length < 3}
                  className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  ⚡ Deploy Now
                </button>
                <button onClick={onClose} className="btn btn-outline">Cancel</button>
              </div>
            </>
          )}

          {step === 1 && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {STEPS.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: i < deployStep ? 0.5 : i === deployStep ? 1 : 0.3, transition: 'opacity .3s' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: i < deployStep ? 'rgba(67,233,123,.15)' : i === deployStep ? 'rgba(108,99,255,.15)' : 'var(--surface2)', border: `2px solid ${i < deployStep ? 'var(--accent3)' : i === deployStep ? 'var(--accent)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0, transition: 'all .3s', animation: i === deployStep ? 'pulse 1s infinite' : 'none' }}>
                      {i < deployStep ? '✓' : ['📦','🌐','🔒','🚀'][i]}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{s}</span>
                  </div>
                ))}
              </div>
              <style>{`@keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(108,99,255,.4)} 50%{box-shadow:0 0 0 8px rgba(108,99,255,0)} }`}</style>
            </div>
          )}

          {step === 2 && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(67,233,123,.15)', border: '2px solid var(--accent3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 20px', animation: 'pop .4s cubic-bezier(.34,1.56,.64,1) both' }}>
                🎉
              </div>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 22, marginBottom: 8 }}>Your site is live!</h3>
              <p style={{ color: 'var(--muted)', marginBottom: 20, fontSize: 14 }}>Your website is now accessible to the world.</p>
              <div style={{ background: 'var(--surface2)', border: '2px solid var(--accent3)', borderRadius: 10, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, gap: 12 }}>
                <span style={{ color: 'var(--accent3)', fontWeight: 600, fontSize: 15, fontFamily: 'Syne', wordBreak: 'break-all' }}>
                  {`http://localhost:5000/site/${subdomain}`}
                </span>
                <button onClick={() => { navigator.clipboard.writeText(`http://localhost:5000/site/${subdomain}`); toast.success('Copied!'); }}
                  style={{ background: 'rgba(67,233,123,.1)', border: '1px solid var(--accent3)', color: 'var(--accent3)', padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  Copy
                </button>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <a href={`http://localhost:5000/site/${subdomain}`} target="_blank" rel="noopener noreferrer"
                  className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  🔗 View Site
                </a>
                <button onClick={onClose} className="btn btn-outline">Close</button>
              </div>
              <style>{`@keyframes pop { from{transform:scale(0);opacity:0} to{transform:scale(1);opacity:1} }`}</style>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
