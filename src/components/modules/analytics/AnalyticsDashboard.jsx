import React, { useState } from 'react';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { BarChart3, TrendingUp, Download, Calendar, Users, Briefcase } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';

export function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState('YTD 2026');

  const headcountGrowth = [
    { month: 'Jan', headcount: 8, joined: 1, left: 0 },
    { month: 'Feb', headcount: 9, joined: 1, left: 0 },
    { month: 'Mar', headcount: 9, joined: 0, left: 0 },
    { month: 'Apr', headcount: 10, joined: 1, left: 0 },
    { month: 'May', headcount: 11, joined: 1, left: 0 },
    { month: 'Jun', headcount: 11, joined: 0, left: 0 },
    { month: 'Jul', headcount: 12, joined: 1, left: 0 }
  ];

  const leaveConsumption = [
    { month: 'Jan', cl: 8, sl: 4, el: 2 },
    { month: 'Feb', cl: 10, sl: 5, el: 3 },
    { month: 'Mar', cl: 12, sl: 3, el: 6 },
    { month: 'Apr', cl: 9, sl: 6, el: 4 },
    { month: 'May', cl: 14, sl: 4, el: 8 },
    { month: 'Jun', cl: 11, sl: 5, el: 5 },
    { month: 'Jul', cl: 13, sl: 6, el: 7 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Analytics Header */}
      <div className="pf-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>HR Analytics & Workforce Intelligence</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Strategic insights on headcount, attrition, leave consumption, and tenure metrics.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select className="pf-select" value={dateRange} onChange={e => setDateRange(e.target.value)} style={{ width: 'auto' }}>
            <option value="YTD 2026">Year-to-Date (2026)</option>
            <option value="Q2 2026">Q2 2026</option>
            <option value="FY 2025-26">FY 2025-26</option>
          </select>
          <Button variant="outline" size="md" icon={Download}>Export Executive Report</Button>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Annualized Attrition Rate</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--emerald-600)', marginTop: '0.2rem' }}>3.8%</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--slate-400)' }}>Industry Avg: 12.5%</div>
        </div>

        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Average Tenure</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-600)', marginTop: '0.2rem' }}>3.2 Years</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--slate-400)' }}>High Retention Rate</div>
        </div>

        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Monthly Attendance Rate</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>94.6%</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--emerald-600)' }}>+1.4% vs last month</div>
        </div>

        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Avg Time-to-Hire</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--violet-600)', marginTop: '0.2rem' }}>18 Days</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--slate-400)' }}>Target: &lt; 25 days</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        <div className="pf-card">
          <div className="pf-card-header">
            <div className="pf-card-title"><TrendingUp size={18} /> Headcount & Hires Trend</div>
          </div>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={headcountGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color-subtle)" />
                <XAxis dataKey="month" stroke="var(--slate-400)" fontSize={12} />
                <YAxis stroke="var(--slate-400)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="headcount" stroke="var(--primary-600)" fill="var(--primary-100)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="pf-card">
          <div className="pf-card-header">
            <div className="pf-card-title"><Calendar size={18} /> Monthly Leave Consumption</div>
          </div>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leaveConsumption}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color-subtle)" />
                <XAxis dataKey="month" stroke="var(--slate-400)" fontSize={12} />
                <YAxis stroke="var(--slate-400)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="cl" name="Casual Leave" fill="var(--primary-600)" />
                <Bar dataKey="sl" name="Sick Leave" fill="var(--emerald-600)" />
                <Bar dataKey="el" name="Earned Leave" fill="var(--violet-600)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
