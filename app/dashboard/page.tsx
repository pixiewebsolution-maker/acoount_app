export default function DashboardOverview() {
  return (
    <>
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
    </>
  )
}
