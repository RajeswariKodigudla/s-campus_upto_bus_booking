import { useState } from 'react';
import { X, CheckCircle2, Bus, Calendar, Shield, Route, User } from 'lucide-react';
import type { AdminT } from '../adminBusData';
const busFleetImage = { src: '/assets/5fbd3cb3b94f8907f365cf6e11ddabf3617bc525.png' };

interface Props { t: AdminT; onClose: () => void; }

const BUS_TYPES    = ['42-seater AC', '42-seater Non-AC', '52-seater AC Diesel', '35-seater Non-AC', '40-seater AC'];
const FUEL_TYPES   = ['Diesel', 'CNG', 'Electric', 'Hybrid'];
const ROUTE_OPTIONS = ['—', 'Route 01', 'Route 02', 'Route 03', 'Route 04', 'Route 05'];
const DRIVER_OPTIONS = ['—', 'Rajesh Kumar', 'Suresh Pillai', 'Mohan Das', 'Karthik Raj', 'Anand Selvam'];

export function AddBusModal({ t, onClose }: Props) {
  const [plate,     setPlate]     = useState('');
  const [busName,   setBusName]   = useState('');
  const [busType,   setBusType]   = useState(BUS_TYPES[0]);
  const [capacity,  setCapacity]  = useState('42');
  const [fuel,      setFuel]      = useState(FUEL_TYPES[0]);
  const [year,      setYear]      = useState('');
  const [service,   setService]   = useState('');
  const [insurance, setInsurance] = useState('');
  const [route,     setRoute]     = useState('—');
  const [driver,    setDriver]    = useState('—');
  const [done,      setDone]      = useState(false);

  const isValid = plate && busName && year && service && insurance;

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
    outline: 'none', boxSizing: 'border-box',
  };
  const label = (text: string) => (
    <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{text}</div>
  );
  const section = (title: string, icon: React.ReactNode) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{title}</span>
    </div>
  );

  if (done) return (
    <div style={overlay} onClick={onClose}>
      <div style={{ ...modal, maxWidth: 440, padding: '36px 32px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(245,78,2,0.12)', border: '2px solid rgba(245,78,2,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
          <CheckCircle2 size={30} color="#F54E02" />
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 8 }}>Vehicle Registered!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 10, lineHeight: 1.6 }}>
          <strong style={{ color: t.tPri }}>{busName}</strong> (<span style={{ fontFamily: "'JetBrains Mono',monospace", color: '#F54E02' }}>{plate}</span>) has been added to the fleet.
        </div>
        {route !== '—' && <div style={{ fontSize: 12, color: t.tMut, marginBottom: 22 }}>Assigned to {route}</div>}
        <button onClick={onClose} style={{ width: '100%', height: 46, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 14, cursor: 'pointer' }}>
          Close
        </button>
      </div>
    </div>
  );

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>

        {/* Hero image — bus fleet */}
        <div style={{ position: 'relative', height: 152, overflow: 'hidden', borderRadius: '22px 22px 0 0' }}>
          <img src={busFleetImage.src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%' }} alt="Bus Fleet" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.72) 100%)' }} />
          <div style={{ position: 'absolute', bottom: 18, left: 22, right: 22, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', fontFamily: "'DM Sans',sans-serif" }}>Register New Vehicle</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>Add a bus to the Sharda fleet</div>
            </div>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 9, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
              <X size={14} />
            </button>
          </div>
        </div>

        <div style={{ padding: '22px 24px 26px' }}>

          {/* Vehicle Identity */}
          {section('Vehicle Identity', <Bus size={14} color="#F54E02" />)}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            <div>
              {label('Registration Plate')}
              <input value={plate} onChange={e => setPlate(e.target.value.toUpperCase())} placeholder="TN-05-XX-0000"
                style={{ ...inputStyle, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, letterSpacing: '0.05em' }} />
            </div>
            <div>
              {label('Bus Name / ID')}
              <input value={busName} onChange={e => setBusName(e.target.value)} placeholder="Bus 06"
                style={{ ...inputStyle, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }} />
            </div>
          </div>

          {/* Type & Specs */}
          {section('Type & Specifications', <Bus size={14} color="#F54E02" />)}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              {label('Bus Type')}
              <select value={busType} onChange={e => setBusType(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}>
                {BUS_TYPES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              {label('Fuel Type')}
              <select value={fuel} onChange={e => setFuel(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}>
                {FUEL_TYPES.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            <div>
              {label('Seating Capacity')}
              <input type="number" value={capacity} onChange={e => setCapacity(e.target.value)} placeholder="42"
                style={inputStyle} />
            </div>
            <div>
              {label('Manufacturing Year')}
              <input value={year} onChange={e => setYear(e.target.value)} placeholder="2022"
                style={inputStyle} />
            </div>
          </div>

          {/* Dates */}
          {section('Service & Insurance', <Calendar size={14} color="#F54E02" />)}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            <div>
              {label('Last Service Date')}
              <input type="date" value={service} onChange={e => setService(e.target.value)}
                style={{ ...inputStyle, colorScheme: 'dark' }} />
            </div>
            <div>
              {label('Insurance Expiry')}
              <input type="date" value={insurance} onChange={e => setInsurance(e.target.value)}
                style={{ ...inputStyle, colorScheme: 'dark' }} />
            </div>
          </div>

          {/* Assignment */}
          {section('Assignment (Optional)', <Route size={14} color="#F54E02" />)}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
            <div>
              {label('Assign to Route')}
              <select value={route} onChange={e => setRoute(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}>
                {ROUTE_OPTIONS.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              {label('Assign Driver')}
              <select value={driver} onChange={e => setDriver(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}>
                {DRIVER_OPTIONS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <button onClick={() => { if (isValid) setDone(true); }} disabled={!isValid}
            style={{ width: '100%', height: 52, borderRadius: 12, border: 'none', background: isValid ? '#F54E02' : t.bgSec, color: isValid ? '#fff' : t.tMut, fontSize: 14, fontWeight: 700, cursor: isValid ? 'pointer' : 'not-allowed', marginBottom: 10, boxShadow: isValid ? '0 4px 18px rgba(245,78,2,0.3)' : 'none', transition: 'all 0.2s' }}>
            Register Vehicle
          </button>
          <button onClick={onClose}
            style={{ width: '100%', height: 42, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
