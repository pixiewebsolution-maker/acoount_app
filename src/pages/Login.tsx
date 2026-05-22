import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff, Mail, Lock, ArrowRight, Shield, Zap, BarChart3, User, CheckCircle2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

type AuthView = 'login' | 'signup' | 'forgot_password';

export default function LoginPage() {
  const [view, setView] = useState<AuthView>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();

  const switchView = (newView: AuthView) => {
    setView(newView);
    setError('');
    setSuccessMessage('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    if (!isSupabaseConfigured || !supabase) {
      setError('Authentication service is not configured. Please check your environment variables.');
      setLoading(false);
      return;
    }

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;
      if (!data.session) throw new Error('No session returned from authentication.');

      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    if (!isSupabaseConfigured || !supabase) {
      setError('Authentication service is not configured.');
      setLoading(false);
      return;
    }

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });

      if (authError) throw authError;

      if (data.user && data.session === null) {
        setSuccessMessage('Registration successful! Please check your email to confirm.');
      } else {
        setSuccessMessage('Account created successfully! Redirecting...');
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: 'admin' | 'employee') => {
    setEmail(`demo-${role}@agencyos.com`);
    setPassword('demo123');
  };

  return (
    <div className="auth-layout">
      {/* Left panel - Branding */}
      <div className="auth-panel-left">
        <div className="orb-1" />
        <div className="orb-2" />
        
        <div className="logo-container">
          <div className="logo-icon">
            <Building2 size={20} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>AgencyOS</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Business Management Suite</div>
          </div>
        </div>

        <div className="hero-text">
          <h1 className="hero-title">Manage your agency<br />like a pro</h1>
          <p className="hero-subtitle">
            One platform for clients, projects, invoices, expenses, and team management. Built for modern digital agencies.
          </p>
          
          <div className="feature-list">
            {[
              { icon: <Shield size={16} />, label: 'Role-based access control', color: '#6366f1' },
              { icon: <Zap size={16} />, label: 'Real-time cloud sync via Supabase', color: '#10b981' },
              { icon: <BarChart3 size={16} />, label: 'Advanced revenue analytics', color: '#f59e0b' },
            ].map((feature, i) => (
              <div key={i} className="feature-item">
                <div className="feature-icon" style={{ background: `${feature.color}20`, color: feature.color }}>
                  {feature.icon}
                </div>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial">
          <p style={{ fontSize: '0.875rem', fontStyle: 'italic', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
            "AgencyOS transformed how we manage our clients and revenue. It's like having a CFO and PM in one app."
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '1.75rem', height: '1.75rem', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>
              R
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: '600' }}>Rohit K.</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Founder, DigitalEdge Studio</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="auth-panel-right">
        <div className="auth-card">
          <div className="logo-container" style={{ marginBottom: '2rem' }}>
             {/* Mobile Logo Only (Hidden on Desktop via CSS ideally, but inline here for simplicity) */}
             <div className="logo-icon" style={{ width: '2rem', height: '2rem' }}>
                <Building2 size={16} color="white" />
             </div>
             <span style={{ fontWeight: 'bold' }}>AgencyOS</span>
          </div>

          {view === 'login' && (
            <div className="animate-fade-in">
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>Welcome back</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>Sign in to your agency dashboard</p>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <button type="button" onClick={() => handleDemoLogin('admin')} className="btn" style={{ flex: 1, background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'white' }}>
                  Demo: Admin
                </button>
                <button type="button" onClick={() => handleDemoLogin('employee')} className="btn" style={{ flex: 1, background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'white' }}>
                  Demo: Employee
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
                <span style={{ padding: '0 1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>OR</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
              </div>

              <form onSubmit={handleLogin}>
                <div className="input-group">
                  <label className="input-label">Email Address</label>
                  <div className="input-wrapper">
                    <Mail size={15} className="input-icon" />
                    <input
                      type="email"
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@yourdomain.com"
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <label className="input-label">Password</label>
                  </div>
                  <div className="input-wrapper">
                    <Lock size={15} className="input-icon" />
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)' }}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {error && <div className="alert alert-error">{error}</div>}
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
                  {loading ? <div className="w-4 h-4 animate-spin" style={{ border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', width: '16px', height: '16px' }} /> : <>Sign In <ArrowRight size={16} /></>}
                </button>
              </form>

              <p style={{ textAlign: 'center', fontSize: '0.75rem', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
                Don't have an account? <span style={{ color: 'var(--accent-primary)', cursor: 'pointer' }} onClick={() => switchView('signup')}>Create an account</span>
              </p>
            </div>
          )}

          {view === 'signup' && (
            <div className="animate-fade-in">
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>Create an account</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>Register and set up your premium admin profile</p>

              <form onSubmit={handleSignUp}>
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <div className="input-wrapper">
                    <User size={15} className="input-icon" />
                    <input type="text" className="form-input" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your Full Name" required />
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">Email Address</label>
                  <div className="input-wrapper">
                    <Mail size={15} className="input-icon" />
                    <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourdomain.com" required />
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">Password</label>
                  <div className="input-wrapper">
                    <Lock size={15} className="input-icon" />
                    <input type={showPassword ? "text" : "password"} className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" required />
                  </div>
                </div>

                {error && <div className="alert alert-error">{error}</div>}
                {successMessage && <div className="alert alert-success"><CheckCircle2 size={14} /> {successMessage}</div>}

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
                  {loading ? <div className="w-4 h-4 animate-spin" style={{ border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', width: '16px', height: '16px' }} /> : <>Register Profile <ArrowRight size={16} /></>}
                </button>
              </form>

              <p style={{ textAlign: 'center', fontSize: '0.75rem', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
                Already have an account? <span style={{ color: 'var(--accent-primary)', cursor: 'pointer' }} onClick={() => switchView('login')}>Sign In instead</span>
              </p>
            </div>
          )}

          <p style={{ textAlign: 'center', fontSize: '0.75rem', marginTop: '2rem', color: 'rgba(255,255,255,0.2)' }}>
            © 2026 AgencyOS · Powered by Supabase
          </p>
        </div>
      </div>
    </div>
  );
}
