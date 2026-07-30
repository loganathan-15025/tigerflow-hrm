import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Modal } from '../../common/Modal';
import { Clock, Calendar, CheckCircle2, AlertTriangle, Plus, Check, X } from 'lucide-react';

export function EmployeeAttendance() {
  const { attendanceToday, toggleCheckIn, addToast } = useApp();
  const [isRegularizeModalOpen, setIsRegularizeModalOpen] = useState(false);
  const [regDate, setRegDate] = useState('2026-07-28');
  const [regReason, setRegReason] = useState('');
  const [regType, setRegType] = useState('Missing Punch Out');

  const isCheckedIn = attendanceToday.status === 'Present' && !attendanceToday.checkOutTime;

  // Monthly Attendance Log Table Data
  const monthlyLogs = [
    { date: '2026-07-30', day: 'Thursday', checkIn: attendanceToday.checkInTime || '09:14 AM', checkOut: attendanceToday.checkOutTime || 'In Progress', hours: '4h 12m', status: attendanceToday.status },
    { date: '2026-07-29', day: 'Wednesday', checkIn: '09:02 AM', checkOut: '06:15 PM', hours: '9h 13m', status: 'Present' },
    { date: '2026-07-28', day: 'Tuesday', checkIn: '09:45 AM', checkOut: '06:00 PM', hours: '8h 15m', status: 'Late' },
    { date: '2026-07-27', day: 'Monday', checkIn: '09:00 AM', checkOut: '06:05 PM', hours: '9h 05m', status: 'Present' },
    { date: '2026-07-24', day: 'Friday', checkIn: '--:--', checkOut: '--:--', hours: '0h 00m', status: 'Missing Punch' },
    { date: '2026-07-23', day: 'Thursday', checkIn: '09:10 AM', checkOut: '06:00 PM', hours: '8h 50m', status: 'Present' }
  ];

  const handleRegularizeSubmit = (e) => {
    e.preventDefault();
    setIsRegularizeModalOpen(false);
    addToast(`Regularization request submitted for ${regDate}`, 'success', 'Request Sent');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Attendance Top Banner */}
      <div className="pf-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Attendance & Time Tracker</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            General Shift (09:00 AM - 06:00 PM) • Grace period 15 mins
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" size="md" icon={AlertTriangle} onClick={() => setIsRegularizeModalOpen(true)}>
            Regularise Punch
          </Button>
          <Button variant={isCheckedIn ? 'secondary' : 'primary'} size="md" icon={Clock} onClick={toggleCheckIn}>
            {isCheckedIn ? 'Clock Out' : 'Clock In'}
          </Button>
        </div>
      </div>

      {/* Monthly Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Days Present</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--emerald-600)', marginTop: '0.2rem' }}>18</div>
        </div>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Late Arrivals</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--amber-600)', marginTop: '0.2rem' }}>2</div>
        </div>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Missing Punches</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--rose-600)', marginTop: '0.2rem' }}>1</div>
        </div>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Leaves Taken</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--violet-600)', marginTop: '0.2rem' }}>1</div>
        </div>
      </div>

      {/* Monthly Logs Table */}
      <div className="pf-card" style={{ padding: 0 }}>
        <div className="pf-card-header" style={{ padding: '1.25rem', margin: 0 }}>
          <div className="pf-card-title"><Calendar size={18} /> Daily Punch Log (July 2026)</div>
        </div>
        <div className="pf-table-container" style={{ border: 'none', borderRadius: 0 }}>
          <table className="pf-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Day</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Worked Duration</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {monthlyLogs.map(log => (
                <tr key={log.date}>
                  <td style={{ fontWeight: 600 }}>{log.date}</td>
                  <td>{log.day}</td>
                  <td>{log.checkIn}</td>
                  <td>{log.checkOut}</td>
                  <td>{log.hours}</td>
                  <td><Badge status={log.status} /></td>
                  <td style={{ textAlign: 'right' }}>
                    {log.status === 'Missing Punch' && (
                      <Button variant="ghost" size="sm" onClick={() => setIsRegularizeModalOpen(true)}>Regularise</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Regularize Punch Modal */}
      <Modal
        isOpen={isRegularizeModalOpen}
        onClose={() => setIsRegularizeModalOpen(false)}
        title="Attendance Regularization Request"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsRegularizeModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleRegularizeSubmit}>Submit Regularization</Button>
          </>
        }
      >
        <form onSubmit={handleRegularizeSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="pf-form-group">
            <label className="pf-label">Select Date</label>
            <input type="date" className="pf-input" value={regDate} onChange={e => setRegDate(e.target.value)} />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Correction Type</label>
            <select className="pf-select" value={regType} onChange={e => setRegType(e.target.value)}>
              <option value="Missing Punch Out">Missing Punch Out</option>
              <option value="Missing Punch In">Missing Punch In</option>
              <option value="Incorrect Timings">Incorrect Clock Timings</option>
            </select>
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Reason for Correction *</label>
            <textarea className="pf-textarea" rows={3} value={regReason} onChange={e => setRegReason(e.target.value)} placeholder="e.g. Swiped card error at security entry point..." required />
          </div>
        </form>
      </Modal>
    </div>
  );
}
