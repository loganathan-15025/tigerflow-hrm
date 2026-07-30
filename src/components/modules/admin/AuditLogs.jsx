import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Badge } from '../../common/Badge';
import { DataTable } from '../../common/DataTable';
import { ShieldAlert, Download } from 'lucide-react';

export function AuditLogs() {
  const { auditLogs } = useApp();

  const columns = [
    { key: 'timestamp', label: 'Timestamp / Time' },
    {
      key: 'actor',
      label: 'Actor / User',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{val}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{row.role}</div>
        </div>
      )
    },
    { key: 'action', label: 'Action Performed' },
    { key: 'module', label: 'Module' },
    { key: 'ip', label: 'IP Address' },
    {
      key: 'result',
      label: 'Result',
      render: (val) => <Badge status={val} />
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="pf-card">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>System Security Audit Logs</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Immutable audit trail logging user authentication, data mutations, payroll recalculations, and permission updates.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={auditLogs}
        searchPlaceholder="Search by actor, action, or IP address..."
      />
    </div>
  );
}
