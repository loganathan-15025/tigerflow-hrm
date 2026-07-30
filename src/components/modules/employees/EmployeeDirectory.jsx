import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { DataTable } from '../../common/DataTable';
import { Badge } from '../../common/Badge';
import { Button } from '../../common/Button';
import { UserPlus, LayoutGrid, List, Mail, Phone, MapPin, Building } from 'lucide-react';
import { AddEmployeeWizardModal } from './AddEmployeeWizardModal';

export function EmployeeDirectory() {
  const { employees, navigateTo } = useApp();
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const columns = [
    {
      key: 'name',
      label: 'Employee',
      render: (val, row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="pf-avatar pf-avatar-md">
            {row.avatar ? <img src={row.avatar} alt={val} /> : val.charAt(0)}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{val}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{row.email}</div>
          </div>
        </div>
      )
    },
    { key: 'id', label: 'Employee ID' },
    { key: 'designation', label: 'Designation' },
    { key: 'department', label: 'Department' },
    { key: 'manager', label: 'Reporting Manager' },
    { key: 'location', label: 'Location' },
    { key: 'employmentType', label: 'Type' },
    { key: 'joiningDate', label: 'Joining Date' },
    {
      key: 'status',
      label: 'Status',
      render: (val) => <Badge status={val} />
    }
  ];

  const filterOptions = [
    { key: 'department', label: 'Department', options: ['Engineering', 'Design', 'HR', 'Finance', 'Product', 'QA', 'Sales'] },
    { key: 'location', label: 'Location', options: ['Chennai', 'Bengaluru', 'Hyderabad', 'Pune'] },
    { key: 'employmentType', label: 'Type', options: ['Full-Time', 'Probation', 'Contract'] },
    { key: 'status', label: 'Status', options: ['Active', 'Inactive'] }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Directory Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Employee Directory</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Manage Northstar workforce directory ({employees.length} active team members)
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* View Mode Switcher */}
          <div style={{ display: 'inline-flex', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: 2, backgroundColor: 'var(--bg-surface)' }}>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: '0.35rem 0.65rem',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: viewMode === 'table' ? 'var(--primary-600)' : 'transparent',
                color: viewMode === 'table' ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem'
              }}
            >
              <List size={15} /> Table
            </button>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '0.35rem 0.65rem',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: viewMode === 'grid' ? 'var(--primary-600)' : 'transparent',
                color: viewMode === 'grid' ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem'
              }}
            >
              <LayoutGrid size={15} /> Grid Cards
            </button>
          </div>

          <Button
            variant="primary"
            size="md"
            icon={UserPlus}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add New Employee
          </Button>
        </div>
      </div>

      {/* Directory Table View */}
      {viewMode === 'table' ? (
        <DataTable
          columns={columns}
          data={employees}
          searchPlaceholder="Search by name, ID, title, or department..."
          filterOptions={filterOptions}
          onRowClick={(row) => navigateTo('employees', 'profile', row.id)}
          bulkActions={[
            { label: 'Export Selected Employees', onClick: (ids) => alert(`Exporting ${ids.length} selected employees...`) }
          ]}
        />
      ) : (
        /* Directory Grid Cards View */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {employees.map(emp => (
            <div
              key={emp.id}
              className="pf-card"
              onClick={() => navigateTo('employees', 'profile', emp.id)}
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}
            >
              <div style={{ position: 'absolute', top: 12, right: 12 }}>
                <Badge status={emp.status} />
              </div>
              
              <div className="pf-avatar pf-avatar-xl" style={{ marginBottom: '0.75rem', marginTop: '0.5rem' }}>
                <img src={emp.avatar} alt={emp.name} />
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
                {emp.name}
              </h3>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary-600)', marginBottom: '0.5rem' }}>
                {emp.designation}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                  <Building size={14} style={{ color: 'var(--slate-400)' }} />
                  <span>{emp.department} • {emp.id}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                  <MapPin size={14} style={{ color: 'var(--slate-400)' }} />
                  <span>{emp.location} Location</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                  <Mail size={14} style={{ color: 'var(--slate-400)' }} />
                  <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{emp.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Multi-Step Add Employee Flow Modal */}
      <AddEmployeeWizardModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
}
