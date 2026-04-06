// Re-export Driver theme — exact same tokens for visual consistency
export { drvTheme as adminTheme, DRIVER_ANIM as ADMIN_ANIM } from '../driver/driverData';
export type { DrvT as AdminT } from '../driver/driverData';

export type AdminSection =
  | 'overview' | 'bookings' | 'passes' | 'routes'
  | 'fleet' | 'drivers' | 'pricing' | 'reports' | 'complaints' | 'activity';

// ── Booking Requests ──────────────────────────────────────────────────────────
export interface BookingRequest {
  id: string; refNo: string; studentName: string; studentId: string;
  studentDept: string; parentName: string; parentPhone: string;
  route: string; routeName: string; stop: string;
  passType: 'Monthly' | 'One-Time'; amount: string; amountNum: number;
  paymentStatus: 'Paid' | 'Pending'; paymentMethod: string;
  submittedDate: string; submittedAgo: string;
  status: 'pending' | 'approved' | 'rejected' | 'paymentPending';
  initials: string; color: string;
}

export const BOOKING_REQUESTS: BookingRequest[] = [
  { id:'1', refNo:'BKG-2026-04-0042', studentName:'Priya Sharma',   studentId:'2022CS045', studentDept:'B.Tech CSE · Year 3',   parentName:'Rajesh Sharma',  parentPhone:'+91-98765-43210', route:'Route 03', routeName:'North Campus Loop', stop:'Stop 4 — Vadapalani',      passType:'Monthly',  amount:'₹1,439.60', amountNum:1439.60, paymentStatus:'Paid',    paymentMethod:'UPI',    submittedDate:'2 Apr 2026', submittedAgo:'2h ago',  status:'pending',        initials:'PS', color:'#F54E02' },
  { id:'2', refNo:'BKG-2026-04-0041', studentName:'Rahul Kumar',    studentId:'2022ME022', studentDept:'B.Tech Mech · Year 3',  parentName:'Vijay Kumar',    parentPhone:'+91-98123-45678', route:'Route 01', routeName:'North Campus Loop', stop:'Stop 7 — Anna Nagar',     passType:'Monthly',  amount:'₹1,239.60', amountNum:1239.60, paymentStatus:'Paid',    paymentMethod:'Card',   submittedDate:'2 Apr 2026', submittedAgo:'3h ago',  status:'pending',        initials:'RK', color:'#F54E02' },
  { id:'3', refNo:'BKG-2026-04-0040', studentName:'Aisha Mohammed', studentId:'2023CS112', studentDept:'B.Tech CSE · Year 2',   parentName:'Farhan Mohammed',parentPhone:'+91-90876-54321', route:'Route 02', routeName:'South Extension',   stop:'Stop 3 — Porur',          passType:'One-Time', amount:'₹41.30',    amountNum:41.30,   paymentStatus:'Paid',    paymentMethod:'UPI',    submittedDate:'2 Apr 2026', submittedAgo:'4h ago',  status:'pending',        initials:'AM', color:'#F54E02' },
  { id:'4', refNo:'BKG-2026-04-0039', studentName:'Suresh Kumar',   studentId:'2022IT034', studentDept:'B.Tech IT · Year 3',    parentName:'Mohan Kumar',    parentPhone:'+91-99001-23456', route:'Route 03', routeName:'North Campus Loop', stop:'Stop 8 — Koyambedu',      passType:'Monthly',  amount:'₹1,439.60', amountNum:1439.60, paymentStatus:'Pending', paymentMethod:'College',submittedDate:'1 Apr 2026', submittedAgo:'1d ago',  status:'paymentPending', initials:'SK', color:'#F54E02' },
  { id:'5', refNo:'BKG-2026-04-0038', studentName:'Meena Murali',   studentId:'2023EE018', studentDept:'B.Tech EEE · Year 2',   parentName:'Murali K',       parentPhone:'+91-88765-43210', route:'Route 04', routeName:'West Bypass',       stop:'Stop 5 — Guindy',         passType:'Monthly',  amount:'₹1,639.60', amountNum:1639.60, paymentStatus:'Paid',    paymentMethod:'UPI',    submittedDate:'1 Apr 2026', submittedAgo:'1d ago',  status:'approved',       initials:'MM', color:'#F54E02' },
  { id:'6', refNo:'BKG-2026-04-0037', studentName:'Arjun Krishnan', studentId:'2022CS087', studentDept:'B.Tech CSE · Year 3',   parentName:'Krishnan S',     parentPhone:'+91-77654-32100', route:'Route 02', routeName:'South Extension',   stop:'Stop 6 — Tambaram',       passType:'Monthly',  amount:'₹1,039.60', amountNum:1039.60, paymentStatus:'Paid',    paymentMethod:'Card',   submittedDate:'31 Mar 2026',submittedAgo:'3d ago',  status:'rejected',       initials:'AK', color:'#F54E02' },
  { id:'7', refNo:'BKG-2026-04-0036', studentName:'Lakshmi Menon',  studentId:'2024CS023', studentDept:'B.Tech CSE · Year 1',   parentName:'Menon R',        parentPhone:'+91-66543-21098', route:'Route 01', routeName:'North Campus Loop', stop:'Stop 2 — Ashok Nagar',    passType:'Monthly',  amount:'₹1,239.60', amountNum:1239.60, paymentStatus:'Paid',    paymentMethod:'UPI',    submittedDate:'31 Mar 2026',submittedAgo:'3d ago',  status:'pending',        initials:'LM', color:'#F54E02' },
  { id:'8', refNo:'BKG-2026-04-0035', studentName:'Vivek Rajan',    studentId:'2023ME055', studentDept:'B.Tech Mech · Year 2',  parentName:'Rajan T',        parentPhone:'+91-55432-10987', route:'Route 05', routeName:'Central Loop',      stop:'Stop 4 — Porur',          passType:'One-Time', amount:'₹52.90',    amountNum:52.90,   paymentStatus:'Paid',    paymentMethod:'UPI',    submittedDate:'30 Mar 2026',submittedAgo:'5d ago',  status:'pending',        initials:'VR', color:'#F54E02' },
];

