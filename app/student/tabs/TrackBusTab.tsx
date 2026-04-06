import { Navigation, AlertTriangle, RefreshCw, Bus, Phone, MapPin, Users, Clock, CheckCircle2, Circle, CalendarDays, ChevronRight, Timer } from 'lucide-react';
const busTopImage = { src: '/assets/7f71dce3aadfaf2daf63b03858449321ff1538ab.png' };
import type { BusT } from '../busBData';
import { ROUTE_STOPS_LIVE } from '../busBData';

interface Props { t: BusT; isParent?: boolean; }

const childName = 'Priya Sharma';

// ── Bus Image Hero Card ───────────────────────────────────────────────────────
function BusImageHero({ t, isParent }: { t: BusT; isParent?: boolean }) {
  const br = t.br;
  const priyaBoarded = true;

  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bus size={16} color={br} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>
              {isParent ? `${childName}'s Bus` : 'Your Bus'}
            </div>
            <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>Route 03 — Evening Trip</div>
          </div>
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.13)', padding: '3px 9px', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 5 }}>
          <span className="drv-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block' }} />
          LIVE
        </span>
      </div>

      {/* Bus image with overlays */}
      <div style={{ position: 'relative', overflow: 'hidden', background: '#F0EDE8' }}>
        <img
          src={busTopImage.src}
          alt="Bus on road"
          style={{ width: '100%', height: 200, objectFit: 'cover', objectPosition: 'center', display: 'block' }}
        />
        {/* Bottom gradient */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, background: 'linear-gradient(transparent, rgba(0,0,0,0.55))' }} />

        {/* Bus plate — bottom left */}
        <div style={{ position: 'absolute', bottom: 12, left: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace", background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: 6, backdropFilter: 'blur(4px)' }}>
            Bus 03
          </span>
        </div>

        {/* Student-specific overlay — bottom right */}
        {isParent ? (
          <div style={{ position: 'absolute', bottom: 12, right: 16, background: priyaBoarded ? 'rgba(46,158,46,0.88)' : 'rgba(232,168,0,0.9)', borderRadius: 7, padding: '6px 13px', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={13} color="#fff" strokeWidth={2.5} />
            <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Priya is onboard</span>
          </div>
        ) : (
          <div style={{ position: 'absolute', bottom: 12, right: 16, background: 'rgba(245,78,2,0.9)', borderRadius: 7, padding: '6px 13px', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Timer size={13} color="#fff" />
            <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>8 min to your stop</span>
          </div>
        )}

        {/* Top-left context label */}
        <div style={{ position: 'absolute', top: 12, left: 16, background: 'rgba(0,0,0,0.5)', borderRadius: 6, padding: '5px 12px', backdropFilter: 'blur(4px)' }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>
            Heading to <span style={{ color: '#F54E02' }}>
              {isParent ? `Stop 4 — Vadapalani` : 'Your Stop 4'}
            </span>
          </span>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: `1px solid ${t.border}` }}>
        {(isParent ? [
          { Icon: CheckCircle2, val: 'Onboard ✓', sub: 'Priya boarded',  color: '#2E9E2E' },
          { Icon: MapPin,       val: 'Stop 4',    sub: 'Boarding stop',  color: t.tPri    },
          { Icon: Clock,        val: '06:20 PM',  sub: 'Drop ETA',       color: br        },
        ] : [
          { Icon: MapPin,  val: 'Stop 4',   sub: 'Your stop',  color: br        },
          { Icon: Timer,   val: '8 min',    sub: 'Arrives in', color: br        },
          { Icon: Users,   val: '38/42',    sub: 'On bus',     color: t.tPri    },
        ]).map((s, i) => (
          <div key={i} style={{ padding: '12px 8px', textAlign: 'center', borderRight: i < 2 ? `1px solid ${t.border}` : 'none' }}>
            <s.Icon size={14} color={s.color} style={{ marginBottom: 4 }} />
            <div style={{ fontSize: 13, fontWeight: 700, color: s.color, fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontSize: 10, color: t.tMut, marginTop: 3 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Driver info strip */}
      <div style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: t.brBg, border: `1px solid ${t.brBd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: br }}>RK</span>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>Rajesh Kumar · Driver</div>
            <div style={{ fontSize: 11, color: t.tMut }}>Route 03 — Evening · 42 students</div>
          </div>
        </div>
        <button style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Phone size={13} color={br} />
        </button>
      </div>
    </div>
  );
}

// ── Today's Schedule Card ─────────────────────────────────────────────────────
function ScheduleCard({ t }: { t: BusT }) {
  const br = t.br;
  const trips = [
    { status: 'done',     name: 'Morning Trip', time: '06:30 – 09:15 AM', detail: '38 students · Route 03' },
    { status: 'live',     name: 'Evening Trip', time: '04:00 – 06:45 PM', detail: '42 students · Stop 7 of 12' },
    { status: 'upcoming', name: 'Night Trip',   time: '08:00 – 10:00 PM', detail: 'Est. 28 students' },
  ];
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CalendarDays size={16} color={br} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Today's Schedule</div>
            <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>3 trips · Route 03</div>
          </div>
        </div>
      </div>
      {trips.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < 2 ? `1px solid ${t.border}` : 'none', background: s.status === 'live' ? t.brBg : 'transparent', borderLeft: s.status === 'live' ? `3px solid ${br}` : '3px solid transparent' }}>
          <div style={{ width: 60, flexShrink: 0, textAlign: 'right' as const }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginBottom: 3 }}>
              <div className={s.status === 'live' ? 'drv-ring' : ''} style={{ width: 8, height: 8, borderRadius: '50%', background: s.status === 'done' ? '#2E9E2E' : s.status === 'live' ? br : t.bStr }} />
            </div>
            <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono',monospace", color: t.tMut }}>{s.time.split('–')[0].trim()}</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: s.status === 'live' ? br : t.tPri }}>{s.name}</span>
              {s.status === 'done'     && <span style={{ fontSize: 10, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.12)', padding: '2px 7px', borderRadius: 4 }}>DONE</span>}
              {s.status === 'live'     && <span className="drv-pulse" style={{ fontSize: 10, fontWeight: 700, color: '#fff', background: br, padding: '2px 7px', borderRadius: 4 }}>● LIVE</span>}
              {s.status === 'upcoming' && <span style={{ fontSize: 10, fontWeight: 700, color: t.tMut, background: t.bgSec, padding: '2px 7px', borderRadius: 4 }}>UPCOMING</span>}
            </div>
            <div style={{ fontSize: 12, color: t.tSec }}>{s.detail}</div>
          </div>
          <div style={{ textAlign: 'right' as const, flexShrink: 0 }}>
            <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: t.tMut }}>{s.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Stops Timeline Card ───────────────────────────────────────────────────────
function StopsCard({ t, isParent }: { t: BusT; isParent?: boolean }) {
  const br = t.br;

  // For student: window centred around their stop
  const studentStops = [
    { name: 'S-Campus Main Gate',  time: '04:02 PM', state: 'done'    as const },
    { name: 'Rajaji Nagar Signal', time: '04:14 PM', state: 'done'    as const },
    { name: 'Valluvar Kottam',     time: '04:22 PM', state: 'done'    as const },
    { name: 'Vadapalani Jct',      time: '04:38 PM', state: 'mine'    as const },
    { name: 'Kaliamman Koil',      time: '04:46 PM', state: 'upcoming'as const },
    { name: 'Virugambakkam',       time: '04:52 PM', state: 'upcoming'as const },
  ];

  // For parent: boarding log events
  const parentLog = [
    { name: 'Bus departed campus',      time: '04:05 PM', done: true,  mine: false },
    { name: 'Bus arrived Stop 3',       time: '04:28 PM', done: true,  mine: false },
    { name: `${childName} boarded`,     time: '04:35 PM', done: true,  mine: true  },
    { name: 'Bus en route — Stop 7',    time: '—',        done: false, mine: false },
    { name: 'Drop at Stop 4 (est.)',    time: '~06:20 PM',done: false, mine: false },
  ];

  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${t.border}` }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <MapPin size={16} color={br} />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>{isParent ? 'Boarding Log' : 'Route Progress'}</div>
          <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>Route 03 — North</div>
        </div>
      </div>
      <div style={{ padding: '14px 20px' }}>
        {isParent
          ? parentLog.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < parentLog.length - 1 ? 6 : 0 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, paddingTop: 2 }}>
                  {item.mine
                    ? <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#2E9E2E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CheckCircle2 size={10} color="#fff" strokeWidth={3} /></div>
                    : item.done ? <CheckCircle2 size={14} color="#2E9E2E" strokeWidth={2.5} />
                    : <Circle size={14} color={t.bStr} strokeWidth={2} />}
                  {i < parentLog.length - 1 && <div style={{ width: 1.5, height: 14, background: item.done ? '#2E9E2E' : t.border, borderRadius: 1, marginTop: 2 }} />}
                </div>
                <div style={{ flex: 1, paddingBottom: 5, display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: item.mine ? 700 : 500, color: item.mine ? '#1F6E1F' : item.done ? t.tSec : t.tMut }}>
                    {item.name}
                    {item.mine && <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, color: '#fff', background: '#2E9E2E', padding: '1px 5px', borderRadius: 3 }}>CONFIRMED</span>}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: item.mine ? '#2E9E2E' : item.done ? t.tSec : t.tMut, flexShrink: 0, marginLeft: 10 }}>{item.time}</span>
                </div>
              </div>
            ))
          : studentStops.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < studentStops.length - 1 ? 5 : 0 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, paddingTop: 2 }}>
                  {s.state === 'done' ? <CheckCircle2 size={14} color="#2E9E2E" strokeWidth={2.5} />
                    : s.state === 'mine' ? <div className="drv-ring" style={{ width: 14, height: 14, borderRadius: '50%', background: br, border: `2px solid ${br}`, flexShrink: 0 }} />
                    : <Circle size={14} color={t.bStr} strokeWidth={2} />}
                  {i < studentStops.length - 1 && <div style={{ width: 1.5, height: 14, background: s.state === 'done' ? '#2E9E2E' : t.border, borderRadius: 1, marginTop: 2 }} />}
                </div>
                <div style={{ flex: 1, paddingBottom: 5, display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: s.state === 'mine' ? 700 : 500, color: s.state === 'mine' ? br : s.state === 'done' ? t.tSec : t.tMut }}>
                    {s.name}
                    {s.state === 'mine' && <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, color: '#fff', background: br, padding: '1px 5px', borderRadius: 3 }}>YOUR STOP</span>}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: s.state === 'mine' ? br : s.state === 'done' ? t.tSec : t.tMut, flexShrink: 0, marginLeft: 10, fontWeight: s.state === 'mine' ? 700 : 400 }}>{s.time}</span>
                </div>
              </div>
            ))
        }
      </div>
    </div>
  );
}

