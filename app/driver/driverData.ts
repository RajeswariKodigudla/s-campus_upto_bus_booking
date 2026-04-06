// ── Types ─────────────────────────────────────────────────────────────────────
export type TabKey  = 'home' | 'route' | 'passengers' | 'profile';
export type View    = 'main' | 'startTrip' | 'endTrip' | 'tripComplete' | 'reportIssue'
                    | 'qrScan' | 'qrSuccess' | 'qrFailed' | 'notifications' | 'schedule';
export type Duty    = 'off' | 'on' | 'break';
export type TripSel = 'morning' | 'evening' | 'night';
export type PaxF    = 'all' | 'boarded' | 'waiting' | 'absent';
export type Urgency = 'low' | 'medium' | 'high' | 'emergency';
export type NotifF  = 'all' | 'trips' | 'admin' | 'system';

export interface Stop {
  id: number; name: string; time: string; status: 'done'|'current'|'upcoming'|'final';
  boarded: number; boarding: number; alighting: number; eta: string;
}

export interface Passenger {
  initials: string; name: string; roll: string; dept: string; year: string;
  stop: string; status: 'boarded'|'waiting'|'absent'; time: string; color: string;
  phone: string; passId: string; passValid: string;
}

export interface Notification {
  id: number; type: 'trips'|'admin'|'system'|'alert'; read: boolean;
  icon: string; iconColor: string; title: string; body: string; time: string; date: string;
}

// ── Route Stops ───────────────────────────────────────────────────────────────
export const STOPS: Stop[] = [
  { id:1,  name:'S-Campus Main Gate',     time:'06:30 AM', status:'done',    boarded:28, boarding:0,  alighting:0, eta:''      },
  { id:2,  name:'Ashok Nagar Metro',       time:'06:45 AM', status:'done',    boarded:5,  boarding:5,  alighting:0, eta:''      },
  { id:3,  name:'Vadapalani Junction',     time:'06:55 AM', status:'done',    boarded:4,  boarding:4,  alighting:0, eta:''      },
  { id:4,  name:'Koyambedu Bypass',        time:'07:08 AM', status:'done',    boarded:3,  boarding:3,  alighting:1, eta:''      },
  { id:5,  name:'Arumbakkam Signal',       time:'07:14 AM', status:'done',    boarded:2,  boarding:2,  alighting:0, eta:''      },
  { id:6,  name:'Thirumangalam Metro',     time:'07:19 AM', status:'done',    boarded:1,  boarding:1,  alighting:0, eta:''      },
  { id:7,  name:'Anna Nagar Water Tank',   time:'07:22 AM', status:'current', boarded:42, boarding:8,  alighting:2, eta:''      },
  { id:8,  name:'Koyambedu Terminus',      time:'',         status:'upcoming',boarded:0,  boarding:6,  alighting:0, eta:'07:35' },
  { id:9,  name:'Porur Signal',            time:'',         status:'upcoming',boarded:0,  boarding:4,  alighting:3, eta:'07:48' },
  { id:10, name:'Guindy Metro',            time:'',         status:'upcoming',boarded:0,  boarding:2,  alighting:0, eta:'08:05' },
  { id:11, name:'St. Thomas Mount',        time:'',         status:'upcoming',boarded:0,  boarding:0,  alighting:4, eta:'08:28' },
  { id:12, name:'Tambaram Station',        time:'',         status:'final',   boarded:0,  boarding:0,  alighting:0, eta:'08:45' },
];

