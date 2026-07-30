import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { MOCK_LEAVE_BALANCES, MOCK_HOLIDAYS, MOCK_PAYSLIPS } from '../../../data/mockData';
import {
  Clock,
  Calendar,
  DollarSign,
  UserCheck,
  Megaphone,
  Gift,
  ArrowRight,
  Sun
} from 'lucide-react';

export function EmployeeHome() {
  const { currentUser } = useAuth();
  const { attendanceToday, toggleCheckIn, announcements, navigateTo } = useApp();

  const isCheckedIn = attendanceToday.status === 'Present' && !attendanceToday.checkOutTime;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner */}
      <div className="pf-card" style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        color: '#ffffff',
        padding: '1.75rem 2rem',
        borderRadius: 'var(--radius-xl)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#bfdbfe', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
              <Sun size={18} />
              <span>Good morning, {currentUser.name.split(' ')[0]}</span>
            </div>
            <h1 style={{ color: '#ffffff', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.35rem' }}>
              Welcome back to Northstar Technologies
            </h1>
            <p style={{ color: '#dbeafe', fontSize: '0.9rem' }}>
              You are assigned to the <strong>General Shift (09:00 AM - 06:00 PM)</strong> in Chennai HQ.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Button
              variant={isCheckedIn ? 'secondary' : 'primary'}
              size="lg"
              icon={Clock}
              onClick={toggleCheckIn}
              style={{ backgroundColor: isCheckedIn ? '#ffffff' : '#10b981', color: isCheckedIn ? 'var(--text-primary)' : '#ffffff', border: 'none' }}
            >
              {isCheckedIn ? 'Clock Out Now' : 'Clock In Now'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Column 8 cols, Right Column 4 cols */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Left Side: Today's Status + Leave Balances + Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Today's Attendance Widget */}
          <div className="pf-card">
            <div className="pf-card-header">
              <div className="pf-card-title">
                <Clock size={18} style={{ color: 'var(--primary-600)' }} />
                Today's Attendance Status
              </div>
              <Badge status={attendanceToday.status} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', textAlign: 'center' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Check In Time</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {attendanceToday.checkInTime || '--:--'}
                </div>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Check Out Time</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {attendanceToday.checkOutTime || (isCheckedIn ? 'In Progress' : '--:--')}
                </div>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Worked Duration</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--emerald-600)', marginTop: '0.2rem' }}>
                  {attendanceToday.workingHours}
                </div>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Expected Hours</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {attendanceToday.expectedHours}
                </div>
              </div>
            </div>
          </div>

          {/* Leave Balances Grid */}
          <div className="pf-card">
            <div className="pf-card-header">
              <div className="pf-card-title">
                <Calendar size={18} style={{ color: 'var(--violet-600)' }} />
                Leave Balances (2026)
              </div>
              <Button variant="ghost" size="sm" icon={ArrowRight} iconPosition="right" onClick={() => navigateTo('my-leave')}>
                Apply Leave
              </Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
              {MOCK_LEAVE_BALANCES.map((lb) => (
                <div
                  key={lb.type}
                  style={{
                    padding: '1rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    borderLeft: `4px solid ${lb.color}`
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    {lb.type}
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {lb.available} <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--slate-400)' }}>/ {lb.total} days</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {lb.used} used • {lb.pending} pending
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div
              onClick={() => navigateTo('my-leave')}
              className="pf-card"
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem' }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--violet-50)', color: 'var(--violet-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Apply Leave</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Request time off</div>
              </div>
            </div>

            <div
              onClick={() => navigateTo('my-attendance')}
              className="pf-card"
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem' }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--emerald-50)', color: 'var(--emerald-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Clock size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Regularise</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Fix missing punches</div>
              </div>
            </div>

            <div
              onClick={() => navigateTo('my-payslips')}
              className="pf-card"
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem' }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-50)', color: 'var(--primary-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <DollarSign size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Payslips</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>View & download</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Announcements + Holidays + Anniversaries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Announcements Feed */}
          <div className="pf-card">
            <div className="pf-card-header">
              <div className="pf-card-title">
                <Megaphone size={18} style={{ color: 'var(--amber-600)' }} />
                Company Announcements
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {announcements.map((anc) => (
                <div key={anc.id} style={{ padding: '0.85rem', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <Badge status={anc.category} />
                    <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>{anc.date}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {anc.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {anc.content}
                  </div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--slate-400)', marginTop: '0.5rem' }}>
                    Posted by {anc.author}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Holidays Card */}
          <div className="pf-card">
            <div className="pf-card-header">
              <div className="pf-card-title">
                <Calendar size={18} style={{ color: 'var(--primary-600)' }} />
                Upcoming Holidays
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigateTo('holidays')}>View All</Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {MOCK_HOLIDAYS.slice(0, 3).map(h => (
                <div key={h.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-color-subtle)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{h.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{h.day} • {h.location}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Badge status="Holiday">{h.date}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Celebrations / Work Anniversaries */}
          <div className="pf-card">
            <div className="pf-card-header">
              <div className="pf-card-title">
                <Gift size={18} style={{ color: 'var(--rose-600)' }} />
                Team Celebrations Today
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0' }}>
              <div className="pf-avatar pf-avatar-md">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" alt="Ananya" />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>Ananya Iyer</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>🎉 3rd Work Anniversary at Northstar</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
