import { Play, StopCircle, AlertTriangle, MapPin, Users, Clock, Gauge, Navigation, CheckCircle2, Circle } from 'lucide-react';
const busImage = { src: '/assets/7f71dce3aadfaf2daf63b03858449321ff1538ab.png' };
import type { DrvT, View, Notification } from './driverData';

interface Props {
  t: DrvT;
  tripActive: boolean;
  setView: (v: View) => void;
  setTripActive: (v: boolean) => void;
  notifications: Notification[];
}

export function DriverRightPanel({ t, tripActive, setView, setTripActive, notifications }: Props) {
  const card = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 16px', marginBottom: 14 };
  const label: React.CSSProperties = { fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12, display: 'block' };

  const stops = [
    { name: 'Sharda University Gate', done: true },
    { name: 'Sector 62 Metro', done: true },
    { name: 'Noida Sector 18', done: true },
    { name: 'Botanical Garden', done: true },
    { name: 'Mayur Vihar Phase 1', done: true },
    { name: 'Laxmi Nagar', done: true },
    { name: 'Preet Vihar', done: true },
    { name: 'Akshardham', done: false, current: true },
    { name: 'ITO', done: false },
    { name: 'Connaught Place', done: false },
    { name: 'Rajiv Chowk', done: false },
    { name: 'New Delhi Rly Stn', done: false },
  ];

  const currentStopIdx = stops.findIndex(s => (s as any).current);
  const doneCount = stops.filter(s => s.done).length;
  const totalStops = stops.length;
  const progressPct = Math.round((doneCount / totalStops) * 100);

  return (
    <div style={{ width: 460, flexShrink: 0, overflowY: 'auto', padding: '16px', borderLeft: `1px solid ${t.border}`, background: t.bgApp, scrollbarWidth: 'none' as any }}>

      {/* Quick Actions */}
      <div style={card}>
        <span style={label}>Quick Actions</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setView(tripActive ? 'endTrip' : 'startTrip')}
            style={{ flex: 1, height: 44, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            {tripActive
              ? <><StopCircle size={14} /> End Trip</>
              : <><Play       size={14} /> Start Trip</>
            }
          </button>
          <button onClick={() => setView('reportIssue')}
            style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <AlertTriangle size={14} color="#D93030" /> Report
          </button>
        </div>
      </div>

      {/* ── On the Road Now ── */}
      <div style={{ ...card, padding: 0, overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ ...label, marginBottom: 0 }}>On the Road Now</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.13)', padding: '3px 9px', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 5 }}>
            <span className="drv-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block' }} />
            LIVE
          </span>
        </div>

        {/* Bus image hero */}
        <div style={{ position: 'relative', margin: '12px 0 0', overflow: 'hidden', background: 'linear-gradient(160deg, #f0ede8 0%, #e8e4df 100%)' }}>
          <img
            src={busImage.src}
            alt="Bus on road"
            style={{ width: '100%', height: 160, objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
          {/* Overlay gradient bottom */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: 'linear-gradient(transparent, rgba(0,0,0,0.45))' }} />
          {/* Bus number pill */}
          <div style={{ position: 'absolute', bottom: 10, left: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace", background: 'rgba(0,0,0,0.55)', padding: '3px 10px', borderRadius: 6, backdropFilter: 'blur(4px)' }}>
              Bus 03
            </span>
          </div>
          {/* Speed badge */}
          <div style={{ position: 'absolute', bottom: 10, right: 12, display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(245,78,2,0.88)', borderRadius: 6, padding: '4px 9px', backdropFilter: 'blur(4px)' }}>
            <Gauge size={12} color="#fff" />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>42 km/h</span>
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: `1px solid ${t.border}` }}>
          {[
            { Icon: Users,     val: '38/42', sub: 'Students' },
            { Icon: MapPin,    val: 'Stop 8',  sub: 'of 12' },
            { Icon: Clock,     val: '1h 12m',  sub: 'Elapsed' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '12px 10px', textAlign: 'center', borderRight: i < 2 ? `1px solid ${t.border}` : 'none' }}>
              <s.Icon size={14} color="#F54E02" style={{ marginBottom: 4 }} />
              <div style={{ fontSize: 14, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{s.val}</div>
              <div style={{ fontSize: 10, color: t.tMut, marginTop: 3 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Navigation size={13} color="#F54E02" />
              <span style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>Route 03 — North Loop</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#F54E02' }}>{progressPct}%</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: t.border, overflow: 'hidden', marginBottom: 8 }}>
            <div style={{ height: '100%', width: `${progressPct}%`, background: 'linear-gradient(90deg, #F54E02 0%, #C93A00 100%)', borderRadius: 999, transition: 'width 0.6s ease' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: t.tMut }}>
            <span>{doneCount} stops completed</span>
            <span>{totalStops - doneCount} remaining</span>
          </div>
        </div>

        {/* Stop timeline */}
        <div style={{ padding: '0 16px 14px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Stop Timeline</div>
          <div style={{ maxHeight: 192, overflowY: 'auto', scrollbarWidth: 'none' as any }}>
            {stops.map((stop, i) => {
              const isCurrent = !!(stop as any).current;
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, marginBottom: i < stops.length - 1 ? 4 : 0, opacity: stop.done || isCurrent ? 1 : 0.5 }}>
                  {/* Timeline line + dot */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, paddingTop: 2 }}>
                    {stop.done
                      ? <CheckCircle2 size={14} color="#2E9E2E" strokeWidth={2.5} />
                      : isCurrent
                        ? <div className="drv-ring" style={{ width: 14, height: 14, borderRadius: '50%', background: '#F54E02', border: '2px solid #F54E02', flexShrink: 0 }} />
                        : <Circle size={14} color={t.bStr} strokeWidth={2} />
                    }
                    {i < stops.length - 1 && (
                      <div style={{ width: 1.5, height: 12, background: stop.done ? '#2E9E2E' : t.border, borderRadius: 1, marginTop: 2 }} />
                    )}
                  </div>
                  <div style={{ paddingBottom: 4, flex: 1 }}>
                    <span style={{
                      fontSize: 12,
                      fontWeight: isCurrent ? 700 : 500,
                      color: isCurrent ? '#F54E02' : stop.done ? t.tSec : t.tMut,
                    }}>
                      {stop.name}
                    </span>
                    {isCurrent && (
                      <span style={{ marginLeft: 6, fontSize: 10, fontWeight: 700, color: '#fff', background: '#F54E02', padding: '1px 6px', borderRadius: 4 }}>NOW</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}