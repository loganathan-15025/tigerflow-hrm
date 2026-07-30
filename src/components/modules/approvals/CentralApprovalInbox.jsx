import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Tabs } from '../../common/Tabs';
import { CheckCircle2, Clock, Calendar, DollarSign, Layers } from 'lucide-react';

export function CentralApprovalInbox() {
  const { leaveRequests, updateLeaveStatus } = useApp();
  const [activeTab, setActiveTab] = useState('leave');

  const tabs = [
    { id: 'leave', label: 'Leave Requests', icon: Calendar, badge: leaveRequests.filter(l => l.status === 'Pending').length },
    { id: 'attendance', label: 'Attendance Correction', icon: Clock, badge: 1 },
    { id: 'payroll', label: 'Salary & Revisions', icon: DollarSign, badge: 0 },
    { id: 'lifecycle', label: 'Onboarding & Exit', icon: Layers, badge: 0 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="pf-card">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Centralised Approval Centre</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Review and process cross-functional workflow requests requiring manager or HR sign-off.
        </p>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'leave' && (
        <div className="pf-card" style={{ padding: 0 }}>
          <div className="pf-table-container" style={{ border: 'none', borderRadius: 0 }}>
            <table className="pf-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Dates</th>
                  <th>Duration</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map(lr => (
                  <tr key={lr.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{lr.employeeName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{lr.department} • {lr.employeeId}</div>
                    </td>
                    <td><Badge status={lr.leaveType} /></td>
                    <td>{lr.startDate} to {lr.endDate}</td>
                    <td>{lr.days} Day(s)</td>
                    <td>{lr.reason}</td>
                    <td><Badge status={lr.status} /></td>
                    <td style={{ textAlign: 'right' }}>
                      {lr.status === 'Pending' ? (
                        <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                          <Button variant="success" size="sm" onClick={() => updateLeaveStatus(lr.id, 'Approved')}>Approve</Button>
                          <Button variant="danger" size="sm" onClick={() => updateLeaveStatus(lr.id, 'Rejected')}>Reject</Button>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--slate-400)' }}>Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="pf-card" style={{ padding: 0 }}>
          <div className="pf-table-container" style={{ border: 'none', borderRadius: 0 }}>
            <table className="pf-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Date</th>
                  <th>Requested Change</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style={{ fontWeight: 600 }}>Karthik Raj</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Engineering • NST-0103</div>
                  </td>
                  <td>2026-07-24</td>
                  <td>Clock Out: 06:15 PM</td>
                  <td>Swiped card error at security entry point</td>
                  <td><Badge status="Pending" /></td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                      <Button variant="success" size="sm" onClick={() => alert('Approved regularisation')}>Approve</Button>
                      <Button variant="danger" size="sm" onClick={() => alert('Rejected regularisation')}>Reject</Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
