export default function EmployeesPage() {
  return (
    <>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Employees Management</h1>
        <button className="btn btn-primary">Add Employee</button>
      </header>

      <div style={{ background: 'var(--bg-panel)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          No employees found. Click "Add Employee" to invite team members.
        </div>
      </div>
    </>
  )
}
