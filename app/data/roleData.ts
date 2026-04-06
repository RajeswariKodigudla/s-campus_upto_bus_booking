import { RoleType } from '../context/AppContext';

export type { RoleType };

export interface KPIData {
  label: string;
  value: string;
  sub: string;
  statusText?: string;
  statusColor?: 'green' | 'amber' | 'red' | 'blue' | 'orange';
  cta: string;
}

export interface FeatureItem {
  name: string;
  description: string;
  icon: string;
  tag?: 'new' | 'live' | 'alert';
}

export interface NavGroup {
  group: string;
  items: { label: string; icon: string; active?: boolean }[];
}

export interface ActivityItem {
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  time: string;
}

export interface LiveBusCard {
  busNo: string;
  route: string;
  driver: string;
  stop: string;
  occupancy: string;
  occupancyPct: number;
  status: 'running' | 'delayed' | 'breakdown' | 'off';
}

export interface RoleConfig {
  role: RoleType;
  userName: string;
  userInitials: string;
  avatarBg: string;
  pageTitle: string;
  breadcrumb: string;
  kpis: KPIData[];
  features: FeatureItem[];
  navGroups: NavGroup[];
  activities: ActivityItem[];
  liveBuses: LiveBusCard[];
  chartData: { date: string; students: number; capacity: number }[];
  routeUtil: { route: string; pct: number; color: string }[];
}

// ── Base shared data ──────────────────────────────────────────────────────────

const baseChartData = [
  { date: 'Mar 20', students: 720, capacity: 900 },
  { date: 'Mar 21', students: 810, capacity: 900 },
  { date: 'Mar 22', students: 0,   capacity: 900 },
  { date: 'Mar 23', students: 0,   capacity: 900 },
  { date: 'Mar 24', students: 780, capacity: 900 },
  { date: 'Mar 25', students: 845, capacity: 900 },
  { date: 'Mar 26', students: 830, capacity: 900 },
  { date: 'Mar 27', students: 790, capacity: 900 },
  { date: 'Mar 28', students: 860, capacity: 900 },
  { date: 'Mar 29', students: 875, capacity: 900 },
  { date: 'Mar 30', students: 0,   capacity: 900 },
  { date: 'Mar 31', students: 0,   capacity: 900 },
  { date: 'Apr 01', students: 820, capacity: 900 },
  { date: 'Apr 02', students: 847, capacity: 900 },
];

const baseLiveBuses: LiveBusCard[] = [
  { busNo: 'TN-05-AB-1234', route: 'Route 01 — North Loop',    driver: 'Rajesh Kumar',      stop: 'Stop 7 / 12', occupancy: '38 / 42', occupancyPct: 90,  status: 'running'   },
  { busNo: 'TN-05-CD-5678', route: 'Route 02 — South Ext.',    driver: 'Suresh Pillai',     stop: 'Stop 4 / 9',  occupancy: '31 / 42', occupancyPct: 74,  status: 'running'   },
  { busNo: 'TN-05-EF-9012', route: 'Route 03 — East Corridor', driver: '— Unassigned —',    stop: 'Not started', occupancy: '0 / 42',  occupancyPct: 0,   status: 'off'       },
  { busNo: 'TN-05-GH-3456', route: 'Route 04 — West Bypass',   driver: 'Mohan Das',         stop: 'Stop 9 / 14', occupancy: '42 / 42', occupancyPct: 100, status: 'delayed'   },
];

const baseRouteUtil = [
  { route: 'Route 04 — West Bypass',   pct: 100, color: '#DC2626' },
  { route: 'Route 01 — North Loop',    pct: 90,  color: '#F54E02' },
  { route: 'Route 02 — South Ext.',    pct: 74,  color: '#F54E02' },
  { route: 'Route 05 — Central',       pct: 68,  color: '#F54E02' },
  { route: 'Route 06 — Airport Rd',    pct: 55,  color: '#F54E02' },
  { route: 'Route 03 — East Corridor', pct: 0,   color: '#6A6460' },
];

const baseActivities: ActivityItem[] = [
  { type: 'warning', message: 'Route 04 overloaded — 42/42 seats taken',      time: '2 min ago'  },
  { type: 'success', message: 'Morning trip Route 01 completed',               time: '18 min ago' },
  { type: 'error',   message: 'Route 03 has no driver assigned today',         time: '1 hr ago'   },
  { type: 'info',    message: 'TN-05-GH-3456 reported 10-min delay',           time: '1.5 hr ago' },
  { type: 'success', message: '847 passes validated this morning',             time: '2 hr ago'   },
  { type: 'warning', message: 'Insurance expiry in 28 days — TN-05-EF-9012',  time: '3 hr ago'   },
];

// ── Admin nav groups ──────────────────────────────────────────────────────────

