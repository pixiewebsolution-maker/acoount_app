import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { LogOut, Building2, LayoutDashboard, Users, CreditCard, Settings } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      navigate('/login');
      return;
    }

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        navigate('/login');
      } else {
        setUserEmail(data.session.user.email || 'Admin');
      }
    };
    
    checkSession();
  }, [navigate]);

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    navigate('/login');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo-container" style={{ marginBottom: '2rem' }}>
          <div className="logo-icon" style={{ width: '2rem', height: '2rem' }}>
            <Building2 size={16} color="white" />
          </div>
          <span style={{ fontWeight: 'bold' }}>AgencyOS</span>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[
            { icon: <LayoutDashboard size={18} />, label: 'Dashboard', active: true },
            { icon: <Users size={18} />, label: 'Clients' },
            { icon: <CreditCard size={18} />, label: 'Invoices' },
            { icon: <Settings size={18} />, label: 'Settings' },
          ].map((item, i) => (
            <div 
              key={i} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                padding: '0.75rem 1rem', 
                borderRadius: '0.5rem', 
                background: item.active ? 'rgba(99,102,241,0.1)' : 'transparent',
                color: item.active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontWeight: item.active ? '600' : '500'
              }}
            >
              {item.icon}
              <span style={{ fontSize: '0.875rem' }}>{item.label}</span>
            </div>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {userEmail}
            </div>
            <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'var(--error-text)', cursor: 'pointer' }}>
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Dashboard Overview</h1>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {[
            { label: 'Total Revenue', value: '$24,500' },
            { label: 'Active Projects', value: '12' },
            { label: 'Pending Invoices', value: '3' }
          ].map((stat, i) => (
            <div key={i} style={{ background: 'var(--bg-panel)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{stat.label}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stat.value}</div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--bg-panel)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Recent Activity</h2>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No recent activity. Invite your team to get started.
          </div>
        </div>
      </div>
    </div>
  );
}
