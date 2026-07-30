import React, { createContext, useContext, useState } from 'react';
import {
  MOCK_EMPLOYEES,
  MOCK_LEAVE_REQUESTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_AUDIT_LOGS,
  MOCK_ATTENDANCE_TODAY
} from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Navigation State
  const [activePage, setActivePage] = useState('home'); // e.g. 'home', 'employees', 'attendance', 'leave', 'payroll', 'organization', 'recruitment', 'performance', 'analytics', 'settings', etc.
  const [activeSubPage, setActiveSubPage] = useState(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  // Global Search Modal
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Toast Notification System
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = 'info', title = '') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type, title }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Attendance Clock State
  const [attendanceToday, setAttendanceToday] = useState(MOCK_ATTENDANCE_TODAY);
  const toggleCheckIn = () => {
    if (attendanceToday.status === 'Present' && !attendanceToday.checkOutTime) {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setAttendanceToday(prev => ({
        ...prev,
        checkOutTime: nowStr
      }));
      addToast('Checked out successfully at ' + nowStr, 'success', 'Attendance Clocked');
    } else {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setAttendanceToday(prev => ({
        ...prev,
        checkInTime: nowStr,
        checkOutTime: null,
        status: 'Present'
      }));
      addToast('Checked in successfully at ' + nowStr, 'success', 'Attendance Clocked');
    }
  };

  // Dynamic Data Lists
  const [employees, setEmployees] = useState(MOCK_EMPLOYEES);
  const [leaveRequests, setLeaveRequests] = useState(MOCK_LEAVE_REQUESTS);
  const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS);
  const [auditLogs, setAuditLogs] = useState(MOCK_AUDIT_LOGS);

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Leave Request Approved", desc: "Your Sick Leave request for July 15 has been approved.", time: "2 hours ago", read: false, type: "Leave" },
    { id: 2, title: "July Payslip Generated", desc: "Your payslip for July 2026 is now available for download.", time: "1 day ago", read: false, type: "Payroll" },
    { id: 3, title: "Attendance Regularization Request", desc: "Karthik Raj submitted an attendance correction request.", time: "2 days ago", read: true, type: "Attendance" },
    { id: 4, title: "Townhall Announcement", desc: "Meera Nair posted a new announcement: Health Checkup Camp.", time: "3 days ago", read: true, type: "Announcement" }
  ]);

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Data Mutators
  const addEmployee = (newEmp) => {
    const empWithId = {
      ...newEmp,
      id: `NST-0${113 + employees.length}`,
      status: 'Active',
      avatar: newEmp.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
    };
    setEmployees(prev => [empWithId, ...prev]);
    addToast(`Added employee ${newEmp.name} (${empWithId.id})`, 'success', 'Employee Created');
  };

  const addLeaveRequest = (req) => {
    const newReq = {
      ...req,
      id: `LR-${905 + leaveRequests.length}`,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };
    setLeaveRequests(prev => [newReq, ...prev]);
    addToast('Leave request submitted successfully!', 'success', 'Leave Applied');
  };

  const updateLeaveStatus = (id, newStatus) => {
    setLeaveRequests(prev => prev.map(lr => lr.id === id ? { ...lr, status: newStatus } : lr));
    addToast(`Leave request ${id} marked as ${newStatus}`, newStatus === 'Approved' ? 'success' : 'error', 'Status Updated');
  };

  const addAnnouncement = (title, content, category) => {
    const newAnc = {
      id: `ANC-0${announcements.length + 1}`,
      title,
      content,
      category,
      date: new Date().toISOString().split('T')[0],
      author: 'Arun Kumar (HR)'
    };
    setAnnouncements(prev => [newAnc, ...prev]);
    addToast('Company announcement published', 'success', 'Announcement Live');
  };

  const navigateTo = (page, subPage = null, employeeId = null) => {
    setActivePage(page);
    setActiveSubPage(subPage);
    if (employeeId) setSelectedEmployeeId(employeeId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider value={{
      activePage,
      activeSubPage,
      selectedEmployeeId,
      navigateTo,
      isSearchOpen,
      setIsSearchOpen,
      toasts,
      addToast,
      removeToast,
      attendanceToday,
      toggleCheckIn,
      employees,
      addEmployee,
      leaveRequests,
      addLeaveRequest,
      updateLeaveStatus,
      announcements,
      addAnnouncement,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      auditLogs
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
