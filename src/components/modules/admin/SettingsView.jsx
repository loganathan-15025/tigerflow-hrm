import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { INITIAL_COMPANY } from '../../../data/mockData';
import { Building, Sliders, Clock, Calendar, DollarSign, Shield, Bell, Key } from 'lucide-react';

export function SettingsView() {
  const { addToast } = useApp();
  const [activeSection, setActiveSection] = useState('company');
  const [companyInfo, setCompanyInfo] = useState(INITIAL_COMPANY);

  const sections = [
    { id: 'company', label: 'Company Profile', icon: Building },
    { id: 'attendance', label: 'Attendance Rules', icon: Clock },
    { id: 'leave', label: 'Leave Policies', icon: Calendar },
    { id: 'payroll', label: 'Payroll & Tax Settings', icon: DollarSign },
    { id: 'security', label: 'Security & SSO', icon: Shield },
    { id: 'notifications', label: 'Email Notifications', icon: Bell }
  ];

  const handleSaveSettings = (e) => {
    e.preventDefault();
    addToast('Company settings updated successfully', 'success', 'Settings Saved');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="pf-card">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>System & Company Settings</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Configure enterprise workspace preferences, attendance rules, tax calculations, and integrations.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '1.5rem' }}>
        {/* Navigation Sidebar */}
        <div className="pf-card" style={{ padding: '0.75rem' }}>
          {sections.map(sec => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <div
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  backgroundColor: isActive ? 'var(--primary-50)' : 'transparent',
                  color: isActive ? 'var(--primary-700)' : 'var(--text-primary)',
                  fontWeight: isActive ? 700 : 500,
                  marginBottom: '0.25rem'
                }}
              >
                <Icon size={16} />
                <span style={{ fontSize: '0.875rem' }}>{sec.label}</span>
              </div>
            );
          })}
        </div>

        {/* Section View */}
        <div className="pf-card">
          {activeSection === 'company' && (
            <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>Company Profile & Legal Details</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="pf-form-group">
                  <label className="pf-label">Company Legal Name</label>
                  <input type="text" className="pf-input" value={companyInfo.name} onChange={e => setCompanyInfo({ ...companyInfo, name: e.target.value })} />
                </div>
                <div className="pf-form-group">
                  <label className="pf-label">Tagline</label>
                  <input type="text" className="pf-input" value={companyInfo.tagline} onChange={e => setCompanyInfo({ ...companyInfo, tagline: e.target.value })} />
                </div>
                <div className="pf-form-group">
                  <label className="pf-label">GST / Tax ID</label>
                  <input type="text" className="pf-input" value={companyInfo.taxId} onChange={e => setCompanyInfo({ ...companyInfo, taxId: e.target.value })} />
                </div>
                <div className="pf-form-group">
                  <label className="pf-label">Corporate Identity Number (CIN)</label>
                  <input type="text" className="pf-input" value={companyInfo.cin} onChange={e => setCompanyInfo({ ...companyInfo, cin: e.target.value })} />
                </div>
              </div>
              <div className="pf-form-group">
                <label className="pf-label">Headquarters Address</label>
                <input type="text" className="pf-input" value={companyInfo.headquarters} onChange={e => setCompanyInfo({ ...companyInfo, headquarters: e.target.value })} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <Button type="submit" variant="primary">Save Changes</Button>
              </div>
            </form>
          )}

          {activeSection === 'attendance' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Attendance & Shift Rules</h3>
              <div className="pf-form-group">
                <label className="pf-label">Grace Period Allowed for Late Clock-In</label>
                <select className="pf-select">
                  <option value="15">15 Minutes</option>
                  <option value="30">30 Minutes</option>
                  <option value="0">0 Minutes (Strict)</option>
                </select>
              </div>
              <div className="pf-form-group">
                <label className="pf-label">Half-Day Working Threshold</label>
                <select className="pf-select">
                  <option value="4">4 Hours Worked</option>
                  <option value="5">5 Hours Worked</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button variant="primary" onClick={handleSaveSettings}>Save Attendance Rules</Button>
              </div>
            </div>
          )}

          {activeSection !== 'company' && activeSection !== 'attendance' && (
            <div>
              <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>{sections.find(s => s.id === activeSection)?.label}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Configuration settings for {activeSection}. All controls configured for Northstar enterprise requirements.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
