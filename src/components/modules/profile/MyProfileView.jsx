import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { User, Mail, Phone, MapPin, Building, CreditCard, Shield, Save } from 'lucide-react';

export function MyProfileView() {
  const { currentUser } = useAuth();
  const { addToast } = useApp();

  const [phone, setPhone] = useState(currentUser.phone);
  const [maritalStatus, setMaritalStatus] = useState(currentUser.maritalStatus);
  const [emergencyContactName, setEmergencyContactName] = useState(currentUser.emergencyContact.name);
  const [emergencyContactPhone, setEmergencyContactPhone] = useState(currentUser.emergencyContact.phone);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    addToast('Your personal contact details have been updated', 'success', 'Profile Saved');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="pf-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div className="pf-avatar pf-avatar-xl">
          <img src={currentUser.avatar} alt={currentUser.name} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{currentUser.name}</h1>
          <div style={{ fontSize: '0.9rem', color: 'var(--primary-600)', fontWeight: 600 }}>{currentUser.designation}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {currentUser.department} • ID: {currentUser.id} • Manager: {currentUser.manager}
          </div>
        </div>
      </div>

      <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Editable Personal Contact */}
        <div className="pf-card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            Editable Contact & Personal Info
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="pf-form-group">
              <label className="pf-label">Mobile Phone Number</label>
              <input type="text" className="pf-input" value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
            <div className="pf-form-group">
              <label className="pf-label">Marital Status</label>
              <select className="pf-select" value={maritalStatus} onChange={e => setMaritalStatus(e.target.value)}>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
              </select>
            </div>
            <div className="pf-form-group">
              <label className="pf-label">Emergency Contact Person</label>
              <input type="text" className="pf-input" value={emergencyContactName} onChange={e => setEmergencyContactName(e.target.value)} />
            </div>
            <div className="pf-form-group">
              <label className="pf-label">Emergency Contact Phone</label>
              <input type="text" className="pf-input" value={emergencyContactPhone} onChange={e => setEmergencyContactPhone(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Read-Only Employment & Bank Details */}
        <div className="pf-card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            Read-Only Employment & Bank Account Details
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
            <div><span style={{ color: 'var(--slate-400)' }}>Work Email:</span> <strong>{currentUser.email}</strong></div>
            <div><span style={{ color: 'var(--slate-400)' }}>Date of Joining:</span> <strong>{currentUser.joiningDate}</strong></div>
            <div><span style={{ color: 'var(--slate-400)' }}>Bank Name:</span> <strong>{currentUser.bankDetails.bankName}</strong></div>
            <div><span style={{ color: 'var(--slate-400)' }}>Account Number:</span> <strong>{currentUser.bankDetails.accountNumber}</strong></div>
            <div><span style={{ color: 'var(--slate-400)' }}>IFSC Code:</span> <strong>{currentUser.bankDetails.ifsc}</strong></div>
            <div><span style={{ color: 'var(--slate-400)' }}>PAN Card:</span> <strong>{currentUser.bankDetails.pan}</strong></div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit" variant="primary" icon={Save}>Save Self-Service Updates</Button>
        </div>
      </form>
    </div>
  );
}