// ── Passes ────────────────────────────────────────────────────────────────────
export interface BusPass {
  id: string; passId: string; studentName: string; studentRoll: string;
  route: string; routeName: string; stop: string; passType: 'Monthly' | 'One-Time';
  validTill: string; daysRemaining: number; amount: string; payStatus: 'Paid' | 'Pending';
  status: 'active' | 'expiring' | 'expired' | 'suspended'; initials: string; color: string;
}

export const PASSES: BusPass[] = [
  { id:'1', passId:'BUS-2024-0245', studentName:'Priya Sharma',   studentRoll:'2022CS045', route:'Route 03', routeName:'North Campus Loop', stop:'Stop 4',    passType:'Monthly',  validTill:'30 Apr 2026', daysRemaining:26,  amount:'₹1,200.00', payStatus:'Paid',    status:'active',   initials:'PS', color:'#F54E02' },
  { id:'2', passId:'BUS-2024-0246', studentName:'Rahul Kumar',    studentRoll:'2022ME022', route:'Route 01', routeName:'North Campus Loop', stop:'Stop 7',    passType:'Monthly',  validTill:'30 Apr 2026', daysRemaining:26,  amount:'₹1,000.00', payStatus:'Paid',    status:'active',   initials:'RK', color:'#F54E02' },
  { id:'3', passId:'BUS-2024-0247', studentName:'Aisha Mohammed', studentRoll:'2023CS112', route:'Route 02', routeName:'South Extension',   stop:'Stop 3',    passType:'Monthly',  validTill:'12 Apr 2026', daysRemaining:8,   amount:'₹900.00',  payStatus:'Paid',    status:'expiring', initials:'AM', color:'#F54E02' },
  { id:'4', passId:'BUS-2024-0248', studentName:'Suresh Kumar',   studentRoll:'2022IT034', route:'Route 03', routeName:'North Campus Loop', stop:'Stop 8',    passType:'Monthly',  validTill:'31 Mar 2026', daysRemaining:-4,  amount:'₹1,200.00', payStatus:'Pending', status:'expired',  initials:'SK', color:'#F54E02' },
  { id:'5', passId:'BUS-2024-0249', studentName:'Meena Murali',   studentRoll:'2023EE018', route:'Route 04', routeName:'West Bypass',       stop:'Stop 5',    passType:'Monthly',  validTill:'30 Apr 2026', daysRemaining:26,  amount:'₹1,400.00', payStatus:'Paid',    status:'active',   initials:'MM', color:'#F54E02' },
  { id:'6', passId:'BUS-2024-0250', studentName:'Arjun Krishnan', studentRoll:'2022CS087', route:'Route 02', routeName:'South Extension',   stop:'Stop 6',    passType:'Monthly',  validTill:'10 Apr 2026', daysRemaining:6,   amount:'₹900.00',  payStatus:'Paid',    status:'expiring', initials:'AK', color:'#F54E02' },
  { id:'7', passId:'BUS-2024-0251', studentName:'Lakshmi Menon',  studentRoll:'2024CS023', route:'Route 01', routeName:'North Campus Loop', stop:'Stop 2',    passType:'Monthly',  validTill:'28 Feb 2026', daysRemaining:-35, amount:'₹1,000.00', payStatus:'Paid',    status:'expired',  initials:'LM', color:'#F54E02' },
  { id:'8', passId:'BUS-2024-0252', studentName:'Vivek Rajan',    studentRoll:'2023ME055', route:'Route 05', routeName:'Central Loop',      stop:'Stop 4',    passType:'One-Time', validTill:'04 Apr 2026', daysRemaining:0,   amount:'₹45.00',   payStatus:'Paid',    status:'suspended',initials:'VR', color:'#F54E02' },
];

