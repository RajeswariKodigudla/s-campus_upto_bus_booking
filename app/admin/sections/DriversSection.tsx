import { useState } from 'react';
import {
  Car, UserX, MapPin, Award, Plus, Eye, Pencil,
  UserCheck, Check, X, Phone, MoreHorizontal,
  AlertTriangle, Bus, Star,
} from 'lucide-react';
import type { AdminT, Driver } from '../adminBusData';
import { DRIVERS } from '../adminBusData';
import { badgeStyle } from '../tableStyles';
import { AddDriverModal } from '../modals/AddDriverModal';

// ── Status badge ──────────────────────────────────────────────────────────────
function DriverBadge({ status, t }: { status: Driver['status']; t: AdminT }) {
  const v = status === 'active' ? 'green' : status === 'onLeave' ? 'amber' : 'muted';
  const l = status === 'active' ? 'Active' : status === 'onLeave' ? 'On Leave' : 'Unassigned';
  return <span style={badgeStyle(v as any)}>{l}</span>;
}

// ── Row context menu ──────────────────────────────────────────────────────────
function DriverRowMenu({ driver, t, onAssign }: { driver: Driver; t: AdminT; onAssign: () => void }) {
  const [open, setOpen] = useState(false);
  const isUnassigned = driver.status === 'unassigned';

  const items = [
    { icon: Eye,        label: 'View Profile',         action: () => {}    },
    { icon: Pencil,     label: 'Edit Details',          action: () => {}    },
    ...(isUnassigned ? [{ icon: UserCheck, label: 'Assign to Route', action: onAssign, primary: true }] : []),
    ...(!isUnassigned ? [{ icon: UserX, label: 'Unassign Route', action: () => {} }] : []),
    { icon: Phone,  label: 'Contact Driver', action: () => {} },
    { icon: UserX,  label: 'Remove Driver',  action: () => {}, danger: true },
  ];

  return (
    <div style={{ position: 'relative' }}
      onMouseLeave={() => setTimeout(() => setOpen(false), 300)}>
      <button
        onClick={e => { e.stopPropagation(); setOpen(p => !p); }}
        style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${open ? t.border : 'transparent'}`, background: open ? t.bgSec : 'transparent', color: t.tMut, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.12s' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = t.bgSec; (e.currentTarget as HTMLElement).style.borderColor = t.border; }}
        onMouseLeave={e => { if (!open) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'transparent'; } }}>
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 190 }}>
          {items.map((item, idx) => {
            const isDanger  = (item as any).danger;
            const isPrimary = (item as any).primary;
            const clr = isDanger ? '#D93030' : isPrimary ? '#F54E02' : t.tPri;
            const icoClr = isDanger ? '#D93030' : isPrimary ? '#F54E02' : t.tMut;
            return (
              <div key={item.label}>
                {isDanger && idx > 0 && <div style={{ height: 1, background: t.border, margin: '4px 0' }} />}
                <button
                  onClick={() => { item.action(); setOpen(false); }}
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

// ── Assign Modal ──────────────────────────────────────────────────────────────
function AssignPanel({ driver, t, onClose }: { driver: Driver; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 18, width: '100%', maxWidth: 420, padding: 28, boxShadow: '0 24px 64px rgba(0,0,0,0.35)' };
  if (done) return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign: 'center', padding: '10px 0 20px' }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(46,158,46,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}><Check size={24} color="#2E9E2E" /></div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#2E9E2E', marginBottom: 8 }}>Driver Assigned!</div>
          <div style={{ fontSize: 13, color: t.tSec, lineHeight: 1.6 }}>{driver.name} assigned to Route 03 — East Corridor. Driver notified.</div>
        </div>
        <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div>
  );
  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: t.tPri }}>Assign {driver.name}</div>
          <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={13} /></button>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.tSec, textTransform: 'uppercase', letterSpacing: '0.055em', marginBottom: 7 }}>Route (missing driver)</div>
          <select style={{ width: '100%', height: 40, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 12px', outline: 'none', cursor: 'pointer' }}>
            <option>Route 03 — East Corridor (Bus 03)</option>
          </select>
        </div>
        <div style={{ background: 'rgba(245,78,2,0.06)', border: '1px solid rgba(245,78,2,0.2)', borderRadius: 9, padding: '10px 12px', marginBottom: 18 }}>
          <span style={{ fontSize: 12, color: '#F54E02' }}>Route 03 currently has no driver. Students are affected.</span>
        </div>
        <button onClick={() => setDone(true)} style={{ width: '100%', height: 44, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 14px rgba(245,78,2,0.3)' }}>
          <Check size={16} /> Confirm Assignment
        </button>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export function DriversSection({ t }: { t: AdminT }) {
  const [assignDriver, setAssignDriver] = useState<Driver | null>(null);
  const [showAddDriver, setShowAddDriver] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {assignDriver && <AssignPanel driver={assignDriver} t={t} onClose={() => setAssignDriver(null)} />}
      {showAddDriver && <AddDriverModal t={t} onClose={() => setShowAddDriver(false)} />}

      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Drivers</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}>15 drivers total · 12 active · 2 unassigned · 1 route without driver</p>
        </div>
        <button onClick={() => setShowAddDriver(true)}
          style={{ height: 38, padding: '0 16px', borderRadius: 9, border: 'none', background: '#F54E02', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> Add Driver
        </button>
      </div>

      {/* ── KPI cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { Icon: Car,    label: 'Total Drivers',     value: '15',  sub: '12 active · 3 on leave',  color: '#F54E02', bg: 'rgba(245,78,2,0.1)'  },
          { Icon: UserX,  label: 'Unassigned',        value: '2',   sub: 'available for assignment', color: '#B07D0A', bg: 'rgba(232,168,0,0.1)'  },
          { Icon: MapPin, label: 'Routes w/o Driver', value: '1',   sub: 'Route 03 affected',        color: '#D93030', bg: 'rgba(217,48,48,0.1)'  },
          { Icon: Award,  label: 'Avg Rating',        value: '4.7', sub: 'across all drivers',       color: '#F54E02', bg: 'rgba(245,78,2,0.1)'   },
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

      {/* ── Drivers Table ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden' }}>

        {/* Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 100px 150px 1fr 140px 110px 52px',
          height: 42, padding: '0 24px', gap: 0,
          background: t.bgSec, borderBottom: `1px solid ${t.border}`,
          alignItems: 'center',
        }}>
          {['Driver', 'Emp. ID', 'Phone', 'Assignment', 'Licence Exp.', 'Status', ''].map((h, i) => (
            <span key={i} style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.065em', paddingRight: 12 }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {DRIVERS.map((d, i) => {
          const isUnassigned = d.status === 'unassigned';
          const isOnLeave    = d.status === 'onLeave';
          const accentClr    = isUnassigned ? '#B07D0A' : 'transparent';
          const isLast       = i === DRIVERS.length - 1;

          return (
            <div key={d.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 100px 150px 1fr 140px 110px 52px',
                gap: 0,
                alignItems: 'center',
                padding: '16px 24px',
                borderBottom: isLast ? 'none' : `1px solid ${t.border}`,
                borderLeft: `3px solid ${accentClr}`,
                transition: 'background 0.12s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
            >

              {/* ── Driver Identity ── */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingRight: 16 }}>
                {/* Avatar */}
                <div style={{
                  width: 42, height: 42, borderRadius: 12,
                  background: isUnassigned ? 'rgba(232,168,0,0.12)' : isOnLeave ? 'rgba(138,132,128,0.12)' : '#F54E02',
                  border: isUnassigned ? '1.5px dashed #B07D0A' : isOnLeave ? `1.5px solid ${t.border}` : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {isUnassigned ? (
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#B07D0A' }}>{d.initials}</span>
                  ) : isOnLeave ? (
                    <span style={{ fontSize: 12, fontWeight: 700, color: t.tMut }}>{d.initials}</span>
                  ) : (
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{d.initials}</span>
                  )}
                </div>
                {/* Info */}
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 3 }}>{d.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {d.status === 'active' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Star size={10} color="#F54E02" fill="#F54E02" />
                        <span style={{ fontSize: 11, color: t.tMut }}>4.8</span>
                      </div>
                    )}
                    <span style={{ fontSize: 11, color: t.tMut }}>Driver</span>
                    {isUnassigned && (
                      <>
                        <span style={{ width: 3, height: 3, borderRadius: '50%', background: t.tMut, display: 'inline-block' }} />
                        <span style={{ fontSize: 11, color: '#B07D0A', fontWeight: 600 }}>Needs assignment</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* ── Emp ID ── */}
              <div style={{ paddingRight: 16 }}>
                <span style={{ fontSize: 11, color: t.tMut, fontFamily: "'JetBrains Mono',monospace", background: t.bgSec, padding: '3px 6px', borderRadius: 5, display: 'inline-block' }}>{d.empId.replace('EMP-DRV-', '')}</span>
              </div>

              {/* ── Phone ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Phone size={12} color={t.tMut} />
                  <span style={{ fontSize: 12, color: t.tSec, fontFamily: "'JetBrains Mono',monospace" }}>{d.phone.slice(0, 14)}</span>
                </div>
              </div>

              {/* ── Assignment ── */}
              <div style={{ paddingRight: 16 }}>
                {isUnassigned ? (
                  <button onClick={() => setAssignDriver(d)}
                    style={{ height: 32, padding: '0 14px', borderRadius: 8, border: '1px solid rgba(245,78,2,0.35)', background: 'rgba(245,78,2,0.08)', color: '#F54E02', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <UserCheck size={13} /> Assign to Route
                  </button>
                ) : (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <Bus size={11} color={t.tMut} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: t.tPri, fontFamily: "'JetBrains Mono',monospace" }}>{d.assignedBus.split('-').slice(2).join('-') || d.assignedBus}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={11} color="#F54E02" />
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#F54E02' }}>{d.assignedRoute}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* ── Licence Expiry ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ fontSize: 13, color: t.tPri, marginBottom: 3 }}>{d.licenceExpiry}</div>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.1)', padding: '2px 6px', borderRadius: 4 }}>Valid</span>
              </div>

              {/* ── Status ── */}
              <div style={{ paddingRight: 12 }}>
                <DriverBadge status={d.status} t={t} />
              </div>

              {/* ── Menu ── */}
              <div>
                <DriverRowMenu driver={d} t={t} onAssign={() => setAssignDriver(d)} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}