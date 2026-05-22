"use client";

import { useState } from 'react';

// Mock data to demonstrate sorting
const mockProjects = [
  { id: 1, name: 'Website Redesign', client: 'Acme Corp', status: 'active', dueDate: '2026-06-15' },
  { id: 2, name: 'SEO Optimization', client: 'Globex', status: 'active', dueDate: '2026-07-01' },
  { id: 3, name: 'Brand Identity', client: 'Initech', status: 'completed', dueDate: '2026-04-10' },
  { id: 4, name: 'Mobile App MVP', client: 'Soylent', status: 'completed', dueDate: '2026-05-01' },
];

export default function ProjectsPage() {
  const activeProjects = mockProjects.filter(p => p.status === 'active');
  const completedProjects = mockProjects.filter(p => p.status === 'completed');

  return (
    <>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Projects</h1>
        <button className="btn btn-primary">New Project</button>
      </header>

      {/* Active Projects Upfront */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-primary)' }}>Active Projects</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {activeProjects.map(project => (
            <div key={project.id} style={{ background: 'var(--bg-panel)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-focus)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: '600' }}>{project.name}</span>
                <span style={{ fontSize: '0.75rem', background: 'var(--success-bg)', color: 'var(--success-text)', padding: '0.25rem 0.5rem', borderRadius: '1rem' }}>Active</span>
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Client: {project.client}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Due: {project.dueDate}</div>
            </div>
          ))}
          {activeProjects.length === 0 && (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No active projects found.</div>
          )}
        </div>
      </div>

      {/* Completed Projects Below */}
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-muted)' }}>Completed Projects</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {completedProjects.map(project => (
            <div key={project.id} style={{ background: 'rgba(255,255,255,0.01)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', opacity: 0.8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>{project.name}</span>
                <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', color: 'var(--text-muted)', padding: '0.25rem 0.5rem', borderRadius: '1rem' }}>Completed</span>
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Client: {project.client}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Finished: {project.dueDate}</div>
            </div>
          ))}
          {completedProjects.length === 0 && (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No completed projects yet.</div>
          )}
        </div>
      </div>
    </>
  )
}
