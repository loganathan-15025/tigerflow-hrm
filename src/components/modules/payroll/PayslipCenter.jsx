import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Modal } from '../../common/Modal';
import { MOCK_PAYSLIPS, INITIAL_COMPANY, CURRENT_USER } from '../../../data/mockData';
import { DollarSign, Download, Eye, Calendar, Printer } from 'lucide-react';

export function PayslipCenter() {
  const { addToast } = useApp();
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedPayslip, setSelectedPayslip] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleDownload = (month) => {
    addToast(`Downloading payslip PDF for ${month}`, 'success', 'PDF Generated');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Payslip Header Bar */}
      <div className="pf-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Monthly Payslip Portal</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            View and download verified digital payslips for {CURRENT_USER.name} ({CURRENT_USER.id})
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select className="pf-select" value={selectedYear} onChange={e => setSelectedYear(e.target.value)} style={{ width: 'auto' }}>
            <option value="2026">Financial Year 2026</option>
            <option value="2025">Financial Year 2025</option>
          </select>
        </div>
      </div>

      {/* Payslip List Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {MOCK_PAYSLIPS.map(ps => (
          <div key={ps.month} className="pf-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{ps.month}</div>
                <Badge status={ps.status} />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-400)', marginBottom: '0.75rem' }}>Issued on {ps.issueDate}</div>
              
              <div style={{ backgroundColor: 'var(--bg-surface-subtle)', padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.825rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Gross Earnings:</span> <strong>{ps.gross}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Deductions:</span> <strong style={{ color: 'var(--rose-600)' }}>{ps.deductions}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.35rem', fontWeight: 700 }}>
                  <span>Net Pay:</span> <strong style={{ color: 'var(--emerald-600)' }}>{ps.net}</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                icon={Eye}
                onClick={() => { setSelectedPayslip(ps); setIsPreviewOpen(true); }}
              >
                Preview
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                icon={Download}
                onClick={() => handleDownload(ps.month)}
              >
                Download
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Digital Payslip Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title={`Official Payslip Preview - ${selectedPayslip?.month || ''}`}
        size="lg"
        footer={
          <>
            <Button variant="outline" icon={Printer} onClick={() => window.print()}>Print</Button>
            <Button variant="primary" icon={Download} onClick={() => handleDownload(selectedPayslip?.month)}>Download PDF</Button>
          </>
        }
      >
        {selectedPayslip && (
          <div style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: '#ffffff', color: '#0f172a' }}>
            {/* Company Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #0f172a', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1e3a8a' }}>{INITIAL_COMPANY.name}</h2>
                <div style={{ fontSize: '0.8rem', color: '#475569' }}>{INITIAL_COMPANY.headquarters}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>TAN: {INITIAL_COMPANY.taxId} • CIN: {INITIAL_COMPANY.cin}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>PAYSLIP FOR {selectedPayslip.month.toUpperCase()}</div>
                <div style={{ fontSize: '0.8rem', color: '#475569' }}>Pay Date: {selectedPayslip.issueDate}</div>
              </div>
            </div>

            {/* Employee Summary Details */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.825rem', backgroundColor: '#f8fafc', padding: '0.85rem', borderRadius: '6px', marginBottom: '1.25rem' }}>
              <div><strong>Employee Name:</strong> {CURRENT_USER.name}</div>
              <div><strong>Employee ID:</strong> {CURRENT_USER.id}</div>
              <div><strong>Designation:</strong> {CURRENT_USER.designation}</div>
              <div><strong>Department:</strong> {CURRENT_USER.department}</div>
              <div><strong>Bank Name:</strong> {CURRENT_USER.bankDetails.bankName}</div>
              <div><strong>Account No:</strong> {CURRENT_USER.bankDetails.accountNumber}</div>
              <div><strong>PAN No:</strong> {CURRENT_USER.bankDetails.pan}</div>
              <div><strong>PF No:</strong> TN/CHN/12345/098</div>
            </div>

            {/* Salary Breakdown Table */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
              {/* Earnings Table */}
              <table className="pf-table" style={{ border: '1px solid #e2e8f0' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f1f5f9' }}><th style={{ color: '#0f172a' }}>EARNINGS</th><th style={{ textAlign: 'right', color: '#0f172a' }}>AMOUNT (₹)</th></tr>
                </thead>
                <tbody>
                  <tr><td>Basic Salary</td><td style={{ textAlign: 'right' }}>1,00,000</td></tr>
                  <tr><td>House Rent Allowance (HRA)</td><td style={{ textAlign: 'right' }}>50,000</td></tr>
                  <tr><td>Special Allowance</td><td style={{ textAlign: 'right' }}>50,000</td></tr>
                  <tr style={{ fontWeight: 700, backgroundColor: '#f8fafc' }}>
                    <td>TOTAL GROSS EARNINGS</td><td style={{ textAlign: 'right' }}>{selectedPayslip.gross}</td>
                  </tr>
                </tbody>
              </table>

              {/* Deductions Table */}
              <table className="pf-table" style={{ border: '1px solid #e2e8f0' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f1f5f9' }}><th style={{ color: '#0f172a' }}>DEDUCTIONS</th><th style={{ textAlign: 'right', color: '#0f172a' }}>AMOUNT (₹)</th></tr>
                </thead>
                <tbody>
                  <tr><td>Provident Fund (EPF)</td><td style={{ textAlign: 'right' }}>12,000</td></tr>
                  <tr><td>Professional Tax (PT)</td><td style={{ textAlign: 'right' }}>200</td></tr>
                  <tr><td>Income Tax (TDS)</td><td style={{ textAlign: 'right' }}>11,800</td></tr>
                  <tr style={{ fontWeight: 700, backgroundColor: '#f8fafc' }}>
                    <td>TOTAL DEDUCTIONS</td><td style={{ textAlign: 'right', color: '#e11d48' }}>{selectedPayslip.deductions}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Net Pay Banner */}
            <div style={{ backgroundColor: '#ecfdf5', border: '1px solid #a7f3d0', padding: '1rem', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#047857', fontWeight: 700 }}>NET PAYABLE AMOUNT</div>
                <div style={{ fontSize: '0.75rem', color: '#065f46' }}>Rupees One Lakh Seventy Six Thousand Only</div>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#047857' }}>
                {selectedPayslip.net}
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.725rem', color: '#94a3b8' }}>
              This is a computer-generated document and does not require a physical signature.
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