// ── Passengers ────────────────────────────────────────────────────────────────
export const PASSENGERS: Passenger[] = [
  { initials:'PS', name:'Priya Sharma',     roll:'2022CS045', dept:'B.Tech CSE',  year:'Yr 3', stop:'Vadapalani Junction',    status:'boarded', time:'06:55 AM', color:'#F54E02', phone:'+91 98765 43210', passId:'BUS-STU-2204', passValid:'31 Mar 2026' },
  { initials:'RK', name:'Rahul Kumar',      roll:'2022ME022', dept:'B.Tech Mech', year:'Yr 3', stop:'Vadapalani Junction',    status:'waiting', time:'',         color:'#F54E02', phone:'+91 98123 45678', passId:'BUS-STU-2205', passValid:'31 Mar 2026' },
  { initials:'AM', name:'Aisha Mohammed',   roll:'2023CS112', dept:'B.Tech CSE',  year:'Yr 2', stop:'Vadapalani Junction',    status:'absent',  time:'',         color:'#F54E02', phone:'+91 90876 54321', passId:'BUS-STU-2206', passValid:'31 Mar 2026' },
  { initials:'SK', name:'Suresh Kumar',     roll:'2022IT034', dept:'B.Tech IT',   year:'Yr 3', stop:'Anna Nagar Water Tank',  status:'boarded', time:'07:20 AM', color:'#F54E02', phone:'+91 99001 23456', passId:'BUS-STU-2207', passValid:'31 Mar 2026' },
  { initials:'MM', name:'Meena Murali',     roll:'2023EE018', dept:'B.Tech EEE',  year:'Yr 2', stop:'Anna Nagar Water Tank',  status:'boarded', time:'07:21 AM', color:'#F54E02', phone:'+91 88765 43210', passId:'BUS-STU-2208', passValid:'30 Apr 2026' },
  { initials:'AK', name:'Arjun Krishnan',   roll:'2022CS087', dept:'B.Tech CSE',  year:'Yr 3', stop:'Anna Nagar Water Tank',  status:'waiting', time:'',         color:'#F54E02', phone:'+91 77654 32100', passId:'BUS-STU-2209', passValid:'31 Mar 2026' },
  { initials:'LM', name:'Lakshmi Menon',    roll:'2024CS023', dept:'B.Tech CSE',  year:'Yr 1', stop:'Koyambedu Terminus',    status:'waiting', time:'',         color:'#F54E02', phone:'+91 66543 21098', passId:'BUS-STU-2210', passValid:'31 Mar 2026' },
  { initials:'VR', name:'Vivek Rajan',      roll:'2023ME055', dept:'B.Tech Mech', year:'Yr 2', stop:'Koyambedu Terminus',    status:'waiting', time:'',         color:'#F54E02', phone:'+91 55432 10987', passId:'BUS-STU-2211', passValid:'30 Apr 2026' },
  { initials:'DP', name:'Divya Pillai',     roll:'2022CS099', dept:'B.Tech CSE',  year:'Yr 3', stop:'Koyambedu Terminus',    status:'boarded', time:'07:05 AM', color:'#F54E02', phone:'+91 99887 76654', passId:'BUS-STU-2212', passValid:'31 Mar 2026' },
  { initials:'KR', name:'Karthik Raj',      roll:'2023IT042', dept:'B.Tech IT',   year:'Yr 2', stop:'Porur Signal',          status:'waiting', time:'',         color:'#F54E02', phone:'+91 88776 65543', passId:'BUS-STU-2213', passValid:'31 Mar 2026' },
  { initials:'SN', name:'Sneha Nair',       roll:'2024EE011', dept:'B.Tech EEE',  year:'Yr 1', stop:'Porur Signal',          status:'waiting', time:'',         color:'#F54E02', phone:'+91 77665 54432', passId:'BUS-STU-2214', passValid:'30 Apr 2026' },
  { initials:'NP', name:'Nikhil Patel',     roll:'2022ME078', dept:'B.Tech Mech', year:'Yr 3', stop:'Guindy Metro',          status:'waiting', time:'',         color:'#F54E02', phone:'+91 66554 43321', passId:'BUS-STU-2215', passValid:'31 Mar 2026' },
];

// ── Notifications ─────────────────────────────────────────────────────────────
export const NOTIFICATIONS: Notification[] = [
  { id:1, type:'trips', read:false, icon:'✅', iconColor:'#F54E02', title:'Morning trip completed',          body:'38 students transported. Report saved.',             time:'3 hr ago',  date:'TODAY' },
  { id:2, type:'admin', read:false, icon:'👤', iconColor:'#1A7AC4', title:'3 new students added to Route 03', body:'Assigned by Admin Pradeep. Passenger list updated.',  time:'6:00 AM',   date:'TODAY' },
  { id:3, type:'alert', read:false, icon:'⚠️', iconColor:'#E8A800', title:'Traffic jam — Koyambedu',          body:'Allow extra 15 min on evening route. Alternate via NH-48.', time:'12 min ago', date:'TODAY' },
  { id:4, type:'trips', read:true,  icon:'🚌', iconColor:'#F54E02', title:'Evening trip started',             body:'Trip began at 4:02 PM. 42 students on route.',        time:'30 min ago', date:'TODAY' },
  { id:5, type:'system',read:true,  icon:'🔔', iconColor:'#6B6560', title:'App updated to v2.1.4',            body:'Minor bug fixes and performance improvements.',        time:'Yesterday',  date:'YESTERDAY' },
  { id:6, type:'admin', read:true,  icon:'📋', iconColor:'#1A7AC4', title:'Schedule updated for Apr 5',       body:'College event — no evening trip on Friday.',           time:'2 days ago', date:'EARLIER' },
];

// ── Checklist Items ───────────────────────────────────────────────────────────
export const CHECKLIST_ITEMS = [
  'Tyres checked and inflated',
  'All lights working',
  'Brakes functional',
  'Fuel level adequate',
  'First aid kit onboard',
  'Fire extinguisher present',
  'Student list downloaded',
];