// ── Routes ────────────────────────────────────────────────────────────────────
export interface Route {
  id: string; num: string; name: string; stops: number; distance: string;
  busNo: string; driver: string; monthlyFee: string; capacity: string;
  todayBoarding: number; status: 'active' | 'noDriver' | 'overloaded' | 'breakdown' | 'suspended' | 'noBus';
}

export const ROUTES_ADMIN: Route[] = [
  { id:'1', num:'01', name:'North Campus Loop', stops:12, distance:'28.4 km', busNo:'Bus 01', driver:'Rajesh Kumar',  monthlyFee:'₹1,200', capacity:'38/42', todayBoarding:38, status:'active'     },
  { id:'2', num:'02', name:'South Extension',   stops:9,  distance:'22 km',   busNo:'Bus 02', driver:'Suresh Pillai', monthlyFee:'₹1,000', capacity:'31/35', todayBoarding:31, status:'active'     },
  { id:'3', num:'03', name:'East Corridor',     stops:7,  distance:'18 km',   busNo:'Bus 03', driver:'—',             monthlyFee:'₹900',   capacity:'0/42',  todayBoarding:0,  status:'noDriver'   },
  { id:'4', num:'04', name:'West Bypass',       stops:14, distance:'32 km',   busNo:'Bus 04', driver:'Mohan Das',     monthlyFee:'₹1,400', capacity:'42/42', todayBoarding:42, status:'overloaded' },
  { id:'5', num:'05', name:'Central Loop',      stops:10, distance:'24 km',   busNo:'Bus 05', driver:'Karthik Raj',   monthlyFee:'₹1,100', capacity:'28/42', todayBoarding:28, status:'noBus'      },
];

// ── Fleet ─────────────────────────────────────────────────────────────────────
export interface FleetBus {
  id: string; busNo: string; busName: string; type: string; capacity: number; assignedRoute: string;
  driver: string; lastService: string; insuranceExpiry: string;
  status: 'active' | 'noDriver' | 'maintenance' | 'insuranceAlert' | 'breakdown';
}

export const FLEET: FleetBus[] = [
  { id:'1', busNo:'TN-05-AB-1234', busName:'Bus 01', type:'52-seater AC Diesel',  capacity:52, assignedRoute:'Route 01', driver:'Rajesh Kumar',  lastService:'15 Jan 2026', insuranceExpiry:'12 Aug 2027', status:'active'        },
  { id:'2', busNo:'TN-05-CD-5678', busName:'Bus 02', type:'42-seater Non-AC',     capacity:42, assignedRoute:'Route 02', driver:'Suresh Pillai', lastService:'2 Feb 2026',  insuranceExpiry:'5 Nov 2026',  status:'active'        },
  { id:'3', busNo:'TN-05-EF-9012', busName:'Bus 03', type:'42-seater AC',         capacity:42, assignedRoute:'Route 03', driver:'Unassigned',    lastService:'20 Dec 2025', insuranceExpiry:'3 Jun 2027',  status:'noDriver'      },
  { id:'4', busNo:'TN-05-GH-3456', busName:'Bus 04', type:'35-seater Non-AC',     capacity:35, assignedRoute:'Route 04', driver:'Mohan Das',     lastService:'1 Mar 2026',  insuranceExpiry:'10 Apr 2026', status:'insuranceAlert' },
  { id:'5', busNo:'TN-05-IJ-7890', busName:'Bus 05', type:'42-seater AC Diesel',  capacity:42, assignedRoute:'Route 05', driver:'Karthik Raj',   lastService:'10 Feb 2026', insuranceExpiry:'22 Sep 2027', status:'active'        },
  { id:'6', busNo:'TN-05-KL-1122', busName:'Bus 06', type:'42-seater Non-AC',     capacity:42, assignedRoute:'—',        driver:'Unassigned',    lastService:'5 Jan 2026',  insuranceExpiry:'18 Jul 2027', status:'maintenance'   },
];

