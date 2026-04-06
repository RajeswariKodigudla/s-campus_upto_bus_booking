import {
  GraduationCap, Signal, Clock, TrendingUp,
  StopCircle, Play, QrCode, AlertTriangle,
  Phone, ChevronRight, Truck, BellRing, CalendarDays,
  Users,
} from 'lucide-react';
import type { DrvT, Duty, View, TabKey } from '../driverData';

interface Props {
  t: DrvT; duty: Duty; setDuty: (d: Duty) => void;
  tripActive: boolean; setTripActive: (v: boolean) => void;
  setView: (v: View) => void; setTab: (t: TabKey) => void;
}

export function HomeTab({ t, duty, setDuty, tripActive, setTripActive, setView, setTab }: Props) {
  const br = t.br;

  const KPIS = [
    {
      featured: true,
      Icon: GraduationCap, label: 'Students Today', value: '80',
      chips: ['38', '42'], chipSub: 'Across 2 completed trips',
    },
    {
      featured: false, iconBg: 'rgba(245,78,2,0.15)', iconColor: br,
      Icon: Signal, label: 'On the Bus Now', value: '42',
      badge: '● Live', badgeColor: br, badgeBg: 'rgba(245,78,2,0.12)',
      sub: 'Stop 7 / 12 — evening trip',
    },
    {
      featured: false, iconBg: 'rgba(245,78,2,0.15)', iconColor: br,
      Icon: Clock, label: 'Duty Hours', value: '6h 15m',
      badge: '● Active', badgeColor: br, badgeBg: 'rgba(245,78,2,0.12)',
      sub: 'Since 06:30 AM today',
    },
    {
      featured: false, iconBg: 'rgba(245,78,2,0.15)', iconColor: br,
      Icon: TrendingUp, label: 'Distance Today', value: '48.2 km',
      badge: '● On Route', badgeColor: br, badgeBg: 'rgba(245,78,2,0.12)',
      sub: 'Total driven today',
    },
  ];

  const SCHEDULE = [
    { status: 'done',     name: 'Morning Trip', time: '06:30 – 09:15 AM', detail: '38 students · Route 03 North', students: 38 },
    { status: 'live',     name: 'Evening Trip', time: '04:00 – 06:45 PM', detail: '42 students · Stop 7 of 12',   students: 42 },
    { status: 'upcoming', name: 'Night Trip',   time: '08:00 – 10:00 PM', detail: 'Est. 28 students',              students: 28 },
  ];

  const QUICK = [
    { Icon: tripActive ? StopCircle : Play, label: tripActive ? 'End Trip' : 'Start Trip', sub: tripActive ? 'Running · 1h 12m' : 'Tap to begin', color: br, featured: tripActive, action: () => setView(tripActive ? 'endTrip' : 'startTrip') },
    { Icon: QrCode,          label: 'Mark Attendance', sub: 'Scan or manual entry',    color: br,        featured: false, action: () => setTab('passengers') },
    { Icon: AlertTriangle,   label: 'Report Issue',    sub: 'Breakdown or accident',   color: '#D93030', featured: false, action: () => setView('reportIssue') },
    { Icon: Phone,           label: 'Call Admin',      sub: 'Contact transport office', color: br,        featured: false, action: () => {} },
  ];

  const ALERTS = [
    { msg: 'Traffic jam near Koyambedu — allow +15 min', src: 'Transport Office', time: '12 min ago' },
    { msg: 'Admin assigned 3 new students to Route 03',    src: 'Admin System',     time: '6:00 AM'   },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Greeting Hero ── */}
      <div style={{
        background: t.bgCard, border: `1px solid ${t.border}`,
        borderRadius: 16, overflow: 'hidden', position: 'relative',
      }}>
        {/* Left accent bar */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: `linear-gradient(180deg, #F54E02 0%, #C93A00 100%)` }} />

        <div style={{ padding: '18px 24px 18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: t.tMut, letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>Thursday, April 2, 2026</span>
              <span style={{ width: 3, height: 3, borderRadius: '50%', background: t.bStr, display: 'inline-block' }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: t.tMut, letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>Academic Year 2025–26</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', marginBottom: 8 }}>
              Good morning, Rajesh
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' as const }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 8, padding: '5px 11px' }}>
                <Truck size={13} color={br} />
                <span style={{ fontSize: 12, fontWeight: 600, color: br }}>Route 03 — North</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.bgSec, border: `1px solid ${t.border}`, borderRadius: 8, padding: '5px 11px' }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: t.tSec }}>Bus 03</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div className="drv-pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: duty === 'on' ? '#2E9E2E' : duty === 'break' ? '#E8A800' : '#6B7280' }} />
                <span style={{ fontSize: 12, color: t.tSec }}>{duty === 'on' ? 'On Duty' : duty === 'break' ? 'On Break' : 'Off Duty'}</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            {/* Duty toggle - compact */}
            <div style={{ display: 'flex', background: t.bgSec, borderRadius: 10, padding: 3, gap: 2 }}>
              {(['off', 'on', 'break'] as Duty[]).map(s => (
                <button key={s} onClick={() => setDuty(s)} style={{
                  height: 36, padding: '0 12px', borderRadius: 8, border: 'none',
                  background: duty === s ? (s === 'on' ? br : s === 'break' ? '#E8A800' : t.bStr) : 'transparent',
                  color: duty === s ? '#fff' : t.tSec,
                  fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' as const,
                }}>{s === 'off' ? 'Off' : s === 'on' ? 'On Duty' : 'Break'}</button>
              ))}
            </div>
            <button onClick={() => setView(tripActive ? 'endTrip' : 'startTrip')}
              style={{ height: 44, padding: '0 20px', borderRadius: 10, border: 'none', background: br, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 2px 12px rgba(245,78,2,0.35)' }}>
              {tripActive
                ? <><StopCircle style={{ width: 15, height: 15 }} /> End Trip</>
                : <><Play       style={{ width: 15, height: 15 }} /> Start Trip</>
              }
            </button>
          </div>
        </div>
      </div>

      {/* ── KPI Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 14 }}>
        {KPIS.map((k, i) => k.featured ? (
          <div key={i} style={{ background: `linear-gradient(145deg, #F54E02 0%, #C93A00 100%)`, borderRadius: 14, padding: '20px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
            <div style={{ position: 'absolute', bottom: -10, left: -10, width: 60, height: 60, borderRadius: '50%', background: 'rgba(0,0,0,0.08)' }} />
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <k.Icon style={{ width: 22, height: 22, color: '#fff' }} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 8 }}>{k.label}</div>
            <div style={{ fontSize: 36, fontWeight: 700, color: '#fff', fontFamily: "'DM Sans',sans-serif", lineHeight: 1, marginBottom: 10 }}>{k.value}</div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
              {k.chips?.map((c, ci) => (
                <span key={ci} style={{ fontSize: 12, fontWeight: 600, color: '#fff', background: 'rgba(255,255,255,0.22)', borderRadius: 6, padding: '2px 10px' }}>{c}</span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)' }}>{k.chipSub}</div>
          </div>
        ) : (
          <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: k.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <k.Icon style={{ width: 20, height: 20, color: k.iconColor }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: k.badgeColor, background: k.badgeBg, padding: '3px 9px', borderRadius: 5 }}>{k.badge}</span>
            </div>
            <div style={{ fontSize: 11, color: t.tMut, marginBottom: 5, textTransform: 'uppercase' as const, letterSpacing: '0.05em', fontWeight: 600 }}>{k.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 5 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: t.tSec }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Today's Schedule ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CalendarDays size={16} color={br} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Today's Schedule</div>
              <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>3 trips · Route 03 — North Campus Loop</div>
            </div>
          </div>
          <button onClick={() => setView('schedule')} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 500, color: br, background: 'none', border: 'none', cursor: 'pointer' }}>
            Full Schedule <ChevronRight size={14} />
          </button>
        </div>

        {/* Trip rows */}
        {SCHEDULE.map((s, i) => {
          const isDone = s.status === 'done';
          const isLive = s.status === 'live';
          const isUpcoming = s.status === 'upcoming';
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px',
              borderBottom: i < 2 ? `1px solid ${t.border}` : 'none',
              background: isLive ? t.brBg : 'transparent',
              borderLeft: isLive ? `3px solid ${br}` : '3px solid transparent',
              transition: 'all 0.15s',
            }}>
              {/* Status dot + time */}
              <div style={{ width: 72, flexShrink: 0, textAlign: 'right' as const }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6, marginBottom: 3 }}>
                  <div className={isLive ? 'drv-ring' : ''} style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: isDone ? '#2E9E2E' : isLive ? br : t.bStr,
                  }} />
                </div>
                <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: t.tMut, lineHeight: 1.3 }}>
                  {s.time.split('–')[0].trim()}
                </div>
              </div>

              {/* Main content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: isLive ? br : t.tPri }}>{s.name}</span>
                  {isDone && <span style={{ fontSize: 10, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.12)', padding: '2px 8px', borderRadius: 4 }}>DONE</span>}
                  {isLive && <span className="drv-pulse" style={{ fontSize: 10, fontWeight: 700, color: '#fff', background: br, padding: '2px 8px', borderRadius: 4 }}>● LIVE</span>}
                  {isUpcoming && <span style={{ fontSize: 10, fontWeight: 700, color: t.tMut, background: t.bgSec, padding: '2px 8px', borderRadius: 4 }}>UPCOMING</span>}
                </div>
                <div style={{ fontSize: 12, color: t.tSec }}>{s.detail}</div>
              </div>

              {/* Time range */}
              <div style={{ textAlign: 'right' as const, flexShrink: 0 }}>
                <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono',monospace", color: t.tMut }}>{s.time}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4, marginTop: 4 }}>
                  <Users size={12} color={t.tMut} />
                  <span style={{ fontSize: 11, color: t.tMut }}>{s.students} students</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Quick Actions ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 16 }}>Quick Actions</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
          {QUICK.map((q, i) => (
            <button key={i} onClick={q.action}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, padding: '16px', borderRadius: 12, border: `1px solid ${q.featured ? br : t.border}`, background: q.featured ? t.brBg : t.bgCard, cursor: 'pointer', textAlign: 'left' as const, transition: 'all 0.15s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = q.featured ? t.brBg : t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = q.featured ? t.brBg : t.bgCard}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: q.featured ? br : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <q.Icon style={{ width: 18, height: 18, color: q.featured ? '#fff' : q.color }} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{q.label}</div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 2 }}>{q.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Recent Alerts ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BellRing size={15} color={br} />
            <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Recent Alerts</span>
          </div>
          <button onClick={() => setView('notifications')} style={{ fontSize: 13, color: br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
            See all <ChevronRight size={13} />
          </button>
        </div>
        {ALERTS.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '14px 20px', borderBottom: i < ALERTS.length - 1 ? `1px solid ${t.border}` : 'none' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: t.brBg, border: `1px solid ${t.brBd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <BellRing size={16} color={br} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: t.tPri, lineHeight: 1.45, marginBottom: 3 }}>{a.msg}</div>
              <div style={{ fontSize: 11, color: t.tMut }}>{a.src} · {a.time}</div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}