import { useState } from 'react';
import {
  CheckCircle2, XCircle, IdCard, UserCheck, AlertTriangle,
  Zap, Megaphone, Bus, MapPin, IndianRupee, ShieldCheck,
  Clock, Search, Filter, Activity,
} from 'lucide-react';
import type { AdminT } from '../adminBusData';
import { badgeStyle } from '../tableStyles';
const busFleetImage = { src: '/assets/5fbd3cb3b94f8907f365cf6e11ddabf3617bc525.png' };

interface Props { t: AdminT; }

type ActivityType = 'all' | 'bookings' | 'drivers' | 'fleet' | 'routes' | 'broadcasts' | 'complaints';

interface ActivityItem {
  id: string;
  type: ActivityType;
  category: string;
  message: string;
  sub?: string;
  time: string;
  date: string;
  icon: typeof CheckCircle2;
  color: string;
  bg: string;
  badgeVariant?: 'green' | 'amber' | 'red' | 'orange' | 'muted';
}

const ALL_ACTIVITY: ActivityItem[] = [
  // Apr 5 — Today
  { id:'1',  type:'bookings',   category:'Booking',   message:'Booking approved — Priya Sharma (Route 03)',          sub:'BKG-2026-04-0042 · ₹1,439.60',          time:'9:12 AM',  date:'Today',      icon:CheckCircle2,  color:'#2E9E2E', bg:'rgba(46,158,46,0.12)',   badgeVariant:'green'  },
  { id:'2',  type:'broadcasts', category:'Broadcast', message:'Alert sent — Route 04 delay, 1,659 recipients',       sub:'App + SMS · Sent by Admin',              time:'9:05 AM',  date:'Today',      icon:Megaphone,     color:'#F54E02', bg:'rgba(245,78,2,0.12)',    badgeVariant:'orange' },
  { id:'3',  type:'bookings',   category:'Booking',   message:'Booking rejected — Ravi Kumar (route full)',          sub:'BKG-2026-04-0043 · Route 01',            time:'8:47 AM',  date:'Today',      icon:XCircle,       color:'#D93030', bg:'rgba(217,48,48,0.12)',   badgeVariant:'red'    },
  { id:'4',  type:'routes',     category:'Route',     message:'Route 03 suspended — no driver assigned',             sub:'Bus 03 idle · Unassigned',               time:'8:30 AM',  date:'Today',      icon:MapPin,        color:'#E8A800', bg:'rgba(232,168,0,0.12)',   badgeVariant:'amber'  },
  { id:'5',  type:'complaints', category:'Complaint', message:'Complaint filed — Route 03 delay (Priya Sharma)',     sub:'CMP-2026-042 · Priority: High',          time:'8:15 AM',  date:'Today',      icon:AlertTriangle, color:'#D93030', bg:'rgba(217,48,48,0.12)',   badgeVariant:'red'    },

  // Apr 4 — Yesterday
  { id:'6',  type:'drivers',    category:'Driver',    message:'Driver assigned — Suresh Pillai → Route 02',         sub:'Bus TN-05-CD-5678',                      time:'5:40 PM',  date:'Yesterday',  icon:UserCheck,     color:'#F54E02', bg:'rgba(245,78,2,0.12)',    badgeVariant:'orange' },
  { id:'7',  type:'fleet',      category:'Vehicle',   message:'Bus 04 insurance alert — expires 10 Apr 2026',       sub:'TN-05-GH-3456 · 6 days left',           time:'4:20 PM',  date:'Yesterday',  icon:ShieldCheck,   color:'#E8A800', bg:'rgba(232,168,0,0.12)',   badgeVariant:'amber'  },
  { id:'8',  type:'bookings',   category:'Pass',      message:'Pass activated — BUS-2024-0847 (Vivek Rajan)',        sub:'Monthly Pass · Route 05',                time:'3:11 PM',  date:'Yesterday',  icon:IdCard,        color:'#F54E02', bg:'rgba(245,78,2,0.12)',    badgeVariant:'orange' },
  { id:'9',  type:'bookings',   category:'Booking',   message:'5 bookings approved in batch',                       sub:'Routes 01, 02, 03 · ₹6,800 collected',   time:'2:00 PM',  date:'Yesterday',  icon:CheckCircle2,  color:'#2E9E2E', bg:'rgba(46,158,46,0.12)',   badgeVariant:'green'  },
  { id:'10', type:'fleet',      category:'Vehicle',   message:'Bus 02 service overdue — 12 days past due',          sub:'TN-05-CD-5678 · Last: 2 Feb 2026',       time:'11:30 AM', date:'Yesterday',  icon:Zap,           color:'#D93030', bg:'rgba(217,48,48,0.12)',   badgeVariant:'red'    },
  { id:'11', type:'complaints', category:'Complaint', message:'Complaint resolved — Pass Issue (Vivek Rajan)',       sub:'CMP-2026-038 · Closed',                  time:'10:15 AM', date:'Yesterday',  icon:CheckCircle2,  color:'#2E9E2E', bg:'rgba(46,158,46,0.12)',   badgeVariant:'green'  },

  // Apr 3
  { id:'12', type:'fleet',      category:'Vehicle',   message:'Maintenance completed — Bus 06 cleared',             sub:'TN-05-KL-1122 · Ready for deployment',   time:'4:55 PM',  date:'2 Apr 2026', icon:Bus,           color:'#2E9E2E', bg:'rgba(46,158,46,0.12)',   badgeVariant:'green'  },
  { id:'13', type:'routes',     category:'Route',     message:'Route 01 marked overloaded — 98% capacity',         sub:'38/42 seats · Admin alerted',            time:'3:30 PM',  date:'2 Apr 2026', icon:AlertTriangle, color:'#D93030', bg:'rgba(217,48,48,0.12)',   badgeVariant:'red'    },
  { id:'14', type:'broadcasts', category:'Broadcast', message:'Schedule change broadcast — 847 students notified',  sub:"Route 01, 02 · Tomorrow's timing",       time:'2:00 PM',  date:'2 Apr 2026', icon:Megaphone,     color:'#F54E02', bg:'rgba(245,78,2,0.12)',    badgeVariant:'orange' },
  { id:'15', type:'drivers',    category:'Driver',    message:'Anand Selvam marked unassigned (driver on leave)',   sub:'EMP-DRV-0062 · No route',                time:'10:00 AM', date:'2 Apr 2026', icon:UserCheck,     color:'#E8A800', bg:'rgba(232,168,0,0.12)',   badgeVariant:'amber'  },
  { id:'16', type:'bookings',   category:'Revenue',   message:'Revenue target hit — ₹1.24L collected today',        sub:'Apr 2 · Online + College fee',           time:'6:00 PM',  date:'2 Apr 2026', icon:IndianRupee,   color:'#2E9E2E', bg:'rgba(46,158,46,0.12)',   badgeVariant:'green'  },
];

