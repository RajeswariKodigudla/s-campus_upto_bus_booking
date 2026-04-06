import { useState } from 'react';
import {
  Truck, Wrench, ShieldCheck, Plus, Eye, Pencil,
  UserCheck, X, Navigation, Settings, Trash2,
  MoreHorizontal, AlertTriangle, MapPin, Check, Calendar, User,
} from 'lucide-react';
import type { AdminT, FleetBus } from '../adminBusData';
import { FLEET } from '../adminBusData';
import { badgeStyle, avatarStyle } from '../tableStyles';
import { AddBusModal } from '../modals/AddBusModal';

// ── Status badge ──────────────────────────────────────────────────────────────
function FleetBadge({ status }: { status: FleetBus['status'] }) {
  const v = status === 'active' ? 'green' : status === 'noDriver' || status === 'maintenance' ? 'amber' : 'red';
  const l = status === 'active' ? 'Active' : status === 'noDriver' ? 'No Driver' : status === 'maintenance' ? 'Maintenance' : status === 'insuranceAlert' ? 'Ins. Alert' : 'Breakdown';
  return <span style={badgeStyle(v as any)}>{l}</span>;
}

// ── Shared mini modal shell ────────────────────────────────────────────────────
function ModalShell({ onClose, children, maxWidth = 460 }: { onClose: () => void; children: React.ReactNode; maxWidth?: number }) {
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: 'var(--bg-card, #1E1D1C)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, width: '100%', maxWidth, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', maxHeight: '92vh', overflowY: 'auto', scrollbarWidth: 'none' };
  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>{children}</div>
    </div>
  );
}

