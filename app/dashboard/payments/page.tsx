"use client";

import { useState } from 'react';
import { Filter } from 'lucide-react';

export default function PaymentsExpensesPage() {
  const [activeTab, setActiveTab] = useState<'payments' | 'expenses'>('payments');
  
  // Expenses specific filters
  const [expenseSort, setExpenseSort] = useState<'date_desc' | 'date_asc'>('date_desc');
  const [expenseView, setExpenseView] = useState<'all' | 'monthly' | 'yearly'>('all');

  return (
    <>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Payments & Expenses</h1>
        <button className="btn btn-primary">
          {activeTab === 'payments' ? 'Record Payment' : 'Add Expense'}
        </button>
      </header>

      {/* Tabs and Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', paddingBottom: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => setActiveTab('payments')}
            style={{ 
              background: 'none', border: 'none', fontSize: '1rem', fontWeight: activeTab === 'payments' ? 'bold' : 'normal',
              color: activeTab === 'payments' ? 'var(--text-primary)' : 'var(--text-muted)', cursor: 'pointer'
            }}
          >
            Payments Received
          </button>
          <button 
            onClick={() => setActiveTab('expenses')}
            style={{ 
              background: 'none', border: 'none', fontSize: '1rem', fontWeight: activeTab === 'expenses' ? 'bold' : 'normal',
              color: activeTab === 'expenses' ? 'var(--text-primary)' : 'var(--text-muted)', cursor: 'pointer'
            }}
          >
            Company Expenses
          </button>
        </div>

        {/* Expenses Filters */}
        {activeTab === 'expenses' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={14} color="var(--text-muted)" />
              <select 
                value={expenseView}
                onChange={(e) => setExpenseView(e.target.value as any)}
                style={{
                  background: 'var(--bg-input)', border: '1px solid var(--border-color)', 
                  color: 'var(--text-primary)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem'
                }}
              >
                <option value="all">All Time</option>
                <option value="monthly">This Month</option>
                <option value="yearly">This Year</option>
              </select>
            </div>
            <select 
              value={expenseSort}
              onChange={(e) => setExpenseSort(e.target.value as any)}
              style={{
                background: 'var(--bg-input)', border: '1px solid var(--border-color)', 
                color: 'var(--text-primary)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem'
              }}
            >
              <option value="date_desc">Newest First</option>
              <option value="date_asc">Oldest First</option>
            </select>
          </div>
        )}
      </div>

      {/* Tab Content */}
      <div style={{ background: 'var(--bg-panel)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
        {activeTab === 'payments' ? (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No payments recorded yet. Click "Record Payment" to log client payments.
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No expenses found. Filter applied: {expenseView === 'all' ? 'All Time' : expenseView === 'monthly' ? 'This Month' : 'This Year'} ({expenseSort === 'date_desc' ? 'Newest first' : 'Oldest first'}).
          </div>
        )}
      </div>
    </>
  )
}
