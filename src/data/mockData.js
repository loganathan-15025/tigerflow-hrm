// PeopleFlow HRMS - Comprehensive Enterprise Mock Data

export const INITIAL_COMPANY = {
  name: "Northstar Technologies Pvt. Ltd.",
  tagline: "People. Work. Simplified.",
  code: "NST-IND",
  industry: "Enterprise Software & Cloud Solutions",
  website: "https://northstar.example.com",
  taxId: "AAACN1234F1Z5",
  cin: "U72200TN2018PTC123456",
  headquarters: "Chennai, Tamil Nadu, India",
  logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80"
};

export const MOCK_ROLES = [
  { id: "employee", name: "Employee", desc: "Basic self-service access for attendance, leave, payslips, and profile." },
  { id: "manager", name: "Manager", desc: "Access to team approvals, team calendar, performance reviews, and reports." },
  { id: "hr", name: "HR Manager", desc: "Full access to employee management, directory, lifecycle, ATS, and leave admin." },
  { id: "payroll", name: "Payroll Admin", desc: "Access to payroll runs, salary structures, payslips, and compensation reports." },
  { id: "admin", name: "Administrator", desc: "Unrestricted access to system settings, roles, audit logs, and integrations." }
];

export const CURRENT_USER = {
  id: "NST-0102",
  name: "Arun Kumar",
  email: "arun.kumar@northstar.example.com",
  role: "HR", // Default active role in dev role switcher
  designation: "Lead Product Designer",
  department: "Design",
  location: "Chennai",
  manager: "Priya Sharma",
  managerId: "NST-0101",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  joiningDate: "2021-04-12",
  employmentType: "Full-Time",
  status: "Active",
  phone: "+91 98765 43210",
  dob: "1992-08-15",
  gender: "Male",
  maritalStatus: "Married",
  bloodGroup: "O+",
  emergencyContact: {
    name: "Kavitha Kumar",
    relation: "Spouse",
    phone: "+91 98765 88888"
  },
  bankDetails: {
    accountName: "Arun Kumar",
    accountNumber: "987654321001",
    bankName: "HDFC Bank",
    ifsc: "HDFC0001234",
    pan: "ABCDE1234F"
  }
};

export const MOCK_EMPLOYEES = [
  {
    id: "NST-0101",
    name: "Priya Sharma",
    email: "priya.sharma@northstar.example.com",
    designation: "VP of Engineering & Product",
    department: "Engineering",
    location: "Bengaluru",
    manager: "Rajesh V. (CEO)",
    managerId: "NST-0001",
    employmentType: "Full-Time",
    joiningDate: "2019-02-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 48,00,000"
  },
  {
    id: "NST-0102",
    name: "Arun Kumar",
    email: "arun.kumar@northstar.example.com",
    designation: "Lead Product Designer",
    department: "Design",
    location: "Chennai",
    manager: "Priya Sharma",
    managerId: "NST-0101",
    employmentType: "Full-Time",
    joiningDate: "2021-04-12",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 24,00,000"
  },
  {
    id: "NST-0103",
    name: "Karthik Raj",
    email: "karthik.raj@northstar.example.com",
    designation: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Chennai",
    manager: "Priya Sharma",
    managerId: "NST-0101",
    employmentType: "Full-Time",
    joiningDate: "2022-01-10",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 21,50,000"
  },
  {
    id: "NST-0104",
    name: "Meera Nair",
    email: "meera.nair@northstar.example.com",
    designation: "Head of Human Resources",
    department: "HR",
    location: "Bengaluru",
    manager: "Rajesh V. (CEO)",
    managerId: "NST-0001",
    employmentType: "Full-Time",
    joiningDate: "2020-06-15",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 32,00,000"
  },
  {
    id: "NST-0105",
    name: "Rahul Verma",
    email: "rahul.verma@northstar.example.com",
    designation: "Payroll & Compliance Lead",
    department: "Finance",
    location: "Hyderabad",
    manager: "Meera Nair",
    managerId: "NST-0104",
    employmentType: "Full-Time",
    joiningDate: "2021-11-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 18,00,000"
  },
  {
    id: "NST-0106",
    name: "Ananya Iyer",
    email: "ananya.iyer@northstar.example.com",
    designation: "Backend Architect",
    department: "Engineering",
    location: "Hyderabad",
    manager: "Priya Sharma",
    managerId: "NST-0101",
    employmentType: "Full-Time",
    joiningDate: "2020-09-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 30,00,000"
  },
  {
    id: "NST-0107",
    name: "Suresh Sundaram",
    email: "suresh.s@northstar.example.com",
    designation: "QA Lead",
    department: "QA",
    location: "Chennai",
    manager: "Priya Sharma",
    managerId: "NST-0101",
    employmentType: "Full-Time",
    joiningDate: "2022-08-15",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 16,50,000"
  },
  {
    id: "NST-0108",
    name: "Divya Krishnan",
    email: "divya.k@northstar.example.com",
    designation: "Talent Acquisition Manager",
    department: "HR",
    location: "Pune",
    manager: "Meera Nair",
    managerId: "NST-0104",
    employmentType: "Full-Time",
    joiningDate: "2023-03-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 15,00,000"
  },
  {
    id: "NST-0109",
    name: "Vikram Sethi",
    email: "vikram.sethi@northstar.example.com",
    designation: "Product Manager",
    department: "Product",
    location: "Bengaluru",
    manager: "Priya Sharma",
    managerId: "NST-0101",
    employmentType: "Full-Time",
    joiningDate: "2022-05-18",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 26,00,000"
  },
  {
    id: "NST-0110",
    name: "Deepa Deshmukh",
    email: "deepa.d@northstar.example.com",
    designation: "DevOps Engineer",
    department: "Engineering",
    location: "Pune",
    manager: "Ananya Iyer",
    managerId: "NST-0106",
    employmentType: "Full-Time",
    joiningDate: "2023-07-10",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 19,00,000"
  },
  {
    id: "NST-0111",
    name: "Gautam Rao",
    email: "gautam.rao@northstar.example.com",
    designation: "Enterprise Account Executive",
    department: "Sales",
    location: "Bengaluru",
    manager: "Rajesh V. (CEO)",
    managerId: "NST-0001",
    employmentType: "Full-Time",
    joiningDate: "2023-01-15",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 22,00,000"
  },
  {
    id: "NST-0112",
    name: "Roshni Patel",
    email: "roshni.p@northstar.example.com",
    designation: "UI/UX Designer",
    department: "Design",
    location: "Chennai",
    manager: "Arun Kumar",
    managerId: "NST-0102",
    employmentType: "Probation",
    joiningDate: "2026-05-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    ctc: "₹ 12,00,000"
  }
];