// ── Issue Types ───────────────────────────────────────────────────────────────
export const ISSUE_TYPES = [
  'Tyre Puncture', 'Engine Trouble', 'Accident / Collision',
  'Electrical Issue', 'Brake Problem', 'Overheating',
  'Route Deviation', 'Student Medical Emergency', 'Other',
];

// ── Schedule Data ─────────────────────────────────────────────────────────────
export const WEEK_DAYS = [
  { day: 'MON', date: 30, hasTrip: true },
  { day: 'TUE', date: 31, hasTrip: true },
  { day: 'WED', date:  1, hasTrip: true },
  { day: 'THU', date:  2, hasTrip: true, isToday: true },
  { day: 'FRI', date:  3, hasTrip: false },
  { day: 'SAT', date:  4, hasTrip: true },
  { day: 'SUN', date:  5, hasTrip: false },
];

export const SCHEDULE_TRIPS = [
  { time:'06:30 AM', name:'Morning Trip', route:'Route 03 — North Campus Loop', students:38, status:'done'    as const, duration:'06:30 – 09:15 AM' },
  { time:'04:00 PM', name:'Evening Trip', route:'Route 03 — North Campus Loop', students:42, status:'live'    as const, duration:'04:00 – 06:45 PM' },
  { time:'08:00 PM', name:'Night Trip',   route:'Route 03 — North Campus Loop', students:28, status:'upcoming'as const, duration:'08:00 – 10:00 PM' },
];

// ── CSS Animations ────────────────────────────────────────────────────────────
export const DRIVER_ANIM = `
  @keyframes drv-pulse  { 0%,100%{opacity:1} 50%{opacity:0.3} }
  @keyframes drv-ring   { 0%{box-shadow:0 0 0 0 rgba(245,78,2,0.55)} 100%{box-shadow:0 0 0 10px rgba(245,78,2,0)} }
  @keyframes drv-scan   { 0%{top:6%} 100%{top:88%} }
  @keyframes drv-spin   { to{transform:rotate(360deg)} }
  @keyframes drv-pop    { 0%{transform:scale(0.6);opacity:0} 80%{transform:scale(1.08)} 100%{transform:scale(1);opacity:1} }
  @keyframes drv-shake  { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }
  @keyframes drv-slide  { 0%{transform:translateY(100%);opacity:0} 100%{transform:translateY(0);opacity:1} }
  @keyframes drv-ttip   { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:translateX(0)} }
  .drv-pulse  { animation: drv-pulse  1.8s infinite ease-in-out; }
  .drv-ring   { animation: drv-ring   1.5s infinite; }
  .drv-scan   { animation: drv-scan   1.6s infinite alternate ease-in-out; }
  .drv-spin   { animation: drv-spin   0.8s linear infinite; }
  .drv-pop    { animation: drv-pop    0.4s cubic-bezier(.34,1.56,.64,1) forwards; }
  .drv-shake  { animation: drv-shake  0.4s ease forwards; }
  .drv-slide  { animation: drv-slide  0.3s ease forwards; }
  .drv-ttip   { animation: drv-ttip   0.12s ease forwards; }
`;

// ── Theme Helper ──────────────────────────────────────────────────────────────
export function drvTheme(isDark: boolean) {
  return {
    bgApp:  isDark ? '#111010' : '#F5F4F2',
    bgCard: isDark ? '#1E1D1C' : '#FFFFFF',
    bgSec:  isDark ? '#242220' : '#F0EEE9',
    sidebar:'#1A1A1A',
    border: isDark ? '#2A2826' : '#E8E4DE',
    bStr:   isDark ? '#3A3836' : '#C9C3BB',
    tPri:   isDark ? '#F0EDE8' : '#141210',
    tSec:   isDark ? '#9E988E' : '#6B6560',
    tMut:   isDark ? '#A09890' : '#A09990',
    br:     '#F54E02',
    brBg:   isDark ? 'rgba(245,78,2,0.13)' : '#FFF1EC',
    brBd:   isDark ? 'rgba(245,78,2,0.32)' : '#FFCBB5',
    success:'#2E9E2E', warn:'#E8A800', danger:'#D93030', info:'#1A7AC4',
    sBg:    isDark ? 'rgba(46,158,46,0.15)'  : '#EDF7ED',
    wBg:    isDark ? 'rgba(232,168,0,0.15)'  : '#FFF8E6',
    dBg:    isDark ? 'rgba(217,48,48,0.15)'  : '#FDEAEA',
    iBg:    isDark ? 'rgba(26,122,196,0.15)' : '#E8F4FD',
  };
}
export type DrvT = ReturnType<typeof drvTheme>;