// ── Edit Bus Modal ─────────────────────────────────────────────────────────────
function EditBusModal({ bus, t, onClose }: { bus: FleetBus; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const inp: React.CSSProperties = { width: '100%', height: 40, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 12px', outline: 'none', boxSizing: 'border-box' };
  const lbl = (text: string) => <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{text}</div>;

  if (done) return (
    <ModalShell onClose={onClose}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Check size={26} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Bus Updated!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>{bus.busName} ({bus.busNo}) details saved successfully.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </ModalShell>
  );

  return (
    <ModalShell onClose={onClose}>
      <div style={{ height: 4, background: 'linear-gradient(90deg,#F54E02,#C93A00)' }} />
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Pencil size={18} color="#F54E02" /></div>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Edit {bus.busName}</div><div style={{ fontSize: 12, color: t.tMut }}>{bus.busNo}</div></div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Bus Name / ID')}<input style={inp} defaultValue={bus.busName} /></div>
            <div>{lbl('Registration Plate')}<input style={{ ...inp, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }} defaultValue={bus.busNo} /></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Bus Type')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }} defaultValue={bus.type}>
              {['42-seater AC', '42-seater Non-AC', '52-seater AC Diesel', '35-seater Non-AC'].map(o => <option key={o}>{o}</option>)}
            </select></div>
            <div>{lbl('Seating Capacity')}<input type="number" style={inp} defaultValue={bus.capacity} /></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Assigned Route')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }} defaultValue={bus.assignedRoute}>
              {['—', 'Route 01', 'Route 02', 'Route 03', 'Route 04', 'Route 05'].map(r => <option key={r}>{r}</option>)}
            </select></div>
            <div>{lbl('Fuel Type')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }}>
              {['Diesel', 'CNG', 'Electric', 'Hybrid'].map(f => <option key={f}>{f}</option>)}
            </select></div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button onClick={() => setDone(true)} style={{ flex: 1, height: 46, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(245,78,2,0.3)' }}>Save Changes</button>
          <button onClick={onClose} style={{ flex: 1, height: 46, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </ModalShell>
  );
}

// ── Log Maintenance Modal ──────────────────────────────────────────────────────
function MaintenanceModal({ bus, t, onClose }: { bus: FleetBus; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const inp: React.CSSProperties = { width: '100%', height: 40, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 12px', outline: 'none', boxSizing: 'border-box' };
  const lbl = (text: string) => <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{text}</div>;

  if (done) return (
    <ModalShell onClose={onClose}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Check size={26} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Maintenance Logged!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>Service entry added for {bus.busName}. Fleet records updated.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </ModalShell>
  );

  return (
    <ModalShell onClose={onClose}>
      <div style={{ height: 4, background: 'linear-gradient(90deg,#E8A800,#B07D0A)' }} />
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(232,168,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Wrench size={18} color="#E8A800" /></div>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Log Maintenance</div><div style={{ fontSize: 12, color: t.tMut }}>{bus.busName} · {bus.busNo}</div></div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
        </div>
        <div style={{ background: t.bgSec, borderRadius: 10, padding: '10px 14px', marginBottom: 18, display: 'flex', gap: 10, alignItems: 'center' }}>
          <Wrench size={13} color="#E8A800" />
          <span style={{ fontSize: 12, color: '#B07D0A' }}>Last service: {bus.lastService}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Service Date')}<input type="date" style={{ ...inp, colorScheme: 'dark' }} defaultValue="2026-04-05" /></div>
            <div>{lbl('Odometer (km)')}<input type="number" style={inp} placeholder="e.g. 52,400" /></div>
          </div>
          <div>{lbl('Work Done')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }}>
            {['Oil Change', 'Tyre Replacement', 'Full Service', 'Brake Repair', 'Engine Service', 'AC Repair', 'Other'].map(o => <option key={o}>{o}</option>)}
          </select></div>
          <div>{lbl('Description')}<textarea rows={2} style={{ ...inp, height: 'auto', padding: '9px 12px', resize: 'none' }} placeholder="Describe work performed..." /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Service Cost (₹)')}<input type="number" style={inp} placeholder="e.g. 8200" /></div>
            <div>{lbl('Next Service Date')}<input type="date" style={{ ...inp, colorScheme: 'dark' }} /></div>
          </div>
          <div>{lbl('Service Centre')}<input style={inp} placeholder="Service centre name..." /></div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button onClick={() => setDone(true)} style={{ flex: 1, height: 46, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(245,78,2,0.3)' }}><span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Check size={15} /> Save Log</span></button>
          <button onClick={onClose} style={{ flex: 1, height: 46, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </ModalShell>
  );
}

// ── Update Insurance Modal ─────────────────────────────────────────────────────
function InsuranceModal({ bus, t, onClose }: { bus: FleetBus; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const inp: React.CSSProperties = { width: '100%', height: 40, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 12px', outline: 'none', boxSizing: 'border-box' };
  const lbl = (text: string) => <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{text}</div>;

  if (done) return (
    <ModalShell onClose={onClose}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><ShieldCheck size={26} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Insurance Updated!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>Insurance records for {bus.busName} have been refreshed.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </ModalShell>
  );

  return (
    <ModalShell onClose={onClose}>
      <div style={{ height: 4, background: 'linear-gradient(90deg,#D93030,#A52020)' }} />
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShieldCheck size={18} color="#D93030" /></div>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Update Insurance</div><div style={{ fontSize: 12, color: t.tMut }}>{bus.busName} · Current expiry: {bus.insuranceExpiry}</div></div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
        </div>
        <div style={{ background: 'rgba(217,48,48,0.07)', border: '1px solid rgba(217,48,48,0.2)', borderRadius: 9, padding: '10px 14px', marginBottom: 18 }}>
          <span style={{ fontSize: 12, color: '#D93030', fontWeight: 500 }}>⚠ Current policy expires {bus.insuranceExpiry}. Update immediately to avoid penalty.</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>{lbl('Insurance Provider')}<input style={inp} placeholder="e.g. Oriental Insurance Co." defaultValue="Oriental Insurance Co." /></div>
          <div>{lbl('Policy Number')}<input style={{ ...inp, fontFamily: "'JetBrains Mono',monospace" }} placeholder="e.g. INS-TN-2026-XXXXX" /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Valid From')}<input type="date" style={{ ...inp, colorScheme: 'dark' }} defaultValue="2026-04-05" /></div>
            <div>{lbl('Valid Till')}<input type="date" style={{ ...inp, colorScheme: 'dark' }} /></div>
          </div>
          <div>{lbl('Premium Amount (₹)')}<input type="number" style={inp} placeholder="e.g. 48000" /></div>
          <div>{lbl('Notes')}<textarea rows={2} style={{ ...inp, height: 'auto', padding: '9px 12px', resize: 'none' }} placeholder="Any additional notes..." /></div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button onClick={() => setDone(true)} style={{ flex: 1, height: 46, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(245,78,2,0.3)' }}><span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><ShieldCheck size={15} /> Update Insurance</span></button>
          <button onClick={onClose} style={{ flex: 1, height: 46, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </ModalShell>
  );
}

// ── Assign Driver Modal ────────────────────────────────────────────────────────
function AssignDriverModal({ bus, t, onClose }: { bus: FleetBus; t: AdminT; onClose: () => void }) {
  const [driver, setDriver] = useState('Anand Selvam');
  const [done, setDone] = useState(false);
  const AVAIL = ['Anand Selvam', 'Balu Murugan'];

  if (done) return (
    <ModalShell onClose={onClose}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Check size={26} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Driver Assigned!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>{driver} has been assigned to {bus.busName}. Driver notified.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </ModalShell>
  );

  return (
    <ModalShell onClose={onClose}>
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><UserCheck size={18} color="#F54E02" /></div>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Assign Driver</div><div style={{ fontSize: 12, color: t.tMut }}>{bus.busName} · {bus.assignedRoute}</div></div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Available Drivers</div>
        {AVAIL.map(d => (
          <div key={d} onClick={() => setDriver(d)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 10, border: `1.5px solid ${driver === d ? '#F54E02' : t.border}`, background: driver === d ? 'rgba(245,78,2,0.07)' : 'transparent', cursor: 'pointer', marginBottom: 8, transition: 'all 0.12s' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{d.split(' ').map(n => n[0]).join('')}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>{d}</div><div style={{ fontSize: 11, color: '#2E9E2E', fontWeight: 600 }}>● Available · Unassigned</div></div>
            {driver === d && <Check size={16} color="#F54E02" />}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button onClick={() => setDone(true)} style={{ flex: 1, height: 46, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(245,78,2,0.3)' }}>Confirm Assignment</button>
          <button onClick={onClose} style={{ flex: 1, height: 46, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </ModalShell>
  );
}

// ── View Bus Details Modal ─────────────────────────────────────────────────────
function BusDetailModal({ bus, t, onClose }: { bus: FleetBus; t: AdminT; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'service' | 'insurance' | 'history'>('service');
  return (
    <ModalShell onClose={onClose} maxWidth={520}>
      <div style={{ padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: 13, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Truck size={24} color="#F54E02" /></div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>{bus.busName}</div>
              <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono',monospace", color: t.tSec }}>{bus.busNo}</div>
              <div style={{ fontSize: 11, color: t.tMut }}>{bus.type} · {bus.capacity} seats</div>
            </div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={15} /></button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          {[['Route', bus.assignedRoute], ['Driver', bus.driver], ['Last Service', bus.lastService], ['Insurance Expiry', bus.insuranceExpiry]].map(([k, v]) => (
            <div key={k} style={{ background: t.bgSec, borderRadius: 9, padding: '10px 12px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{k}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', borderBottom: `1px solid ${t.border}`, marginBottom: 16 }}>
          {(['service', 'insurance', 'history'] as const).map(key => (
            <button key={key} onClick={() => setActiveTab(key)}
              style={{ padding: '8px 14px', border: 'none', background: 'transparent', color: activeTab === key ? '#F54E02' : t.tMut, fontSize: 13, fontWeight: activeTab === key ? 600 : 400, cursor: 'pointer', borderBottom: activeTab === key ? '2px solid #F54E02' : '2px solid transparent', marginBottom: -1, textTransform: 'capitalize' }}>
              {key === 'service' ? 'Service Log' : key === 'insurance' ? 'Insurance' : 'Trip History'}
            </button>
          ))}
        </div>
        {activeTab === 'service' && (
          <div>
            {[['15 Jan 2026', '48,250 km', 'Full service + oil change', '₹8,200'], ['02 Oct 2025', '41,800 km', 'Tyre replacement (4)', '₹22,000']].map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '100px 90px 1fr 70px', gap: 10, padding: '12px 0', borderBottom: `1px solid ${t.border}`, alignItems: 'center' }}>
                {row.map((cell, j) => <span key={j} style={{ fontSize: 12, color: j === 0 ? t.tPri : j === 3 ? '#F54E02' : t.tSec, fontWeight: j === 3 ? 600 : 400 }}>{cell}</span>)}
              </div>
            ))}
            <button style={{ marginTop: 12, height: 34, padding: '0 12px', borderRadius: 8, border: 'none', background: '#F54E02', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Plus size={12} /> Log Service
            </button>
          </div>
        )}
        {activeTab === 'insurance' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[['Policy No.', 'INS-TN-2025-04821'], ['Insurer', 'Oriental Insurance Co.'], ['Valid From', '12 Aug 2025'], ['Valid Till', bus.insuranceExpiry]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 12px', background: t.bgSec, borderRadius: 8 }}>
                <span style={{ fontSize: 12, color: t.tSec }}>{k}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>{v}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'history' && (
          <div>
            {[['Apr 4, 2026', 3, 'Morning + Evening + Night'], ['Apr 3, 2026', 2, 'Morning + Evening'], ['Apr 2, 2026', 2, 'Morning + Evening'], ['Apr 1, 2026', 1, 'Evening only']].map((row, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 3 ? `1px solid ${t.border}` : 'none' }}>
                <span style={{ fontSize: 12, fontWeight: 500, color: t.tPri }}>{row[0]}</span>
                <span style={{ fontSize: 11, color: t.tMut }}>{String(row[2])}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#F54E02' }}>{String(row[1])} trip{Number(row[1]) > 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>
        )}
        <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer', marginTop: 20 }}>Close</button>
      </div>
    </ModalShell>
  );
}

// ── Remove Bus Confirmation ────────────────────────────────────────────────────
function RemoveBusModal({ bus, t, onClose }: { bus: FleetBus; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  if (done) return (
    <ModalShell onClose={onClose}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Trash2 size={24} color="#D93030" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Bus Removed</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>{bus.busName} has been removed from the fleet.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </ModalShell>
  );
  return (
    <ModalShell onClose={onClose} maxWidth={400}>
      <div style={{ padding: 28 }}>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}><Trash2 size={24} color="#D93030" /></div>
          <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Remove {bus.busName}?</div>
          <div style={{ fontSize: 13, color: t.tSec }}>This will permanently remove <strong>{bus.busNo}</strong> from the fleet. Students assigned to this route will be affected.</div>
        </div>
        <div style={{ background: 'rgba(217,48,48,0.06)', border: '1px solid rgba(217,48,48,0.2)', borderRadius: 9, padding: '10px 14px', marginBottom: 20 }}>
          <span style={{ fontSize: 12, color: '#D93030' }}>Assigned to {bus.assignedRoute} · Driver: {bus.driver}</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
          <button onClick={() => setDone(true)} style={{ flex: 1, height: 44, borderRadius: 10, border: '1px solid rgba(217,48,48,0.3)', background: 'rgba(217,48,48,0.1)', color: '#D93030', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Remove Bus</button>
        </div>
      </div>
    </ModalShell>
  );
}

// ── Row context menu ──────────────────────────────────────────────────────────
function FleetRowMenu({ bus, t, onView, onEdit, onMaint, onIns, onAssign, onRemove }: {
  bus: FleetBus; t: AdminT;
  onView: () => void; onEdit: () => void; onMaint: () => void;
  onIns: () => void; onAssign: () => void; onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  const isInsAlert = bus.status === 'insuranceAlert';
  const isMaint    = bus.status === 'maintenance';
  const isNoDriver = bus.status === 'noDriver';

  const items = [
    { icon: Eye,        label: 'View Details',      action: onView                          },
    { icon: Pencil,     label: 'Edit Bus Info',      action: onEdit                          },
    ...(isNoDriver ? [{ icon: UserCheck, label: 'Assign Driver',    action: onAssign, primary: true  }] : []),
    ...(isMaint    ? [{ icon: Settings,  label: 'Log Maintenance',  action: onMaint,  primary: false }] : []),
    ...(isInsAlert ? [{ icon: ShieldCheck, label: 'Update Insurance', action: onIns, warn: true }] : []),
    ...((!isNoDriver && !isMaint && !isInsAlert) ? [{ icon: Settings, label: 'Log Maintenance', action: onMaint }] : []),
    { icon: Trash2, label: 'Remove Bus', action: onRemove, danger: true },
  ];

  return (
    <div style={{ position: 'relative' }} onMouseLeave={() => setTimeout(() => setOpen(false), 300)}>
      <button onClick={e => { e.stopPropagation(); setOpen(p => !p); }}
        style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${open ? t.border : 'transparent'}`, background: open ? t.bgSec : 'transparent', color: t.tMut, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.12s' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = t.bgSec; (e.currentTarget as HTMLElement).style.borderColor = t.border; }}
        onMouseLeave={e => { if (!open) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'transparent'; } }}>
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 192 }}>
          {items.map((item, idx) => {
            const isDanger  = (item as any).danger;
            const isPrimary = (item as any).primary;
            const isWarn    = (item as any).warn;
            const clr = isDanger ? '#D93030' : isPrimary ? '#F54E02' : isWarn ? '#B07D0A' : t.tPri;
            const icoClr = isDanger ? '#D93030' : isPrimary ? '#F54E02' : isWarn ? '#B07D0A' : t.tMut;
            return (
              <div key={item.label}>
                {isDanger && idx > 0 && <div style={{ height: 1, background: t.border, margin: '4px 0' }} />}
                <button onClick={() => { item.action(); setOpen(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '8px 10px', border: 'none', background: 'transparent', color: clr, fontSize: 13, cursor: 'pointer', borderRadius: 7, textAlign: 'left' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = isDanger ? 'rgba(217,48,48,0.08)' : t.bgSec}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                  <item.icon size={14} color={icoClr} />
                  {item.label}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export function FleetSection({ t }: { t: AdminT }) {
  const [showAddBus,  setShowAddBus]  = useState(false);
  const [viewBus,     setViewBus]     = useState<FleetBus | null>(null);
  const [editBus,     setEditBus]     = useState<FleetBus | null>(null);
  const [maintBus,    setMaintBus]    = useState<FleetBus | null>(null);
  const [insBus,      setInsBus]      = useState<FleetBus | null>(null);
  const [assignBus,   setAssignBus]   = useState<FleetBus | null>(null);
  const [removeBus,   setRemoveBus]   = useState<FleetBus | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'alerts'>('all');

  const filtered = filter === 'all' ? FLEET
    : filter === 'active' ? FLEET.filter(b => b.status === 'active')
    : FLEET.filter(b => b.status !== 'active');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {showAddBus  && <AddBusModal        t={t} onClose={() => setShowAddBus(false)}  />}
      {viewBus     && <BusDetailModal     bus={viewBus}   t={t} onClose={() => setViewBus(null)}   />}
      {editBus     && <EditBusModal       bus={editBus}   t={t} onClose={() => setEditBus(null)}   />}
      {maintBus    && <MaintenanceModal   bus={maintBus}  t={t} onClose={() => setMaintBus(null)}  />}
      {insBus      && <InsuranceModal     bus={insBus}    t={t} onClose={() => setInsBus(null)}    />}
      {assignBus   && <AssignDriverModal  bus={assignBus} t={t} onClose={() => setAssignBus(null)} />}
      {removeBus   && <RemoveBusModal     bus={removeBus} t={t} onClose={() => setRemoveBus(null)} />}

      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Fleet Management</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}>12 buses total · <strong style={{ color: '#2E9E2E', fontWeight: 600 }}>8 on road now</strong> · <strong style={{ color: '#D93030', fontWeight: 600 }}>1 insurance alert</strong></p>
        </div>
        <button onClick={() => setShowAddBus(true)}
          style={{ height: 38, padding: '0 16px', borderRadius: 9, border: 'none', background: '#F54E02', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> Add Bus
        </button>
      </div>

      {/* ── KPI cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { Icon: Truck,       label: 'Total Fleet',     value: '12', sub: '10 active · 2 maintenance', color: '#F54E02', bg: 'rgba(245,78,2,0.1)'  },
          { Icon: Navigation,  label: 'On Road Now',     value: '8',  sub: 'currently running',         color: '#2E9E2E', bg: 'rgba(46,158,46,0.1)'  },
          { Icon: Wrench,      label: 'Maintenance Due', value: '2',  sub: 'within 7 days',             color: '#B07D0A', bg: 'rgba(232,168,0,0.1)'  },
          { Icon: ShieldCheck, label: 'Insurance Alert', value: '1',  sub: 'Expires in 8 days',         color: '#D93030', bg: 'rgba(217,48,48,0.1)'  },
        ].map(({ Icon, label, value, sub, color, bg }) => (
          <div key={label} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <Icon size={20} color={color} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.065em', marginBottom: 5 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", lineHeight: 1, marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 12, color: t.tSec }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* ── Filter ── */}
      <div style={{ display: 'flex', gap: 6 }}>
        {([
          { key: 'all',    label: 'All Buses'      },
          { key: 'active', label: 'Active'          },
          { key: 'alerts', label: 'Needs Attention' },
        ] as { key: typeof filter; label: string }[]).map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)}
            style={{ height: 34, padding: '0 14px', borderRadius: 8, border: filter === key ? 'none' : `1px solid ${t.border}`, background: filter === key ? '#F54E02' : 'transparent', color: filter === key ? '#fff' : t.tSec, fontSize: 12, fontWeight: filter === key ? 600 : 400, cursor: 'pointer' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '220px 160px 120px 1fr 120px 130px 110px 52px', height: 42, padding: '0 24px', gap: 0, background: t.bgSec, borderBottom: `1px solid ${t.border}`, alignItems: 'center' }}>
          {['Bus Name / Plate', 'Type & Capacity', 'Route', 'Driver', 'Last Service', 'Insurance', 'Status', ''].map((h, i) => (
            <span key={i} style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.065em', paddingRight: 12 }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {filtered.map((bus, i) => {
          const isInsAlert  = bus.status === 'insuranceAlert';
          const isMaint     = bus.status === 'maintenance';
          const isNoDriver  = bus.status === 'noDriver';
          const isBreakdown = bus.status === 'breakdown';
          const accentColor = isInsAlert || isBreakdown ? '#D93030' : isMaint || isNoDriver ? '#B07D0A' : 'transparent';
          const isLast = i === filtered.length - 1;

          return (
            <div key={bus.id}
              style={{ display: 'grid', gridTemplateColumns: '220px 160px 120px 1fr 120px 130px 110px 52px', gap: 0, alignItems: 'center', padding: '14px 24px', borderBottom: isLast ? 'none' : `1px solid ${t.border}`, borderLeft: `3px solid ${accentColor}`, transition: 'background 0.12s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>

              {/* ── Bus Name / Plate ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 11, background: isInsAlert || isBreakdown ? 'rgba(217,48,48,0.1)' : isMaint || isNoDriver ? 'rgba(232,168,0,0.1)' : 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Truck size={18} color={isInsAlert || isBreakdown ? '#D93030' : isMaint || isNoDriver ? '#B07D0A' : '#F54E02'} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: t.tPri, marginBottom: 2 }}>{bus.busName}</div>
                    <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: t.tMut }}>{bus.busNo}</div>
                  </div>
                </div>
              </div>

              {/* ── Type & Capacity ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: t.tPri, marginBottom: 3 }}>{bus.type}</div>
                <div style={{ fontSize: 11, color: t.tMut }}>{bus.capacity} seats</div>
              </div>

              {/* ── Route ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <MapPin size={11} color="#F54E02" />
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#F54E02' }}>{bus.assignedRoute}</span>
                </div>
              </div>

              {/* ── Driver ── */}
              <div style={{ paddingRight: 16 }}>
                {bus.driver !== 'Unassigned' ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <div style={avatarStyle(32)}>{bus.driver.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: t.tPri }}>{bus.driver}</div>
                      <div style={{ fontSize: 11, color: t.tMut }}>Assigned driver</div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(232,168,0,0.12)', border: '1.5px dashed #B07D0A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <AlertTriangle size={13} color="#B07D0A" />
                    </div>
                    <button onClick={() => setAssignBus(bus)} style={{ fontSize: 12, color: '#F54E02', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, padding: 0 }}>+ Assign Driver</button>
                  </div>
                )}
              </div>

              {/* ── Last Service ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ fontSize: 13, fontWeight: isMaint ? 600 : 400, color: isMaint ? '#B07D0A' : t.tPri, marginBottom: 2 }}>{bus.lastService}</div>
                {isMaint && <div style={{ fontSize: 11, color: '#B07D0A', fontWeight: 600 }}>Due now</div>}
              </div>

              {/* ── Insurance ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ fontSize: 13, fontWeight: isInsAlert ? 700 : 400, color: isInsAlert ? '#D93030' : t.tPri, marginBottom: 2 }}>{bus.insuranceExpiry}</div>
                {isInsAlert && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <AlertTriangle size={10} color="#D93030" />
                    <span style={{ fontSize: 11, color: '#D93030', fontWeight: 600 }}>Expiring soon</span>
                  </div>
                )}
              </div>

              {/* ── Status ── */}
              <div style={{ paddingRight: 12 }}>
                <FleetBadge status={bus.status} />
              </div>

              {/* ── Menu ── */}
              <div>
                <FleetRowMenu bus={bus} t={t}
                  onView={() => setViewBus(bus)}
                  onEdit={() => setEditBus(bus)}
                  onMaint={() => setMaintBus(bus)}
                  onIns={() => setInsBus(bus)}
                  onAssign={() => setAssignBus(bus)}
                  onRemove={() => setRemoveBus(bus)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
