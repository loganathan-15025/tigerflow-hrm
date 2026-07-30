import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Clock,
  Calendar,
  UserPlus,
  Megaphone,
  Menu,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../common/Button';

export function Header({ collapsed, onToggleMobileSidebar, onOpenNotifications }) {
  const { activePage, setIsSearchOpen, notifications, toggleCheckIn, attendanceToday, navigateTo, addToast } = useApp();
  const { currentUser, currentRole, roles, changeRole, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const pageTitles = {
    home: currentRole === 'employee' ? 'Employee Workspace' : 'HR Enterprise Dashboard',
    'my-profile': 'My Employee Profile',
    'my-attendance': 'My Daily Attendance',
    'my-leave': 'My Leave Balances & Requests',
    'my-payslips': 'My Monthly Payslips',
    employees: 'Employee Directory',
    organization: 'Organisation Hierarchy & Departments',
    documents: 'Enterprise Document Centre',
    assets: 'Asset & Hardware Inventory',
    lifecycle: 'Onboarding & Employee Lifecycle',
    attendance: 'Attendance Management & Admin',
    leave: 'Leave Management & Balances',
    holidays: 'Company Holiday Calendar',
    shifts: 'Shift Scheduling & Rosters',
    approvals: 'Centralized Approvals Inbox',
    'payroll-overview': 'Payroll Operations Overview',
    'payroll-run': 'Monthly Payroll Run Wizard',
    'salary-structures': 'Salary Component Structures',
    recruitment: 'Recruitment & Candidate ATS',
    performance: 'Performance Goals & Reviews',
    analytics: 'HR Intelligence & Analytics',
    reports: 'Reports Library',
    settings: 'System & Company Settings',
    'roles-permissions': 'Role Access & Permissions Matrix',
    'audit-logs': 'System Security Audit Logs'
  };

  const isCheckedIn = attendanceToday.status === 'Present' && !attendanceToday.checkOutTime;

  return (
    <header
      style={{
        height: 'var(--header-height)',
        backgroundColor: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        position: 'sticky',
        top: 0,
        zIndex: 800,
        boxShadow: 'var(--shadow-xs)'
      }}
    >
      {/* Left: Mobile Menu + Page Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          className="pf-btn pf-btn-ghost pf-btn-sm"
          onClick={onToggleMobileSidebar}
          style={{ display: 'none', '@media (maxWidth: 768px)': { display: 'flex' } }}
        >
          <Menu size={20} />
        </button>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {pageTitles[activePage] || 'PeopleFlow HRMS'}
          </h2>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {currentUser.name} • {currentUser.designation} ({currentUser.department})
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Global Cmd+K Search Bar Trigger */}
        <div
          onClick={() => setIsSearchOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.45rem 0.85rem',
            backgroundColor: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            color: 'var(--slate-400)',
            fontSize: '0.825rem',
            minWidth: '200px'
          }}
        >
          <Search size={15} />
          <span>Search or Cmd + K...</span>
        </div>

        {/* Attendance Clock Action Button */}
        <Button
          variant={isCheckedIn ? 'outline' : 'primary'}
          size="sm"
          icon={Clock}
          onClick={toggleCheckIn}
        >
          {isCheckedIn ? 'Clock Out' : 'Clock In'}
        </Button>

        {/* Quick Actions Dropdown */}
        <div style={{ position: 'relative' }}>
          <Button
            variant="secondary"
            size="sm"
            icon={Plus}
            onClick={() => setShowQuickActions(!showQuickActions)}
          >
            Quick Actions
          </Button>
          {showQuickActions && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '110%',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              minWidth: '210px',
              padding: '0.4rem',
              zIndex: 1000
            }}>
              <div
                onClick={() => { navigateTo('my-leave'); setShowQuickActions(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <Calendar size={15} style={{ color: 'var(--primary-600)' }} />
                <span>Apply for Leave</span>
              </div>
              <div
                onClick={() => { toggleCheckIn(); setShowQuickActions(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <Clock size={15} style={{ color: 'var(--emerald-600)' }} />
                <span>Regularise Attendance</span>
              </div>
              <div
                onClick={() => { navigateTo('employees'); setShowQuickActions(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <UserPlus size={15} style={{ color: 'var(--violet-600)' }} />
                <span>Add New Employee</span>
              </div>
              <div
                onClick={() => { navigateTo('home'); addToast('Open Announcement modal from HR Dashboard', 'info'); setShowQuickActions(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <Megaphone size={15} style={{ color: 'var(--amber-600)' }} />
                <span>Post Announcement</span>
              </div>
            </div>
          )}
        </div>

        {/* Development Role Switcher Simulation */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.35rem 0.65rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--amber-50)',
              color: 'var(--amber-700)',
              border: '1px solid rgba(217, 119, 6, 0.3)',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
              userSelect: 'none'
            }}
          >
            <ShieldCheck size={14} />
            <span>Role: {roles.find(r => r.id === currentRole)?.name}</span>
            <ChevronDown size={12} />
          </div>
          {showRoleMenu && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '110%',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              minWidth: '220px',
              padding: '0.5rem',
              zIndex: 1000
            }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--slate-400)', padding: '0.25rem 0.5rem', textTransform: 'uppercase' }}>
                Simulate View As Role:
              </div>
              {roles.map(r => (
                <div
                  key={r.id}
                  onClick={() => { changeRole(r.id); setShowRoleMenu(false); addToast(`Switched view to ${r.name} persona`, 'info', 'Role Switcher'); }}
                  style={{
                    padding: '0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    backgroundColor: currentRole === r.id ? 'var(--primary-50)' : 'transparent',
                    color: currentRole === r.id ? 'var(--primary-700)' : 'var(--text-primary)',
                    fontWeight: currentRole === r.id ? 600 : 400,
                    marginBottom: '0.15rem'
                  }}
                >
                  <div style={{ fontSize: '0.825rem' }}>{r.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{r.desc}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="pf-btn pf-btn-ghost pf-btn-sm"
          style={{ padding: '6px' }}
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Notifications Bell Button */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={onOpenNotifications}
            className="pf-btn pf-btn-ghost pf-btn-sm"
            style={{ padding: '6px', position: 'relative' }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -2,
                right: -2,
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: 'var(--rose-600)',
                color: '#ffffff',
                fontSize: '10px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* User Profile Menu */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.2rem' }}
          >
            <div className="pf-avatar pf-avatar-sm">
              <img src={currentUser.avatar} alt={currentUser.name} />
            </div>
            <ChevronDown size={14} style={{ color: 'var(--slate-400)' }} />
          </div>
          {showProfileMenu && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '110%',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              minWidth: '200px',
              padding: '0.5rem',
              zIndex: 1000
            }}>
              <div style={{ padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.25rem' }}>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.875rem' }}>{currentUser.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{currentUser.email}</div>
              </div>
              <div
                onClick={() => { navigateTo('my-profile'); setShowProfileMenu(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <User size={15} />
                <span>My Profile</span>
              </div>
              <div
                onClick={() => { navigateTo('settings'); setShowProfileMenu(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <Settings size={15} />
                <span>Settings</span>
              </div>
              <div
                onClick={() => { logout(); setShowProfileMenu(false); addToast('Signed out of mock session', 'info'); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--rose-600)', borderTop: '1px solid var(--border-color)', marginTop: '0.25rem' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--rose-50)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <LogOut size={15} />
                <span>Sign Out</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