export const MOCK_ATTENDANCE_TODAY = {
  checkInTime: "09:14 AM",
  checkOutTime: null,
  status: "Present",
  workingHours: "4 hrs 12 mins",
  expectedHours: "8 hrs 00 mins",
  shiftName: "General Shift (09:00 AM - 06:00 PM)",
  breakDuration: "45 mins"
};

export const MOCK_LEAVE_BALANCES = [
  { type: "Casual Leave (CL)", total: 12, used: 4, pending: 1, available: 7, color: "var(--primary-600)" },
  { type: "Sick Leave (SL)", total: 10, used: 2, pending: 0, available: 8, color: "var(--emerald-600)" },
  { type: "Earned Leave (EL)", total: 15, used: 5, pending: 0, available: 10, color: "var(--violet-600)" },
  { type: "Compensatory Off", total: 3, used: 1, pending: 0, available: 2, color: "var(--cyan-600)" }
];

export const MOCK_LEAVE_REQUESTS = [
  {
    id: "LR-901",
    employeeId: "NST-0103",
    employeeName: "Karthik Raj",
    department: "Engineering",
    leaveType: "Casual Leave",
    startDate: "2026-08-04",
    endDate: "2026-08-05",
    days: 2,
    reason: "Personal family event in Chennai.",
    status: "Pending",
    appliedDate: "2026-07-28",
    approver: "Priya Sharma"
  },
  {
    id: "LR-902",
    employeeId: "NST-0102",
    employeeName: "Arun Kumar",
    department: "Design",
    leaveType: "Sick Leave",
    startDate: "2026-07-15",
    endDate: "2026-07-15",
    days: 1,
    reason: "Dental appointment and rest.",
    status: "Approved",
    appliedDate: "2026-07-14",
    approver: "Priya Sharma"
  },
  {
    id: "LR-903",
    employeeId: "NST-0107",
    employeeName: "Suresh Sundaram",
    department: "QA",
    leaveType: "Earned Leave",
    startDate: "2026-08-10",
    endDate: "2026-08-14",
    days: 5,
    reason: "Annual vacation with family.",
    status: "Pending",
    appliedDate: "2026-07-29",
    approver: "Priya Sharma"
  },
  {
    id: "LR-904",
    employeeId: "NST-0112",
    employeeName: "Roshni Patel",
    department: "Design",
    leaveType: "Casual Leave",
    startDate: "2026-08-01",
    endDate: "2026-08-01",
    days: 1,
    reason: "Home relocation maintenance.",
    status: "Approved",
    appliedDate: "2026-07-25",
    approver: "Arun Kumar"
  }
];