// ── Drivers ───────────────────────────────────────────────────────────────────
export interface Driver {
  id: string; name: string; empId: string; phone: string;
  assignedBus: string; assignedRoute: string; licenceExpiry: string;
  status: 'active' | 'onLeave' | 'unassigned'; initials: string; color: string;
}

export const DRIVERS: Driver[] = [
  { id:'1', name:'Rajesh Kumar',  empId:'EMP-DRV-0042', phone:'+91-98765-43210', assignedBus:'TN-05-AB-1234', assignedRoute:'Route 01', licenceExpiry:'15 Aug 2027', status:'active',     initials:'RK', color:'#F54E02' },
  { id:'2', name:'Suresh Pillai', empId:'EMP-DRV-0031', phone:'+91-87654-32109', assignedBus:'TN-05-CD-5678', assignedRoute:'Route 02', licenceExpiry:'22 Mar 2026', status:'active',     initials:'SP', color:'#1A7AC4' },
  { id:'3', name:'Mohan Das',     empId:'EMP-DRV-0018', phone:'+91-76543-21098', assignedBus:'TN-05-GH-3456', assignedRoute:'Route 04', licenceExpiry:'8 Nov 2027',  status:'active',     initials:'MD', color:'#2E9E2E' },
  { id:'4', name:'Karthik Raj',   empId:'EMP-DRV-0055', phone:'+91-65432-10987', assignedBus:'TN-05-IJ-7890', assignedRoute:'Route 05', licenceExpiry:'30 Jun 2027', status:'active',     initials:'KR', color:'#7C3AED' },
  { id:'5', name:'Anand Selvam',  empId:'EMP-DRV-0062', phone:'+91-54321-09876', assignedBus:'—',             assignedRoute:'—',        licenceExpiry:'12 Dec 2026', status:'unassigned', initials:'AS', color:'#E8A800' },
  { id:'6', name:'Balu Murugan',  empId:'EMP-DRV-0044', phone:'+91-43210-98765', assignedBus:'—',             assignedRoute:'—',        licenceExpiry:'5 Sep 2027',  status:'onLeave',    initials:'BM', color:'#A09990' },
];

// ── Complaints ────────────────────────────────────────────────────────────────
export interface Complaint {
  id: string; complaintId: string; filedBy: string; filedByType: 'Student' | 'Parent';
  category: string; route: string; filedOn: string; priority: 'High' | 'Medium' | 'Low';
  status: 'open' | 'inProgress' | 'resolved' | 'closed'; initials: string; color: string;
  description: string;
}

export const COMPLAINTS: Complaint[] = [
  { id:'1', complaintId:'CMP-2026-042', filedBy:'Priya Sharma',   filedByType:'Student', category:'Bus Delay',       route:'Route 03', filedOn:'2 Apr 2026',  priority:'High',   status:'open',       initials:'PS', color:'#F54E02', description:'Bus was delayed by over 30 minutes at Koyambedu due to traffic. Students were standing in sun.' },
  { id:'2', complaintId:'CMP-2026-041', filedBy:'Rajesh Sharma',  filedByType:'Parent',  category:'Overcrowding',    route:'Route 01', filedOn:'1 Apr 2026',  priority:'Medium', status:'inProgress', initials:'RS', color:'#1A7AC4', description:'Bus Route 01 is consistently overloaded. My child cannot find a seat and has to stand.' },
  { id:'3', complaintId:'CMP-2026-039', filedBy:'Aisha Mohammed', filedByType:'Student', category:'Driver Behavior', route:'Route 02', filedOn:'30 Mar 2026', priority:'High',   status:'open',       initials:'AM', color:'#2E9E2E', description:'Driver was rude when asked about delay. Drove aggressively over speed bumps near college gate.' },
  { id:'4', complaintId:'CMP-2026-038', filedBy:'Vivek Rajan',    filedByType:'Student', category:'Pass Issue',      route:'Route 05', filedOn:'28 Mar 2026', priority:'Low',    status:'resolved',   initials:'VR', color:'#7C3AED', description:'Monthly pass was not activated even after payment. Had to pay daily for 3 days.' },
  { id:'5', complaintId:'CMP-2026-037', filedBy:'Meena Murali',   filedByType:'Parent',  category:'Bus Delay',       route:'Route 04', filedOn:'25 Mar 2026', priority:'Medium', status:'resolved',   initials:'MM', color:'#E8A800', description:'Evening bus consistently arrives 20 minutes late. Worried about child safety after dark.' },
];

