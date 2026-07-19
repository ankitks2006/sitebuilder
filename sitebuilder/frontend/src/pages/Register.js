import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 24, position: 'relative', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div style={{ position: 'absolute', top: '10%', right: '10%', width: '40%', height: '40%', background: 'radial-gradient(circle, hsla(245, 100%, 70%, 0.1) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '35%', height: '35%', background: 'radial-gradient(circle, hsla(340, 100%, 70%, 0.05) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0 }} />

      <div className="animate-fade-up" style={{ width: '100%', maxWidth: 480, position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Link to="/" style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 32, background: 'linear-gradient(135deg, var(--accent), var(--accent-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: 'var(--accent)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: 'white' }}>✦</div>
            BuildFlow
          </Link>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 32, marginTop: 32, marginBottom: 8 }}>Join the Elite</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 16 }}>Start your journey with a professional web presence</p>
        </div>

        <div className="glass-card" style={{ padding: 40, borderRadius: 32, border: '1px solid var(--border)' }}>
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Full Name</label>
              <input required placeholder="Alex Creator"
                style={{ fontSize: 16, padding: '14px 20px', borderRadius: 12 }}
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Email Address</label>
              <input type="email" required placeholder="name@company.com"
                style={{ fontSize: 16, padding: '14px 20px', borderRadius: 12 }}
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Create Password</label>
              <input type="password" required placeholder="Min. 6 strong characters"
                style={{ fontSize: 16, padding: '14px 20px', borderRadius: 12 }}
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '16px', marginTop: 12, borderRadius: 100, boxShadow: '0 12px 24px hsla(245, 100%, 70%, 0.2)' }}>
              {loading ? <div className="spinner" /> : 'Create My Studio →'}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', marginTop: 32, color: 'var(--text-muted)', fontSize: 15 }}>
          Already a member? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 700 }}>Log In</Link>
        </p>
      </div>
    </div>
  );
}
