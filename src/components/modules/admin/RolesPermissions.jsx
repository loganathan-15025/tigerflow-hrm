import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { MOCK_ROLES } from '../../../data/mockData';
import { Shield, Check, Lock } from 'lucide-react';

export function RolesPermissions() {
  const { addToast } = useApp();
  const [selectedRole, setSelectedRole] = useState('hr');

  const modules = [
    { id: 'employees', label: 'Employee Management', perms: ['View Directory', 'Add Employee', 'Edit Profile', 'Delete Employee'] },
    { id: 'attendance', label: 'Attendance & Clocking', perms: ['View Logs', 'Regularise Own', 'Approve Team', 'Export Admin Logs'] },
    { id: 'leave', label: 'Leave & Absences', perms: ['View Balance', 'Apply Leave', 'Manager Approve', 'Configure Leave Policy'] },
    { id: 'payroll', label: 'Payroll & Compensation', perms: ['View Payslips', 'Run Payroll Wizard', 'Manage Salary Templates', 'Export Bank Files'] },
    { id: 'settings', label: 'Administration', perms: ['View Audit Logs', 'Manage Roles', 'Modify System Settings'] }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="pf-card">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Roles & Permissions Matrix</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Configure fine-grained module permissions and access control levels across enterprise roles.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '1.5rem' }}>
        {/* Roles List */}
        <div className="pf-card" style={{ padding: '0.75rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-400)', padding: '0.5rem', textTransform: 'uppercase' }}>ROLES</div>
          {MOCK_ROLES.map(r => (
            <div
              key={r.id}
              onClick={() => setSelectedRole(r.id)}
              style={{
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                backgroundColor: selectedRole === r.id ? 'var(--primary-50)' : 'transparent',
                borderLeft: selectedRole === r.id ? '3px solid var(--primary-600)' : '3px solid transparent',
                marginBottom: '0.25rem'
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: selectedRole === r.id ? 'var(--primary-700)' : 'var(--text-primary)' }}>{r.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{r.desc}</div>
            </div>
          ))}
        </div>

        {/* Permissions Matrix */}
        <div className="pf-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Permissions for {MOCK_ROLES.find(r => r.id === selectedRole)?.name}
              </h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Select module capabilities enabled for this role</div>
            </div>
            <Button variant="primary" size="sm" onClick={() => addToast('Saved permission matrix update', 'success')}>Save Matrix</Button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {modules.map(mod => (
              <div key={mod.id} style={{ padding: '1rem', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{mod.label}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                  {mod.perms.map((p, idx) => (
                    <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem', cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked={selectedRole === 'admin' || selectedRole === 'hr'} />
                      <span>{p}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