export const MOCK_HOLIDAYS = [
  { date: "2026-08-15", name: "Independence Day", day: "Saturday", type: "National Holiday", location: "All Locations" },
  { date: "2026-09-04", name: "Ganesh Chaturthi", day: "Friday", type: "Regional Holiday", location: "Pune, Hyderabad" },
  { date: "2026-10-20", name: "Vijayadashami / Dussehra", day: "Tuesday", type: "Festival Holiday", location: "All Locations" },
  { date: "2026-11-08", name: "Diwali (Deepavali)", day: "Sunday", type: "Festival Holiday", location: "All Locations" },
  { date: "2026-12-25", name: "Christmas Day", day: "Friday", type: "Gazetted Holiday", location: "All Locations" }
];

export const MOCK_PAYROLL_RUN = {
  period: "July 2026",
  cycle: "Monthly (1st - 31st)",
  status: "Under Review", // Options: Draft, Calculated, Under Review, Approved, Locked, Paid
  totalEmployees: 12,
  grossPayroll: "₹ 24,85,000",
  totalDeductions: "₹ 3,42,000",
  netPayroll: "₹ 21,43,000",
  warningsCount: 2,
  items: [
    { employeeId: "NST-0102", name: "Arun Kumar", dept: "Design", payableDays: 31, lop: 0, gross: "₹ 2,00,000", deductions: "₹ 24,000", net: "₹ 1,76,000", status: "Verified" },
    { employeeId: "NST-0101", name: "Priya Sharma", dept: "Engineering", payableDays: 31, lop: 0, gross: "₹ 4,00,000", deductions: "₹ 48,000", net: "₹ 3,52,000", status: "Verified" },
    { employeeId: "NST-0103", name: "Karthik Raj", dept: "Engineering", payableDays: 30, lop: 1, gross: "₹ 1,79,166", deductions: "₹ 21,500", net: "₹ 1,57,666", status: "Warning (LOP Applied)" },
    { employeeId: "NST-0107", name: "Suresh Sundaram", dept: "QA", payableDays: 31, lop: 0, gross: "₹ 1,37,500", deductions: "₹ 16,500", net: "₹ 1,21,000", status: "Missing Bank Update" }
  ]
};

export const MOCK_PAYSLIPS = [
  { month: "June 2026", issueDate: "2026-06-30", gross: "₹ 2,00,000", deductions: "₹ 24,000", net: "₹ 1,76,000", status: "Paid" },
  { month: "May 2026", issueDate: "2026-05-31", gross: "₹ 2,00,000", deductions: "₹ 24,000", net: "₹ 1,76,000", status: "Paid" },
  { month: "April 2026", issueDate: "2026-04-30", gross: "₹ 2,00,000", deductions: "₹ 24,000", net: "₹ 1,76,000", status: "Paid" },
  { month: "March 2026", issueDate: "2026-03-31", gross: "₹ 2,00,000", deductions: "₹ 24,000", net: "₹ 1,76,000", status: "Paid" }
];

export const MOCK_ASSETS = [
  { id: "AST-101", name: "Apple MacBook Pro M3 Max 16\"", category: "Laptop", serial: "C02G1234MD6R", assignedTo: "Arun Kumar", assignedDate: "2024-01-15", condition: "Excellent", status: "Assigned" },
  { id: "AST-102", name: "Dell UltraSharp 27\" 4K Monitor", category: "Peripheral", serial: "CN-098765-DL", assignedTo: "Arun Kumar", assignedDate: "2024-01-15", condition: "Good", status: "Assigned" },
  { id: "AST-103", name: "Apple MacBook Air M2 13\"", category: "Laptop", serial: "C02F5555KA21", assignedTo: "Roshni Patel", assignedDate: "2026-05-02", condition: "Excellent", status: "Assigned" },
  { id: "AST-104", name: "Herman Miller Ergonomic Chair", category: "Furniture", serial: "HM-EC-9912", assignedTo: "Priya Sharma", assignedDate: "2021-03-10", condition: "Good", status: "Assigned" },
  { id: "AST-105", name: "Lenovo ThinkPad X1 Carbon", category: "Laptop", serial: "LNV-TP-4491", assignedTo: "Unassigned", assignedDate: "-", condition: "New", status: "Available" }
];