const FILTERS: { key: ActivityType; label: string }[] = [
  { key: 'all',        label: 'All Activity'  },
  { key: 'bookings',   label: 'Bookings'      },
  { key: 'drivers',    label: 'Drivers'       },
  { key: 'fleet',      label: 'Vehicles'      },
  { key: 'routes',     label: 'Routes'        },
  { key: 'broadcasts', label: 'Broadcasts'    },
  { key: 'complaints', label: 'Complaints'    },
];

export function ActivitySection({ t }: Props) {
  const [filter,  setFilter]  = useState<ActivityType>('all');
  const [search,  setSearch]  = useState('');

  const filtered = ALL_ACTIVITY.filter(a => {
    const matchType   = filter === 'all' || a.type === filter;
    const matchSearch = !search || a.message.toLowerCase().includes(search.toLowerCase()) || a.category.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const grouped = filtered.reduce<Record<string, ActivityItem[]>>((acc, item) => {
    if (!acc[item.date]) acc[item.date] = [];
    acc[item.date].push(item);
    return acc;
  }, {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Professional Hero Card ── */}
      <div style={{ borderRadius: 20, overflow: 'hidden', position: 'relative' }}>
        {/* Background image */}
        <img src={busFleetImage.src} style={{ width: '100%', height: 220, objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }} alt="Fleet" />
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.8) 100%)' }} />
        {/* Orange accent top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #F54E02, #C93A00, #F54E02)' }} />

        {/* Content */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '22px 28px 24px' }}>
          {/* Top row: title + date badge */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(245,78,2,0.25)', border: '1px solid rgba(245,78,2,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Activity size={18} color="#F54E02" />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', lineHeight: 1.2 }}>Activity Log</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 1 }}>S-Campus Transport Management System</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(245,78,2,0.18)', border: '1px solid rgba(245,78,2,0.35)', borderRadius: 9, padding: '6px 14px', flexShrink: 0 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#F54E02', animation: 'drv-pulse 2s infinite' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#F54E02', letterSpacing: '0.03em' }}>LIVE · Sunday, 5 Apr 2026</span>
            </div>
          </div>

          {/* Bottom row: stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            {[
              { val: '16',    lbl: 'Events Today',     icon: '📋', color: '#F54E02'  },
              { val: '847',   lbl: 'Students Active',  icon: '👥', color: '#2E9E2E'  },
              { val: '8',     lbl: 'Routes Live',      icon: '🛣️', color: '#2E9E2E'  },
              { val: '₹1.24L',lbl: 'Revenue Today',    icon: '💰', color: '#F54E02'  },
              { val: '3',     lbl: 'Alerts',           icon: '⚠️', color: '#E8A800'  },
            ].map(({ val, lbl, color }) => (
              <div key={lbl} style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 14px' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color, fontFamily: "'DM Sans',sans-serif", lineHeight: 1, letterSpacing: '-0.03em' }}>{val}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 4, fontWeight: 500, letterSpacing: '0.02em' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '14px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={14} color={t.tMut} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search activity…"
              style={{ width: '100%', height: 38, borderRadius: 10, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, paddingLeft: 36, paddingRight: 12, outline: 'none', boxSizing: 'border-box' }} />
          </div>
          {/* Type filters */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button key={f.key} onClick={() => setFilter(f.key)}
                style={{ height: 34, padding: '0 14px', borderRadius: 8, border: filter === f.key ? 'none' : `1px solid ${t.border}`, background: filter === f.key ? '#F54E02' : 'transparent', color: filter === f.key ? '#fff' : t.tSec, fontSize: 12, fontWeight: filter === f.key ? 600 : 400, cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>
                {f.label}
              </button>
            ))}
          </div>
          <button style={{ height: 34, padding: '0 14px', borderRadius: 8, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Filter size={12} /> Export
          </button>
        </div>
      </div>

      {/* Activity timeline grouped by date */}
      {Object.keys(grouped).length === 0 ? (
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '48px 24px', textAlign: 'center' }}>
          <Clock size={32} color={t.tMut} style={{ margin: '0 auto 12px', display: 'block' }} />
          <div style={{ fontSize: 14, fontWeight: 500, color: t.tSec }}>No activity found</div>
          <div style={{ fontSize: 12, color: t.tMut, marginTop: 4 }}>Try adjusting your filter or search term</div>
        </div>
      ) : (
        Object.entries(grouped).map(([date, items]) => (
          <div key={date}>
            {/* Date group header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ height: 1, flex: 0, width: 0 }} />
              <div style={{ fontSize: 12, fontWeight: 700, color: date === 'Today' ? '#F54E02' : t.tMut, background: date === 'Today' ? 'rgba(245,78,2,0.1)' : t.bgSec, border: `1px solid ${date === 'Today' ? 'rgba(245,78,2,0.25)' : t.border}`, padding: '4px 14px', borderRadius: 999, whiteSpace: 'nowrap' }}>
                {date}
              </div>
              <div style={{ flex: 1, height: 1, background: t.border }} />
              <span style={{ fontSize: 11, color: t.tMut, flexShrink: 0 }}>{items.length} event{items.length !== 1 ? 's' : ''}</span>
            </div>

            {/* Events */}
            <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden', marginBottom: 4 }}>
              {items.map((item, i) => (
                <div key={item.id}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 18px', borderBottom: i < items.length - 1 ? `1px solid ${t.border}` : 'none', transition: 'background 0.12s', cursor: 'default' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                  {/* Icon */}
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                    <item.icon size={16} color={item.color} />
                  </div>
                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{item.message}</span>
                      {item.badgeVariant && <span style={badgeStyle(item.badgeVariant)}>{item.category}</span>}
                    </div>
                    {item.sub && <div style={{ fontSize: 11, color: t.tMut, lineHeight: 1.5 }}>{item.sub}</div>}
                  </div>
                  {/* Time */}
                  <div style={{ fontSize: 11, color: t.tMut, whiteSpace: 'nowrap', flexShrink: 0, marginTop: 2 }}>{item.time}</div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}