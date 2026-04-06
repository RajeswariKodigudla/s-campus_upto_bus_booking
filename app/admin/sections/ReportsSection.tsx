import { useState } from 'react';
import { IndianRupee, Download, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { AdminT } from '../adminBusData';
import { REVENUE_TREND, WEEKLY_BOARDING, ROUTE_PERF, TOP_COMPLAINTS } from '../adminBusData';
import { TH_STYLE, badgeStyle } from '../tableStyles';

type Period = 'today' | 'week' | 'month' | 'quarter';

const DONUT = [
  { name: 'Monthly Passes', value: 78, color: '#F54E02' },
  { name: 'One-Time Trips', value: 22, color: '#A09990' },
];

function AreaTip({ active, payload, label, t }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 9, padding: '8px 12px', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
      <div style={{ fontSize: 10, color: t.tMut, marginBottom: 5 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
          <span style={{ width: 7, height: 7, borderRadius: 2, background: p.color, display: 'inline-block' }} />
          <span style={{ fontSize: 11, color: t.tSec }}>{p.name}:</span>
          <span style={{ fontSize: 11, fontWeight: 600, color: t.tPri }}>₹{p.value?.toLocaleString('en-IN')}</span>
        </div>
      ))}
    </div>
  );
}

function BarTip({ active, payload, label, t }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 9, padding: '8px 12px', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
      <div style={{ fontSize: 10, color: t.tMut, marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#F54E02' }}>{payload[0]?.value?.toLocaleString()} students</div>
    </div>
  );
}

export function ReportsSection({ t }: { t: AdminT }) {
  const [period, setPeriod] = useState<Period>('month');

  // Route performance: Route# | Name | Passes | Revenue | Occupancy | On-Time | Complaints
  const PERF_COLS = '72px 1fr 80px 120px 100px 80px 100px';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

      {/* ── Page header ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Reports & Analytics</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}>Transport performance data and revenue overview</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Calendar size={14} /> Apr 2026
          </button>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* Period tabs */}
      <div style={{ display: 'flex', gap: 6 }}>
        {([{ key: 'today', label: 'Today' }, { key: 'week', label: 'This Week' }, { key: 'month', label: 'This Month' }, { key: 'quarter', label: 'This Quarter' }] as { key: Period; label: string }[]).map(({ key, label }) => (
          <button key={key} onClick={() => setPeriod(key)}
            style={{ height: 34, padding: '0 14px', borderRadius: 8, border: period === key ? 'none' : `1px solid ${t.border}`, background: period === key ? '#F54E02' : 'transparent', color: period === key ? '#fff' : t.tSec, fontSize: 12, fontWeight: period === key ? 600 : 400, cursor: 'pointer' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── KPI cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { label: 'Total Revenue',       value: '₹12,19,680', sub: 'this month',    badge: '+8%',         bv: 'green' as const },
          { label: 'Online Payments',     value: '₹9,84,240',  sub: '81% of total', badge: 'Online',      bv: 'green' as const },
          { label: 'College Payments',    value: '₹2,35,440',  sub: '19% of total', badge: 'At college',  bv: 'muted' as const },
          { label: 'Pending Collection',  value: '₹72,000',    sub: '60 students',  badge: 'Collect now', bv: 'amber' as const },
        ].map(({ label, value, sub, badge, bv }) => (
          <div key={label} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <IndianRupee size={20} color="#F54E02" />
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.065em' }}>{label}</div>
              <span style={badgeStyle(bv)}>{badge}</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 3 }}>{value}</div>
            <div style={{ fontSize: 12, color: t.tSec }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* ── Charts row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 14 }}>
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 4 }}>Revenue Trend — Last 30 Days</div>
          <div style={{ fontSize: 11, color: t.tMut, marginBottom: 16 }}>Online vs college payments</div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={REVENUE_TREND}>
              <defs>
                <linearGradient id="rpt-gOnline" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#F54E02" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#F54E02" stopOpacity={0}   />
                </linearGradient>
                <linearGradient id="rpt-gCollege" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8A8480" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8A8480" stopOpacity={0}    />
                </linearGradient>
              </defs>
              <XAxis key="rpt-xaxis" dataKey="date" tick={{ fontSize: 10, fill: t.tMut }} axisLine={false} tickLine={false} />
              <YAxis key="rpt-yaxis" tick={{ fontSize: 10, fill: t.tMut }} axisLine={false} tickLine={false} width={44} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip key="rpt-tooltip" content={(props: any) => <AreaTip {...props} t={t} />} />
              <Area key="rpt-area-online"  type="monotone" dataKey="online"  name="Online"  stroke="#F54E02" strokeWidth={2}   fill="url(#rpt-gOnline)"  />
              <Area key="rpt-area-college" type="monotone" dataKey="college" name="College" stroke="#8A8480" strokeWidth={1.5} fill="url(#rpt-gCollege)" strokeDasharray="4 3" />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 6 }}>
            {[['#F54E02', 'Online Payment'], ['#8A8480', 'College Payment']].map(([c, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: c, display: 'inline-block' }} />
                <span style={{ fontSize: 11, color: t.tMut }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 4 }}>Pass Type Distribution</div>
          <div style={{ fontSize: 11, color: t.tMut, marginBottom: 16 }}>847 total active passes</div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: 150, height: 150 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie key="rpt-pie" data={DONUT} cx="50%" cy="50%" innerRadius={44} outerRadius={68} dataKey="value" strokeWidth={0}>
                    {DONUT.map((entry, i) => <Cell key={`rpt-cell-${i}`} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri }}>847</div>
                <div style={{ fontSize: 9, color: t.tMut }}>passes</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
            {DONUT.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ width: 9, height: 9, borderRadius: 2, background: d.color, display: 'inline-block' }} />
                  <span style={{ fontSize: 12, color: t.tSec }}>{d.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: t.tPri }}>{Math.round(847 * d.value / 100)}</span>
                  <span style={{ fontSize: 11, color: t.tMut }}>{d.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Route Performance Table ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${t.border}` }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Route Performance</div>
          <div style={{ fontSize: 11, color: t.tMut, marginTop: 2 }}>This month's snapshot</div>
        </div>

        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: PERF_COLS, gap: 12, height: 44, padding: '0 20px', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
          {['Route', 'Route Name', 'Passes', 'Revenue', 'Occupancy', 'On-Time', 'Complaints'].map(h => (
            <span key={h} style={{ ...TH_STYLE, color: t.tMut, display: 'flex', alignItems: 'center' }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {ROUTE_PERF.map((r, i) => {
          const names = ['North Loop', 'South Extension', 'East Corridor', 'West Bypass'];
          const onTimePct = r.onTime;
          const oc = onTimePct >= 90 ? '#2E9E2E' : onTimePct >= 75 ? '#B07D0A' : '#D93030';
          const cc = r.complaints > 5 ? '#D93030' : t.tSec;
          return (
            <div key={i}
              style={{ display: 'grid', gridTemplateColumns: PERF_COLS, gap: 12, alignItems: 'center', minHeight: 60, padding: '0 20px', borderBottom: i < ROUTE_PERF.length - 1 ? `1px solid ${t.border}` : 'none', transition: 'background 0.12s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>

              {/* Route # */}
              <div style={{ width: 36, height: 36, borderRadius: 9, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#F54E02' }}>{r.route.replace('Route ', '')}</span>
              </div>

              {/* Name */}
              <span style={{ fontSize: 13, fontWeight: 500, color: t.tPri }}>{r.route} — {names[i] || ''}</span>

              {/* Passes */}
              <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{r.passes}</span>

              {/* Revenue */}
              <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{r.revenue}</span>

              {/* Occupancy */}
              <span style={{ fontSize: 13, color: t.tSec }}>{r.occupancy}</span>

              {/* On-time */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                {onTimePct >= 90 ? <TrendingUp size={12} color={oc} /> : <TrendingDown size={12} color={oc} />}
                <span style={{ fontSize: 13, fontWeight: 600, color: oc }}>{onTimePct}%</span>
              </div>

              {/* Complaints */}
              <span style={{ fontSize: 13, fontWeight: r.complaints > 5 ? 700 : 400, color: cc }}>{r.complaints}</span>
            </div>
          );
        })}
      </div>

      {/* ── Bottom charts ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {/* Weekly boardings */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 4 }}>Daily Boardings</div>
          <div style={{ fontSize: 11, color: t.tMut, marginBottom: 16 }}>This week</div>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={WEEKLY_BOARDING} barCategoryGap="40%">
              <XAxis key="rpt-bar-xaxis" dataKey="day" tick={{ fontSize: 11, fill: t.tMut }} axisLine={false} tickLine={false} />
              <YAxis key="rpt-bar-yaxis" tick={{ fontSize: 10, fill: t.tMut }} axisLine={false} tickLine={false} width={32} />
              <Tooltip key="rpt-bar-tooltip" content={(props: any) => <BarTip {...props} t={t} />} />
              <Bar key="rpt-bar-students" dataKey="students" fill="#F54E02" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top complaints */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 4 }}>Top Complaints</div>
          <div style={{ fontSize: 11, color: t.tMut, marginBottom: 16 }}>This month · by category</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {TOP_COMPLAINTS.map((c, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: t.tSec }}>{c.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: t.tPri }}>{c.count}</span>
                </div>
                <div style={{ height: 5, borderRadius: 999, background: 'rgba(138,132,128,0.15)' }}>
                  <div style={{ height: '100%', width: `${(c.count / 18) * 100}%`, background: '#F54E02', borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}