const adminNavGroups: NavGroup[] = [
  {
    group: 'MAIN',
    items: [
      { label: 'Overview',     icon: 'LayoutGrid' },
      { label: 'Live Fleet',   icon: 'Navigation', active: true },
    ],
  },
  {
    group: 'OPERATIONS',
    items: [
      { label: 'Routes',       icon: 'MapPin'      },
      { label: 'Bus Passes',   icon: 'Ticket'      },
      { label: 'Schedules',    icon: 'Clock'       },
      { label: 'Drivers',      icon: 'UserCheck'   },
      { label: 'Fleet',        icon: 'Bus'         },
      { label: 'Fuel Logs',    icon: 'Fuel'        },
    ],
  },
  {
    group: 'FINANCE',
    items: [
      { label: 'Fee Collection', icon: 'Banknote'  },
      { label: 'Reports',        icon: 'BarChart3' },
    ],
  },
  {
    group: 'SYSTEM',
    items: [
      { label: 'Alerts',       icon: 'Bell'      },
      { label: 'Settings',     icon: 'Settings'  },
    ],
  },
];

// ── Role configs ──────────────────────────────────────────────────────────────

export const ROLE_CONFIGS: Record<RoleType, RoleConfig> = {

  // ── Super Admin ────────────────────────────────────────────────────────────
  'Super Admin': {
    role: 'Super Admin',
    userName: 'Vikram Sharma',
    userInitials: 'VS',
    avatarBg: '#7C3AED',
    pageTitle: 'Transport — Super Admin',
    breadcrumb: 'Super Admin / Transport',
    kpis: [
      { label: 'Total Fleet',     value: '48 Buses',  sub: '8 drivers on duty right now',  statusText: '8 On Duty',    statusColor: 'green', cta: '' },
      { label: 'Trips Live Now',  value: '3 Running', sub: 'Morning routes in progress',   statusText: '3 Live',       statusColor: 'orange',cta: '' },
      { label: 'Boarded Today',   value: '2,847',     sub: 'Students across all routes',   statusText: '94% of Passes',statusColor: 'green', cta: '' },
      { label: 'Monthly Revenue', value: '₹48.6L',   sub: '+12% vs last month',           statusText: 'On Track',     statusColor: 'green', cta: '' },
    ],
    features: [
      { name: 'Live Fleet Monitor',      description: 'Real-time GPS for all buses',          icon: 'Navigation' },
      { name: 'Route Management',        description: 'Add, edit & deactivate routes',         icon: 'MapPin'     },
      { name: 'Bus Pass Management',     description: 'Issue, renew & suspend passes',         icon: 'Ticket'     },
      { name: 'Driver Management',       description: 'Profiles, duty & licence records',      icon: 'UserCheck'  },
      { name: 'Fleet & Vehicles',        description: 'RC, insurance, service history',        icon: 'Bus'        },
      { name: 'Fuel Log',                description: 'Per-vehicle fuel fill entries',          icon: 'Fuel'       },
      { name: 'Fee Collection',          description: 'Collect & track transport fees',         icon: 'Banknote'   },
      { name: 'Revenue Reports',         description: 'Route & college-wise fee analytics',     icon: 'BarChart3'  },
      { name: 'Maintenance Alerts',      description: 'Upcoming service & document expiry',    icon: 'Wrench'     },
      { name: 'Breakdown Reports',       description: 'Log & resolve incident records',         icon: 'AlertCircle'},
    ],
    navGroups: adminNavGroups,
    activities: [
      { type: 'info',    message: '8 of 12 drivers clocked on duty — Route 03 driver 15 min late', time: '1 hr ago'   },
      { type: 'success', message: 'Morning trips: 3 completed, 1 still in progress',                time: '45 min ago' },
      { type: 'warning', message: 'Route 04 overloaded — 42/42 seats taken',                        time: '2 min ago'  },
      { type: 'error',   message: 'Route 03 has no driver assigned — needs immediate action',        time: '1 hr ago'   },
      { type: 'success', message: 'Route 01 morning trip done — 38 students, on time',              time: '3 hr ago'   },
      { type: 'info',    message: 'Fuel fill logged: TN-05-AB-1234 — 35 L · ₹3,150',              time: '2 hr ago'   },
    ],
    liveBuses: baseLiveBuses,
    chartData: baseChartData,
    routeUtil: baseRouteUtil,
  },

  // ── College Admin ──────────────────────────────────────────────────────────
  'College Admin': {
    role: 'College Admin',
    userName: 'Pradeep Nair',
    userInitials: 'PN',
    avatarBg: '#0891B2',
    pageTitle: 'Transport Management',
    breadcrumb: 'College Admin / Transport',
    kpis: [
      { label: 'Active Buses',   value: '10 / 12',    sub: '2 off-duty today',       statusText: '10 Running',  statusColor: 'green', cta: '' },
      { label: 'Active Routes',  value: '8 / 10',     sub: '2 routes inactive',      statusText: '2 Inactive',  statusColor: 'amber', cta: '' },
      { label: 'Pass Holders',   value: '847',        sub: '94% seat capacity used', statusText: '94% Full',    statusColor: 'amber', cta: '' },
      { label: "Today's Revenue",value: '₹1,24,800', sub: '+₹8,200 new today',      statusText: 'On Track',    statusColor: 'green', cta: '' },
    ],
    features: [
      { name: 'Route Management',    description: 'Create & manage all routes',          icon: 'MapPin'      },
      { name: 'Bus Pass Issuance',   description: 'Issue & renew student passes',         icon: 'Ticket'      },
      { name: 'Schedule Management', description: 'Set departure times for trips',        icon: 'Clock'       },
      { name: 'Driver Allocation',   description: 'Assign drivers to routes',             icon: 'UserCheck'   },
      { name: 'Fleet Management',    description: 'Manage buses, RC & insurance',         icon: 'Bus'         },
      { name: 'Fee Collection',      description: 'Collect & track bus fees',             icon: 'Banknote'    },
      { name: 'Seat Availability',   description: 'Live occupancy per bus',               icon: 'Gauge'       },
      { name: 'Breakdown Alerts',    description: 'Receive & resolve breakdown reports',  icon: 'AlertCircle' },
    ],
    navGroups: adminNavGroups,
    activities: baseActivities,
    liveBuses: baseLiveBuses,
    chartData: baseChartData,
    routeUtil: baseRouteUtil,
  },

  // ── HOD ───────────────────────────────────────────────────────────────────
  'HOD': {
    role: 'HOD',
    userName: 'Dr. Meena Krishnan',
    userInitials: 'MK',
    avatarBg: '#059669',
    pageTitle: 'Department Transport',
    breadcrumb: 'HOD / Transport',
    kpis: [
      { label: 'Dept. Pass Holders',  value: '184',    sub: 'of 220 enrolled',        statusText: '84% Coverage',    statusColor: 'green', cta: '' },
      { label: 'Expiring Soon',       value: '12',     sub: 'Passes in next 30 days', statusText: 'Renew Needed',    statusColor: 'amber', cta: '' },
      { label: 'Pending Approvals',   value: '5',      sub: 'Pass requests awaiting', statusText: 'Action Needed',   statusColor: 'amber', cta: '' },
      { label: 'Routes Serving Dept', value: '6',      sub: 'Active today',           statusText: 'All Active',      statusColor: 'green', cta: '' },
    ],
    features: [
      { name: 'Student Pass Overview', description: 'All dept. students with pass status',  icon: 'Ticket'       },
      { name: 'Pass Approval Queue',   description: 'Review & approve new pass requests',   icon: 'CheckCircle2' },
      { name: 'Pass Renewal Tracker',  description: 'Track renewals close to expiry',       icon: 'RotateCcw'    },
      { name: 'Route Schedule View',   description: 'Schedules for routes serving dept.',   icon: 'Clock'        },
      { name: 'Transport Report',      description: 'Monthly transport usage summary',      icon: 'BarChart3'    },
      { name: 'Broadcast Alert',       description: 'Send transport alerts to dept.',       icon: 'Bell'         },
    ],
    navGroups: [
      { group: 'MAIN', items: [
        { label: 'Overview',       icon: 'LayoutGrid'   },
        { label: 'Transport',      icon: 'Bus', active: true },
      ]},
      { group: 'TRANSPORT', items: [
        { label: 'Pass Approvals', icon: 'Ticket'      },
        { label: 'Route Schedule', icon: 'Clock'       },
        { label: 'Alerts',         icon: 'Bell'        },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Settings',       icon: 'Settings'    },
      ]},
    ],
    activities: [
      { type: 'warning', message: '5 students have passes expiring in 7 days',     time: '1 hr ago'  },
      { type: 'info',    message: 'Pass request from Arjun Mehta (2022CS087)',      time: '2 hr ago'  },
      { type: 'success', message: 'Pass renewal approved for 12 students',          time: '3 hr ago'  },
      { type: 'info',    message: 'Route 03 schedule updated for next week',        time: '5 hr ago'  },
    ],
    liveBuses: baseLiveBuses.slice(0, 2),
    chartData: baseChartData.map(d => ({ ...d, students: Math.round(d.students * 0.21) })),
    routeUtil: baseRouteUtil.slice(0, 4),
  },

  // ── Faculty & Staff ────────────────────────────────────────────────────────
  'Faculty & Staff': {
    role: 'Faculty & Staff',
    userName: 'Anil Rajan',
    userInitials: 'AR',
    avatarBg: '#D97706',
    pageTitle: 'My Transport',
    breadcrumb: 'Faculty / Transport',
    kpis: [
      { label: 'My Pass',      value: 'ACTIVE',      sub: 'FAC-2024-0088',          statusText: 'Valid',        statusColor: 'green', cta: '' },
      { label: 'My Route',     value: 'Route 4',     sub: 'Campus ↔ East Junction', statusText: 'On Time',      statusColor: 'green', cta: '' },
      { label: 'Next Bus',     value: '07:45 AM',    sub: 'Departs in 18 minutes',  statusText: 'Approaching',  statusColor: 'amber', cta: '' },
      { label: 'Pass Expires', value: '31 Mar 2026', sub: '47 days remaining',      statusText: '47 Days Left', statusColor: 'green', cta: '' },
    ],
    features: [
      { name: 'My Pass & QR Code',   description: 'View & download your pass QR',     icon: 'QrCode'   },
      { name: 'Live Bus Tracking',   description: 'Track your route bus in real time', icon: 'Navigation'},
      { name: 'Route Schedule',      description: 'Morning & evening timings',         icon: 'Clock'    },
      { name: 'Pass Renewal',        description: 'Renew your pass before expiry',     icon: 'RotateCcw'},
      { name: 'Trip History',        description: 'Your past boarding records',        icon: 'History'  },
      { name: 'Raise Complaint',     description: 'Report a bus or driver issue',      icon: 'AlertCircle'},
    ],
    navGroups: [
      { group: 'MY TRANSPORT', items: [
        { label: 'My Pass',      icon: 'Ticket',     active: true },
        { label: 'Live Track',   icon: 'Navigation'  },
        { label: 'Schedule',     icon: 'Clock'       },
        { label: 'Complaints',   icon: 'AlertCircle' },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Notifications', icon: 'Bell'     },
        { label: 'Settings',      icon: 'Settings' },
      ]},
    ],
    activities: [
      { type: 'success', message: 'Your pass renewed successfully',            time: '2 days ago' },
      { type: 'warning', message: 'Route 04 bus delayed by 10 min today',     time: '8 hr ago'   },
      { type: 'info',    message: 'Schedule change on Apr 5 — college event', time: '1 day ago'  },
    ],
    liveBuses: [baseLiveBuses[1]],
    chartData: baseChartData.map(d => ({ ...d, students: d.students > 0 ? 1 : 0, capacity: 1 })),
    routeUtil: [baseRouteUtil[2]],
  },

  // ── Exam Cell ──────────────────────────────────────────────────────────────
  'Exam Cell': {
    role: 'Exam Cell',
    userName: 'Kavitha Sundaram',
    userInitials: 'KS',
    avatarBg: '#DC2626',
    pageTitle: 'Exam Transport',
    breadcrumb: 'Exam Cell / Transport',
    kpis: [
      { label: 'Buses Arranged',     value: '8',      sub: 'For current exam session',  statusText: 'Confirmed',    statusColor: 'green', cta: '' },
      { label: 'Students Notified',  value: '2,450',  sub: 'SMS & email sent',          statusText: 'All Notified', statusColor: 'green', cta: '' },
      { label: 'Special Routes',     value: '4',      sub: 'Created for exam week',     statusText: 'Active',       statusColor: 'green', cta: '' },
      { label: 'Unconfirmed Driver', value: '1',      sub: 'Route 03 driver pending',   statusText: 'Needs Action', statusColor: 'amber', cta: '' },
    ],
    features: [
      { name: 'Exam Day Bus Booking', description: 'Book buses for each exam session',     icon: 'Bus'          },
      { name: 'Special Route Setup',  description: 'Create exam-specific routes & times',  icon: 'MapPin'       },
      { name: 'Student Notification', description: 'Bulk notify students about transport', icon: 'Bell'         },
      { name: 'Driver Confirmation',  description: 'Confirm driver assignment per bus',    icon: 'UserCheck'    },
      { name: 'Boarding Tracker',     description: 'Track which students boarded',         icon: 'CheckCircle2' },
      { name: 'Post-Exam Report',     description: 'Summary of exam transport performance',icon: 'ClipboardList'},
    ],
    navGroups: [
      { group: 'EXAM TRANSPORT', items: [
        { label: 'Coordination',    icon: 'Bus',         active: true },
        { label: 'Special Routes',  icon: 'MapPin'       },
        { label: 'Notify Students', icon: 'Bell'         },
        { label: 'Driver Confirm',  icon: 'UserCheck'    },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Settings', icon: 'Settings' },
      ]},
    ],
    activities: [
      { type: 'success', message: 'All 8 buses confirmed for Apr 5',          time: '1 hr ago'  },
      { type: 'info',    message: '2,450 students notified via SMS & email',  time: '3 hr ago'  },
      { type: 'warning', message: 'Route 03 driver still unconfirmed',        time: '5 hr ago'  },
    ],
    liveBuses: baseLiveBuses,
    chartData: baseChartData,
    routeUtil: baseRouteUtil,
  },

  // ── Finance ────────────────────────────────────────────────────────────────
  'Finance': {
    role: 'Finance',
    userName: 'Ramesh Iyer',
    userInitials: 'RI',
    avatarBg: '#1D4ED8',
    pageTitle: 'Transport Finance',
    breadcrumb: 'Finance / Transport',
    kpis: [
      { label: 'Term Fees Collected', value: '₹8.47L',  sub: 'Current academic term',   statusText: 'On Target',    statusColor: 'green', cta: '' },
      { label: 'Pending Payments',    value: '47',       sub: '₹2,11,500 outstanding',   statusText: 'Action Needed',statusColor: 'red',   cta: '' },
      { label: 'Monthly Revenue',     value: '₹1.24L',  sub: 'April 2026',              statusText: '+8.2% Growth', statusColor: 'green', cta: '' },
      { label: 'Defaulters >60 Days', value: '12',       sub: 'Escalation needed',        statusText: 'Critical',     statusColor: 'red',   cta: '' },
    ],
    features: [
      { name: 'Fee Collection',       description: 'Record & collect transport fees',       icon: 'Banknote'    },
      { name: 'Pending Payment List', description: 'Students with outstanding bus fees',    icon: 'AlertCircle' },
      { name: 'Fee Defaulters',       description: 'Overdue fees list with escalation',     icon: 'ClipboardList'},
      { name: 'Revenue Report',       description: 'Month & route-wise fee collection',     icon: 'BarChart3'   },
      { name: 'Refund Management',    description: 'Process & track fee refunds',           icon: 'RotateCcw'   },
      { name: 'Receipt Generation',   description: 'Auto-generate digital fee receipts',    icon: 'Receipt'     },
      { name: 'Fee Structure',        description: 'Set route-wise fee slabs per term',     icon: 'Settings'    },
      { name: 'Payment Records',      description: 'All UPI, card & cash transactions',     icon: 'FileText'    },
    ],
    navGroups: adminNavGroups,
    activities: [
      { type: 'success', message: '₹14,400 collected — 12 students paid online', time: '30 min ago' },
      { type: 'warning', message: '47 students have pending bus fees',            time: '2 hr ago'   },
      { type: 'error',   message: 'Refund request from Ravi Menon — ₹1,200',    time: '4 hr ago'   },
      { type: 'info',    message: 'Fee structure updated for 2026–27',            time: '1 day ago'  },
    ],
    liveBuses: baseLiveBuses,
    chartData: baseChartData,
    routeUtil: baseRouteUtil,
  },

  // ── Placement Cell ─────────────────────────────────────────────────────────
  'Placement Cell': {
    role: 'Placement Cell',
    userName: 'Sunita Verma',
    userInitials: 'SV',
    avatarBg: '#7C3AED',
    pageTitle: 'Industry Visit Transport',
    breadcrumb: 'Placement / Transport',
    kpis: [
      { label: 'Visits This Month',      value: '6',        sub: '4 completed, 2 upcoming',  statusText: 'On Schedule',  statusColor: 'green', cta: '' },
      { label: 'Buses Booked',           value: '8',        sub: 'For placement visits',     statusText: 'Confirmed',    statusColor: 'green', cta: '' },
      { label: 'Students Transported',   value: '324',      sub: 'This term for visits',     statusText: 'On Track',     statusColor: 'green', cta: '' },
      { label: 'Upcoming This Week',     value: '2 Visits', sub: 'Apr 5 & Apr 7',            statusText: 'Planning',     statusColor: 'amber', cta: '' },
    ],
    features: [
      { name: 'Book Visit Bus',         description: 'Request bus for a company visit',       icon: 'Bus'         },
      { name: 'Trip Scheduling',        description: 'Set departure & return times',          icon: 'Clock'       },
      { name: 'Student Manifest',       description: 'Manage student list per trip',          icon: 'Users'       },
      { name: 'Vehicle Requisition',    description: 'Request from admin vehicle pool',       icon: 'ClipboardList'},
      { name: 'Visit History',          description: 'Past visit transport records',          icon: 'History'     },
      { name: 'Visit Transport Report', description: 'Cost & attendance per visit',           icon: 'BarChart3'   },
    ],
    navGroups: [
      { group: 'PLACEMENT TRANSPORT', items: [
        { label: 'Visit Bookings',   icon: 'Bus',          active: true },
        { label: 'Student Lists',    icon: 'Users'         },
        { label: 'Schedules',        icon: 'Clock'         },
        { label: 'Requisitions',     icon: 'ClipboardList' },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Notifications', icon: 'Bell'     },
        { label: 'Settings',      icon: 'Settings' },
      ]},
    ],
    activities: [
      { type: 'success', message: 'Bus booked for Infosys visit — Apr 5, 8 AM', time: '2 hr ago' },
      { type: 'info',    message: '58 students confirmed for Wipro visit',       time: '4 hr ago' },
      { type: 'warning', message: 'Return bus for TCS visit not confirmed yet',  time: '6 hr ago' },
    ],
    liveBuses: baseLiveBuses.slice(0, 2),
    chartData: baseChartData.map(d => ({ ...d, students: Math.round(d.students * 0.07), capacity: 130 })),
    routeUtil: baseRouteUtil.slice(0, 3),
  },

  // ── Librarian ──────────────────────────────────────────────────────────────
  'Librarian': {
    role: 'Librarian',
    userName: 'Padma Lakshmanan',
    userInitials: 'PL',
    avatarBg: '#0F766E',
    pageTitle: 'Bus Schedule — Library',
    breadcrumb: 'Librarian / Transport',
    kpis: [
      { label: 'Routes Near Library',  value: '3 Routes',  sub: 'Stop at Library Block',    statusText: 'All Active',  statusColor: 'green', cta: '' },
      { label: "Est. Arrivals Today",  value: '~420',      sub: 'Students by 9 AM',         statusText: 'On Time',     statusColor: 'green', cta: '' },
      { label: 'Late Bus Alert',       value: '1 Route',   sub: 'Route 03 — 10 min delay',  statusText: 'Delayed',     statusColor: 'amber', cta: '' },
      { label: 'Today',                value: 'Thu, Apr 2',sub: 'Day 112 — Working Day',    statusText: 'Working Day', statusColor: 'blue',  cta: '' },
    ],
    features: [
      { name: 'Bus Timetable',          description: 'Full schedule for all routes',          icon: 'Clock'    },
      { name: 'Routes Near Library',    description: 'Stops & routes near library block',     icon: 'MapPin'   },
      { name: 'Expected Arrivals',      description: 'Students arriving by bus today',        icon: 'Users'    },
      { name: 'Transport Alerts',       description: 'Delay & cancellation notifications',    icon: 'Bell'     },
    ],
    navGroups: [
      { group: 'LIBRARY', items: [
        { label: 'Library Dashboard', icon: 'BookOpen'            },
        { label: 'Bus Schedule',      icon: 'Bus', active: true   },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Notifications', icon: 'Bell'     },
        { label: 'Settings',      icon: 'Settings' },
      ]},
    ],
    activities: [
      { type: 'warning', message: 'Route 03 bus is 10 min late today',      time: '20 min ago' },
      { type: 'info',    message: 'No evening bus for Route 06 tomorrow',   time: '2 hr ago'   },
    ],
    liveBuses: baseLiveBuses.slice(0, 2),
    chartData: baseChartData.map(d => ({ ...d, students: Math.round(d.students * 0.45), capacity: 420 })),
    routeUtil: baseRouteUtil.slice(0, 3),
  },

  // ── Warden ─────────────────────────────────────────────────────────────────
  'Warden': {
    role: 'Warden',
    userName: 'Mrs. Lakshmi Devi',
    userInitials: 'LD',
    avatarBg: '#B45309',
    pageTitle: 'Hostel Transport',
    breadcrumb: 'Warden / Transport',
    kpis: [
      { label: 'Hostel Pass Holders', value: '312',       sub: 'of 450 hostel residents', statusText: '69% Coverage', statusColor: 'green', cta: '' },
      { label: 'Evening Pickup',      value: '180',       sub: 'Boarding at 4:30 PM',     statusText: 'Scheduled',    statusColor: 'blue',  cta: '' },
      { label: 'Night Trip',          value: '42',        sub: '8:00 PM trip confirmed',  statusText: 'Confirmed',    statusColor: 'green', cta: '' },
      { label: 'Not Boarded',         value: '3',         sub: 'Students unaccounted',    statusText: 'Check Needed', statusColor: 'red',   cta: '' },
    ],
    features: [
      { name: 'Hostel Student List',    description: 'All hostel students with bus passes',  icon: 'Users'        },
      { name: 'Evening Bus Tracker',    description: 'Who is boarding the 4:30 PM bus',      icon: 'Bus'          },
      { name: 'Night Trip Management',  description: 'Manage late-night return trips',        icon: 'Clock'        },
      { name: 'Absent Student Alerts',  description: 'Flag students who missed the bus',      icon: 'AlertCircle'  },
      { name: 'Pass Status by Block',   description: 'Pass status sorted by hostel block',    icon: 'Ticket'       },
      { name: 'Monthly Report',         description: 'Boarding & attendance summary',         icon: 'ClipboardList'},
    ],
    navGroups: [
      { group: 'HOSTEL', items: [
        { label: 'Hostel Overview',  icon: 'Home'               },
        { label: 'Student Transport',icon: 'Bus', active: true  },
      ]},
      { group: 'TRANSPORT', items: [
        { label: 'Evening Pickup', icon: 'Clock'       },
        { label: 'Night Trips',    icon: 'Moon'        },
        { label: 'Absent Alerts',  icon: 'AlertCircle' },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Notifications', icon: 'Bell'     },
        { label: 'Settings',      icon: 'Settings' },
      ]},
    ],
    activities: [
      { type: 'error',   message: '3 students have not boarded the evening bus', time: '10 min ago' },
      { type: 'success', message: 'Night trip confirmed — 42 students booked',   time: '1 hr ago'   },
      { type: 'warning', message: '15 Block-C students without bus passes',       time: '3 hr ago'   },
    ],
    liveBuses: baseLiveBuses,
    chartData: baseChartData.map(d => ({ ...d, students: Math.round(d.students * 0.37), capacity: 330 })),
    routeUtil: baseRouteUtil,
  },

  // ── Driver ─────────────────────────────────────────────────────────────────
  'Driver': {
    role: 'Driver',
    userName: 'Rajesh Kumar',
    userInitials: 'RK',
    avatarBg: '#F54E02',
    pageTitle: "Driver Portal",
    breadcrumb: 'Driver / Transport',
    kpis: [
      { label: 'Students Today',  value: '80',       sub: 'Across 2 completed trips',   statusText: '38 + 42',    statusColor: 'green', cta: '' },
      { label: 'Onboard Now',     value: '42',       sub: 'Stop 7 / 12 — current trip', statusText: 'Live',       statusColor: 'green', cta: '' },
      { label: 'On-Time Score',   value: '94%',      sub: 'This week average',           statusText: 'Excellent',  statusColor: 'green', cta: '' },
      { label: 'Trip Distance',   value: '48.2 km',  sub: 'Distance driven today',       statusText: 'On Track',   statusColor: 'blue',  cta: '' },
    ],
    features: [
      { name: 'Trip Schedule',        description: 'Morning, evening & night timings',    icon: 'Clock'       },
      { name: 'Route & Stops',        description: 'My route with all stop details',      icon: 'MapPin'      },
      { name: 'Passenger List',       description: 'All students & QR scan check-in',     icon: 'QrCode'      },
      { name: 'Fuel Log Entry',       description: 'Record fuel fill-up with amount',     icon: 'Fuel'        },
      { name: 'Start / End Trip',     description: 'Mark trip started or completed',      icon: 'CheckCircle2'},
      { name: 'Report Breakdown',     description: 'Alert admin about vehicle issues',    icon: 'AlertCircle' },
    ],
    navGroups: [
      { group: 'MY TRIPS', items: [
        { label: 'Dashboard',    icon: 'LayoutGrid', active: true },
        { label: 'My Route',     icon: 'MapPin'      },
        { label: 'Passengers',   icon: 'Users'       },
        { label: 'Fuel Log',     icon: 'Fuel'        },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Report Issue', icon: 'AlertCircle' },
        { label: 'Settings',     icon: 'Settings'    },
      ]},
    ],
    activities: [
      { type: 'success', message: 'Morning trip completed — 38 students', time: '3 hr ago'   },
      { type: 'info',    message: 'Evening trip started at 4:02 PM',      time: '30 min ago' },
      { type: 'warning', message: 'Traffic on NH48 — rerouting',          time: '15 min ago' },
    ],
    liveBuses: [baseLiveBuses[0]],
    chartData: baseChartData.map(d => ({ ...d, students: d.students > 0 ? 38 : 0, capacity: 42 })),
    routeUtil: [{ route: 'Route 01 — North Loop', pct: 90, color: '#F54E02' }],
  },

  // ── Student ────────────────────────────────────────────────────────────────
  'Student': {
    role: 'Student',
    userName: 'Arjun Mehta',
    userInitials: 'AM',
    avatarBg: '#0891B2',
    pageTitle: 'My Bus Pass',
    breadcrumb: 'Student / Transport',
    kpis: [
      { label: 'My Pass',       value: 'ACTIVE',      sub: 'BUS-2024-STU-4451 · QR Ready',  statusText: 'QR Active',   statusColor: 'green', cta: '' },
      { label: 'Boarded Today', value: '06:55 AM',    sub: 'Stop 3 — Vadapalani Junction',   statusText: 'On Bus ✓',    statusColor: 'green', cta: '' },
      { label: 'Bus at Stop',   value: '7 of 12',     sub: 'Anna Nagar Water Tank',          statusText: 'Moving',      statusColor: 'orange',cta: '' },
      { label: 'ETA Campus',    value: '08:15 AM',    sub: '~20 min away · Rajesh Kumar',    statusText: 'On Time',     statusColor: 'green', cta: '' },
    ],
    features: [
      { name: 'My Pass & QR',       description: 'Show QR for driver to scan at stop',   icon: 'QrCode'    },
      { name: 'Live Bus Tracking',  description: 'See driver\'s current stop live',       icon: 'Navigation'},
      { name: 'Book One-Time Trip', description: 'Book a single day trip on any route',  icon: 'Ticket'    },
      { name: 'Route Schedule',     description: 'All stops & timings for your route',   icon: 'Clock'     },
      { name: 'Pass Renewal',       description: 'Renew your pass before it expires',    icon: 'RotateCcw' },
      { name: 'Trip History',       description: 'QR-verified boarding records',         icon: 'History'   },
      { name: 'Raise Complaint',    description: 'Report a bus or driver issue',         icon: 'AlertCircle'},
    ],
    navGroups: [
      { group: 'MY TRANSPORT', items: [
        { label: 'My Pass',      icon: 'Ticket',     active: true },
        { label: 'Live Track',   icon: 'Navigation'  },
        { label: 'Book Trip',    icon: 'Bus'         },
        { label: 'Schedule',     icon: 'Clock'       },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Notifications', icon: 'Bell'        },
        { label: 'Complaints',    icon: 'AlertCircle' },
      ]},
    ],
    activities: [
      { type: 'success', message: 'QR scanned — boarded Route 3 at Stop 3, 06:55 AM',         time: '1.5 hr ago' },
      { type: 'info',    message: 'Your bus is now at Stop 7 — Anna Nagar Water Tank',         time: '12 min ago' },
      { type: 'warning', message: 'Minor delay near NH48 — allow 10 min extra today',          time: '8 min ago'  },
      { type: 'info',    message: 'Evening bus departs your stop at 04:30 PM today',           time: '2 hr ago'   },
    ],
    liveBuses: [baseLiveBuses[2]],
    chartData: baseChartData.map(d => ({ ...d, students: d.students > 0 ? 1 : 0, capacity: 1 })),
    routeUtil: [baseRouteUtil[1]],
  },

  // ── Parent ─────────────────────────────────────────────────────────────────
  'Parent': {
    role: 'Parent',
    userName: 'Suresh Mehta',
    userInitials: 'SM',
    avatarBg: '#059669',
    pageTitle: "Ward's Transport",
    breadcrumb: 'Parent / Transport',
    kpis: [
      { label: 'Ward Boarded',   value: 'Boarded ✓',  sub: 'Priya · Stop 3, 06:55 AM',    statusText: 'On Bus',     statusColor: 'green',  cta: '' },
      { label: 'Bus at Stop',    value: '7 / 12',      sub: 'Anna Nagar Water Tank',        statusText: 'Moving',     statusColor: 'orange', cta: '' },
      { label: 'ETA Campus',     value: '08:15 AM',    sub: 'Est. arrival · ~20 min',       statusText: 'On Time',    statusColor: 'green',  cta: '' },
      { label: 'Driver',         value: 'Rajesh K.',   sub: 'Route 03 · TN-05-AB-1234',     statusText: 'On Duty',    statusColor: 'green',  cta: '' },
    ],
    features: [
      { name: 'Live Bus Tracking',   description: 'See driver\'s stop-by-stop position', icon: 'Navigation' },
      { name: "Ward's Pass Status",  description: 'View pass, QR & expiry date',         icon: 'Ticket'     },
      { name: 'Boarding Alerts',     description: 'Notified when ward boards & drops',   icon: 'Bell'       },
      { name: 'Trip History',        description: 'All boarding records for your ward',  icon: 'History'    },
      { name: 'Pass Renewal',        description: 'Renew & pay for the monthly pass',    icon: 'RotateCcw'  },
      { name: 'Emergency Contact',   description: 'Call driver or transport office',     icon: 'AlertCircle'},
    ],
    navGroups: [
      { group: 'MY WARD', items: [
        { label: "Ward's Pass",  icon: 'Ticket',     active: true },
        { label: 'Live Track',   icon: 'Navigation'  },
        { label: 'Trip History', icon: 'History'     },
        { label: 'Payments',     icon: 'Banknote'    },
      ]},
      { group: 'SYSTEM', items: [
        { label: 'Alerts',   icon: 'Bell'     },
        { label: 'Settings', icon: 'Settings' },
      ]},
    ],
    activities: [
      { type: 'success', message: 'Priya boarded Route 3 at Stop 3 — 06:55 AM (QR verified)', time: '1.5 hr ago' },
      { type: 'info',    message: 'Bus now at Stop 7 — Anna Nagar · ETA campus: 08:15 AM',    time: '12 min ago' },
      { type: 'success', message: 'Priya dropped safely at home stop yesterday at 05:42 PM',  time: '1 day ago'  },
      { type: 'info',    message: 'April pass renewed — ₹1,200 confirmed',                    time: '3 days ago' },
    ],
    liveBuses: [baseLiveBuses[2]],
    chartData: baseChartData.map(d => ({ ...d, students: d.students > 0 ? 1 : 0, capacity: 1 })),
    routeUtil: [baseRouteUtil[1]],
  },
};

export const ALL_ROLES: RoleType[] = [
  'Super Admin', 'College Admin', 'HOD', 'Faculty & Staff',
  'Exam Cell', 'Finance', 'Placement Cell', 'Librarian',
  'Warden', 'Driver', 'Student', 'Parent',
];