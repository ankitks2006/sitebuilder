import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const TEMPLATES = [
  { id: 'portfolio', name: 'Portfolio', emoji: '🎨', color: '#6c63ff' },
  { id: 'business', name: 'Business', emoji: '💼', color: '#ff6584' },
  { id: 'blog', name: 'Blog', emoji: '✍️', color: '#e8734a' },
  { id: 'landing', name: 'Landing', emoji: '🚀', color: '#ff4444' },
  { id: 'blank', name: 'Blank', emoji: '⬜', color: '#43e97b' },
];

export default function Dashboard() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [newSite, setNewSite] = useState({ name: '', template: 'blank' });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchSites();
  }, []);

  const fetchSites = async () => {
    try {
      const res = await api.get('/sites');
      setSites(res.data);
    } catch { toast.error('Failed to load sites'); }
    finally { setLoading(false); }
  };

  const createSite = async e => {
    e.preventDefault();
    if (!newSite.name.trim()) { toast.error('Please enter a site name'); return; }
    setCreating(true);
    try {
      const res = await api.post('/sites', newSite);
      toast.success('Your new site is ready!');
      navigate(`/editor/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create site');
    } finally { setCreating(false); }
  };

  const deleteSite = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? All data will be lost forever.`)) return;
    try {
      await api.delete(`/sites/${id}`);
      setSites(s => s.filter(x => x._id !== id));
      toast.success('Site deleted successfully');
    } catch { toast.error('Failed to delete site'); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
      {/* Premium Nav */}
      <nav className="glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 40px', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 24, background: 'linear-gradient(135deg, var(--accent), var(--accent-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em' }}>
          BuildFlow
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 14px', background: 'hsla(0, 0%, 100%, 0.05)', borderRadius: 100, border: '1px solid var(--border)' }}>
             <span style={{ width: 8, height: 8, background: '#43e97b', borderRadius: '50%', boxShadow: '0 0 10px #43e97b66' }} />
             <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>{user?.name}</span>
          </div>
          <button className="btn btn-outline btn-sm" onClick={logout} style={{ borderRadius: 100 }}>Sign Out</button>
        </div>
      </nav>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 40px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48 }}>
          <div>
            <h1 className="animate-fade-up" style={{ fontWeight: 800, fontSize: 42, marginBottom: 8, letterSpacing: '-0.01em' }}>My Projects</h1>
            <p className="animate-fade-up" style={{ color: 'var(--text-muted)', fontSize: 16, animationDelay: '0.1s' }}>
               Manage your web presence with ease. You have <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{sites.length} Active</span> projects.
            </p>
          </div>
          <button className="btn btn-primary animate-fade-up" style={{ animationDelay: '0.2s', padding: '14px 32px' }} onClick={() => setShowNew(true)}>
            ＋ Create New Site
          </button>
        </div>

        {/* New Site Modal */}
        {showNew && (
          <div style={{ position: 'fixed', inset: 0, background: 'hsla(240, 20%, 5%, 0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
            <div className="glass-card animate-fade-up" style={{ width: '100%', maxWidth: 640, padding: 40, position: 'relative' }}>
              <button onClick={() => setShowNew(false)} style={{ position: 'absolute', top: 24, right: 24, background: 'hsla(0, 0%, 100%, 0.05)', border: '1px solid var(--border)', color: 'var(--text-muted)', width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>×</button>
              
              <div style={{ marginBottom: 32 }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Launch a New Project</h2>
                <p style={{ color: 'var(--text-muted)' }}>Give your site a name and pick a starting template.</p>
              </div>

              <form onSubmit={createSite}>
                <div style={{ marginBottom: 32 }}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Project Name</label>
                  <input required placeholder="e.g. My Creative Portfolio"
                    style={{ fontSize: 16, padding: '16px 20px', borderRadius: 12 }}
                    value={newSite.name} onChange={e => setNewSite({ ...newSite, name: e.target.value })} />
                </div>

                <div style={{ marginBottom: 40 }}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Select Starting Point</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
                    {TEMPLATES.map(t => (
                      <div key={t.id} onClick={() => setNewSite({ ...newSite, template: t.id })}
                        style={{ 
                            padding: '24px 8px', textAlign: 'center', borderRadius: 16, 
                            border: `2px solid ${newSite.template === t.id ? t.color : 'var(--border)'}`, 
                            cursor: 'pointer', background: newSite.template === t.id ? `${t.color}15` : 'var(--surface)', 
                            transition: 'all .3s cubic-bezier(0.16, 1, 0.3, 1)',
                            transform: newSite.template === t.id ? 'translateY(-4px)' : 'none',
                            boxShadow: newSite.template === t.id ? `0 12px 24px ${t.color}22` : 'none'
                        }}>
                        <div style={{ fontSize: 32, marginBottom: 12, filter: newSite.template === t.id ? 'none' : 'grayscale(0.8)' }}>{t.emoji}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: newSite.template === t.id ? 'var(--text)' : 'var(--text-muted)' }}>{t.name}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16 }}>
                  <button type="submit" className="btn btn-primary" disabled={creating} style={{ flex: 2, justifyContent: 'center', fontSize: 16 }}>
                    {creating ? <div className="spinner" /> : 'Confirm & Start Designing →'}
                  </button>
                  <button type="button" className="btn btn-outline" style={{ flex: 1, borderRadius: 12 }} onClick={() => setShowNew(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Sites Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 80 }}><div className="spinner" style={{ margin: '0 auto' }} /></div>
        ) : sites.length === 0 ? (
          <div className="glass-card animate-fade-up" style={{ textAlign: 'center', padding: '100px 40px', background: 'hsla(245, 100%, 70%, 0.02)' }}>
            <div style={{ fontSize: 80, marginBottom: 32, filter: 'drop-shadow(0 20px 40px hsla(245, 100%, 70%, 0.3))' }}>🏜️</div>
            <h3 style={{ fontWeight: 800, fontSize: 32, marginBottom: 12 }}>Your digital canvas awaits.</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 18, maxWidth: 460, margin: '0 auto 40px', lineHeight: 1.6 }}>You haven't built anything yet. Start your first website today and launch your vision into the world.</p>
            <button className="btn btn-primary" style={{ padding: '16px 40px', fontSize: 16 }} onClick={() => setShowNew(true)}>Begin Your Journey →</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 24 }}>
            {sites.map((site, idx) => (
              <div key={site._id} className="glass-card animate-fade-up" 
                style={{ 
                    position: 'relative', overflow: 'hidden', padding: 0, 
                    animationDelay: `${idx * 0.1}s`,
                    transition: 'all .4s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = 'hsla(245, 100%, 70%, 0.4)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4), 0 0 20px hsla(245, 100%, 70%, 0.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--glass-border)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}>
                <div style={{ height: 180, background: 'linear-gradient(225deg, var(--surface-top), var(--bg))', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontSize: 64, opacity: 0.8, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))' }}>
                        {TEMPLATES.find(t => t.id === site.template)?.emoji || '🌐'}
                    </div>
                    {site.published && (
                      <div style={{ position: 'absolute', top: 20, right: 20, background: '#43e97b', color: '#0a0f0c', padding: '6px 14px', borderRadius: 100, fontSize: 11, fontWeight: 800, boxShadow: '0 4px 12px #43e97b44' }}>
                        ● LIVE ON WEB
                      </div>
                    )}
                </div>
                
                <div style={{ padding: 32 }}>
                    <h3 style={{ fontWeight: 800, fontSize: 22, marginBottom: 8 }}>{site.name}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}>
                      {site.published ? (
                          <><span style={{ color: 'var(--accent)' }}>▶</span> {site.subdomain}.buildflow.app</>
                      ) : (
                          <><span style={{ opacity: 0.5 }}>○</span> Draft · Not Published</>
                      )}
                    </p>
                    
                    <div style={{ display: 'flex', gap: 10 }}>
                      <Link to={`/editor/${site._id}`} className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center', borderRadius: 12 }}>
                        Edit Canvas
                      </Link>
                      {site.published && (
                        <a href={`http://localhost:5000/site/${site.subdomain}`} target="_blank" rel="noopener noreferrer"
                          className="btn btn-outline btn-sm" style={{ borderStyle: 'dashed', borderRadius: 12 }}>
                          View
                        </a>
                      )}
                      <button className="btn btn-danger btn-sm" style={{ borderRadius: 12, padding: '10px 14px' }} onClick={() => deleteSite(site._id, site.name)}>🗑</button>
                    </div>
                </div>
                
                <div style={{ padding: '12px 32px', borderTop: '1px solid var(--border)', background: 'hsla(0, 0%, 100%, 0.02)', fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                   Last updated {new Date(site.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