// ── Emergency Actions (parent only) ──────────────────────────────────────────
function EmergencyActions({ t }: { t: BusT }) {
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#D93030', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Emergency Contacts</div>
      </div>
      {[
        { label: `Call ${childName}`,     phone: '+91-XXXXX-XXXXX' },
        { label: 'Call Driver: Rajesh', phone: '+91-98765-43210' },
        { label: 'Transport Office',    phone: '+91-98765-XXXXX' },
      ].map((c, i) => (
        <button key={i} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '13px 20px', background: 'none', border: 'none', borderBottom: i < 2 ? `1px solid ${t.border}` : 'none', cursor: 'pointer', textAlign: 'left' }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(217,48,48,0.08)', border: '1px solid rgba(217,48,48,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Phone size={15} color="#D93030" />
          </div>
          <div>
            <div style={{ fontSize: 13, color: t.tPri }}>{c.label}</div>
            <div style={{ fontSize: 11, color: t.tMut, fontFamily: "'JetBrains Mono',monospace" }}>{c.phone}</div>
          </div>
        </button>
      ))}
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
export function TrackBusTab({ t, isParent }: Props) {
  const br = t.br;
  const progressPct = 64;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Hero header */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'linear-gradient(180deg,#F54E02 0%,#C93A00 100%)' }} />
        <div style={{ padding: '18px 24px 18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: t.tMut, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>Saturday, April 4, 2026</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', marginBottom: 8 }}>
              {isParent ? `Track ${childName}'s Bus` : 'Track My Bus'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 8, padding: '5px 11px' }}>
                <Navigation size={13} color={br} /><span style={{ fontSize: 12, fontWeight: 600, color: br }}>Route 03 — North</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span className="drv-pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block' }} />
                <span style={{ fontSize: 12, color: t.tSec }}>En Route</span>
              </div>
            </div>
          </div>
          <button style={{ height: 44, padding: '0 20px', borderRadius: 10, border: 'none', background: br, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 2px 12px rgba(245,78,2,0.35)', flexShrink: 0 }}>
            <RefreshCw size={15} /> Refresh
          </button>
        </div>
      </div>

      {/* Live status banner */}
      {isParent ? (
        <div style={{ background: t.sBg, border: `1px solid rgba(46,158,46,0.3)`, borderLeft: `3px solid #2E9E2E`, borderRadius: 12, padding: '16px 20px', display: 'flex', gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(46,158,46,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <CheckCircle2 size={22} color="#2E9E2E" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1F6E1F', marginBottom: 2 }}>{childName} is onboard · Boarded at Stop 4, 12 min ago</div>
            <div style={{ fontSize: 13, color: '#1F6E1F' }}>Drop at Stop 4 estimated at 06:20 PM</div>
          </div>
        </div>
      ) : (
        <div style={{ background: t.sBg, border: `1px solid rgba(46,158,46,0.3)`, borderLeft: `3px solid #2E9E2E`, borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(46,158,46,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Timer size={22} color="#2E9E2E" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1F6E1F', marginBottom: 2 }}>Bus arrives at your stop in <strong>8 minutes</strong></div>
            <div style={{ fontSize: 13, color: '#1F6E1F' }}>ETA: 04:38 PM at Stop 4 — Vadapalani Junction</div>
          </div>
          <button style={{ width: 36, height: 36, borderRadius: 9, border: `1px solid rgba(46,158,46,0.3)`, background: 'rgba(46,158,46,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
            <RefreshCw size={15} color="#2E9E2E" />
          </button>
        </div>
      )}

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: 18 }}>
        {/* LEFT — bus image + progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <BusImageHero t={t} isParent={isParent} />

          {/* Route progress bar card */}
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Navigation size={16} color={br} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Journey Progress</div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>Campus → {isParent ? 'Priya\'s stop' : 'Your stop'}</div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 14, fontWeight: 700, color: br }}>{progressPct}%</span>
            </div>
            <div style={{ height: 8, borderRadius: 999, background: t.border, overflow: 'hidden', marginBottom: 8, position: 'relative' }}>
              <div style={{ height: '100%', width: `${progressPct}%`, background: `linear-gradient(90deg,${br},#C93A00)`, borderRadius: 999 }} />
              <div style={{ position: 'absolute', top: '50%', left: `${progressPct}%`, transform: 'translate(-50%,-50%)', width: 14, height: 14, borderRadius: '50%', background: br, border: '2px solid #fff', boxShadow: `0 0 0 2px ${br}` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: t.tMut }}>
              <span>S-Campus Gate</span>
              <span style={{ color: br, fontWeight: 600 }}>{isParent ? "Priya's Stop 4" : 'Your Stop 4'} — ETA 04:38 PM</span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {isParent && <EmergencyActions t={t} />}
          <StopsCard t={t} isParent={isParent} />
          <ScheduleCard t={t} />
        </div>
      </div>
    </div>
  );
}