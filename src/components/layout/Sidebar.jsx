import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  Users,
  Clock,
  DollarSign,
  Briefcase,
  BarChart3,
  Shield,
  ChevronDown,
  ChevronRight,
  UserCheck,
  Building,
  FileText,
  Package,
  Calendar,
  Layers,
  Award,
  FileSpreadsheet,
  Settings,
  ShieldAlert,
  ChevronLeft,
  Sparkles
} from 'lucide-react';

export function Sidebar({ collapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
  const { activePage, navigateTo } = useApp();
  const { currentRole } = useAuth();
  const [expandedGroups, setExpandedGroups] = useState({
    people: true,
    time: true,
    payroll: false,
    talent: false,
    insights: false,
    admin: false
  });

  const toggleGroup = (groupKey) => {
    setExpandedGroups(prev => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  const navGroups = [
    {
      id: 'main',
      items: [
        { id: 'home', label: 'Home Dashboard', icon: Home, roles: ['employee', 'manager', 'hr', 'payroll', 'admin'] }
      ]
    },
    {
      id: 'workspace',
      title: 'My Workspace',
      items: [
        { id: 'my-profile', label: 'My Profile', icon: UserCheck, roles: ['employee', 'manager', 'hr', 'payroll', 'admin'] },
        { id: 'my-attendance', label: 'My Attendance', icon: Clock, roles: ['employee', 'manager', 'hr', 'payroll', 'admin'] },
        { id: 'my-leave', label: 'My Leave', icon: Calendar, roles: ['employee', 'manager', 'hr', 'payroll', 'admin'] },
        { id: 'my-payslips', label: 'My Payslips', icon: DollarSign, roles: ['employee', 'manager', 'hr', 'payroll', 'admin'] }
      ]
    },
    {
      id: 'people',
      title: 'People',
      icon: Users,
      roles: ['hr', 'admin', 'manager'],
      items: [
        { id: 'employees', label: 'Employees Directory', icon: Users },
        { id: 'organization', label: 'Organisation & Chart', icon: Building },
        { id: 'documents', label: 'Documents Centre', icon: FileText },
        { id: 'assets', label: 'Asset Management', icon: Package },
        { id: 'lifecycle', label: 'Onboarding & Exit', icon: Layers }
      ]
    },
    {
      id: 'time',
      title: 'Time & Attendance',
      icon: Clock,
      roles: ['hr', 'admin', 'manager'],
      items: [
        { id: 'attendance', label: 'Attendance Admin', icon: Clock },
        { id: 'leave', label: 'Leave Management', icon: Calendar },
        { id: 'holidays', label: 'Holidays', icon: Calendar },
        { id: 'shifts', label: 'Shifts & Rosters', icon: Layers },
        { id: 'approvals', label: 'Approval Inbox', icon: UserCheck }
      ]
    },
    {
      id: 'payroll',
      title: 'Payroll',
      icon: DollarSign,
      roles: ['payroll', 'admin', 'hr'],
      items: [
        { id: 'payroll-overview', label: 'Payroll Overview', icon: DollarSign },
        { id: 'payroll-run', label: 'Payroll Run Wizard', icon: FileSpreadsheet },
        { id: 'salary-structures', label: 'Salary Structures', icon: Layers }
      ]
    },
    {
      id: 'talent',
      title: 'Talent & HR',
      icon: Briefcase,
      roles: ['hr', 'admin', 'manager'],
      items: [
        { id: 'recruitment', label: 'Recruitment (ATS)', icon: Briefcase },
        { id: 'performance', label: 'Performance Goals', icon: Award }
      ]
    },
    {
      id: 'insights',
      title: 'Insights',
      icon: BarChart3,
      roles: ['hr', 'payroll', 'admin', 'manager'],
      items: [
        { id: 'analytics', label: 'HR Analytics', icon: BarChart3 },
        { id: 'reports', label: 'Reports Library', icon: FileSpreadsheet }
      ]
    },
    {
      id: 'admin',
      title: 'Administration',
      icon: Shield,
      roles: ['admin', 'hr'],
      items: [
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'roles-permissions', label: 'Roles & Permissions', icon: Shield },
        { id: 'audit-logs', label: 'Audit Logs', icon: ShieldAlert }
      ]
    }
  ];

  return (
    <aside
      className={`pf-sidebar ${collapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}
      style={{
        width: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        backgroundColor: 'var(--bg-sidebar)',
        color: 'var(--text-sidebar)',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 900,
        display: 'flex',
        flexDirection: 'column',
        transition: 'width var(--transition-normal)',
        borderRight: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      {/* Brand Logo Header */}
      <div style={{
        height: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        padding: collapsed ? '0' : '0 1.25rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        {!collapsed ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }} onClick={() => navigateTo('home')}>
            <div style={{
              width: 34,
              height: 34,
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '1.1rem'
            }}>
              <Sparkles size={20} />
            </div>
            <div>
              <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em', fontFamily: 'var(--font-family-heading)' }}>
                PEOPLEFLOW
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                People. Work. Simplified.
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              cursor: 'pointer'
            }}
            onClick={onToggleCollapse}
          >
            <Sparkles size={22} />
          </div>
        )}

        {!collapsed && (
          <button
            onClick={onToggleCollapse}
            style={{ background: 'transparent', border: 'none', color: 'var(--slate-400)', cursor: 'pointer', padding: 4 }}
          >
            <ChevronLeft size={20} />
          </button>
        )}
      </div>

      {/* Navigation Links Scroll Container */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0.75rem' }}>
        {navGroups.map(group => {
          // Check role permissions
          if (group.roles && !group.roles.includes(currentRole)) return null;

          if (group.id === 'main' || group.id === 'workspace') {
            return (
              <div key={group.id} style={{ marginBottom: '1.25rem' }}>
                {!collapsed && group.title && (
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase', padding: '0 0.5rem 0.4rem' }}>
                    {group.title}
                  </div>
                )}
                {group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => { navigateTo(item.id); if (isMobileOpen) onCloseMobile(); }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.6rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        color: isActive ? 'var(--text-sidebar-active)' : 'var(--text-sidebar)',
                        backgroundColor: isActive ? 'var(--bg-sidebar-active)' : 'transparent',
                        fontWeight: isActive ? 600 : 400,
                        marginBottom: '0.2rem',
                        transition: 'all var(--transition-fast)'
                      }}
                      onMouseEnter={e => !isActive && (e.currentTarget.style.backgroundColor = 'var(--bg-sidebar-hover)')}
                      onMouseLeave={e => !isActive && (e.currentTarget.style.backgroundColor = 'transparent')}
                      title={collapsed ? item.label : ''}
                    >
                      <Icon size={18} style={{ flexShrink: 0 }} />
                      {!collapsed && <span style={{ fontSize: '0.875rem' }}>{item.label}</span>}
                    </div>
                  );
                })}
              </div>
            );
          }

          // Expandable Groups
          const isGroupExpanded = expandedGroups[group.id];
          const hasActiveChild = group.items.some(i => i.id === activePage);

          return (
            <div key={group.id} style={{ marginBottom: '0.75rem' }}>
              {!collapsed ? (
                <>
                  <div
                    onClick={() => toggleGroup(group.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem 0.75rem',
                      cursor: 'pointer',
                      color: hasActiveChild ? '#ffffff' : 'var(--slate-400)',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {group.icon && <group.icon size={15} />}
                      <span>{group.title}</span>
                    </div>
                    {isGroupExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </div>

                  {isGroupExpanded && (
                    <div style={{ paddingLeft: '0.5rem', marginTop: '0.2rem' }}>
                      {group.items.map(item => {
                        const Icon = item.icon;
                        const isActive = activePage === item.id;
                        return (
                          <div
                            key={item.id}
                            onClick={() => { navigateTo(item.id); if (isMobileOpen) onCloseMobile(); }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.75rem',
                              padding: '0.55rem 0.75rem',
                              borderRadius: 'var(--radius-md)',
                              cursor: 'pointer',
                              color: isActive ? 'var(--text-sidebar-active)' : 'var(--text-sidebar)',
                              backgroundColor: isActive ? 'var(--bg-sidebar-active)' : 'transparent',
                              fontWeight: isActive ? 600 : 400,
                              marginBottom: '0.15rem',
                              fontSize: '0.85rem'
                            }}
                            onMouseEnter={e => !isActive && (e.currentTarget.style.backgroundColor = 'var(--bg-sidebar-hover)')}
                            onMouseLeave={e => !isActive && (e.currentTarget.style.backgroundColor = 'transparent')}
                          >
                            <Icon size={16} style={{ flexShrink: 0 }} />
                            <span>{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.65rem',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        color: isActive ? 'var(--text-sidebar-active)' : 'var(--text-sidebar)',
                        backgroundColor: isActive ? 'var(--bg-sidebar-active)' : 'transparent',
                        marginBottom: '0.3rem'
                      }}
                      title={item.label}
                    >
                      <Icon size={20} />
                    </div>
                  );
                })
              )}
            </div>
          );
        })}
      </div>

      {/* Sidebar Footer User Info */}
      {!collapsed && (
        <div style={{
          padding: '1rem 1.25rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <div className="pf-avatar pf-avatar-sm">AK</div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ color: '#ffffff', fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              Northstar Technologies
            </div>
            <div style={{ color: 'var(--slate-400)', fontSize: '0.75rem' }}>
              HRMS v2.4 Enterprise
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
