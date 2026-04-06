import {
  Clock, AlertTriangle, IndianRupee, Wrench, ShieldCheck,
  CheckCircle2, XCircle, IdCard, UserCheck, Zap, OctagonAlert,
  ChevronRight, Users, MapPin, Bus, TrendingUp, Radio,
} from 'lucide-react';
import type { DrvT } from '../driver/driverData';
import { DRIVER_ANIM } from '../driver/driverData';
const busHeroImage = { src: '/assets/e084ba7d7d59e2314fc54fd9c9bd75841b5fb901.png' };

interface Props {
  t: DrvT;
  onBroadcast: () => void;
  onEmergency: () => void;
  onNavigate: (section: string) => void;
}

// ── Live fleet data ───────────────────────────────────────────────────────────
const FLEET_LIVE = [
  { busNo: 'Bus 01', route: 'Route 01 — North Campus Loop', driver: 'Rajesh Kumar',  stop: 7,  totalStops: 12, occupancy: 38, capacity: 42, status: 'running'  as const, eta: '06 min' },
  { busNo: 'Bus 02', route: 'Route 02 — South Extension',   driver: 'Suresh Pillai', stop: 5,  totalStops: 9,  occupancy: 31, capacity: 35, status: 'running'  as const, eta: '14 min' },
  { busNo: 'Bus 03', route: 'Route 03 — East Corridor',     driver: 'No Driver',     stop: 0,  totalStops: 11, occupancy: 0,  capacity: 42, status: 'nodriver' as const, eta: '—'     },
  { busNo: 'Bus 04', route: 'Route 04 — West Bypass',       driver: 'Mohan Das',     stop: 9,  totalStops: 14, occupancy: 42, capacity: 42, status: 'delayed'  as const, eta: '+22 min' },
  { busNo: 'Bus 05', route: 'Route 05 — Central Loop',      driver: 'Karthik Raj',   stop: 3,  totalStops: 10, occupancy: 28, capacity: 42, status: 'running'  as const, eta: '09 min' },
];

// ── Pending actions ───────────────────────────────────────────────────────────
const PENDING_ACTIONS = [
  { icon: Clock,         color: '#E8A800', bg: 'rgba(232,168,0,0.14)',  msg: '23 booking requests pending review', section: 'bookings'   },
  { icon: AlertTriangle, color: '#D93030', bg: 'rgba(217,48,48,0.14)',  msg: 'Breakdown — Bus 04 (Route 04)',      section: 'complaints' },
  { icon: IndianRupee,   color: '#E8A800', bg: 'rgba(232,168,0,0.14)',  msg: '5 payments to verify',              section: 'bookings'   },
  { icon: XCircle,       color: '#D93030', bg: 'rgba(217,48,48,0.14)',  msg: 'Route 03 has no driver assigned',   section: 'routes'     },
  { icon: Wrench,        color: '#F54E02', bg: 'rgba(245,78,2,0.14)',   msg: 'Bus 02 service overdue 12 days',    section: 'fleet'      },
  { icon: ShieldCheck,   color: '#D93030', bg: 'rgba(217,48,48,0.14)',  msg: 'Bus 04 insurance expires in 8 days',section: 'fleet'      },
];

// ── Recent activity ───────────────────────────────────────────────────────────
const RECENT_ACTIVITY = [
  { Icon: CheckCircle2,  c: '#2E9E2E', bg: 'rgba(46,158,46,0.14)',   msg: 'Booking approved — Priya Sharma',      time: '5 min ago'  },
  { Icon: XCircle,       c: '#D93030', bg: 'rgba(217,48,48,0.14)',   msg: 'Booking rejected — route full',        time: '12 min ago' },
  { Icon: IdCard,        c: '#F54E02', bg: 'rgba(245,78,2,0.14)',    msg: 'Pass activated — BUS-2024-0847',       time: '18 min ago' },
  { Icon: UserCheck,     c: '#F54E02', bg: 'rgba(245,78,2,0.14)',    msg: 'Driver assigned — Suresh → Route 02', time: '1h ago'     },
  { Icon: AlertTriangle, c: '#E8A800', bg: 'rgba(232,168,0,0.14)',   msg: 'Complaint filed — Route 03 delay',    time: '1h ago'     },
  { Icon: Zap,           c: '#D93030', bg: 'rgba(217,48,48,0.14)',   msg: 'Breakdown reported — Bus 04',         time: '2h ago'     },
];

