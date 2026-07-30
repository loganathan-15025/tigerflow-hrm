import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Tabs } from '../../common/Tabs';
import { Modal } from '../../common/Modal';
import { MOCK_LEAVE_BALANCES, MOCK_HOLIDAYS } from '../../../data/mockData';
import { Calendar, Plus, CheckCircle2, Clock, Users, Shield, ArrowRight } from 'lucide-react';

export function LeaveDashboard() {
  const { leaveRequests, addLeaveRequest, updateLeaveStatus } = useApp();
  const [activeTab, setActiveTab] = useState('requests');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  // Apply Form State
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [startDate, setStartDate] = useState('2026-08-04');
  const [endDate, setEndDate] = useState('2026-08-05');
  const [isHalfDay, setIsHalfDay] = useState(false);
  const [reason, setReason] = useState('');

  const leaveTabs = [
    { id: 'requests', label: 'My Leave History', icon: Calendar },
    { id: 'approvals', label: 'Manager Approval Inbox', icon: CheckCircle2, badge: leaveRequests.filter(l => l.status === 'Pending').length },
    { id: 'team-calendar', label: 'Team Availability Calendar', icon: Users },
    { id: 'holidays', label: 'Company Holidays (2026)', icon: Clock }
  ];

  const handleApplyLeaveSubmit = (e) => {
    e.preventDefault();
    addLeaveRequest({
      employeeId: 'NST-0102',
      employeeName: 'Arun Kumar',
      department: 'Design',
      leaveType,
      startDate,
      endDate,
      days: isHalfDay ? 0.5 : 2,
      reason,
      approver: 'Priya Sharma'
    });
    setIsApplyModalOpen(false);
    setReason('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Leave Management Header */}
      <div className="pf-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Leave & Absence Hub</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Track leave balances, apply for time off, view team availability calendars.
          </p>
        </div>

        <Button variant="primary" size="md" icon={Plus} onClick={() => setIsApplyModalOpen(true)}>
          Apply for Leave
        </Button>
      </div>

      {/* Leave Balances Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        {MOCK_LEAVE_BALANCES.map(lb => (
          <div key={lb.type} className="pf-card" style={{ borderLeft: `4px solid ${lb.color}` }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{lb.type}</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
              {lb.available} <span style={{ fontSize: '0.8rem', color: 'var(--slate-400)', fontWeight: 400 }}>/ {lb.total} days</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {lb.used} used • {lb.pending} pending
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs tabs={leaveTabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: My Leave Requests History */}
      {activeTab === 'requests' && (
        <div className="pf-card" style={{ padding: 0 }}>
          <div className="pf-table-container" style={{ border: 'none', borderRadius: 0 }}>
            <table className="pf-table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Leave Type</th>
                  <th>Dates</th>
                  <th>Duration</th>
                  <th>Reason</th>
                  <th>Applied On</th>
                  <th>Approver</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map(lr => (
                  <tr key={lr.id}>
                    <td style={{ fontWeight: 600 }}>{lr.id}</td>
                    <td><Badge status={lr.leaveType} /></td>
                    <td>{lr.startDate} to {lr.endDate}</td>
                    <td>{lr.days} Day(s)</td>
                    <td style={{ maxWidth: 220, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lr.reason}</td>
                    <td>{lr.appliedDate}</td>
                    <td>{lr.approver}</td>
                    <td><Badge status={lr.status} /></td>
                    <td style={{ textAlign: 'right' }}>
                      {lr.status === 'Pending' && (
                        <Button variant="outline" size="sm" onClick={() => updateLeaveStatus(lr.id, 'Cancelled')}>
                          Cancel
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Manager Approval Inbox */}
      {activeTab === 'approvals' && (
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
                  <th style={{ textAlign: 'right' }}>Approve / Reject</th>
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

      {/* Tab 3: Team Calendar */}
      {activeTab === 'team-calendar' && (
        <div className="pf-card">
          <div className="pf-card-header">
            <div className="pf-card-title"><Users size={18} /> Team Absence Calendar (August 2026)</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', textAlign: 'center', fontWeight: 600, fontSize: '0.8rem', color: 'var(--slate-400)', marginBottom: '0.5rem' }}>
            <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
            {Array.from({ length: 31 }).map((_, i) => {
              const dayNum = i + 1;
              const hasLeave = dayNum === 4 || dayNum === 5 || dayNum === 15;
              return (
                <div
                  key={dayNum}
                  style={{
                    height: 70,
                    padding: '0.4rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: hasLeave ? 'var(--violet-50)' : 'var(--bg-surface)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem'
                  }}
                >
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{dayNum}</span>
                  {dayNum === 4 && <Badge status="Leave">Karthik Raj (CL)</Badge>}
                  {dayNum === 5 && <Badge status="Leave">Karthik Raj (CL)</Badge>}
                  {dayNum === 15 && <Badge status="Holiday">Independence Day</Badge>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Holidays */}
      {activeTab === 'holidays' && (
        <div className="pf-card" style={{ padding: 0 }}>
          <div className="pf-table-container" style={{ border: 'none', borderRadius: 0 }}>
            <table className="pf-table">
              <thead>
                <tr>
                  <th>Holiday Name</th>
                  <th>Date</th>
                  <th>Day</th>
                  <th>Type</th>
                  <th>Applicable Locations</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_HOLIDAYS.map(h => (
                  <tr key={h.name}>
                    <td style={{ fontWeight: 600 }}>{h.name}</td>
                    <td>{h.date}</td>
                    <td>{h.day}</td>
                    <td><Badge status="Holiday">{h.type}</Badge></td>
                    <td>{h.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Apply Leave Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title="Apply for Time Off / Leave"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsApplyModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleApplyLeaveSubmit}>Submit Leave Application</Button>
          </>
        }
      >
        <form onSubmit={handleApplyLeaveSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="pf-form-group">
            <label className="pf-label">Select Leave Type</label>
            <select className="pf-select" value={leaveType} onChange={e => setLeaveType(e.target.value)}>
              <option value="Casual Leave">Casual Leave (CL) - Available: 7</option>
              <option value="Sick Leave">Sick Leave (SL) - Available: 8</option>
              <option value="Earned Leave">Earned Leave (EL) - Available: 10</option>
              <option value="Compensatory Off">Compensatory Off - Available: 2</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="pf-form-group">
              <label className="pf-label">From Date</label>
              <input type="date" className="pf-input" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>
            <div className="pf-form-group">
              <label className="pf-label">To Date</label>
              <input type="date" className="pf-input" value={endDate} onChange={e => setEndDate(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" id="halfday" checked={isHalfDay} onChange={e => setIsHalfDay(e.target.checked)} />
            <label htmlFor="halfday" style={{ fontSize: '0.85rem', cursor: 'pointer' }}>Apply as Half Day Leave</label>
          </div>

          <div className="pf-form-group">
            <label className="pf-label">Reason for Absence *</label>
            <textarea className="pf-textarea" rows={3} value={reason} onChange={e => setReason(e.target.value)} placeholder="Provide detailed reason..." required />
          </div>
        </form>
      </Modal>
    </div>
  );
}
