import { useState, useRef, useEffect } from 'react';
import {
  OctagonAlert, X, Bus, Users, AlertTriangle,
  CheckCircle2, ShieldAlert, Radio, Navigation,
} from 'lucide-react';
import type { AdminT } from '../adminBusData';

interface Props { t: AdminT; onClose: () => void; }

const AFFECTED_BUSES = [
  { busNo: 'Bus 01', driver: 'Rajesh Kumar',  route: 'Route 01 — North',     occ: 38, cap: 42 },
  { busNo: 'Bus 02', driver: 'Suresh Pillai', route: 'Route 02 — South',     occ: 31, cap: 35 },
  { busNo: 'Bus 04', driver: 'Mohan Das',     route: 'Route 04 — West',      occ: 42, cap: 42 },
  { busNo: 'Bus 05', driver: 'Karthik Raj',   route: 'Route 05 — Central',   occ: 28, cap: 42 },
];

const HOLD_DURATION = 3000; // 3 seconds

export function EmergencyModal({ t, onClose }: Props) {
  const [phase, setPhase] = useState<'warn' | 'confirm' | 'executing' | 'done'>('warn');
  const [holdPct,    setHoldPct]    = useState(0);
  const [isHolding,  setIsHolding]  = useState(false);
  const [notified,   setNotified]   = useState<string[]>([]);

  const holdStart  = useRef<number | null>(null);
  const rafRef     = useRef<number | null>(null);
  const execTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const totalPassengers = AFFECTED_BUSES.reduce((s, b) => s + b.occ, 0);

  // ── Hold animation ──────────────────────────────────────────────────────────
  const startHold = () => {
    setIsHolding(true);
    holdStart.current = Date.now();
    const tick = () => {
      if (!holdStart.current) return;
      const elapsed = Date.now() - holdStart.current;
      const pct = Math.min((elapsed / HOLD_DURATION) * 100, 100);
      setHoldPct(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        triggerEmergency();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const cancelHold = () => {
    setIsHolding(false);
    holdStart.current = null;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    // Smoothly snap back to 0
    const snap = () => {
      setHoldPct(prev => {
        if (prev <= 1) return 0;
        rafRef.current = requestAnimationFrame(snap);
        return prev - 6;
      });
    };
    snap();
  };

  const triggerEmergency = () => {
    setIsHolding(false);
    setPhase('executing');
    // Notify buses one by one with stagger
    AFFECTED_BUSES.forEach((bus, i) => {
      const t = setTimeout(() => {
        setNotified(prev => [...prev, bus.busNo]);
      }, 400 + i * 600);
      execTimers.current.push(t);
    });
    // Finish
    const doneT = setTimeout(() => {
      setPhase('done');
    }, 400 + AFFECTED_BUSES.length * 600 + 400);
    execTimers.current.push(doneT);
  };

  useEffect(() => () => {
    execTimers.current.forEach(clearTimeout);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  // ── SVG ring progress ───────────────────────────────────────────────────────
  const RING_R    = 52;
  const RING_CIRC = 2 * Math.PI * RING_R;
  const ringDash  = (holdPct / 100) * RING_CIRC;

  const overlay: React.CSSProperties = {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.82)',
    backdropFilter: 'blur(6px)',
    zIndex: 9100, display: 'flex',
    alignItems: 'center', justifyContent: 'center', padding: 20,
  };
  const modal: React.CSSProperties = {
    background: '#131010',
    border: '1.5px solid rgba(217,48,48,0.35)',
    borderRadius: 22,
    width: '100%', maxWidth: 460,
    boxShadow: '0 0 0 1px rgba(217,48,48,0.1), 0 32px 80px rgba(217,48,48,0.2), 0 0 60px rgba(217,48,48,0.08)',
    overflow: 'hidden',
  };

  // ── DONE ────────────────────────────────────────────────────────────────────
  if (phase === 'done') return (
    <div style={overlay}>
      <div style={modal}>
        <style>{`
          @keyframes doneRing { from { transform: scale(0.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          @keyframes checkPop { 0% { transform: scale(0); } 70% { transform: scale(1.2); } 100% { transform: scale(1); } }
        `}</style>
        <div style={{ padding: '36px 32px 32px', textAlign: 'center' }}>
          <div style={{ position: 'relative', width: 88, height: 88, margin: '0 auto 20px' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(217,48,48,0.15)', border: '2px solid rgba(217,48,48,0.5)', animation: 'doneRing 0.4s ease' }} />
            <div style={{ position: 'absolute', inset: 8, borderRadius: '50%', background: 'rgba(217,48,48,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'checkPop 0.5s 0.2s both' }}>
              <OctagonAlert size={36} color="#D93030" />
            </div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 6, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em' }}>Emergency Stop Issued</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 24, lineHeight: 1.6 }}>
            All <strong style={{ color: '#fff' }}>{AFFECTED_BUSES.length} drivers</strong> have been alerted to pull over safely.<br />
            <strong style={{ color: '#fff' }}>{totalPassengers} passengers</strong> will be notified via the app.
          </div>

          {/* Notified list */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8, marginBottom: 24 }}>
            {AFFECTED_BUSES.map(bus => (
              <div key={bus.busNo} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: 'rgba(46,158,46,0.08)', border: '1px solid rgba(46,158,46,0.2)', borderRadius: 10 }}>
                <CheckCircle2 size={14} color="#2E9E2E" />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace" }}>{bus.busNo}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)' }}>Notified</div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={onClose} style={{ width: '100%', height: 46, borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)'; }}>
            Close & Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );

  // ── EXECUTING ───────────────────────────────────────────────────────────────
  if (phase === 'executing') return (
    <div style={overlay}>
      <div style={modal}>
        <style>{`
          @keyframes broadcastRing { 0% { transform: scale(0.9); opacity: 1; } 100% { transform: scale(1.8); opacity: 0; } }
          @keyframes spinRing { from { stroke-dashoffset: 328; } to { stroke-dashoffset: 0; } }
        `}</style>
        <div style={{ padding: '40px 32px 36px', textAlign: 'center' }}>
          {/* Pulsing broadcast rings */}
          <div style={{ position: 'relative', width: 100, height: 100, margin: '0 auto 24px' }}>
            {[0, 1, 2].map(ring => (
              <div key={ring} style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid rgba(217,48,48,0.4)', animation: `broadcastRing 1.8s ${ring * 0.5}s ease-out infinite` }} />
            ))}
            <div style={{ position: 'absolute', inset: 12, borderRadius: '50%', background: 'rgba(217,48,48,0.15)', border: '2px solid rgba(217,48,48,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Radio size={28} color="#D93030" />
            </div>
          </div>

          <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6, fontFamily: "'DM Sans',sans-serif" }}>Broadcasting Emergency Stop</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 28 }}>Sending alerts to all active drivers…</div>

          {/* Bus notification list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {AFFECTED_BUSES.map(bus => {
              const isDone = notified.includes(bus.busNo);
              return (
                <div key={bus.busNo} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: isDone ? 'rgba(46,158,46,0.08)' : 'rgba(255,255,255,0.04)', border: `1px solid ${isDone ? 'rgba(46,158,46,0.25)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 10, transition: 'all 0.4s' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: isDone ? 'rgba(46,158,46,0.15)' : 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.4s' }}>
                    {isDone ? <CheckCircle2 size={15} color="#2E9E2E" /> : <Bus size={15} color="#D93030" />}
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace" }}>{bus.busNo}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{bus.driver}</div>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: isDone ? '#2E9E2E' : 'rgba(255,255,255,0.3)' }}>
                    {isDone ? '✓ Notified' : 'Sending…'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  // ── WARN (Step 1) ────────────────────────────────────────────────────────────
  if (phase === 'warn') return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <style>{`
          @keyframes warnPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(217,48,48,0.5); } 60% { box-shadow: 0 0 0 18px rgba(217,48,48,0); } }
          @keyframes warnGlow  { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
          .warn-icon { animation: warnPulse 2s ease-in-out infinite; }
          .warn-glow { animation: warnGlow 1.4s ease-in-out infinite; }
        `}</style>

        {/* Danger header strip */}
        <div style={{ height: 4, background: 'linear-gradient(90deg, #D93030, #FF6B6B, #D93030)', backgroundSize: '200% 100%' }} />

        <div style={{ padding: '28px 28px 24px' }}>
          {/* Close */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.5)' }}>
              <X size={14} />
            </button>
          </div>

          {/* Icon */}
          <div style={{ textAlign: 'center', marginBottom: 22 }}>
            <div className="warn-icon" style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(217,48,48,0.15)', border: '2px solid rgba(217,48,48,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <OctagonAlert size={36} color="#D93030" className="warn-glow" />
            </div>
            <div style={{ fontSize: 21, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', fontFamily: "'DM Sans',sans-serif", marginBottom: 6 }}>Emergency Stop All Buses</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
              This will immediately broadcast an alert to all active<br />drivers to pull over safely and stop their trips.
            </div>
          </div>

          {/* Impact stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 20 }}>
            {[
              { Icon: Bus,           val: AFFECTED_BUSES.length, label: 'Buses Affected' },
              { Icon: Users,         val: totalPassengers,        label: 'Passengers'     },
              { Icon: Navigation,    val: AFFECTED_BUSES.length,  label: 'Routes Halted'  },
            ].map(({ Icon, val, label }) => (
              <div key={label} style={{ textAlign: 'center', padding: '12px 8px', background: 'rgba(217,48,48,0.07)', border: '1px solid rgba(217,48,48,0.2)', borderRadius: 10 }}>
                <Icon size={16} color="#D93030" style={{ marginBottom: 5 }} />
                <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{val}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Warning notice */}
          <div style={{ display: 'flex', gap: 10, padding: '12px 14px', background: 'rgba(217,48,48,0.08)', border: '1px solid rgba(217,48,48,0.22)', borderRadius: 10, marginBottom: 24 }}>
            <AlertTriangle size={15} color="#D93030" style={{ flexShrink: 0, marginTop: 1 }} />
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>
              This action is logged and timestamped. All drivers will receive an audible alert on their devices. Students will be notified via app.
            </div>
          </div>

          <button onClick={() => setPhase('confirm')}
            style={{ width: '100%', height: 50, borderRadius: 12, border: '1.5px solid rgba(217,48,48,0.4)', background: 'rgba(217,48,48,0.15)', color: '#D93030', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 10 }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(217,48,48,0.24)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(217,48,48,0.15)'; }}>
            <ShieldAlert size={16} /> Continue to Confirmation →
          </button>
          <button onClick={onClose}
            style={{ width: '100%', height: 44, borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'rgba(255,255,255,0.45)', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#fff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}>
            Cancel — Do Not Stop
          </button>
        </div>
      </div>
    </div>
  );

  // ── CONFIRM (Step 2) — hold to confirm ─────────────────────────────────────
  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <style>{`
          @keyframes holdGlow { 0%, 100% { box-shadow: 0 0 0 0 rgba(217,48,48,0.6); } 50% { box-shadow: 0 0 0 12px rgba(217,48,48,0); } }
          .hold-btn-active { animation: holdGlow 0.8s ease-in-out infinite !important; }
        `}</style>

        {/* Danger header strip */}
        <div style={{ height: 4, background: 'linear-gradient(90deg, #D93030, #FF6B6B, #D93030)' }} />

        <div style={{ padding: '24px 28px 28px' }}>
          {/* Step indicator */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Step 2 of 2</div>
            </div>
            <button onClick={() => setPhase('warn')} style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none', cursor: 'pointer' }}>← Back</button>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em' }}>Confirm Emergency Stop</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Press and hold the button below for <strong style={{ color: '#D93030' }}>3 seconds</strong> to confirm. Release to cancel.</div>
          </div>

          {/* Buses to be stopped */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 6, marginBottom: 24 }}>
            {AFFECTED_BUSES.map(bus => (
              <div key={bus.busNo} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 9 }}>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: 'rgba(217,48,48,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Bus size={13} color="#D93030" />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace" }}>{bus.busNo}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{bus.occ} passengers</div>
                </div>
              </div>
            ))}
          </div>

          {/* Hold-to-confirm button */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ position: 'relative', width: 120, height: 120 }}>
              {/* SVG progress ring */}
              <svg style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)', userSelect: 'none' }} width="120" height="120" viewBox="0 0 120 120">
                {/* Track ring */}
                <circle cx="60" cy="60" r={RING_R} fill="none" stroke="rgba(217,48,48,0.15)" strokeWidth="5" />
                {/* Progress ring */}
                <circle cx="60" cy="60" r={RING_R} fill="none" stroke="#D93030" strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={`${ringDash} ${RING_CIRC}`}
                  style={{ transition: isHolding ? 'none' : 'stroke-dasharray 0.1s', filter: holdPct > 0 ? 'drop-shadow(0 0 4px #D93030)' : 'none' }} />
              </svg>
              {/* Center button */}
              <div
                className={isHolding ? 'hold-btn-active' : ''}
                onMouseDown={startHold}
                onMouseUp={cancelHold}
                onMouseLeave={cancelHold}
                onTouchStart={startHold}
                onTouchEnd={cancelHold}
                style={{
                  position: 'absolute', inset: 10,
                  borderRadius: '50%',
                  background: isHolding ? 'rgba(217,48,48,0.25)' : 'rgba(217,48,48,0.1)',
                  border: `2px solid ${isHolding ? '#D93030' : 'rgba(217,48,48,0.4)'}`,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', userSelect: 'none',
                  transition: 'background 0.2s, border-color 0.2s',
                  gap: 3,
                }}>
                <OctagonAlert size={26} color={isHolding ? '#FF5252' : '#D93030'} />
                <span style={{ fontSize: 9, fontWeight: 700, color: isHolding ? '#FF5252' : 'rgba(217,48,48,0.7)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {holdPct >= 100 ? 'Confirmed!' : isHolding ? 'Hold…' : 'Hold'}
                </span>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: isHolding ? '#D93030' : 'rgba(255,255,255,0.4)' }}>
                {isHolding ? `${Math.round(holdPct)}% — keep holding` : 'Press and hold to confirm'}
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', marginTop: 3 }}>Release at any time to cancel</div>
            </div>
          </div>

          <div style={{ marginTop: 20, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <button onClick={onClose}
              style={{ width: '100%', height: 44, borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'rgba(255,255,255,0.4)', fontSize: 13, cursor: 'pointer' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#fff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}>
              Abort — Cancel Emergency
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}