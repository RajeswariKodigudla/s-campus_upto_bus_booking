import { useState } from 'react';
import {
  Truck, MapPin, IndianRupee, Megaphone, Plus,
  CheckCircle2, XCircle, UserCheck, AlertTriangle,
  Eye, Filter, BellRing, ChevronRight, GraduationCap,
  Bus, ClipboardList, TrendingUp, ArrowUpRight,
} from 'lucide-react';
import type { AdminT, AdminSection, Route } from '../adminBusData';
import { REVENUE_TREND, ROUTE_UTILIZATION, BOOKING_REQUESTS, ROUTES_ADMIN } from '../adminBusData';
import { TH_STYLE, badgeStyle, avatarStyle, actionBtn } from '../tableStyles';
const campusBusesImage = { src: '/assets/1d247c6e1713865cda2495a928a52897f5df7841.png' };
import { ViewRouteModal } from '../modals/ViewRouteModal';

// ── Revenue Trend Area Chart ──────────────────────────────────────────────────
function RevenueChart({ t }: { t: AdminT }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const W = 560; const H = 160; const PAD = { l: 52, r: 16, t: 16, b: 32 };
  const chartW = W - PAD.l - PAD.r;
  const chartH = H - PAD.t - PAD.b;

  const data = REVENUE_TREND.map(d => ({ ...d, total: d.online + d.college }));
  const maxVal = Math.max(...data.map(d => d.total));
  const yMax = Math.ceil(maxVal / 10000) * 10000 + 10000;
  const yTicks = [0, yMax / 4, yMax / 2, (yMax * 3) / 4, yMax];

  const xStep = chartW / (data.length - 1);
  const pts = data.map((d, i) => ({
    x: PAD.l + i * xStep,
    yTotal:   PAD.t + chartH - (d.total   / yMax) * chartH,
    yOnline:  PAD.t + chartH - (d.online  / yMax) * chartH,
    yCollege: PAD.t + chartH - (d.college / yMax) * chartH,
    ...d,
  }));

  const makePath = (points: { x: number; y: number }[], close?: string) => {
    const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    return close ? `${line} ${close}` : line;
  };

  const totalPath  = makePath(pts.map(p => ({ x: p.x, y: p.yTotal  })));
  const onlinePath = makePath(pts.map(p => ({ x: p.x, y: p.yOnline })));
  const totalArea  = `${totalPath} L${pts[pts.length-1].x},${PAD.t + chartH} L${PAD.l},${PAD.t + chartH} Z`;
  const onlineArea = `${onlinePath} L${pts[pts.length-1].x},${PAD.t + chartH} L${PAD.l},${PAD.t + chartH} Z`;
  const bottomY = PAD.t + chartH;

  return (
    <div style={{ position: 'relative' }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#F54E02" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#F54E02" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="gradOnline" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#2E9E2E" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2E9E2E" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Y-axis grid lines + labels */}
        {yTicks.slice(1).map((v, i) => {
          const y = PAD.t + chartH - (v / yMax) * chartH;
          const label = v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : `₹${(v / 1000).toFixed(0)}k`;
          return (
            <g key={i}>
              <line x1={PAD.l} y1={y} x2={W - PAD.r} y2={y} stroke={t.border} strokeWidth="1" strokeDasharray="3,4" />
              <text x={PAD.l - 6} y={y + 4} textAnchor="end" fontSize="10" fill={t.tMut}>{label}</text>
            </g>
          );
        })}
        <line x1={PAD.l} y1={bottomY} x2={W - PAD.r} y2={bottomY} stroke={t.border} strokeWidth="1" />

        {/* Area fills */}
        <path d={totalArea}  fill="url(#gradTotal)"  />
        <path d={onlineArea} fill="url(#gradOnline)" />

        {/* Lines */}
        <path d={totalPath}  fill="none" stroke="#F54E02" strokeWidth="2.5" strokeLinejoin="round" />
        <path d={onlinePath} fill="none" stroke="#2E9E2E" strokeWidth="2" strokeLinejoin="round" strokeDasharray="6,3" />

        {/* X-axis labels */}
        {pts.map((p, i) => (
          <text key={i} x={p.x} y={bottomY + 16} textAnchor="middle" fontSize="9.5" fill={t.tMut}>{p.date}</text>
        ))}

        {/* Hover dots + tooltip */}
        {pts.map((p, i) => (
          <g key={i}>
            <rect
              x={p.x - xStep / 2} y={PAD.t} width={xStep} height={chartH}
              fill="transparent"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'crosshair' }}
            />
            {hovered === i && (
              <>
                <line x1={p.x} y1={PAD.t} x2={p.x} y2={bottomY} stroke={t.tMut} strokeWidth="1" strokeDasharray="3,3" />
                {/* Total dot */}
                <circle cx={p.x} cy={p.yTotal}  r="4" fill="#F54E02" stroke={t.bgCard} strokeWidth="2" />
                <circle cx={p.x} cy={p.yOnline} r="3.5" fill="#2E9E2E" stroke={t.bgCard} strokeWidth="2" />
                {/* Tooltip */}
                <g transform={`translate(${Math.min(p.x - 55, W - PAD.r - 120)}, ${Math.max(PAD.t - 4, p.yTotal - 70)})`}>
                  <rect x="0" y="0" width="118" height="60" rx="8" fill={t.bgCard} stroke={t.border} strokeWidth="1" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.25))" />
                  <text x="10" y="16" fontSize="10" fill={t.tMut}>{p.date}</text>
                  <circle cx="10" cy="28" r="4" fill="#F54E02" />
                  <text x="19" y="32" fontSize="11" fontWeight="700" fill={t.tPri}>₹{(p.total/100000).toFixed(2)}L total</text>
                  <circle cx="10" cy="46" r="3" fill="#2E9E2E" />
                  <text x="19" y="50" fontSize="10" fill={t.tMut}>₹{(p.online/1000).toFixed(1)}k online</text>
                </g>
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

// ── KPI cards ─────────────────────────────────────────────────────────────────
function KpiCard({ icon: Icon, label, value, sub, badge, badgeVariant, featured, t }: {
  icon: typeof Truck; label: string; value: string; sub: string;
  badge?: string; badgeVariant?: 'green' | 'amber' | 'red';
  featured?: boolean; t: AdminT;
}) {
  if (featured) return (
    <div style={{ background: 'linear-gradient(145deg,#F54E02 0%,#C93A00 100%)', borderRadius: 16, padding: '22px', position: 'relative', overflow: 'hidden', flex: 1 }}>
      <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
      <div style={{ width: 42, height: 42, borderRadius: 11, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
        <Icon size={20} color="#fff" />
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 34, fontWeight: 700, color: '#fff', fontFamily: "'DM Sans',sans-serif", lineHeight: 1, marginBottom: 8 }}>{value}</div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{sub}</div>
    </div>
  );
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: '22px', flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ width: 42, height: 42, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={20} color="#F54E02" />
        </div>
        {badge && badgeVariant && <span style={badgeStyle(badgeVariant)}>{badge}</span>}
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.065em', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 5 }}>{value}</div>
      <div style={{ fontSize: 12, color: t.tSec }}>{sub}</div>
    </div>
  );
}

// ── Pending booking row ───────────────────────────────────────────────────────
function PendingRow({ b, t, last }: { b: (typeof BOOKING_REQUESTS)[0]; t: AdminT; last: boolean }) {
  const sc = b.status === 'approved' ? 'green' : b.status === 'rejected' ? 'red' : 'amber';
  const sl = b.status === 'approved' ? 'Approved' : b.status === 'rejected' ? 'Rejected' : b.status === 'paymentPending' ? 'Pmt.Pending' : 'Pending';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', borderBottom: last ? 'none' : `1px solid ${t.border}`, transition: 'background 0.12s' }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
      <div style={avatarStyle(34)}>{b.initials}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.studentName}</div>
        <div style={{ fontSize: 11, color: t.tMut }}>{b.route} · {b.stop.split(' — ')[0]}</div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>{b.amount}</div>
        <div style={{ fontSize: 10, color: t.tMut }}>{b.submittedAgo}</div>
      </div>
      <span style={badgeStyle(sc as any)}>{sl}</span>
    </div>
  );
}

// ── Bus status row ─────────────────────────────────────────────────────────────
const FLEET_LIVE = [
  { busNo: 'Bus 01', route: 'North Campus Loop', status: 'running'  as const, occ: 38, cap: 42 },
  { busNo: 'Bus 02', route: 'South Extension',   status: 'running'  as const, occ: 31, cap: 35 },
  { busNo: 'Bus 03', route: 'East Corridor',     status: 'nodriver' as const, occ: 0,  cap: 42 },
  { busNo: 'Bus 04', route: 'West Bypass',       status: 'delayed'  as const, occ: 42, cap: 42 },
  { busNo: 'Bus 05', route: 'Central Loop',      status: 'running'  as const, occ: 28, cap: 42 },
];

const ACTIVITY = [
  { Icon: CheckCircle2,  c: '#2E9E2E', bg: 'rgba(46,158,46,0.1)',  msg: 'Approved — Priya Sharma, Route 03',    time: '5 min'  },
  { Icon: XCircle,       c: '#D93030', bg: 'rgba(217,48,48,0.1)',  msg: 'Rejected — Ravi Kumar (route full)',   time: '12 min' },
  { Icon: UserCheck,     c: '#F54E02', bg: 'rgba(245,78,2,0.1)',   msg: 'Driver assigned — Suresh → Route 02', time: '1 hr'   },
  { Icon: AlertTriangle, c: '#B07D0A', bg: 'rgba(232,168,0,0.1)',  msg: 'Complaint filed — Route 03 delay',    time: '1 hr'   },
  { Icon: TrendingUp,    c: '#2E9E2E', bg: 'rgba(46,158,46,0.1)',  msg: 'Revenue target hit — ₹1.24L today',   time: '2 hr'   },
];

// ── Route status badge ────────────────────────────────────────────────────────
function RouteStatusBadge({ status }: { status: string }) {
  const v = status === 'active' ? 'green' : status === 'noDriver' || status === 'noBus' ? 'amber' : status === 'overloaded' || status === 'breakdown' ? 'red' : 'muted';
  const l = status === 'active' ? 'Running' : status === 'noDriver' ? 'No Driver' : status === 'noBus' ? 'No Bus' : status === 'overloaded' ? 'Overloaded' : status === 'breakdown' ? 'Breakdown' : 'Suspended';
  return <span style={badgeStyle(v as any)}>{l}</span>;
}

// ── Main ──────────────────────────────────────────────────────────────────────
interface Props { t: AdminT; onBroadcast: () => void; onNavigate: (s: AdminSection) => void; onAddRoute: () => void; }

export function OverviewSection({ t, onBroadcast, onNavigate, onAddRoute }: Props) {
  const [routeFilter, setRouteFilter] = useState<'all' | 'running' | 'issues'>('all');
  const [viewRoute, setViewRoute] = useState<Route | null>(null);
  const filteredRoutes = routeFilter === 'all' ? ROUTES_ADMIN
    : routeFilter === 'running' ? ROUTES_ADMIN.filter(r => r.status === 'active')
    : ROUTES_ADMIN.filter(r => r.status !== 'active' && r.status !== 'suspended');

  const COLS = '56px 1fr 190px 110px 160px 110px 64px';

  // Revenue KPI from last data point
  const lastRevenue = REVENUE_TREND[REVENUE_TREND.length - 1];
  const prevRevenue = REVENUE_TREND[REVENUE_TREND.length - 2];
  const revGrowthPct = Math.round(((lastRevenue.online + lastRevenue.college) - (prevRevenue.online + prevRevenue.college)) / (prevRevenue.online + prevRevenue.college) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

      {/* ── Hero — with campus buses image ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', position: 'relative', display: 'flex', minHeight: 120 }}>
        {/* Orange left accent */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: '#F54E02', zIndex: 2 }} />

        {/* Left: text content */}
        <div style={{ flex: 1, padding: '20px 24px 20px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 1, position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, letterSpacing: '0.065em', textTransform: 'uppercase', marginBottom: 6 }}>Sunday, 5 Apr 2026 · Academic Year 2025–26</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', marginBottom: 10 }}>Bus & Transport Overview</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
            <span style={{ fontSize: 12, color: t.tSec }}>12 buses · 10 routes · 847 active passes</span>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: t.tMut, display: 'inline-block' }} />
            <span style={{ fontSize: 12, color: '#2E9E2E', fontWeight: 600 }}>8 routes active now</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={onBroadcast} style={{ height: 38, padding: '0 16px', borderRadius: 10, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Megaphone size={14} /> Broadcast
            </button>
            <button onClick={onAddRoute} style={{ height: 38, padding: '0 16px', borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 2px 12px rgba(245,78,2,0.3)' }}>
              <Plus size={14} /> Add Route
            </button>
          </div>
        </div>

        {/* Right: campus buses image */}
        <div style={{ width: 340, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
          {/* Fade-left gradient for seamless blend */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, background: `linear-gradient(to right, ${t.bgCard}, transparent)`, zIndex: 1 }} />
          <img
            src={campusBusesImage.src}
            alt="Sharda Campus Buses"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 55%', display: 'block' }}
          />
        </div>
      </div>

      {/* ── KPI Row ── */}
      <div style={{ display: 'flex', gap: 14 }}>
        <KpiCard t={t} icon={Truck}         label="Total Buses"     value="12"     sub="10 active · 2 maintenance"   featured />
        <KpiCard t={t} icon={MapPin}        label="Active Routes"   value="8"      sub="of 10 total routes"          badge="2 suspended"   badgeVariant="amber" />
        <KpiCard t={t} icon={GraduationCap} label="Pass Holders"    value="847"    sub="94% avg. occupancy"          badge="+12 this week" badgeVariant="green" />
        <KpiCard t={t} icon={IndianRupee}   label="Today's Revenue" value="₹1.24L" sub="fee collections"            badge="+₹8,200"       badgeVariant="green" />
      </div>

      {/* ── Charts ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 14 }}>

        {/* Revenue Trend — area chart */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <div style={{ ...TH_STYLE, color: t.tMut, marginBottom: 4 }}>Revenue Trend</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: t.tPri }}>Daily Collections — Last 8 Points</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
              {/* Growth badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(46,158,46,0.1)', border: '1px solid rgba(46,158,46,0.25)', padding: '4px 10px', borderRadius: 8 }}>
                <ArrowUpRight size={12} color="#2E9E2E" />
                <span style={{ fontSize: 12, fontWeight: 700, color: '#2E9E2E' }}>+{revGrowthPct}% vs prev</span>
              </div>
              {/* Legend */}
              <div style={{ display: 'flex', gap: 12 }}>
                {[['#F54E02', 'Total'], ['#2E9E2E', 'Online']].map(([c, l]) => (
                  <div key={String(l)} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ width: 20, height: 3, background: String(c), display: 'inline-block', borderRadius: 2 }} />
                    <span style={{ fontSize: 10, color: t.tMut }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <RevenueChart t={t} />
        </div>

        {/* Route Utilization */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px 22px' }}>
          <div style={{ ...TH_STYLE, color: t.tMut, marginBottom: 4 }}>Route Utilization</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: t.tPri, marginBottom: 18 }}>Occupancy by Route</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {ROUTE_UTILIZATION.map((r, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: t.tPri }}>{r.route}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: r.color }}>{r.pct}%</span>
                </div>
                <div style={{ height: 6, borderRadius: 999, background: t.bgSec, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${r.pct}%`, background: r.color, borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px 22px' }}>
        <div style={{ ...TH_STYLE, color: t.tMut, marginBottom: 16 }}>Quick Actions</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
          {[
            { Icon: ClipboardList, label: 'Approve Bookings',  sub: '23 pending',         featured: true,  go: () => onNavigate('bookings')   },
            { Icon: MapPin,        label: 'Manage Routes',     sub: '2 need attention',   featured: false, go: () => onNavigate('routes')     },
            { Icon: Truck,         label: 'Vehicle Status',    sub: '1 breakdown alert',  featured: false, go: () => onNavigate('fleet')      },
            { Icon: AlertTriangle, label: 'Complaints',        sub: '14 open cases',      featured: false, go: () => onNavigate('complaints') },
          ].map((q, i) => (
            <button key={i} onClick={q.go}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10, padding: '18px', borderRadius: 12, border: `1px solid ${q.featured ? '#F54E02' : t.border}`, background: q.featured ? 'rgba(245,78,2,0.06)' : 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = q.featured ? 'rgba(245,78,2,0.1)' : t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = q.featured ? 'rgba(245,78,2,0.06)' : 'transparent'}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: q.featured ? '#F54E02' : 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <q.Icon size={18} color={q.featured ? '#fff' : '#F54E02'} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, marginBottom: 2 }}>{q.label}</div>
                <div style={{ fontSize: 11, color: t.tMut }}>{q.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── 2-column: Pending | Activity ── (Bus Status removed) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, alignItems: 'start' }}>
        {/* Pending */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ClipboardList size={16} color="#F54E02" />
              <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Pending Requests</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, background: '#F54E02', color: '#fff', borderRadius: 999, padding: '2px 8px' }}>23</span>
          </div>
          {BOOKING_REQUESTS.filter(b => b.status === 'pending').slice(0, 4).map((b, i, arr) => (
            <PendingRow key={b.id} b={b} t={t} last={i === arr.length - 1} />
          ))}
          <button onClick={() => onNavigate('bookings')} style={{ width: '100%', padding: '11px 20px', border: 'none', borderTop: `1px solid ${t.border}`, background: 'transparent', color: '#F54E02', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            View All <ChevronRight size={13} />
          </button>
        </div>

        {/* Activity */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BellRing size={16} color="#F54E02" />
              <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Recent Activity</span>
            </div>
            <button onClick={() => onNavigate('activity')} style={{ fontSize: 11, color: '#F54E02', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>See all</button>
          </div>
          {ACTIVITY.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '12px 20px', borderBottom: i < ACTIVITY.length - 1 ? `1px solid ${t.border}` : 'none' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                <a.Icon size={14} color={a.c} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: t.tPri, lineHeight: 1.5, marginBottom: 2 }}>{a.msg}</div>
                <div style={{ fontSize: 10, color: t.tMut }}>{a.time} ago</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Routes Table ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: t.tPri }}>Routes Overview</div>
            <div style={{ fontSize: 11, color: t.tMut, marginTop: 2 }}>10 routes · today's snapshot</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {(['all', 'running', 'issues'] as const).map(key => (
              <button key={key} onClick={() => setRouteFilter(key)}
                style={{ height: 30, padding: '0 12px', borderRadius: 7, border: routeFilter === key ? 'none' : `1px solid ${t.border}`, background: routeFilter === key ? '#F54E02' : 'transparent', color: routeFilter === key ? '#fff' : t.tSec, fontSize: 12, fontWeight: routeFilter === key ? 600 : 400, cursor: 'pointer' }}>
                {key === 'all' ? 'All' : key === 'running' ? 'Running' : 'Needs Attention'}
              </button>
            ))}
            <button style={{ height: 30, padding: '0 10px', borderRadius: 7, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Filter size={12} /> Export
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, height: 44, padding: '0 20px', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
          {['Route', 'Name', 'Bus · Driver', 'Stops / Distance', 'Occupancy', 'Status', ''].map(h => (
            <span key={h} style={{ ...TH_STYLE, color: t.tMut, display: 'flex', alignItems: 'center' }}>{h}</span>
          ))}
        </div>

        {filteredRoutes.map((r, i) => {
          const [occ, cap] = r.capacity.split('/').map(Number);
          const pct = cap > 0 ? Math.round((occ / cap) * 100) : 0;
          const occColor = '#F54E02';
          const needsAction = r.status !== 'active' && r.status !== 'suspended';
          const accentColor = r.status === 'overloaded' || r.status === 'breakdown' ? '#D93030' : needsAction ? '#B07D0A' : 'transparent';
          return (
            <div key={r.id}
              style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, alignItems: 'center', minHeight: 64, padding: '0 20px', borderBottom: i < filteredRoutes.length - 1 ? `1px solid ${t.border}` : 'none', borderLeft: `3px solid ${accentColor}`, transition: 'background 0.12s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>

              <div style={{ width: 36, height: 36, borderRadius: 9, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#F54E02' }}>{r.num}</span>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{r.name}</div>
                <div style={{ fontSize: 11, color: t.tMut }}>{r.monthlyFee}/mo</div>
              </div>

              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>{r.busNo}</div>
                <div style={{ fontSize: 11, color: r.status === 'noDriver' ? '#B07D0A' : t.tMut, fontStyle: r.status === 'noDriver' ? 'italic' : 'normal' }}>{r.driver || '—'}</div>
              </div>

              <div>
                <div style={{ fontSize: 12, color: t.tPri }}>{r.stops} stops</div>
                <div style={{ fontSize: 11, color: t.tMut }}>{r.distance}</div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color: t.tMut }}>{r.capacity} seats</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: pct > 0 ? occColor : t.tMut }}>{pct > 0 ? `${pct}%` : '—'}</span>
                </div>
                <div style={{ height: 4, borderRadius: 999, background: t.border }}>
                  {pct > 0 && <div style={{ height: '100%', width: `${pct}%`, background: occColor, borderRadius: 999 }} />}
                </div>
              </div>

              <RouteStatusBadge status={r.status} />

              <button
                onClick={() => setViewRoute(r)}
                style={{ ...actionBtn(t) }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = t.bgSec; (e.currentTarget as HTMLElement).style.color = '#F54E02'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = t.tMut; }}>
                <Eye size={15} />
              </button>
            </div>
          );
        })}
      </div>

      {/* View Route Modal */}
      {viewRoute && <ViewRouteModal t={t} route={viewRoute} onClose={() => setViewRoute(null)} />}
    </div>
  );
}