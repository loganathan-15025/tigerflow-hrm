import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, User, FileText, ArrowRight, X } from 'lucide-react';

export function GlobalSearchModal() {
  const { isSearchOpen, setIsSearchOpen, employees, navigateTo } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const pages = [
    { label: 'Employee Directory', page: 'employees', icon: User, category: 'Navigation' },
    { label: 'Attendance Dashboard', page: 'attendance', icon: FileText, category: 'Navigation' },
    { label: 'Leave Management', page: 'leave', icon: FileText, category: 'Navigation' },
    { label: 'Payroll Run', page: 'payroll', category: 'Navigation' },
    { label: 'Organisation Chart', page: 'organization', category: 'Navigation' },
    { label: 'Recruitment (ATS)', page: 'recruitment', category: 'Navigation' },
    { label: 'Performance Reviews', page: 'performance', category: 'Navigation' },
    { label: 'HR Analytics', page: 'analytics', category: 'Navigation' },
    { label: 'Audit Logs', page: 'audit-logs', category: 'Admin' },
    { label: 'Company Settings', page: 'settings', category: 'Admin' }
  ];

  const filteredPages = pages.filter(p => p.label.toLowerCase().includes(query.toLowerCase()));
  const filteredEmployees = employees.filter(e =>
    e.name.toLowerCase().includes(query.toLowerCase()) ||
    e.id.toLowerCase().includes(query.toLowerCase()) ||
    e.designation.toLowerCase().includes(query.toLowerCase()) ||
    e.department.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelectPage = (pageKey) => {
    navigateTo(pageKey);
    setIsSearchOpen(false);
    setQuery('');
  };

  const handleSelectEmployee = (empId) => {
    navigateTo('employees', 'profile', empId);
    setIsSearchOpen(false);
    setQuery('');
  };

  return (
    <div className="pf-modal-overlay" onClick={() => setIsSearchOpen(false)}>
      <div
        className="pf-modal-content pf-modal-content-lg"
        onClick={e => e.stopPropagation()}
        style={{ marginTop: '5vh' }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1rem 1.25rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <Search size={20} style={{ color: 'var(--slate-400)' }} />
          <input
            type="text"
            placeholder="Type a command, page name, or search employees (Cmd + K)..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              fontSize: '1rem',
              background: 'transparent',
              color: 'var(--text-primary)'
            }}
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)' }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ maxHeight: '420px', overflowY: 'auto', padding: '0.75rem 1.25rem' }}>
          {query.trim() === '' && (
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--slate-400)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Quick Navigation
            </div>
          )}

          {/* Pages */}
          {filteredPages.map(p => (
            <div
              key={p.label}
              onClick={() => handleSelectPage(p.page)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 0.75rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                transition: 'background var(--transition-fast)'
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FileText size={16} style={{ color: 'var(--primary-600)' }} />
                <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{p.label}</span>
              </div>
              <ArrowRight size={14} style={{ color: 'var(--slate-400)' }} />
            </div>
          ))}

          {/* Employees */}
          {filteredEmployees.length > 0 && (
            <>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--slate-400)', textTransform: 'uppercase', marginTop: '1rem', marginBottom: '0.5rem' }}>
                Employees ({filteredEmployees.length})
              </div>
              {filteredEmployees.map(emp => (
                <div
                  key={emp.id}
                  onClick={() => handleSelectEmployee(emp.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    transition: 'background var(--transition-fast)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="pf-avatar pf-avatar-sm">
                      {emp.avatar ? <img src={emp.avatar} alt={emp.name} /> : emp.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.875rem' }}>{emp.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{emp.designation} • {emp.department}</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--slate-400)' }}>{emp.id}</span>
                </div>
              ))}
            </>
          )}

          {filteredPages.length === 0 && filteredEmployees.length === 0 && (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-secondary)' }}>
              No results found for "{query}"
            </div>
          )}
        </div>

        <div style={{
          padding: '0.6rem 1.25rem',
          backgroundColor: 'var(--bg-surface-subtle)',
          borderTop: '1px solid var(--border-color)',
          fontSize: '0.75rem',
          color: 'var(--text-secondary)',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <span>Press <strong>ESC</strong> to exit search</span>
          <span><strong>Cmd + K</strong> shortcut</span>
        </div>
      </div>
    </div>
  );
}