// ── Status config ─────────────────────────────────────────────────────────────
const statusCfg = {
  running:  { label: 'Running',   dot: '#2E9E2E', bg: 'rgba(46,158,46,0.14)',   border: 'rgba(46,158,46,0.35)'  },
  delayed:  { label: 'Delayed',   dot: '#E8A800', bg: 'rgba(232,168,0,0.14)',   border: 'rgba(232,168,0,0.35)'  },
  nodriver: { label: 'No Driver', dot: '#888',    bg: 'rgba(138,132,128,0.1)',  border: 'rgba(138,132,128,0.25)' },
};

// ── Component ─────────────────────────────────────────────────────────────────
export function AdminBusRightPanel({ t, onBroadcast, onEmergency, onNavigate }: Props) {
  const card: React.CSSProperties = {
    background: t.bgCard,
    border: `1px solid ${t.border}`,
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
  };
  const label: React.CSSProperties = {
    fontSize: 11, fontWeight: 700, color: t.tMut,
    textTransform: 'uppercase', letterSpacing: '0.07em',
    marginBottom: 12, display: 'block',
  };

  const running  = FLEET_LIVE.filter(b => b.status === 'running').length;
  const delayed  = FLEET_LIVE.filter(b => b.status === 'delayed').length;
  const noDriver = FLEET_LIVE.filter(b => b.status === 'nodriver').length;
  const totalOnBoard = FLEET_LIVE.reduce((sum, b) => sum + b.occupancy, 0);

  return (
    <div style={{
      width: 460, flexShrink: 0, overflowY: 'auto',
      padding: '16px', borderLeft: `1px solid ${t.border}`,
      background: t.bgApp, scrollbarWidth: 'none' as any,
    }}>
      <style>{DRIVER_ANIM}</style>
      <style>{`
        @keyframes emerPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(217,48,48,0.45); } 60% { box-shadow: 0 0 0 10px rgba(217,48,48,0); } }
        @keyframes liveFlash { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        .emer-pulse-btn { animation: emerPulse 2.2s ease-in-out infinite; }
        .live-dot { animation: liveFlash 1.8s ease-in-out infinite; }
      `}</style>

      {/* ── Quick Actions ── */}
      <div style={{ ...card, padding: '14px 16px' }}>
        <span style={label}>Quick Actions</span>
        {/* Single horizontal row */}
        <div style={{ display: 'flex', gap: 8 }}>
          {/* Broadcast */}
          <button onClick={onBroadcast}
            style={{ flex: 1, height: 42, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: '0 2px 14px rgba(245,78,2,0.32)', transition: 'box-shadow 0.18s', whiteSpace: 'nowrap' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 22px rgba(245,78,2,0.5)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 14px rgba(245,78,2,0.32)'}>
            <Radio size={13} /> Broadcast
          </button>
          {/* Emergency Stop — compact, pulsing */}
          <button onClick={onEmergency}
            className="emer-pulse-btn"
            style={{ flex: 1, height: 42, borderRadius: 10, border: '1.5px solid rgba(217,48,48,0.5)', background: 'rgba(217,48,48,0.07)', color: '#D93030', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'background 0.18s', whiteSpace: 'nowrap' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(217,48,48,0.15)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(217,48,48,0.07)'; }}>
            <OctagonAlert size={13} color="#D93030" /> Emergency Stop
          </button>
        </div>
      </div>

      {/* ── Active Fleet ── */}
      <div style={{ ...card }}>

        {/* Hero image banner */}
        <div style={{ position: 'relative', height: 160, overflow: 'hidden' }}>
          <img src={busHeroImage.src}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', display: 'block' }}
            alt="Bus on road" />
          {/* Gradient overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.75) 100%)' }} />
          {/* LIVE badge */}
          <div style={{ position: 'absolute', top: 14, right: 14, display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(46,158,46,0.5)', padding: '5px 12px', borderRadius: 999 }}>
            <span className="live-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block', flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 800, color: '#5FD080', letterSpacing: '0.08em' }}>LIVE</span>
          </div>
          {/* Title */}
          <div style={{ position: 'absolute', top: 14, left: 16 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}>Active Fleet</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>Real-time bus status</div>
          </div>
          {/* Stats at bottom of image */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 16px', background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 100%)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {[
                { val: String(FLEET_LIVE.length), lbl: 'Total'    },
                { val: String(running),            lbl: 'Running'  },
                { val: String(totalOnBoard),        lbl: 'On Board' },
                { val: String(delayed),             lbl: 'Delayed'  },
              ].map(({ val, lbl }, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', lineHeight: 1, fontFamily: "'DM Sans',sans-serif" }}>{val}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', marginTop: 3 }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status summary chips */}
        <div style={{ display: 'flex', gap: 6, padding: '10px 14px', borderBottom: `1px solid ${t.border}` }}>
          {[
            { label: `${running} Running`,   color: '#2E9E2E', bg: 'rgba(46,158,46,0.1)'  },
            { label: `${delayed} Delayed`,   color: '#E8A800', bg: 'rgba(232,168,0,0.1)'  },
            { label: `${noDriver} No Driver`,color: t.tMut,    bg: t.bgSec               },
          ].map(chip => (
            <div key={chip.label} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 999, background: chip.bg, border: `1px solid ${chip.color}22` }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: chip.color, flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: chip.color }}>{chip.label}</span>
            </div>
          ))}
        </div>

        {/* Bus cards */}
        <div style={{ padding: '4px 0' }}>
          {FLEET_LIVE.map((bus, i) => {
            const pct        = Math.round((bus.occupancy / bus.capacity) * 100);
            const fillColor  = '#F54E02';
            const cfg        = statusCfg[bus.status];
            const isNoDriver = bus.status === 'nodriver';
            const isDelayed  = bus.status === 'delayed';
            const isLast     = i === FLEET_LIVE.length - 1;

            return (
              <div key={i}
                style={{
                  padding: '12px 14px 13px',
                  borderBottom: isLast ? 'none' : `1px solid ${t.border}`,
                  borderLeft: `3px solid ${isDelayed ? '#E8A800' : isNoDriver ? t.border : 'transparent'}`,
                  opacity: isNoDriver ? 0.65 : 1,
                  transition: 'background 0.12s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
              >
                {/* Row 1: Bus icon + number + route + status */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 7 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: isDelayed ? 'rgba(232,168,0,0.1)' : isNoDriver ? t.bgSec : 'rgba(245,78,2,0.1)', border: `1px solid ${isDelayed ? 'rgba(232,168,0,0.25)' : isNoDriver ? t.border : 'rgba(245,78,2,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Bus size={16} color={isDelayed ? '#E8A800' : isNoDriver ? t.tMut : '#F54E02'} />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: t.tPri, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '0.02em' }}>{bus.busNo}</div>
                      <div style={{ fontSize: 12, color: t.tMut, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 160 }}>{bus.route.split('—')[1]?.trim() || bus.route}</div>
                    </div>
                  </div>
                  {/* Status pill */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 999, background: cfg.bg, border: `1px solid ${cfg.border}`, flexShrink: 0 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot, display: 'inline-block' }} />
                    <span style={{ fontSize: 11, fontWeight: 700, color: cfg.dot }}>{cfg.label}</span>
                  </div>
                </div>

                {/* Row 2: Driver + stop + ETA */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: isNoDriver ? 0 : 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {!isNoDriver ? (
                      <>
                        <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                          {bus.driver.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                        </div>
                        <span style={{ fontSize: 12, color: t.tSec }}>{bus.driver.split(' ')[0]}</span>
                      </>
                    ) : (
                      <span style={{ fontSize: 12, color: '#E8A800', fontWeight: 600 }}>⚠ Driver unassigned</span>
                    )}
                  </div>
                  {!isNoDriver && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={11} color="#F54E02" />
                        <span style={{ fontSize: 11, color: t.tMut }}>Stop <span style={{ fontWeight: 700, color: t.tPri }}>{bus.stop}/{bus.totalStops}</span></span>
                      </div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: isDelayed ? '#E8A800' : '#F54E02', background: isDelayed ? 'rgba(232,168,0,0.1)' : 'rgba(245,78,2,0.1)', padding: '2px 8px', borderRadius: 5 }}>{bus.eta}</div>
                    </div>
                  )}
                </div>

                {/* Row 3: Occupancy bar */}
                {!isNoDriver && (
                  <div>
                    <div style={{ height: 6, borderRadius: 999, background: 'rgba(138,132,128,0.12)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${fillColor}cc, ${fillColor})`, borderRadius: 999, transition: 'width 0.4s ease' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                      <span style={{ fontSize: 11, color: fillColor, fontWeight: 600 }}>{pct}% occupied</span>
                      <span style={{ fontSize: 11, color: t.tMut }}>{bus.occupancy}/{bus.capacity} seats</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer: on-schedule summary */}
        <div style={{ padding: '10px 14px', background: t.bgSec, borderTop: `1px solid ${t.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <TrendingUp size={12} color="#F54E02" />
              <span style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>3 of 5 routes on schedule</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#F54E02' }}>60%</span>
          </div>
          <div style={{ height: 4, borderRadius: 999, background: 'rgba(138,132,128,0.15)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '60%', background: 'linear-gradient(90deg, #F54E02 0%, #C93A00 100%)', borderRadius: 999 }} />
          </div>
        </div>
      </div>

      {/* ── Pending Actions ── */}
      <div style={{ ...card }}>
        <div style={{ padding: '14px 16px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
          <span style={{ ...label, marginBottom: 0 }}>Pending Actions</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', background: '#F54E02', padding: '2px 9px', borderRadius: 999 }}>23</span>
        </div>
        {PENDING_ACTIONS.map((a, i) => (
          <button key={i} onClick={() => onNavigate(a.section)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', borderTop: 'none', borderRight: 'none', borderLeft: 'none', borderBottom: i < PENDING_ACTIONS.length - 1 ? `1px solid ${t.border}` : 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'background 0.12s' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <a.icon size={14} color={a.color} />
            </div>
            <span style={{ flex: 1, fontSize: 12, color: t.tPri, lineHeight: 1.4 }}>{a.msg}</span>
            <ChevronRight size={13} color={t.tMut} />
          </button>
        ))}
      </div>

      {/* ── Recent Activity ── */}
      <div style={{ ...card, marginBottom: 0 }}>
        <div style={{ padding: '14px 16px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
          <span style={{ ...label, marginBottom: 0 }}>Recent Activity</span>
          <button style={{ fontSize: 12, color: '#F54E02', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>See all</button>
        </div>
        {RECENT_ACTIVITY.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '11px 16px', borderBottom: i < RECENT_ACTIVITY.length - 1 ? `1px solid ${t.border}` : 'none' }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <a.Icon size={13} color={a.c} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: t.tPri, lineHeight: 1.45, marginBottom: 2 }}>{a.msg}</div>
              <div style={{ fontSize: 10, color: t.tMut }}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}