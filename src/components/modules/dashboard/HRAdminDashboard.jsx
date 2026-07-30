import React from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import {
  Users,
  UserCheck,
  UserX,
  Clock,
  Briefcase,
  AlertCircle,
  TrendingUp,
  ArrowRight,
  Plus
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export function HRAdminDashboard() {
  const { employees, leaveRequests, navigateTo, updateLeaveStatus } = useApp();

  const totalEmployees = employees.length;
  const pendingApprovals = leaveRequests.filter(lr => lr.status === 'Pending');

  // Chart Mock Datasets
  const headcountTrendData = [
    { month: 'Jan', count: 8 },
    { month: 'Feb', count: 9 },
    { month: 'Mar', count: 9 },
    { month: 'Apr', count: 10 },
    { month: 'May', count: 11 },
    { month: 'Jun', count: 11 },
    { month: 'Jul', count: 12 }
  ];

  const deptData = [
    { name: 'Engineering', value: 5, color: '#2563eb' },
    { name: 'Design', value: 2, color: '#7c3aed' },
    { name: 'HR', value: 2, color: '#059669' },
    { name: 'Finance', value: 1, color: '#d97706' },
    { name: 'Product', value: 1, color: '#0891b2' },
    { name: 'Sales', value: 1, color: '#e11d48' }
  ];

  const attendanceTrend = [
    { day: 'Mon', present: 11, leave: 1, remote: 0 },
    { day: 'Tue', present: 10, leave: 1, remote: 1 },
    { day: 'Wed', present: 12, leave: 0, remote: 0 },
    { day: 'Thu', present: 10, leave: 1, remote: 1 },
    { day: 'Fri', present: 9, leave: 2, remote: 1 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top HR Control Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>HR Command Centre</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Real-time workforce metrics, attendance, leave approvals, and talent pipeline for Northstar Technologies.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" size="sm" onClick={() => navigateTo('reports')}>Export HR Report</Button>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => navigateTo('employees')}>Add Employee</Button>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        <div className="pf-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Headcount</span>
            <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-50)', color: 'var(--primary-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>{totalEmployees}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--emerald-600)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
            <TrendingUp size={12} /> +18.2% vs last quarter
          </div>
        </div>

        <div className="pf-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Present Today</span>
            <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--emerald-50)', color: 'var(--emerald-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserCheck size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>10</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            83.3% attendance rate
          </div>
        </div>

        <div className="pf-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>On Leave Today</span>
            <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--violet-50)', color: 'var(--violet-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserX size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>1</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Karthik Raj (CL)
          </div>
        </div>

        <div className="pf-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Working Remote</span>
            <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--cyan-50)', color: 'var(--cyan-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Briefcase size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>1</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Deepa D. (Pune)
          </div>
        </div>

        <div className="pf-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Pending Approvals</span>
            <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--amber-50)', color: 'var(--amber-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertCircle size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--amber-600)' }}>{pendingApprovals.length}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Requires HR action
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Headcount Trend Chart */}
        <div className="pf-card">
          <div className="pf-card-header">
            <div className="pf-card-title">
              <TrendingUp size={18} style={{ color: 'var(--primary-600)' }} />
              Headcount Growth (2026)
            </div>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={headcountTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color-subtle)" />
                <XAxis dataKey="month" stroke="var(--slate-400)" fontSize={12} />
                <YAxis stroke="var(--slate-400)" fontSize={12} domain={[0, 15]} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="count" stroke="var(--primary-600)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution Chart */}
        <div className="pf-card">
          <div className="pf-card-header">
            <div className="pf-card-title">
              <Users size={18} style={{ color: 'var(--violet-600)' }} />
              Department Breakdown
            </div>
          </div>
          <div style={{ width: '100%', height: 220, display: 'flex', alignItems: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deptData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4}>
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', minWidth: '130px', fontSize: '0.775rem' }}>
              {deptData.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: d.color }} />
                  <span style={{ color: 'var(--text-secondary)', flex: 1 }}>{d.name}</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attendance Weekly Pattern */}
        <div className="pf-card">
          <div className="pf-card-header">
            <div className="pf-card-title">
              <Clock size={18} style={{ color: 'var(--emerald-600)' }} />
              Attendance Trend (This Week)
            </div>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color-subtle)" />
                <XAxis dataKey="day" stroke="var(--slate-400)" fontSize={12} />
                <YAxis stroke="var(--slate-400)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                <Bar dataKey="present" stackId="a" fill="var(--emerald-600)" />
                <Bar dataKey="remote" stackId="a" fill="var(--cyan-600)" />
                <Bar dataKey="leave" stackId="a" fill="var(--violet-600)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pending Approvals Table Section */}
      <div className="pf-card" style={{ padding: 0 }}>
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>Pending HR & Manager Approvals</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Review pending leave requests requiring manager sanction</p>
          </div>
          <Button variant="ghost" size="sm" icon={ArrowRight} iconPosition="right" onClick={() => navigateTo('approvals')}>
            View All Approvals
          </Button>
        </div>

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
              {pendingApprovals.map(req => (
                <tr key={req.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{req.employeeName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{req.department} • {req.employeeId}</div>
                  </td>
                  <td><Badge status={req.leaveType} /></td>
                  <td>{req.startDate} to {req.endDate}</td>
                  <td>{req.days} Day(s)</td>
                  <td style={{ maxWidth: 220, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{req.reason}</td>
                  <td><Badge status={req.status} /></td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                      <Button variant="success" size="sm" onClick={() => updateLeaveStatus(req.id, 'Approved')}>Approve</Button>
                      <Button variant="danger" size="sm" onClick={() => updateLeaveStatus(req.id, 'Rejected')}>Reject</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
