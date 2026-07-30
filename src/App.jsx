import React from 'react';
import { useAuth } from './context/AuthContext';
import { useApp } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';

// Auth Module
import { LoginView } from './components/modules/auth/LoginView';

// Dashboards
import { EmployeeHome } from './components/modules/dashboard/EmployeeHome';
import { HRAdminDashboard } from './components/modules/dashboard/HRAdminDashboard';

// Employee & Org
import { EmployeeDirectory } from './components/modules/employees/EmployeeDirectory';
import { EmployeeProfile } from './components/modules/employees/EmployeeProfile';
import { OrgChart } from './components/modules/organization/OrgChart';

// Attendance & Leave
import { EmployeeAttendance } from './components/modules/attendance/EmployeeAttendance';
import { LeaveDashboard } from './components/modules/leave/LeaveDashboard';

// Payroll
import { PayrollOverview } from './components/modules/payroll/PayrollOverview';
import { PayslipCenter } from './components/modules/payroll/PayslipCenter';

// Talent & Analytics
import { ATSBoard } from './components/modules/recruitment/ATSBoard';
import { AnalyticsDashboard } from './components/modules/analytics/AnalyticsDashboard';
import { CentralApprovalInbox } from './components/modules/approvals/CentralApprovalInbox';

// Admin & Self-Service
import { RolesPermissions } from './components/modules/admin/RolesPermissions';
import { AuditLogs } from './components/modules/admin/AuditLogs';
import { SettingsView } from './components/modules/admin/SettingsView';
import { MyProfileView } from './components/modules/profile/MyProfileView';

export function App() {
  const { isAuthenticated, currentRole } = useAuth();
  const { activePage, activeSubPage } = useApp();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return currentRole === 'employee' ? <EmployeeHome /> : <HRAdminDashboard />;
      case 'my-profile':
        return <MyProfileView />;
      case 'my-attendance':
      case 'attendance':
        return <EmployeeAttendance />;
      case 'my-leave':
      case 'leave':
      case 'holidays':
        return <LeaveDashboard />;
      case 'my-payslips':
        return <PayslipCenter />;
      case 'payroll-overview':
      case 'payroll-run':
      case 'salary-structures':
        return <PayrollOverview />;
      case 'employees':
        return activeSubPage === 'profile' ? <EmployeeProfile /> : <EmployeeDirectory />;
      case 'organization':
        return <OrgChart />;
      case 'recruitment':
        return <ATSBoard />;
      case 'analytics':
      case 'reports':
        return <AnalyticsDashboard />;
      case 'approvals':
        return <CentralApprovalInbox />;
      case 'roles-permissions':
        return <RolesPermissions />;
      case 'audit-logs':
        return <AuditLogs />;
      case 'settings':
        return <SettingsView />;
      default:
        return currentRole === 'employee' ? <EmployeeHome /> : <HRAdminDashboard />;
    }
  };

  return (
    <AppShell>
      {renderContent()}
    </AppShell>
  );
}
