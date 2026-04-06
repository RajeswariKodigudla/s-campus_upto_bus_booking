import {
  Plus, RefreshCw, Navigation, MapPin, Clock, IdCard,
  CheckCircle2, Circle, Phone, AlertTriangle, Timer,
  Bell, BellRing, Bus, ChevronRight,
} from 'lucide-react';
const busImage = { src: '/assets/7f71dce3aadfaf2daf63b03858449321ff1538ab.png' };
import type { BusT, PassState } from './busBData';
import { useState } from 'react';

interface StudentPanelProps {
  t: BusT;
  passState: PassState;
  onBook: () => void;
  onRenew: () => void;
}

interface ParentPanelProps {
  t: BusT;
  onBook: () => void;
  onTrack: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT — "My Bus Live" card
// Focuses on: the student's stop ETA, their seat, next departure
// ─────────────────────────────────────────────────────────────────────────────
function StudentBusLive({ t }: { t: BusT }) {
  const br = t.br;
  const [notifySet, setNotifySet] = useState(false);

  // Only the stops that matter to the student — a window around their stop
  const relevantStops = [
    { name: 'S-Campus Main Gate', time: '04:02 PM', state: 'done'    as const },
    { name: 'Rajaji Nagar Signal', time: '04:14 PM', state: 'done'   as const },
    { name: 'Valluvar Kottam',    time: '04:22 PM', state: 'done'    as const },
    { name: 'Vadapalani Jct',     time: '04:38 PM', state: 'mine'    as const }, // student stop
    { name: 'Kaliamman Koil',     time: '04:46 PM', state: 'upcoming'as const },
    { name: 'Virugambakkam',      time: '04:52 PM', state: 'upcoming'as const },
  ];

  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, marginBottom: 14, overflow: 'hidden' }}>

      {/* ── Header ── */}
      <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          My Bus — Live
        </span>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.13)', padding: '3px 9px', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 5 }}>
          <span className="drv-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block' }} />
          LIVE
        </span>
      </div>

      {/* ── Bus image with student-relevant overlay ── */}
      <div style={{ position: 'relative', margin: '12px 0 0', overflow: 'hidden' }}>
        <img
          src={busImage.src}
          alt="Your bus"
          style={{ width: '100%', height: 148, objectFit: 'cover', objectPosition: 'center', display: 'block' }}
        />
        {/* Dark gradient for text legibility */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%)' }} />

        {/* Bus plate — bottom left */}
        <div style={{ position: 'absolute', bottom: 10, left: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace", background: 'rgba(0,0,0,0.6)', padding: '3px 9px', borderRadius: 5, backdropFilter: 'blur(4px)' }}>
            TN-05-AB-1234
          </span>
        </div>

        {/* ETA pill — bottom right, STUDENT-SPECIFIC: arriving at YOUR stop */}
        <div style={{ position: 'absolute', bottom: 10, right: 12, background: 'rgba(245,78,2,0.92)', borderRadius: 7, padding: '5px 11px', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 5 }}>
          <Timer size={12} color="#fff" />
          <span style={{ fontSize: 12, fontWeight: 800, color: '#fff', letterSpacing: '-0.01em' }}>8 min away</span>
        </div>

        {/* Top-centre: heading to your stop banner */}
        <div style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.55)', borderRadius: 6, padding: '4px 12px', backdropFilter: 'blur(4px)', whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>
            Heading to <span style={{ color: '#F54E02' }}>Stop 4 — Vadapalani</span>
          </span>
        </div>
      </div>

      {/* ── Stats strip — student-specific ── */}
      {/* YOUR STOP | ARRIVES IN | YOUR SEAT */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: `1px solid ${t.border}` }}>
        {[
          { Icon: MapPin,  label: 'YOUR STOP', val: 'Stop 4',  color: br     },
          { Icon: Timer,   label: 'ARRIVES IN', val: '8 min',  color: br     },
          { Icon: IdCard,  label: 'YOUR SEAT',  val: 'B-12',   color: t.tPri },
        ].map((s, i) => (
          <div key={i} style={{ padding: '11px 8px', textAlign: 'center', borderRight: i < 2 ? `1px solid ${t.border}` : 'none' }}>
            <s.Icon size={13} color={s.color} style={{ marginBottom: 4 }} />
            <div style={{ fontSize: 13, fontWeight: 700, color: s.color, fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontSize: 9, fontWeight: 600, color: t.tMut, marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── ETA progress bar — college → MY stop ── */}
      <div style={{ padding: '13px 16px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: t.tMut }}>Campus</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={11} color={br} />
            <span style={{ fontSize: 11, fontWeight: 700, color: br }}>Your Stop</span>
          </div>
        </div>
        <div style={{ height: 6, borderRadius: 999, background: t.border, overflow: 'hidden', position: 'relative', marginBottom: 6 }}>
          {/* Completed portion (campus to current bus location) */}
          <div style={{ height: '100%', width: '75%', background: `linear-gradient(90deg, ${br}, #C93A00)`, borderRadius: 999 }} />
          {/* Bus icon on bar */}
          <div style={{ position: 'absolute', top: '50%', left: '75%', transform: 'translate(-50%, -50%)', width: 12, height: 12, borderRadius: '50%', background: br, border: '2px solid #fff', boxShadow: `0 0 0 2px ${br}` }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: t.tMut }}>
          <span>Bus at Stop 3</span>
          <span style={{ color: br, fontWeight: 600 }}>ETA 04:38 PM</span>
        </div>
      </div>

      {/* ── Stops window — centred around student's stop ── */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
          Route Progress
        </div>
        {relevantStops.map((stop, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, marginBottom: i < relevantStops.length - 1 ? 4 : 0 }}>
            {/* Icon + connector */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, paddingTop: 2 }}>
              {stop.state === 'done'
                ? <CheckCircle2 size={14} color="#2E9E2E" strokeWidth={2.5} />
                : stop.state === 'mine'
                  ? <div className="drv-ring" style={{ width: 14, height: 14, borderRadius: '50%', background: br, border: `2px solid ${br}`, flexShrink: 0 }} />
                  : <Circle size={14} color={t.bStr} strokeWidth={2} />
              }
              {i < relevantStops.length - 1 && (
                <div style={{ width: 1.5, height: 12, background: stop.state === 'done' ? '#2E9E2E' : t.border, borderRadius: 1, marginTop: 2 }} />
              )}
            </div>
            {/* Stop name + time */}
            <div style={{ flex: 1, paddingBottom: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{
                  fontSize: 12,
                  fontWeight: stop.state === 'mine' ? 700 : 500,
                  color: stop.state === 'mine' ? br : stop.state === 'done' ? t.tSec : t.tMut,
                }}>
                  {stop.name}
                </span>
                {stop.state === 'mine' && (
                  <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, color: '#fff', background: br, padding: '1px 5px', borderRadius: 3 }}>
                    YOUR STOP
                  </span>
                )}
              </div>
              <span style={{
                fontSize: 11, fontFamily: "'JetBrains Mono',monospace", flexShrink: 0,
                color: stop.state === 'mine' ? br : stop.state === 'done' ? t.tSec : t.tMut,
                fontWeight: stop.state === 'mine' ? 700 : 400,
              }}>
                {stop.time}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Next departures footer ── */}
      <div style={{ borderTop: `1px solid ${t.border}`, padding: '11px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: t.tMut, marginBottom: 2 }}>Next departure</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: br }}>06:30 AM tomorrow</div>
        </div>
        <button onClick={() => setNotifySet(p => !p)}
          style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: notifySet ? '#2E9E2E' : br, background: notifySet ? 'rgba(46,158,46,0.1)' : 'none', border: notifySet ? '1px solid rgba(46,158,46,0.3)' : 'none', borderRadius: 7, padding: notifySet ? '5px 10px' : '0', cursor: 'pointer', transition: 'all 0.2s' }}>
          <Bell size={12} /> {notifySet ? '✓ Reminder set' : 'Remind me'}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PARENT — "Priya's Bus Live" card
// Leads with: DID PRIYA BOARD? then drop ETA, then boarding log
// ─────────────────────────────────────────────────────────────────────────────
function ParentBusLive({ t }: { t: BusT }) {
  const br = t.br;
  const priyaBoarded = true; // demo state

  const boardingLog = [
    { label: 'Bus departed campus', time: '04:05 PM', state: 'done'    as const },
    { label: 'Bus at Stop 3',       time: '04:28 PM', state: 'done'    as const },
    { label: 'Priya boarded',       time: '04:35 PM', state: 'boarded' as const },
    { label: 'Drop est. at Stop 4', time: '~06:20 PM',state: 'ahead'   as const },
  ];

  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, marginBottom: 14, overflow: 'hidden' }}>

      {/* ── Header ── */}
      <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          Priya's Bus — Live
        </span>
        <span style={{
          fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 5,
          display: 'flex', alignItems: 'center', gap: 5,
          color: priyaBoarded ? '#2E9E2E' : '#7A5A00',
          background: priyaBoarded ? 'rgba(46,158,46,0.13)' : 'rgba(232,168,0,0.15)',
        }}>
          <span className="drv-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: priyaBoarded ? '#2E9E2E' : '#E8A800', display: 'inline-block' }} />
          {priyaBoarded ? 'ONBOARD' : 'NOT YET'}
        </span>
      </div>

      {/* ── Bus image with parent-relevant overlay ── */}
      <div style={{ position: 'relative', margin: '12px 0 0', overflow: 'hidden' }}>
        <img
          src={busImage.src}
          alt="Priya's bus"
          style={{ width: '100%', height: 148, objectFit: 'cover', objectPosition: 'center', display: 'block' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.62) 100%)' }} />

        {/* Bus plate — bottom left */}
        <div style={{ position: 'absolute', bottom: 10, left: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace", background: 'rgba(0,0,0,0.6)', padding: '3px 9px', borderRadius: 5, backdropFilter: 'blur(4px)' }}>
            TN-05-AB-1234
          </span>
        </div>

        {/* PARENT-SPECIFIC: Priya's boarding status as the hero message */}
        {priyaBoarded ? (
          <div style={{ position: 'absolute', bottom: 10, right: 12, background: 'rgba(46,158,46,0.88)', borderRadius: 7, padding: '5px 11px', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <CheckCircle2 size={12} color="#fff" strokeWidth={2.5} />
            <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Priya is onboard</span>
          </div>
        ) : (
          <div style={{ position: 'absolute', bottom: 10, right: 12, background: 'rgba(232,168,0,0.9)', borderRadius: 7, padding: '5px 11px', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <AlertTriangle size={12} color="#fff" />
            <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Not boarded yet</span>
          </div>
        )}

        {/* Top-centre context */}
        <div style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.55)', borderRadius: 6, padding: '4px 12px', backdropFilter: 'blur(4px)', whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>
            Route 03 · <span style={{ color: '#F54E02' }}>Stop 4 — Vadapalani</span>
          </span>
        </div>
      </div>

      {/* ── Stats strip — PARENT-SPECIFIC ── */}
      {/* BOARDING STATUS | BOARDED AT | DROP ETA */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: `1px solid ${t.border}` }}>
        {[
          { Icon: CheckCircle2, label: 'BOARDED',   val: priyaBoarded ? 'Yes ✓' : 'No ✗', color: priyaBoarded ? '#2E9E2E' : '#E8A800' },
          { Icon: MapPin,       label: 'AT STOP',   val: 'Stop 4',   color: t.tPri },
          { Icon: Clock,        label: 'DROP ETA',  val: '06:20 PM', color: br },
        ].map((s, i) => (
          <div key={i} style={{ padding: '11px 8px', textAlign: 'center', borderRight: i < 2 ? `1px solid ${t.border}` : 'none' }}>
            <s.Icon size={13} color={s.color} style={{ marginBottom: 4 }} />
            <div style={{ fontSize: 13, fontWeight: 700, color: s.color, fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontSize: 9, fontWeight: 600, color: t.tMut, marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Boarding event log — parent's key concern ── */}
      <div style={{ padding: '13px 16px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
          Boarding Log
        </div>
        {boardingLog.map((item, i) => {
          const isBoarded = item.state === 'boarded';
          const isDone    = item.state === 'done';
          const isAhead   = item.state === 'ahead';
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < boardingLog.length - 1 ? 5 : 0 }}>
              {/* Icon + vertical line */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, paddingTop: 2 }}>
                {isBoarded
                  ? <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#2E9E2E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CheckCircle2 size={10} color="#fff" strokeWidth={3} />
                    </div>
                  : isDone
                    ? <CheckCircle2 size={14} color="#2E9E2E" strokeWidth={2.5} />
                    : <Circle size={14} color={t.bStr} strokeWidth={2} />
                }
                {i < boardingLog.length - 1 && (
                  <div style={{ width: 1.5, height: 14, background: (isDone || isBoarded) ? '#2E9E2E' : t.border, borderRadius: 1, marginTop: 2 }} />
                )}
              </div>
              {/* Label + time */}
              <div style={{ flex: 1, paddingBottom: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{
                  fontSize: 12,
                  fontWeight: isBoarded ? 700 : 500,
                  color: isBoarded ? '#2E9E2E' : isDone ? t.tSec : t.tMut,
                }}>
                  {item.label}
                  {isBoarded && <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 700, color: '#fff', background: '#2E9E2E', padding: '1px 5px', borderRadius: 3 }}>CONFIRMED</span>}
                </span>
                <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: isBoarded ? '#2E9E2E' : isDone ? t.tSec : t.tMut, flexShrink: 0, marginLeft: 8 }}>
                  {item.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Quick call footer ── */}
      <div style={{ borderTop: `1px solid ${t.border}`, padding: '11px 16px', display: 'flex', gap: 8 }}>
        <button style={{ flex: 1, height: 34, borderRadius: 8, border: 'none', background: t.brBg, color: br, fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
          <Phone size={12} /> Call Priya
        </button>
        <button style={{ flex: 1, height: 34, borderRadius: 8, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
          <Phone size={12} /> Call Driver
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT RIGHT PANEL
// ─────────────────────────────────────────────────────────────────────────────
export function BusRightPanel({ t, passState, onBook, onRenew }: StudentPanelProps) {
  const br = t.br;
  const card = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 16px', marginBottom: 14 };
  const labelStyle: React.CSSProperties = { fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12, display: 'block' };
  const isExpiring = passState === 'expiringSoon' || passState === 'expired';

  return (
    <div style={{ width: 460, flexShrink: 0, overflowY: 'auto', padding: 16, borderLeft: `1px solid ${t.border}`, background: t.bgApp, scrollbarWidth: 'none' as any }}>

      {/* Quick Actions */}
      <div style={card}>
        <span style={labelStyle}>Quick Actions</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onBook} style={{ flex: 1, height: 44, borderRadius: 10, border: 'none', background: br, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Plus size={14} /> Book Pass
          </button>
          <button onClick={onRenew} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <RefreshCw size={14} /> Renew
          </button>
        </div>
      </div>

      {/* Pass expiry alert */}
      {isExpiring && (
        <div style={{ background: passState === 'expired' ? t.dBg : t.wBg, border: `1px solid ${passState === 'expired' ? 'rgba(217,48,48,0.3)' : 'rgba(232,168,0,0.3)'}`, borderRadius: 14, padding: '14px 16px', marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: passState === 'expired' ? 'rgba(217,48,48,0.15)' : 'rgba(232,168,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <AlertTriangle size={16} color={passState === 'expired' ? '#D93030' : '#E8A800'} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, marginBottom: 3 }}>
                {passState === 'expired' ? 'Pass has expired' : 'Expires in 12 days'}
              </div>
              <div style={{ fontSize: 12, color: t.tSec, marginBottom: 10 }}>Deadline: 31 Mar 2026</div>
              <button onClick={onBook} style={{ width: '100%', height: 36, borderRadius: 9, border: 'none', background: br, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 10px rgba(245,78,2,0.3)' }}>Renew Now</button>
            </div>
          </div>
        </div>
      )}

      {/* Student-specific live bus card */}
      <StudentBusLive t={t} />

      {/* Next departures compact */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Upcoming Trips</span>
          <button style={{ fontSize: 12, color: br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 3 }}>See all <ChevronRight size={11} /></button>
        </div>
        {[
          { date: '04 Apr', route: 'Route 03 — North', time: '04:00 PM', status: 'confirmed' },
          { date: '05 Apr', route: 'Route 03 — North', time: '04:00 PM', status: 'pending'   },
        ].map((trip, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', borderBottom: i === 0 ? `1px solid ${t.border}` : 'none' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: trip.status === 'confirmed' ? 'rgba(46,158,46,0.12)' : 'rgba(232,168,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Bus size={15} color={trip.status === 'confirmed' ? '#2E9E2E' : '#E8A800'} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>{trip.date} · {trip.time}</div>
              <div style={{ fontSize: 11, color: t.tMut }}>{trip.route}</div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: trip.status === 'confirmed' ? '#2E9E2E' : '#7A5A00', background: trip.status === 'confirmed' ? 'rgba(46,158,46,0.12)' : 'rgba(232,168,0,0.12)', padding: '2px 8px', borderRadius: 4 }}>
              {trip.status === 'confirmed' ? 'Confirmed' : 'Pending'}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PARENT RIGHT PANEL
// ─────────────────────────────────────────────────────────────────────────────
export function ParentRightPanel({ t, onBook, onTrack }: ParentPanelProps) {
  const br = t.br;
  const card = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 16px', marginBottom: 14 };
  const labelStyle: React.CSSProperties = { fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12, display: 'block' };

  const alerts = [
    { Icon: Navigation,    msg: 'Bus departed college at 4:05 PM',  time: '18 min ago', ok: false, warn: false },
    { Icon: CheckCircle2,  msg: 'Priya boarded at Stop 4',          time: '15 min ago', ok: true,  warn: false },
    { Icon: AlertTriangle, msg: 'Bus delayed 10 min at Koyambedu', time: '12 min ago', ok: false, warn: true  },
  ];

  return (
    <div style={{ width: 460, flexShrink: 0, overflowY: 'auto', padding: 16, borderLeft: `1px solid ${t.border}`, background: t.bgApp, scrollbarWidth: 'none' as any }}>

      {/* Quick Actions */}
      <div style={card}>
        <span style={labelStyle}>Quick Actions</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onBook} style={{ flex: 1, height: 44, borderRadius: 10, border: 'none', background: br, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Plus size={14} /> Book Pass
          </button>
          <button onClick={onTrack} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Navigation size={14} /> Track
          </button>
        </div>
      </div>

      {/* Parent-specific live bus card — leads with Priya's boarding status */}
      <ParentBusLive t={t} />

      {/* Priya's Alerts */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden', marginBottom: 14 }}>
        <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BellRing size={14} color={br} />
            <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Priya's Alerts</span>
          </div>
          <button style={{ fontSize: 12, color: br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>See all</button>
        </div>
        {alerts.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 16px', borderBottom: i < alerts.length - 1 ? `1px solid ${t.border}` : 'none', borderLeft: a.warn ? `3px solid #E8A800` : '3px solid transparent' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: a.ok ? 'rgba(46,158,46,0.12)' : a.warn ? 'rgba(232,168,0,0.12)' : t.brBg, border: `1px solid ${a.ok ? 'rgba(46,158,46,0.2)' : a.warn ? 'rgba(232,168,0,0.2)' : t.brBd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <a.Icon size={14} color={a.ok ? '#2E9E2E' : a.warn ? '#E8A800' : br} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: t.tPri, lineHeight: 1.45, marginBottom: 2 }}>{a.msg}</div>
              <div style={{ fontSize: 10, color: t.tMut }}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Emergency Contacts */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: `1px solid ${t.border}` }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#D93030', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Emergency Contacts</span>
        </div>
        {[
          { label: 'Driver: Rajesh Kumar', phone: '+91-98765-43210' },
          { label: 'Transport Office',      phone: '+91-98765-XXXXX' },
          { label: "Priya's mobile",        phone: '+91-XXXXX-XXXXX' },
        ].map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', borderBottom: i < 2 ? `1px solid ${t.border}` : 'none' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: t.bgSec, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Phone size={14} color={t.tMut} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: t.tPri, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.label}</div>
              <div style={{ fontSize: 11, color: t.tMut, fontFamily: "'JetBrains Mono',monospace" }}>{c.phone}</div>
            </div>
            <button style={{ width: 28, height: 28, borderRadius: '50%', border: 'none', background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
              <Phone size={11} color={br} />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}