export const MOCK_DOCUMENTS = [
  { id: "DOC-01", name: "Employment Contract & Offer Letter.pdf", category: "Offer Letter", uploadDate: "2021-04-10", size: "2.4 MB", status: "Verified" },
  { id: "DOC-02", name: "PAN & Aadhaar Identity Verification.pdf", category: "Identity", uploadDate: "2021-04-12", size: "1.1 MB", status: "Verified" },
  { id: "DOC-03", name: "Form 16 Tax Certificate 2025-26.pdf", category: "Tax", uploadDate: "2026-06-01", size: "850 KB", status: "Verified" },
  { id: "DOC-04", name: "B.Tech Degree & Marksheets.pdf", category: "Education", uploadDate: "2021-04-12", size: "4.8 MB", status: "Verified" }
];

export const MOCK_ATS_JOBS = [
  { id: "JOB-01", title: "Senior React / Fullstack Engineer", department: "Engineering", location: "Chennai / Hybrid", candidatesCount: 14, status: "Active" },
  { id: "JOB-02", title: "HR Business Partner", department: "HR", location: "Bengaluru", candidatesCount: 8, status: "Active" },
  { id: "JOB-03", title: "Lead Product Manager", department: "Product", location: "Bengaluru", candidatesCount: 6, status: "Active" }
];

export const MOCK_ATS_CANDIDATES = [
  { id: "CAN-01", name: "Vikram Malhotra", role: "Senior React / Fullstack Engineer", stage: "Interview", rating: 4.8, experience: "6 yrs", currentCompany: "Zoho Corp", expectedCtc: "₹ 24 LPA" },
  { id: "CAN-02", name: "Siddhi Kulkarni", role: "Senior React / Fullstack Engineer", stage: "Screening", rating: 4.2, experience: "4 yrs", currentCompany: "TCS", expectedCtc: "₹ 18 LPA" },
  { id: "CAN-03", name: "Nitin Saxena", role: "Senior React / Fullstack Engineer", stage: "Offer", rating: 4.9, experience: "7 yrs", currentCompany: "Freshworks", expectedCtc: "₹ 28 LPA" },
  { id: "CAN-04", name: "Aarthi Rajan", role: "HR Business Partner", stage: "Applied", rating: 4.0, experience: "5 yrs", currentCompany: "Cognizant", expectedCtc: "₹ 16 LPA" }
];

export const MOCK_PERFORMANCE_GOALS = [
  { id: "G-101", title: "Redesign Employee Mobile Web Experience", department: "Design", dueDate: "2026-09-30", progress: 75, status: "On Track" },
  { id: "G-102", title: "Establish Systemic UX Component Tokens in React", department: "Design", dueDate: "2026-08-31", progress: 90, status: "On Track" },
  { id: "G-103", title: "Reduce Leave Approval SLA from 48h to 12h", department: "HR", dueDate: "2026-10-15", progress: 40, status: "Needs Attention" }
];

export const MOCK_ANNOUNCEMENTS = [
  {
    id: "ANC-01",
    title: "Annual Health Checkup & Wellness Camp 2026",
    content: "We are pleased to announce our annual free health checkup drive across all office campuses (Chennai, Bengaluru, Hyderabad, Pune) starting next Monday.",
    date: "2026-07-28",
    author: "Meera Nair (Head of HR)",
    category: "Wellness"
  },
  {
    id: "ANC-02",
    title: "Updated Hybrid Work & Flexible Hours Policy",
    content: "Starting August 1st, employees can select 2 remote days per week in alignment with their department leads.",
    date: "2026-07-20",
    author: "Priya Sharma (VP Eng)",
    category: "Policy"
  }
];

export const MOCK_AUDIT_LOGS = [
  { id: "LOG-501", timestamp: "2026-07-30 11:24 AM", actor: "Rahul Verma", role: "Payroll Admin", action: "Recalculated Payroll Run", module: "Payroll", ip: "192.168.1.42", result: "Success" },
  { id: "LOG-502", timestamp: "2026-07-30 10:15 AM", actor: "Arun Kumar", role: "HR", action: "Approved Leave Request (LR-904)", module: "Leave", ip: "192.168.1.18", result: "Success" },
  { id: "LOG-503", timestamp: "2026-07-29 04:50 PM", actor: "Meera Nair", role: "HR", action: "Updated Salary Structure (NST-0112)", module: "Compensation", ip: "192.168.1.09", result: "Success" },
  { id: "LOG-504", timestamp: "2026-07-28 09:30 AM", actor: "System Administrator", role: "Admin", action: "Modified Role Permissions (Manager)", module: "Security", ip: "10.0.0.1", result: "Success" }
];
