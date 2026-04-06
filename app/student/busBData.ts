// Re-export Driver theme directly so colors are 100% identical
export { drvTheme as busTheme, DRIVER_ANIM as BUS_ANIM } from '../driver/driverData';
export type { DrvT as BusT } from '../driver/driverData';

// ── Types ──────────────────────────────────────────────────────────────────────
export type BusTabKey    = 'pass' | 'book' | 'track' | 'history';
export type ParentTabKey = 'wardPass' | 'bookPriya' | 'trackPriya' | 'history';
export type PassState    = 'active' | 'noPass' | 'pendingPayment' | 'pendingApproval' | 'expiringSoon' | 'expired' | 'cancelled';
export type BookStep     = 1 | 2 | 3 | 4;
export type PayMethod    = 'upi' | 'card' | 'netbanking' | 'college' | null;
export type PassType     = 'monthly' | 'oneTime';

export interface BusRoute { id:number; num:string; name:string; stops:number; km:number; days:string; monthlyFee:number; tripFee:number; }
export interface BusStop  { id:number; name:string; area:string; km:number; }
export interface TripRow  { id:string; date:string; route:string; stop:string; time:string; seat:string; status:'confirmed'|'pending'|'cancelled'; }
export interface HistoryRow { id:string; date:string; passType:'Monthly'|'One-Time'; route:string; stop:string; amount:string; status:'active'|'pending'|'cancelled'|'expired'; payMethod:string; }

// ── Static Data ───────────────────────────────────────────────────────────────
export const ROUTES: BusRoute[] = [
  { id:1, num:'01', name:'South Extension',  stops:9,  km:22,   days:'Mon–Sat', monthlyFee:1000, tripFee:40 },
  { id:2, num:'02', name:'East Corridor',    stops:7,  km:18,   days:'Mon–Sat', monthlyFee:900,  tripFee:35 },
  { id:3, num:'03', name:'North Campus Loop',stops:12, km:28.4, days:'Mon–Sat', monthlyFee:1200, tripFee:45 },
  { id:4, num:'04', name:'West Bypass',      stops:14, km:32,   days:'Mon–Sat', monthlyFee:1400, tripFee:50 },
];

export const STOPS_R03: BusStop[] = [
  { id:1,  name:'S-Campus Main Gate',     area:'Campus Entry',          km:0    },
  { id:2,  name:'Rajaji Nagar Signal',    area:'Rajaji Nagar',          km:4.2  },
  { id:3,  name:'Valluvar Kottam',        area:'T.Nagar',               km:6.8  },
  { id:4,  name:'Vadapalani Junction',    area:'Vadapalani',            km:9.1  },
  { id:5,  name:'Kaliamman Koil',         area:'Kaliamman Nagar',       km:10.4 },
  { id:6,  name:'Virugambakkam',          area:'Virugambakkam',         km:12.0 },
  { id:7,  name:'Anna Nagar Water Tank',  area:'Anna Nagar',            km:13.5 },
  { id:8,  name:'Koyambedu Bus Terminus', area:'Koyambedu',             km:15.2 },
  { id:9,  name:'Porur Signal',           area:'Porur',                 km:18.4 },
  { id:10, name:'Ramapuram',              area:'Ramapuram',             km:21.1 },
  { id:11, name:'Chromepet',              area:'Chromepet',             km:25.8 },
  { id:12, name:'Tambaram Station',       area:'Tambaram (Final Drop)', km:28.4 },
];

export const UPCOMING_TRIPS: TripRow[] = [
  { id:'T001', date:'04 Apr 2026', route:'Route 03 — North', stop:'Stop 4 — Vadapalani', time:'04:00 PM', seat:'B12', status:'confirmed' },
  { id:'T002', date:'05 Apr 2026', route:'Route 03 — North', stop:'Stop 4 — Vadapalani', time:'04:00 PM', seat:'—',   status:'pending'   },
  { id:'T003', date:'07 Apr 2026', route:'Route 03 — North', stop:'Stop 4 — Vadapalani', time:'06:30 AM', seat:'A05', status:'confirmed' },
];

export const HISTORY: HistoryRow[] = [
  { id:'H001', date:'01 Apr 2026', passType:'Monthly',  route:'Route 03 — North Campus Loop', stop:'Stop 4', amount:'₹1,439.60', status:'active',    payMethod:'UPI'         },
  { id:'H002', date:'01 Mar 2026', passType:'Monthly',  route:'Route 03 — North Campus Loop', stop:'Stop 4', amount:'₹1,439.60', status:'expired',   payMethod:'Card'        },
  { id:'H003', date:'12 Feb 2026', passType:'One-Time', route:'Route 02 — East Corridor',     stop:'Stop 3', amount:'₹35.00',    status:'cancelled', payMethod:'UPI'         },
  { id:'H004', date:'01 Feb 2026', passType:'Monthly',  route:'Route 03 — North Campus Loop', stop:'Stop 4', amount:'₹1,439.60', status:'expired',   payMethod:'Net Banking' },
  { id:'H005', date:'15 Jan 2026', passType:'One-Time', route:'Route 03 — North Campus Loop', stop:'Stop 4', amount:'₹45.00',    status:'cancelled', payMethod:'College'     },
  { id:'H006', date:'01 Jan 2026', passType:'Monthly',  route:'Route 03 — North Campus Loop', stop:'Stop 4', amount:'₹1,439.60', status:'expired',   payMethod:'UPI'         },
];

export const RENEWAL_HISTORY = [
  { month:'Apr 2026', amount:'₹1,439.60', method:'UPI',         datePaid:'01 Apr 2026', status:'active'  as const },
  { month:'Mar 2026', amount:'₹1,439.60', method:'Card',        datePaid:'01 Mar 2026', status:'expired' as const },
  { month:'Feb 2026', amount:'₹1,439.60', method:'Net Banking', datePaid:'01 Feb 2026', status:'expired' as const },
  { month:'Jan 2026', amount:'₹1,439.60', method:'UPI',         datePaid:'01 Jan 2026', status:'expired' as const },
  { month:'Dec 2025', amount:'₹1,439.60', method:'UPI',         datePaid:'01 Dec 2025', status:'expired' as const },
  { month:'Nov 2025', amount:'₹1,439.60', method:'College',     datePaid:'01 Nov 2025', status:'expired' as const },
];

export const ROUTE_STOPS_LIVE = [
  { name:'S-Campus Main Gate',    done:true,  current:false },
  { name:'Rajaji Nagar Signal',   done:true,  current:false },
  { name:'Valluvar Kottam',       done:true,  current:false },
  { name:'Vadapalani Junction',   done:false, current:true  },
  { name:'Kaliamman Koil',        done:false, current:false },
  { name:'Virugambakkam',         done:false, current:false },
  { name:'Anna Nagar Water Tank', done:false, current:false },
  { name:'Koyambedu Terminus',    done:false, current:false },
  { name:'Porur Signal',          done:false, current:false },
  { name:'Ramapuram',             done:false, current:false },
  { name:'Chromepet',             done:false, current:false },
  { name:'Tambaram Station',      done:false, current:false },
];
