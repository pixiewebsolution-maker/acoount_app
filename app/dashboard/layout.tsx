"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { LogOut, Building2, LayoutDashboard, Users, CreditCard, Settings, DollarSign, FileText, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.push('/login');
      } else {
        setUserEmail(data.session.user.email || 'Admin');
      }
    };
    
    checkSession();
  }, [router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', href: '/dashboard' },
    { icon: <Briefcase size={18} />, label: 'Projects', href: '/dashboard/projects' },
    { icon: <Users size={18} />, label: 'Employees', href: '/dashboard/employees' },
    { icon: <Users size={18} />, label: 'Clients', href: '/dashboard/clients' },
    { icon: <DollarSign size={18} />, label: 'Payments & Expenses', href: '/dashboard/payments' },
    { icon: <FileText size={18} />, label: 'Invoices & Quotes', href: '/dashboard/invoices' },
    { icon: <Settings size={18} />, label: 'Settings', href: '/dashboard/settings' },
  ];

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
          {navItems.map((item, i) => {
            const active = pathname === item.href;
            return (
              <Link key={i} href={item.href} style={{ textDecoration: 'none' }}>
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.75rem', 
                    padding: '0.75rem 1rem', 
                    borderRadius: '0.5rem', 
                    background: active ? 'rgba(99,102,241,0.1)' : 'transparent',
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontWeight: active ? '600' : '500'
                  }}
                >
                  {item.icon}
                  <span style={{ fontSize: '0.875rem' }}>{item.label}</span>
                </div>
              </Link>
            )
          })}
        </nav>

        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {userEmail || 'Loading...'}
            </div>
            <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'var(--error-text)', cursor: 'pointer' }}>
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {children}
      </div>
    </div>
  );
}
