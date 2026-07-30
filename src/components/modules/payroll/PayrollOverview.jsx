import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Drawer } from '../../common/Modal';
import { MOCK_PAYROLL_RUN, MOCK_PAYSLIPS } from '../../../data/mockData';
import { DollarSign, CheckCircle2, AlertTriangle, FileSpreadsheet, Download, Play, Eye } from 'lucide-react';

export function PayrollOverview() {
  const { addToast } = useApp();
  const [payrollStatus, setPayrollStatus] = useState(MOCK_PAYROLL_RUN.status);
  const [selectedEmpPayroll, setSelectedEmpPayroll] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const stages = ['Draft', 'Calculated', 'Under Review', 'Approved', 'Locked', 'Paid'];

  const handleNextStage = () => {
    const currentIndex = stages.indexOf(payrollStatus);
    if (currentIndex < stages.length - 1) {
      const nextStatus = stages[currentIndex + 1];
      setPayrollStatus(nextStatus);
      addToast(`Payroll status updated to: ${nextStatus}`, 'success', 'Payroll Lifecycle');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Payroll Top Header */}
      <div className="pf-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Payroll Operations Centre</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Current Cycle: <strong>{MOCK_PAYROLL_RUN.period}</strong> • 12 Active Employees
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" size="md" icon={Download}>Export Bank Disbursement CSV</Button>
          <Button variant="primary" size="md" icon={Play} onClick={handleNextStage}>
            Advance Payroll Stage
          </Button>
        </div>
      </div>

      {/* Lifecycle Progress Bar */}
      <div className="pf-card">
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-400)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          PAYROLL LIFECYCLE PROGRESSION
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
          {stages.map((stg, idx) => {
            const isCurrent = stg === payrollStatus;
            const isDone = stages.indexOf(payrollStatus) > idx;
            return (
              <div key={stg} style={{ textAlign: 'center', flex: 1, zIndex: 2 }}>
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: isDone ? 'var(--emerald-600)' : isCurrent ? 'var(--primary-600)' : 'var(--slate-200)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}>
                  {isDone ? <CheckCircle2 size={16} /> : idx + 1}
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: isCurrent ? 700 : 500, color: isCurrent ? 'var(--primary-600)' : 'var(--text-secondary)' }}>
                  {stg}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Gross Payroll</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
            {MOCK_PAYROLL_RUN.grossPayroll}
          </div>
        </div>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Deductions (PF, PT, TDS)</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--rose-600)', marginTop: '0.2rem' }}>
            {MOCK_PAYROLL_RUN.totalDeductions}
          </div>
        </div>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Net Transfer Payable</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--emerald-600)', marginTop: '0.2rem' }}>
            {MOCK_PAYROLL_RUN.netPayroll}
          </div>
        </div>
        <div className="pf-card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Validation Warnings</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--amber-600)', marginTop: '0.2rem' }}>
            {MOCK_PAYROLL_RUN.warningsCount} Alerts
          </div>
        </div>
      </div>

      {/* Employee Payroll Items Table */}
      <div className="pf-card" style={{ padding: 0 }}>
        <div className="pf-card-header" style={{ padding: '1.25rem', margin: 0 }}>
          <div className="pf-card-title">
            <FileSpreadsheet size={18} /> Employee Salary Calculation Table ({MOCK_PAYROLL_RUN.period})
          </div>
        </div>
        <div className="pf-table-container" style={{ border: 'none', borderRadius: 0 }}>
          <table className="pf-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Payable Days</th>
                <th>LOP Days</th>
                <th>Gross Pay</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Validation Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_PAYROLL_RUN.items.map(item => (
                <tr key={item.employeeId}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.employeeId}</div>
                  </td>
                  <td>{item.dept}</td>
                  <td>{item.payableDays} Days</td>
                  <td style={{ color: item.lop > 0 ? 'var(--rose-600)' : 'var(--text-secondary)', fontWeight: item.lop > 0 ? 700 : 400 }}>{item.lop} LOP</td>
                  <td>{item.gross}</td>
                  <td style={{ color: 'var(--rose-600)' }}>{item.deductions}</td>
                  <td style={{ fontWeight: 700, color: 'var(--emerald-600)' }}>{item.net}</td>
                  <td><Badge status={item.status} /></td>
                  <td style={{ textAlign: 'right' }}>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Eye}
                      onClick={() => { setSelectedEmpPayroll(item); setIsDrawerOpen(true); }}
                    >
                      Breakdown
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salary Breakdown Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={`Salary Breakdown - ${selectedEmpPayroll?.name || ''}`}
        size="md"
      >
        {selectedEmpPayroll && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ backgroundColor: 'var(--bg-surface-subtle)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>{selectedEmpPayroll.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{selectedEmpPayroll.dept} • ID: {selectedEmpPayroll.employeeId}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--emerald-700)', textTransform: 'uppercase' }}>Earnings</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span>Basic Salary:</span> <span>₹ 1,00,000</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span>House Rent Allowance (HRA):</span> <span>₹ 50,000</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span>Special Allowance:</span> <span>₹ 50,000</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 700, borderTop: '1px solid var(--border-color)', paddingTop: '0.35rem' }}>
                <span>Total Gross Earnings:</span> <span>{selectedEmpPayroll.gross}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--rose-700)', textTransform: 'uppercase' }}>Deductions</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span>Provident Fund (EPF):</span> <span>₹ 12,000</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span>Professional Tax (PT):</span> <span>₹ 200</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span>Income Tax (TDS):</span> <span>₹ 11,800</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 700, borderTop: '1px solid var(--border-color)', paddingTop: '0.35rem' }}>
                <span>Total Deductions:</span> <span style={{ color: 'var(--rose-600)' }}>{selectedEmpPayroll.deductions}</span>
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--emerald-50)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: 'var(--emerald-800)' }}>Net Salary Payable:</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--emerald-700)' }}>{selectedEmpPayroll.net}</span>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