// ── Pricing ───────────────────────────────────────────────────────────────────
export interface PricingRow {
  id: string; route: string; routeName: string; distance: string;
  monthlyFee: number; oneTimeFee: number; platformFee: number; gstPct: number;
}

export const PRICING: PricingRow[] = [
  { id:'1', route:'Route 01', routeName:'North Campus Loop', distance:'28.4 km', monthlyFee:1200, oneTimeFee:45, platformFee:20, gstPct:18 },
  { id:'2', route:'Route 02', routeName:'South Extension',   distance:'22 km',   monthlyFee:1000, oneTimeFee:40, platformFee:20, gstPct:18 },
  { id:'3', route:'Route 03', routeName:'East Corridor',     distance:'18 km',   monthlyFee:900,  oneTimeFee:35, platformFee:20, gstPct:18 },
  { id:'4', route:'Route 04', routeName:'West Bypass',       distance:'32 km',   monthlyFee:1400, oneTimeFee:50, platformFee:20, gstPct:18 },
  { id:'5', route:'Route 05', routeName:'Central Loop',      distance:'24 km',   monthlyFee:1100, oneTimeFee:42, platformFee:20, gstPct:18 },
];

// ── Overview Ridership Chart Data ─────────────────────────────────────────────
export const RIDERSHIP_DATA = [
  { date:'Mar 20', count:812 }, { date:'Mar 21', count:798 }, { date:'Mar 22', count:0    },
  { date:'Mar 23', count:0    }, { date:'Mar 24', count:834 }, { date:'Mar 25', count:856 },
  { date:'Mar 26', count:871 }, { date:'Mar 27', count:889 }, { date:'Mar 28', count:924 },
  { date:'Mar 29', count:0    }, { date:'Mar 30', count:0    }, { date:'Mar 31', count:847 },
  { date:'Apr  1', count:862 }, { date:'Apr  2', count:879 },
];

export const ROUTE_UTILIZATION = [
  { route:'Route 01', pct:98, color:'#F54E02' },
  { route:'Route 03', pct:94, color:'#F54E02' },
  { route:'Route 04', pct:88, color:'#F54E02' },
  { route:'Route 02', pct:72, color:'#F54E02' },
  { route:'Route 05', pct:61, color:'#F54E02' },
];

// ── Reports Data ──────────────────────────────────────────────────────────────
export const REVENUE_TREND = [
  { date:'Mar 5',  online:28000, college:7200 }, { date:'Mar 10', online:32400, college:8100 },
  { date:'Mar 15', online:41200, college:9800 }, { date:'Mar 20', online:38900, college:8400 },
  { date:'Mar 25', online:45600, college:10200 },{ date:'Mar 30', online:52100, college:11400 },
  { date:'Apr 1',  online:48800, college:9900 }, { date:'Apr 2',  online:50400, college:10800 },
];

export const WEEKLY_BOARDING = [
  { day:'Mon', students:847 }, { day:'Tue', students:862 },
  { day:'Wed', students:831 }, { day:'Thu', students:879 },
  { day:'Fri', students:756 }, { day:'Sat', students:412 },
];

export const ROUTE_PERF = [
  { route:'Route 01', passes:182, revenue:'₹2,18,400', occupancy:'94%', complaints:2, onTime:97, onTimeColor:'#2E9E2E' },
  { route:'Route 02', passes:156, revenue:'₹1,56,000', occupancy:'88%', complaints:0, onTime:99, onTimeColor:'#2E9E2E' },
  { route:'Route 03', passes:124, revenue:'₹1,11,600', occupancy:'74%', complaints:5, onTime:88, onTimeColor:'#E8A800' },
  { route:'Route 04', passes:201, revenue:'₹2,81,400', occupancy:'98%', complaints:8, onTime:82, onTimeColor:'#E8A800' },
];

export const TOP_COMPLAINTS = [
  { label:'Bus delayed > 15 min', count:18 },
  { label:'Overcrowding',          count:12 },
  { label:'Driver behavior',       count:6  },
  { label:'Pass not activated',    count:4  },
  { label:'Wrong stop assignment', count:2  },
];