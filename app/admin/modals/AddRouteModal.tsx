import { useState } from 'react';
import { X, MapPin, Plus, Trash2, CheckCircle2, Bus, User } from 'lucide-react';
import type { AdminT } from '../adminBusData';
const busRouteImage = { src: '/assets/7f71dce3aadfaf2daf63b03858449321ff1538ab.png' };

interface Props { t: AdminT; onClose: () => void; }

const BUS_OPTIONS   = ['—', 'Bus 01', 'Bus 02', 'Bus 03', 'Bus 04', 'Bus 05', 'Bus 06'];
const DRIVER_OPTIONS = ['—', 'Rajesh Kumar', 'Suresh Pillai', 'Mohan Das', 'Karthik Raj', 'Anand Selvam'];

export function AddRouteModal({ t, onClose }: Props) {
  const [step, setStep] = useState<1 | 2 | 'done'>(1);

  // Step 1 fields
  const [routeNum,  setRouteNum]  = useState('');
  const [routeName, setRouteName] = useState('');
  const [distance,  setDistance]  = useState('');
  const [monthlyFee,setMonthly]   = useState('');
  const [oneTimeFee,setOneTime]   = useState('');

  // Step 2
  const [stops, setStops]   = useState(['College Gate', '']);
  const [bus,   setBus]     = useState('—');
  const [driver,setDriver]  = useState('—');

  const step1Valid = routeNum && routeName && distance && monthlyFee;

  const addStop    = () => setStops(s => [...s, '']);
  const removeStop = (i: number) => setStops(s => s.filter((_, idx) => idx !== i));
  const updateStop = (i: number, v: string) => setStops(s => s.map((x, idx) => idx === i ? v : x));

  const overlay: React.CSSProperties = {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)',
    zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
  };
  const modal: React.CSSProperties = {
    background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 22,
    width: '100%', maxWidth: 560, boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
    maxHeight: '92vh', overflowY: 'auto', scrollbarWidth: 'none',
  };
  const inputStyle: React.CSSProperties = {
    width: '100%', height: 42, borderRadius: 10,
    border: `1px solid ${t.border}`, background: t.bgSec,
    color: t.tPri, fontSize: 13, padding: '0 12px',
    outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s',
  };
  const label = (text: string) => (
    <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{text}</div>
  );

  // ── Done ────────────────────────────────────────────────────────────────────
  if (step === 'done') return (
    <div style={overlay} onClick={onClose}>
      <div style={{ ...modal, maxWidth: 440, padding: '36px 32px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(245,78,2,0.12)', border: '2px solid rgba(245,78,2,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
          <CheckCircle2 size={30} color="#F54E02" />
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 6 }}>Route Created!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 22, lineHeight: 1.6 }}>
          <strong style={{ color: t.tPri }}>Route {routeNum} — {routeName}</strong> has been added successfully with <strong style={{ color: '#F54E02' }}>{stops.filter(Boolean).length} stops</strong>.
        </div>
        <button onClick={onClose} style={{ width: '100%', height: 46, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 14, cursor: 'pointer' }}>
          Close
        </button>
      </div>
    </div>
  );

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>

        {/* Hero image */}
        <div style={{ position: 'relative', height: 140, overflow: 'hidden', borderRadius: '22px 22px 0 0' }}>
          <img src={busRouteImage.src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%' }} alt="Bus" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.72) 100%)' }} />
          <div style={{ position: 'absolute', bottom: 18, left: 22, right: 22, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', fontFamily: "'DM Sans',sans-serif" }}>Add New Route</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>Step {step} of 2 — {step === 1 ? 'Route Details' : 'Stops & Assignment'}</div>
            </div>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 9, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
              <X size={14} />
            </button>
          </div>
          {/* Step indicator */}
          <div style={{ position: 'absolute', top: 16, left: 22, display: 'flex', gap: 6 }}>
            {[1, 2].map(s => (
              <div key={s} style={{ height: 4, width: s === 1 ? 32 : 20, borderRadius: 999, background: step >= s ? '#F54E02' : 'rgba(255,255,255,0.3)' }} />
            ))}
          </div>
        </div>

        <div style={{ padding: '22px 24px 26px' }}>

          {step === 1 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 12, marginBottom: 14 }}>
                <div>
                  {label('Route No.')}
                  <input value={routeNum} onChange={e => setRouteNum(e.target.value)} placeholder="06"
                    style={{ ...inputStyle, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }} />
                </div>
                <div>
                  {label('Route Name')}
                  <input value={routeName} onChange={e => setRouteName(e.target.value)} placeholder="e.g. West Hills Loop"
                    style={inputStyle} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
                <div>
                  {label('Distance')}
                  <input value={distance} onChange={e => setDistance(e.target.value)} placeholder="e.g. 26.5 km"
                    style={inputStyle} />
                </div>
                <div>
                  {label('No. of Stops')}
                  <input type="number" placeholder="e.g. 11"
                    style={inputStyle} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
                <div>
                  {label('Monthly Fare (₹)')}
                  <input value={monthlyFee} onChange={e => setMonthly(e.target.value)} placeholder="1200"
                    style={inputStyle} />
                </div>
                <div>
                  {label('One-Time Fare (₹)')}
                  <input value={oneTimeFee} onChange={e => setOneTime(e.target.value)} placeholder="45"
                    style={inputStyle} />
                </div>
              </div>
              <button onClick={() => { if (step1Valid) setStep(2); }} disabled={!step1Valid}
                style={{ width: '100%', height: 50, borderRadius: 12, border: 'none', background: step1Valid ? '#F54E02' : t.bgSec, color: step1Valid ? '#fff' : t.tMut, fontSize: 14, fontWeight: 700, cursor: step1Valid ? 'pointer' : 'not-allowed', marginBottom: 10, boxShadow: step1Valid ? '0 4px 18px rgba(245,78,2,0.3)' : 'none' }}>
                Continue → Stops &amp; Assignment
              </button>
              <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>
                Cancel
              </button>
            </>
          ) : (
            <>
              {/* Stops */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  {label('Stops in Order')}
                  <button onClick={addStop} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#F54E02', background: 'rgba(245,78,2,0.1)', border: 'none', borderRadius: 7, padding: '4px 10px', cursor: 'pointer', fontWeight: 600 }}>
                    <Plus size={11} /> Add Stop
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {stops.map((stop, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 24, height: 24, borderRadius: '50%', background: i === 0 ? '#F54E02' : i === stops.length - 1 ? '#2E9E2E' : t.bgSec, border: `2px solid ${i === 0 ? '#F54E02' : i === stops.length - 1 ? '#2E9E2E' : t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <MapPin size={10} color={i === 0 || i === stops.length - 1 ? '#fff' : t.tMut} />
                      </div>
                      <input value={stop} onChange={e => updateStop(i, e.target.value)}
                        placeholder={i === 0 ? 'Starting stop' : i === stops.length - 1 ? 'Ending stop' : `Stop ${i + 1}`}
                        style={{ ...inputStyle, height: 36, flex: 1 }} />
                      {stops.length > 2 && i > 0 && i < stops.length - 1 && (
                        <button onClick={() => removeStop(i)} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: 'rgba(217,48,48,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Trash2 size={12} color="#D93030" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Assignment */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
                <div>
                  {label('Assign Bus')}
                  <div style={{ position: 'relative' }}>
                    <Bus size={13} color={t.tMut} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <select value={bus} onChange={e => setBus(e.target.value)}
                      style={{ ...inputStyle, paddingLeft: 32, cursor: 'pointer', appearance: 'none' }}>
                      {BUS_OPTIONS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  {label('Assign Driver')}
                  <div style={{ position: 'relative' }}>
                    <User size={13} color={t.tMut} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <select value={driver} onChange={e => setDriver(e.target.value)}
                      style={{ ...inputStyle, paddingLeft: 32, cursor: 'pointer', appearance: 'none' }}>
                      {DRIVER_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => setStep(1)}
                  style={{ flex: 0, height: 50, paddingInline: 20, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>
                  ← Back
                </button>
                <button onClick={() => setStep('done')}
                  style={{ flex: 1, height: 50, borderRadius: 12, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 18px rgba(245,78,2,0.3)' }}>
                  Create Route
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
