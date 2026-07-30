import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { CheckCircle2, User, Briefcase, Building, DollarSign, CreditCard, FileText, Check } from 'lucide-react';

export function AddEmployeeWizardModal({ isOpen, onClose }) {
  const { addEmployee } = useApp();
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: 'Male',
    dob: '1995-05-20',
    designation: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'Chennai',
    employmentType: 'Full-Time',
    joiningDate: '2026-08-01',
    manager: 'Priya Sharma',
    ctc: '₹ 18,00,000',
    basicSalary: '₹ 9,00,000',
    hra: '₹ 4,50,000',
    bankName: 'HDFC Bank',
    accountNumber: '987654321099',
    ifsc: 'HDFC0001234',
    pan: 'ABCDE5678G'
  });

  const steps = [
    { num: 1, title: 'Personal', icon: User },
    { num: 2, title: 'Job Info', icon: Briefcase },
    { num: 3, title: 'Organisation', icon: Building },
    { num: 4, title: 'Compensation', icon: DollarSign },
    { num: 5, title: 'Bank Details', icon: CreditCard },
    { num: 6, title: 'Documents', icon: FileText },
    { num: 7, title: 'Review', icon: Check }
  ];

  const updateField = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleFinishSubmit = () => {
    if (!formData.name || !formData.email) {
      alert('Please fill required fields (Name and Email)');
      return;
    }
    addEmployee(formData);
    onClose();
    setCurrentStep(1);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Employee (Onboarding Wizard)"
      size="xl"
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <Button
            variant="outline"
            disabled={currentStep === 1}
            onClick={() => setCurrentStep(prev => Math.max(prev - 1, 1))}
          >
            Back
          </Button>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Button variant="ghost" onClick={onClose}>Save Draft</Button>
            {currentStep < 7 ? (
              <Button variant="primary" onClick={() => setCurrentStep(prev => Math.min(prev + 1, 7))}>
                Continue
              </Button>
            ) : (
              <Button variant="success" icon={CheckCircle2} onClick={handleFinishSubmit}>
                Confirm & Create Employee
              </Button>
            )}
          </div>
        </div>
      }
    >
      {/* Wizard Progress Bar Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '2rem',
        paddingBottom: '1rem',
        borderBottom: '1px solid var(--border-color)',
        overflowX: 'auto'
      }}>
        {steps.map(s => {
          const Icon = s.icon;
          const isDone = s.num < currentStep;
          const isCurrent = s.num === currentStep;
          return (
            <div
              key={s.num}
              onClick={() => setCurrentStep(s.num)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                cursor: 'pointer',
                opacity: isCurrent || isDone ? 1 : 0.4
              }}
            >
              <div style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                backgroundColor: isDone ? 'var(--emerald-600)' : isCurrent ? 'var(--primary-600)' : 'var(--slate-200)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                {isDone ? <Check size={14} /> : s.num}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: isCurrent ? 700 : 500, color: 'var(--text-primary)' }}>
                {s.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step Contents */}
      {currentStep === 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="pf-form-group">
            <label className="pf-label">Full Name *</label>
            <input type="text" className="pf-input" value={formData.name} onChange={e => updateField('name', e.target.value)} placeholder="e.g. Ramesh Chandra" />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Work Email *</label>
            <input type="email" className="pf-input" value={formData.email} onChange={e => updateField('email', e.target.value)} placeholder="ramesh@northstar.example.com" />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Mobile Phone</label>
            <input type="text" className="pf-input" value={formData.phone} onChange={e => updateField('phone', e.target.value)} placeholder="+91 98765 00000" />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Gender</label>
            <select className="pf-select" value={formData.gender} onChange={e => updateField('gender', e.target.value)}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Non-Binary">Non-Binary</option>
            </select>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="pf-form-group">
            <label className="pf-label">Designation Title</label>
            <input type="text" className="pf-input" value={formData.designation} onChange={e => updateField('designation', e.target.value)} />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Employment Type</label>
            <select className="pf-select" value={formData.employmentType} onChange={e => updateField('employmentType', e.target.value)}>
              <option value="Full-Time">Full-Time</option>
              <option value="Probation">Probation</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Joining Date</label>
            <input type="date" className="pf-input" value={formData.joiningDate} onChange={e => updateField('joiningDate', e.target.value)} />
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="pf-form-group">
            <label className="pf-label">Department</label>
            <select className="pf-select" value={formData.department} onChange={e => updateField('department', e.target.value)}>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Product">Product</option>
              <option value="QA">QA</option>
              <option value="Sales">Sales</option>
            </select>
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Work Location</label>
            <select className="pf-select" value={formData.location} onChange={e => updateField('location', e.target.value)}>
              <option value="Chennai">Chennai HQ</option>
              <option value="Bengaluru">Bengaluru Hub</option>
              <option value="Hyderabad">Hyderabad Campus</option>
              <option value="Pune">Pune Office</option>
            </select>
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Reporting Manager</label>
            <input type="text" className="pf-input" value={formData.manager} onChange={e => updateField('manager', e.target.value)} />
          </div>
        </div>
      )}

      {currentStep === 4 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="pf-form-group">
            <label className="pf-label">Annual CTC (INR)</label>
            <input type="text" className="pf-input" value={formData.ctc} onChange={e => updateField('ctc', e.target.value)} />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Basic Salary (Annual)</label>
            <input type="text" className="pf-input" value={formData.basicSalary} onChange={e => updateField('basicSalary', e.target.value)} />
          </div>
        </div>
      )}

      {currentStep === 5 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="pf-form-group">
            <label className="pf-label">Bank Name</label>
            <input type="text" className="pf-input" value={formData.bankName} onChange={e => updateField('bankName', e.target.value)} />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">Account Number</label>
            <input type="text" className="pf-input" value={formData.accountNumber} onChange={e => updateField('accountNumber', e.target.value)} />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">IFSC Code</label>
            <input type="text" className="pf-input" value={formData.ifsc} onChange={e => updateField('ifsc', e.target.value)} />
          </div>
          <div className="pf-form-group">
            <label className="pf-label">PAN Number</label>
            <input type="text" className="pf-input" value={formData.pan} onChange={e => updateField('pan', e.target.value)} />
          </div>
        </div>
      )}

      {currentStep === 6 && (
        <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
          <FileText size={40} style={{ color: 'var(--primary-600)', marginBottom: '0.75rem' }} />
          <h4>Upload Employee Compliance Documents</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Upload signed offer letter, passport copy, PAN/Aadhaar proof.
          </p>
          <Button variant="outline">Select Files to Attach</Button>
        </div>
      )}

      {currentStep === 7 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--bg-surface-subtle)', padding: '1.25rem', borderRadius: 'var(--radius-lg)' }}>
          <h4>Summary Review Before Creation</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
            <div><strong>Name:</strong> {formData.name || 'Not provided'}</div>
            <div><strong>Email:</strong> {formData.email || 'Not provided'}</div>
            <div><strong>Designation:</strong> {formData.designation}</div>
            <div><strong>Department:</strong> {formData.department}</div>
            <div><strong>Location:</strong> {formData.location}</div>
            <div><strong>CTC:</strong> {formData.ctc}</div>
          </div>
        </div>
      )}
    </Modal>
  );
}
