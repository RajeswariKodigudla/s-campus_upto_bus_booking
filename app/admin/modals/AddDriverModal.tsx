import { useState } from 'react';
import { X, CheckCircle2, Camera, Phone, IdCard, Bus, MapPin } from 'lucide-react';
import type { AdminT } from '../adminBusData';

interface Props { t: AdminT; onClose: () => void; }

const BUS_OPTIONS    = ['—', 'TN-05-AB-1234', 'TN-05-CD-5678', 'TN-05-EF-9012', 'TN-05-GH-3456', 'TN-05-IJ-7890'];
const ROUTE_OPTIONS  = ['—', 'Route 01', 'Route 02', 'Route 03', 'Route 04', 'Route 05'];
const LICENCE_TYPES  = ['LMV', 'HMV', 'HPMV', 'PSV', 'HMV + PSV'];

export function AddDriverModal({ t, onClose }: Props) {
  const [name,        setName]       = useState('');
  const [phone,       setPhone]      = useState('');
  const [empId,       setEmpId]      = useState('');
  const [licNo,       setLicNo]      = useState('');
  const [licType,     setLicType]    = useState(LICENCE_TYPES[4]);
  const [licExpiry,   setLicExpiry]  = useState('');
  const [address,     setAddress]    = useState('');
  const [emergency,   setEmergency]  = useState('');
  const [assignBus,   setAssignBus]  = useState('—');
  const [assignRoute, setAssignRoute]= useState('—');
  const [done,        setDone]       = useState(false);

  const isValid = name && phone && licNo && licExpiry;
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const overlay: React.CSSProperties = {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)',
    zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
  };
  const modal: React.CSSProperties = {
    background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 22,
    width: '100%', maxWidth: 520, boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
    maxHeight: '92vh', overflowY: 'auto', scrollbarWidth: 'none',
  };
  const inputStyle: React.CSSProperties = {
    width: '100%', height: 42, borderRadius: 10,
    border: `1px solid ${t.border}`, background: t.bgSec,
    color: t.tPri, fontSize: 13, padding: '0 12px',
    outline: 'none', boxSizing: 'border-box',
  };
  const fieldLabel = (text: string) => (
    <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{text}</div>
  );
  const sectionHeader = (title: string) => (
    <div style={{ fontSize: 12, fontWeight: 700, color: '#F54E02', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12, paddingBottom: 8, borderBottom: `1px solid ${t.border}` }}>{title}</div>
  );

  if (done) return (
    <div style={overlay} onClick={onClose}>
      <div style={{ ...modal, maxWidth: 420, padding: '36px 32px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', fontSize: 22, fontWeight: 700, color: '#fff' }}>
          {initials || <CheckCircle2 size={28} color="#fff" />}
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 6 }}>Driver Added!</div>
        <div style={{ fontSize: 13, color: t.tSec, lineHeight: 1.6, marginBottom: 22 }}>
          <strong style={{ color: t.tPri }}>{name}</strong> has been registered as a driver. ID: <span style={{ fontFamily: "'JetBrains Mono',monospace", color: '#F54E02' }}>{empId || 'EMP-DRV-AUTO'}</span>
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

        {/* Header with avatar */}
        <div style={{ height: 4, background: 'linear-gradient(90deg, #F54E02, #C93A00, #F54E02)' }} />

        <div style={{ padding: '24px 24px 26px' }}>

          {/* Top: Avatar + title */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {/* Avatar */}
              <div style={{ position: 'relative' }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', background: initials ? '#F54E02' : t.bgSec, border: `2px solid ${initials ? 'rgba(245,78,2,0.4)' : t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: initials ? '#fff' : t.tMut }}>
                  {initials || <Camera size={20} />}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri, letterSpacing: '-0.01em', fontFamily: "'DM Sans',sans-serif" }}>Add New Driver</div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 2 }}>Register a new bus driver</div>
              </div>
            </div>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}>
              <X size={15} />
            </button>
          </div>

          {/* Personal Info */}
          {sectionHeader('Personal Details')}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div style={{ gridColumn: '1 / -1' }}>
              {fieldLabel('Full Name')}
              <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Arjun Murugan"
                style={{ ...inputStyle, fontWeight: 600 }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              {fieldLabel('Employee ID')}
              <input value={empId} onChange={e => setEmpId(e.target.value)} placeholder="EMP-DRV-0075"
                style={{ ...inputStyle, fontFamily: "'JetBrains Mono',monospace" }} />
            </div>
            <div>
              {fieldLabel('Phone Number')}
              <div style={{ position: 'relative' }}>
                <Phone size={13} color={t.tMut} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91-XXXXX-XXXXX"
                  style={{ ...inputStyle, paddingLeft: 34 }} />
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            {fieldLabel('Residential Address')}
            <input value={address} onChange={e => setAddress(e.target.value)} placeholder="City, State"
              style={inputStyle} />
          </div>

          {/* Licence */}
          {sectionHeader('Driving Licence')}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              {fieldLabel('Licence Number')}
              <div style={{ position: 'relative' }}>
                <IdCard size={13} color={t.tMut} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <input value={licNo} onChange={e => setLicNo(e.target.value)} placeholder="TN0120230XXXXX"
                  style={{ ...inputStyle, paddingLeft: 34, fontFamily: "'JetBrains Mono',monospace" }} />
              </div>
            </div>
            <div>
              {fieldLabel('Licence Type')}
              <select value={licType} onChange={e => setLicType(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}>
                {LICENCE_TYPES.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            <div>
              {fieldLabel('Licence Expiry Date')}
              <input type="date" value={licExpiry} onChange={e => setLicExpiry(e.target.value)}
                style={{ ...inputStyle, colorScheme: 'dark' }} />
            </div>
            <div>
              {fieldLabel('Emergency Contact')}
              <input value={emergency} onChange={e => setEmergency(e.target.value)} placeholder="+91-XXXXX-XXXXX"
                style={inputStyle} />
            </div>
          </div>

          {/* Assignment */}
          {sectionHeader('Assignment (Optional)')}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
            <div>
              {fieldLabel('Assign Bus')}
              <div style={{ position: 'relative' }}>
                <Bus size={13} color={t.tMut} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <select value={assignBus} onChange={e => setAssignBus(e.target.value)}
                  style={{ ...inputStyle, paddingLeft: 34, cursor: 'pointer', appearance: 'none' }}>
                  {BUS_OPTIONS.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
            </div>
            <div>
              {fieldLabel('Assign Route')}
              <div style={{ position: 'relative' }}>
                <MapPin size={13} color={t.tMut} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <select value={assignRoute} onChange={e => setAssignRoute(e.target.value)}
                  style={{ ...inputStyle, paddingLeft: 34, cursor: 'pointer', appearance: 'none' }}>
                  {ROUTE_OPTIONS.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>
          </div>

          <button onClick={() => { if (isValid) setDone(true); }} disabled={!isValid}
            style={{ width: '100%', height: 52, borderRadius: 12, border: 'none', background: isValid ? '#F54E02' : t.bgSec, color: isValid ? '#fff' : t.tMut, fontSize: 14, fontWeight: 700, cursor: isValid ? 'pointer' : 'not-allowed', marginBottom: 10, boxShadow: isValid ? '0 4px 18px rgba(245,78,2,0.3)' : 'none', transition: 'all 0.2s' }}>
            Register Driver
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
