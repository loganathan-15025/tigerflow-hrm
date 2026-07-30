import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Tabs } from '../../common/Tabs';
import { Badge } from '../../common/Badge';
import { Button } from '../../common/Button';
import {
  User,
  Briefcase,
  MapPin,
  Mail,
  Phone,
  Building,
  Calendar,
  Clock,
  DollarSign,
  FileText,
  Package,
  History,
  Edit,
  MoreVertical,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

export function EmployeeProfile() {
  const { selectedEmployeeId, employees, navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  const emp = employees.find(e => e.id === selectedEmployeeId) || employees[0];

  const profileTabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'job', label: 'Job & Employment', icon: Briefcase },
    { id: 'personal', label: 'Personal Details', icon: User },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'leave', label: 'Leave History', icon: Calendar },
    { id: 'payroll', label: 'Payroll & CTC', icon: DollarSign },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'assets', label: 'Assets', icon: Package },
    { id: 'timeline', label: 'Lifecycle Timeline', icon: History }
  ];

  const timelineEvents = [
    { date: '2026-05-15', title: 'Assigned Apple MacBook Pro M3 Max 16"', type: 'Asset', actor: 'IT Asset Admin' },
    { date: '2025-04-01', title: 'Promoted to Lead Product Designer (Band E4)', type: 'Promotion', actor: 'Priya Sharma' },
    { date: '2024-04-01', title: 'Annual Compensation Revision (+15% CTC)', type: 'Salary Revision', actor: 'Rahul Verma' },
    { date: '2021-10-12', title: 'Successfully Completed 6 Months Probation', type: 'Confirmation', actor: 'Meera Nair' },
    { date: '2021-04-12', title: 'Joined Northstar Technologies Pvt. Ltd.', type: 'Onboarding', actor: 'HR Operations' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Back Button */}
      <div>
        <Button variant="ghost" size="sm" icon={ArrowLeft} onClick={() => navigateTo('employees')}>
          Back to Directory
        </Button>
      </div>

      {/* Profile Header Banner */}
      <div className="pf-card">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <div className="pf-avatar pf-avatar-xl" style={{ border: '3px solid var(--primary-100)' }}>
              <img src={emp.avatar} alt={emp.name} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{emp.name}</h1>
                <Badge status={emp.status} />
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--primary-600)', marginBottom: '0.5rem' }}>
                {emp.designation}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Building size={14} /> {emp.department} • {emp.id}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <MapPin size={14} /> {emp.location} Location
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <User size={14} /> Manager: {emp.manager}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Button variant="outline" size="sm" icon={Edit}>Edit Profile</Button>
            <Button variant="secondary" size="sm" icon={MoreVertical}>More Actions</Button>
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <Tabs tabs={profileTabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab Contents */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div className="pf-card">
            <div className="pf-card-header"><div className="pf-card-title"><User size={18} /> Contact Information</div></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div><span style={{ color: 'var(--slate-400)' }}>Work Email:</span> <strong>{emp.email}</strong></div>
              <div><span style={{ color: 'var(--slate-400)' }}>Phone Number:</span> <strong>+91 98765 43210</strong></div>
              <div><span style={{ color: 'var(--slate-400)' }}>Work Address:</span> Northstar Tech Park, OMR, Chennai</div>
            </div>
          </div>

          <div className="pf-card">
            <div className="pf-card-header"><div className="pf-card-title"><Briefcase size={18} /> Employment Details</div></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div><span style={{ color: 'var(--slate-400)' }}>Employment Type:</span> <strong>{emp.employmentType}</strong></div>
              <div><span style={{ color: 'var(--slate-400)' }}>Date of Joining:</span> <strong>{emp.joiningDate}</strong></div>
              <div><span style={{ color: 'var(--slate-400)' }}>Annual CTC:</span> <strong>{emp.ctc || '₹ 24,00,000'}</strong></div>
            </div>
          </div>

          <div className="pf-card">
            <div className="pf-card-header"><div className="pf-card-title"><Calendar size={18} /> Important Dates</div></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div><span style={{ color: 'var(--slate-400)' }}>Date of Birth:</span> <strong>15 Aug 1992</strong></div>
              <div><span style={{ color: 'var(--slate-400)' }}>Confirmation Date:</span> <strong>12 Oct 2021</strong></div>
              <div><span style={{ color: 'var(--slate-400)' }}>Tenure:</span> <strong>5 years 3 months</strong></div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'timeline' && (
        <div className="pf-card">
          <div className="pf-card-header"><div className="pf-card-title"><History size={18} /> Employee Lifecycle Timeline</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingLeft: '0.5rem', position: 'relative' }}>
            {timelineEvents.map((ev, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', backgroundColor: 'var(--primary-50)', color: 'var(--primary-600)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{ev.title}</div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)' }}>
                    {ev.date} • Logged by {ev.actor}
                  </div>
                  <Badge status={ev.type} style={{ marginTop: '0.35rem' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {(activeTab !== 'overview' && activeTab !== 'timeline') && (
        <div className="pf-card">
          <div className="pf-card-header">
            <div className="pf-card-title">{activeTab.toUpperCase()} Section</div>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Detailed breakdown for {activeTab} of {emp.name}. Displaying mock records.
          </p>
        </div>
      )}
    </div>
  );
}
