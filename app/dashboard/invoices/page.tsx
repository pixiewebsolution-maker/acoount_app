"use client";

import { useState } from 'react';
import { Filter } from 'lucide-react';

export default function InvoicesQuotesPage() {
  const [activeTab, setActiveTab] = useState<'invoices' | 'quotations'>('invoices');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  return (
    <>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Invoices & Quotations</h1>
        <button className="btn btn-primary">
          {activeTab === 'invoices' ? 'Create Invoice' : 'Create Quotation'}
        </button>
      </header>

      {/* Tabs and Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', paddingBottom: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => setActiveTab('invoices')}
            style={{ 
              background: 'none', border: 'none', fontSize: '1rem', fontWeight: activeTab === 'invoices' ? 'bold' : 'normal',
              color: activeTab === 'invoices' ? 'var(--text-primary)' : 'var(--text-muted)', cursor: 'pointer'
            }}
          >
            Invoices
          </button>
          <button 
            onClick={() => setActiveTab('quotations')}
            style={{ 
              background: 'none', border: 'none', fontSize: '1rem', fontWeight: activeTab === 'quotations' ? 'bold' : 'normal',
              color: activeTab === 'quotations' ? 'var(--text-primary)' : 'var(--text-muted)', cursor: 'pointer'
            }}
          >
            Quotations
          </button>
        </div>

        {/* Invoice Date Filter */}
        {activeTab === 'invoices' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={14} color="var(--text-muted)" />
            <select 
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
              style={{
                background: 'var(--bg-input)', border: '1px solid var(--border-color)', 
                color: 'var(--text-primary)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem'
              }}
            >
              <option value="desc">Date: Newest First</option>
              <option value="asc">Date: Oldest First</option>
            </select>
          </div>
        )}
      </div>

      {/* Tab Content */}
      <div style={{ background: 'var(--bg-panel)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
        {activeTab === 'invoices' ? (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No invoices generated yet. (Sorted {sortOrder === 'desc' ? 'Newest to Oldest' : 'Oldest to Newest'}).
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No quotations found. Click "Create Quotation" to send an estimate.
          </div>
        )}
      </div>
    </>
  )
}
