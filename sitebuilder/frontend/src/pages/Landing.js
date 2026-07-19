import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', overflowX: 'hidden' }}>
      
      {/* ── BACKGROUND ORBS ── */}
      <div style={{ position: 'fixed', top: '-10%', left: '-5%', width: '40%', height: '40%', background: 'radial-gradient(circle, hsla(245, 100%, 70%, 0.15) 0%, transparent 70%)', zIndex: 0, filter: 'blur(60px)' }} />
      <div style={{ position: 'fixed', bottom: '10%', right: '-5%', width: '35%', height: '35%', background: 'radial-gradient(circle, hsla(340, 100%, 70%, 0.1) 0%, transparent 70%)', zIndex: 0, filter: 'blur(60px)' }} />

      {/* ── NAVIGATION ── */}
      <nav className="glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 60px', borderBottom: '1px solid var(--border)', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}>
        <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 26, background: 'linear-gradient(135deg, var(--accent), var(--accent-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, background: 'var(--accent)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: 'white' }}>✦</div>
          BuildFlow
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div style={{ display: 'flex', gap: 24, fontSize: 14, fontWeight: 600, color: 'var(--text-muted)' }}>
             <span className="hover-accent" style={{ cursor: 'pointer' }}>Features</span>
             <span className="hover-accent" style={{ cursor: 'pointer' }}>Templates</span>
             <span className="hover-accent" style={{ cursor: 'pointer' }}>Pricing</span>
          </div>
          <div style={{ height: 24, width: 1, background: 'var(--border)' }} />
          <div style={{ display: 'flex', gap: 12 }}>
            <Link to="/login" className="btn btn-outline btn-sm" style={{ borderRadius: 100, padding: '8px 24px' }}>Sign In</Link>
            <Link to="/register" className="btn btn-primary btn-sm" style={{ borderRadius: 100, padding: '8px 24px', boxShadow: '0 8px 20px hsla(245, 100%, 70%, 0.3)' }}>Start Free</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section style={{ position: 'relative', textAlign: 'center', padding: '220px 24px 120px', zIndex: 1 }}>
        <div className="animate-fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'hsla(245, 100%, 70%, 0.1)', border: '1px solid hsla(245, 100%, 70%, 0.3)', color: 'var(--accent)', fontSize: 12, fontWeight: 800, letterSpacing: '.15em', textTransform: 'uppercase', padding: '8px 20px', borderRadius: 100, marginBottom: 32 }}>
          <span style={{ fontSize: 16 }}>✨</span> The Future of Web Design
        </div>
        
        <h1 className="animate-fade-up" style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(48px, 8vw, 100px)', lineHeight: 0.95, marginBottom: 32, letterSpacing: '-0.04em' }}>
          Your Vision. <br />
          <span style={{ background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-secondary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Perfectly Crafted.
          </span>
        </h1>
        
        <p className="animate-fade-up" style={{ color: 'var(--text-muted)', fontSize: 22, maxWidth: 640, margin: '0 auto 60px', lineHeight: 1.6, animationDelay: '0.1s', fontWeight: 500 }}>
          Launch a high-end, responsive website in minutes with our elite no-code engine. Professional design, accessible to everyone.
        </p>
        
        <div className="animate-fade-up" style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', animationDelay: '0.2s' }}>
          <Link to="/register" className="btn btn-primary" style={{ fontSize: 18, padding: '20px 52px', borderRadius: 100, boxShadow: '0 20px 40px hsla(245, 100%, 70%, 0.2)' }}>
            Start Building Free →
          </Link>
          <Link to="/login" className="btn btn-outline" style={{ fontSize: 18, padding: '20px 48px', borderRadius: 100 }}>
            Watch Demo
          </Link>
        </div>

        {/* Hero Mockup Area */}
        <div className="animate-fade-up" style={{ marginTop: 100, maxWidth: 1200, margin: '100px auto 0', padding: '0 40px', animationDelay: '0.4s' }}>
            <div className="glass" style={{ borderRadius: 32, padding: 12, boxShadow: '0 60px 120px rgba(0,0,0,0.6), 0 0 0 1px hsla(0,0%,100%,0.05)', position: 'relative' }}>
                 <div style={{ background: 'var(--surface-top)', borderRadius: 24, height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                    {/* Placeholder for a cool abstract image or screenshot */}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, hsla(245, 100%, 70%, 0.1), hsla(340, 100%, 70%, 0.1))' }} />
                    <div style={{ fontSize: 200, opacity: 0.1 }}>✦</div>
                    <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                         <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 12, color: 'var(--accent)' }}>THE EDITOR</div>
                         <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 300 }}>Experience the power of precise visual creation without writing a single line of code.</div>
                    </div>
                 </div>
            </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section style={{ padding: '160px 40px', maxWidth: 1300, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 100 }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 800, marginBottom: 24, letterSpacing: '-0.02em' }}>Power meets simplicity.</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 18, maxWidth: 600, margin: '0 auto' }}>Everything you need to build, manage, and scale your online presence.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
          {[
            { icon: '💎', title: 'Elite Templates', desc: 'Curated library of high-conversion templates designed by award-winning artists.' },
            { icon: '🏗️', title: 'Smart Canvas', desc: 'A revolutionary drag-and-drop experience that feels like magic. Pixel-perfect control.' },
            { icon: '⚡', title: 'Infinite Personalization', desc: 'Change your entire site aesthetic with one-click themes or dive deep into every detail.' },
            { icon: '🌐', title: 'Ultra-Fast Hosting', desc: 'Secure, enterprise-grade deployment on our subdomains. Faster than a heartbeat.' },
            { icon: '🖼️', title: 'Media Manager', desc: 'Advanced integration with Cloudinary for lightning-fast asset delivery and optimization.' },
            { icon: '📊', title: 'Ready to Scale', desc: 'Built for startups. Your sites are lightweight, SEO-friendly, and ready for millions of users.' },
          ].map((f, i) => (
            <div key={i} className="glass-card" 
                style={{ 
                    padding: 40, borderRadius: 32, transition: 'all .4s ease',
                    border: '1px solid var(--glass-border)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-12px)';
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.4), 0 0 20px hsla(245, 100%, 70%, 0.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--glass-border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
              <div style={{ fontSize: 44, marginBottom: 28, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, marginBottom: 16 }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 16, fontWeight: 500 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section style={{ padding: '100px 40px 200px' }}>
         <div className="glass" style={{ maxWidth: 1000, margin: '0 auto', padding: '100px 40px', borderRadius: 48, textAlign: 'center', position: 'relative', overflow: 'hidden', border: '1px solid hsla(245, 100%, 70%, 0.3)' }}>
            <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '100%', height: '200%', background: 'radial-gradient(circle, hsla(245, 100%, 70%, 0.1) 0%, transparent 60%)', zIndex: 0 }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(32px, 6vw, 72px)', fontWeight: 800, marginBottom: 32, lineHeight: 1.1 }}>Ready to start building?</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: 20, marginBottom: 60, maxWidth: 640, margin: '0 auto 60px' }}>Join 10,000+ creators building the next generation of the web on BuildFlow.</p>
                <Link to="/register" className="btn btn-primary" style={{ fontSize: 20, padding: '24px 64px', borderRadius: 100, boxShadow: '0 20px 40px hsla(245, 100%, 70%, 0.3)' }}>Create Your Website Now</Link>
            </div>
         </div>
      </section>

      <footer style={{ padding: '80px 60px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 }}>
        <div>© 2025 BuildFlow Engine. All rights reserved.</div>
        <div style={{ display: 'flex', gap: 40 }}>
           <span className="hover-accent" style={{ cursor: 'pointer' }}>Twitter</span>
           <span className="hover-accent" style={{ cursor: 'pointer' }}>Discord</span>
           <span className="hover-accent" style={{ cursor: 'pointer' }}>Terms</span>
           <span className="hover-accent" style={{ cursor: 'pointer' }}>Privacy</span>
        </div>
      </footer>
    </div>
  );
}
