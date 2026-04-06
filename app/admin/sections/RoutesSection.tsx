import { useState } from 'react';
import {
  MapPin, Plus, Eye, Pencil, Trash2, UserCheck,
  Bus, Users, Navigation, X, AlertTriangle,
  MoreHorizontal, ArrowRight, Check,
} from 'lucide-react';
import type { AdminT, Route } from '../adminBusData';
import { ROUTES_ADMIN } from '../adminBusData';
import { badgeStyle } from '../tableStyles';
import { ViewRouteModal } from '../modals/ViewRouteModal';

// ── Add Route Modal ────────────────────────────────────────────────────────────
function AddRouteModal({ t, onClose }: { t: AdminT; onClose: () => void }) {
  const [stops, setStops] = useState([{ name: '', area: '' }, { name: '', area: '' }]);
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 18, width: '100%', maxWidth: 580, padding: 28, boxShadow: '0 24px 64px rgba(0,0,0,0.35)', maxHeight: '90vh', overflowY: 'auto' };
  const inp: React.CSSProperties = { height: 38, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 10px', outline: 'none', width: '100%', boxSizing: 'border-box' };
  const lbl: React.CSSProperties = { fontSize: 11, fontWeight: 700, color: t.tSec, marginBottom: 6, display: 'block', textTransform: 'uppercase', letterSpacing: '0.055em' };
  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MapPin size={20} color="#F54E02" /></div>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Add New Route</div><div style={{ fontSize: 12, color: t.tMut }}>Configure stops, driver, and bus</div></div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={15} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
            <div><span style={lbl}>Route Name</span><input style={inp} placeholder="e.g. West Bypass" /></div>
            <div><span style={lbl}>Route Number</span><input style={inp} defaultValue="06" /></div>
          </div>
          <div>
            <span style={lbl}>Stops (college → destination)</span>
            {stops.map((stop, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: (idx === 0 || idx === stops.length - 1) ? '#F54E02' : t.border, color: (idx === 0 || idx === stops.length - 1) ? '#fff' : t.tSec, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{idx + 1}</div>
                <input style={{ ...inp, flex: 2 }} placeholder="Stop name" value={stop.name} onChange={e => setStops(s => s.map((st, i) => i === idx ? { ...st, name: e.target.value } : st))} />
                <input style={{ ...inp, flex: 1 }} placeholder="Area" value={stop.area} onChange={e => setStops(s => s.map((st, i) => i === idx ? { ...st, area: e.target.value } : st))} />
                {stops.length > 2 && <button onClick={() => setStops(s => s.filter((_, i) => i !== idx))} style={{ width: 28, height: 28, borderRadius: 7, border: 'none', background: 'rgba(217,48,48,0.1)', color: '#D93030', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Trash2 size={12} /></button>}
              </div>
            ))}
            <button onClick={() => setStops(s => [...s, { name: '', area: '' }])} style={{ fontSize: 12, color: '#F54E02', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>+ Add Next Stop</button>
          </div>
          <div>
            <span style={lbl}>Operating Days</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
                <label key={d} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 7, border: `1px solid ${t.border}`, cursor: 'pointer', fontSize: 12, color: t.tSec }}>
                  <input type="checkbox" defaultChecked={d !== 'Sun'} style={{ accentColor: '#F54E02' }} /> {d}
                </label>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <div><span style={lbl}>Morning Trip</span><input type="time" style={inp} defaultValue="06:30" /></div>
            <div><span style={lbl}>Evening Trip</span><input type="time" style={inp} defaultValue="16:00" /></div>
            <div><span style={lbl}>Night Trip</span><input type="time" style={inp} /></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div><span style={lbl}>Assign Bus</span><select style={{ ...inp, cursor: 'pointer', appearance: 'none' }}><option>Select bus...</option><option>Bus 06 (unassigned)</option></select></div>
            <div><span style={lbl}>Assign Driver</span><select style={{ ...inp, cursor: 'pointer', appearance: 'none' }}><option>Select driver...</option><option>Anand Selvam</option></select></div>
          </div>
        </div>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button onClick={onClose} style={{ width: '100%', height: 48, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 16px rgba(245,78,2,0.3)' }}>
            <MapPin size={16} /> Create Route
          </button>
          <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ── Edit Route Modal ──────────────────────────────────────────────────────────
function EditRouteModal({ route, t, onClose }: { route: Route; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 18, width: '100%', maxWidth: 520, padding: 26, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', maxHeight: '90vh', overflowY: 'auto' };
  const inp: React.CSSProperties = { height: 38, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 10px', outline: 'none', width: '100%', boxSizing: 'border-box' };
  const lbl = (text: string) => <div style={{ fontSize: 11, fontWeight: 700, color: t.tSec, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.055em' }}>{text}</div>;
  if (done) return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center', padding: '20px 0' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Check size={26} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 8 }}>Route Updated!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>Route {route.num} — {route.name} has been saved.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div></div>
  );
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Pencil size={18} color="#F54E02" /></div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Edit Route {route.num}</div>
            <div style={{ fontSize: 12, color: t.tMut }}>{route.name}</div>
          </div>
        </div>
        <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
          <div>{lbl('Route Name')}<input style={inp} defaultValue={route.name} /></div>
          <div>{lbl('Route Number')}<input style={inp} defaultValue={route.num} /></div>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.tSec, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.055em' }}>Operating Days</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
              <label key={d} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 7, border: `1px solid ${t.border}`, cursor: 'pointer', fontSize: 12, color: t.tSec }}>
                <input type="checkbox" defaultChecked={d !== 'Sun'} style={{ accentColor: '#F54E02' }} /> {d}
              </label>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div>{lbl('Morning Trip')}<input type="time" style={inp} defaultValue="06:30" /></div>
          <div>{lbl('Evening Trip')}<input type="time" style={inp} defaultValue="16:00" /></div>
          <div>{lbl('Night Trip')}<input type="time" style={inp} /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>{lbl('Assign Bus')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }} defaultValue={route.busNo}><option>{route.busNo}</option><option>Bus 06 (unassigned)</option></select></div>
          <div>{lbl('Assign Driver')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }} defaultValue={route.driver}><option>{route.driver}</option><option>Anand Selvam</option></select></div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
        <button onClick={() => setDone(true)} style={{ flex: 1, height: 46, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 14px rgba(245,78,2,0.3)' }}>Save Changes</button>
        <button onClick={onClose} style={{ flex: 1, height: 46, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
      </div>
    </div></div>
  );
}

// ── Delete Route Modal ─────────────────────────────────────────────────────────
function DeleteRouteModal({ route, t, onClose }: { route: Route; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 20, width: '100%', maxWidth: 400, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', padding: 28 };
  if (done) return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}><Trash2 size={22} color="#D93030" /></div>
        <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri, marginBottom: 8 }}>Route Deleted</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 20 }}>Route {route.num} has been removed from the system.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div></div>
  );
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}><Trash2 size={22} color="#D93030" /></div>
        <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Delete Route {route.num}?</div>
        <div style={{ fontSize: 13, color: t.tSec }}>This will remove <strong>{route.name}</strong> and unassign all students and the driver.</div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        <button onClick={() => setDone(true)} style={{ flex: 1, height: 44, borderRadius: 10, border: '1px solid rgba(217,48,48,0.3)', background: 'rgba(217,48,48,0.1)', color: '#D93030', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Delete Route</button>
      </div>
    </div></div>
  );
}

// ── Status badge ──────────────────────────────────────────────────────────────
function RouteBadge({ status }: { status: Route['status'] }) {
  const v = status === 'active' ? 'green' : status === 'noDriver' || status === 'noBus' ? 'amber' : status === 'overloaded' || status === 'breakdown' ? 'red' : 'muted';
  const l = status === 'active' ? 'Running' : status === 'noDriver' ? 'No Driver' : status === 'noBus' ? 'No Bus' : status === 'overloaded' ? 'Overloaded' : status === 'breakdown' ? 'Breakdown' : 'Suspended';
  return <span style={badgeStyle(v as any)}>{l}</span>;
}

// ── Row context menu ──────────────────────────────────────────────────────────
function RouteRowMenu({ route, t, onView, onEdit, onAssign, onDelete }: {
  route: Route; t: AdminT;
  onView: () => void; onEdit: () => void; onAssign: () => void; onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);

  const items = [
    { icon: Eye,      label: 'View Details',  action: onView  },
    { icon: Pencil,   label: 'Edit Route',    action: onEdit  },
    ...(route.status === 'noDriver' ? [{ icon: UserCheck, label: 'Assign Driver', action: onAssign, primary: true }] : []),
    ...(route.status === 'noBus'    ? [{ icon: Bus,       label: 'Assign Bus',    action: onAssign, primary: true }] : []),
    { icon: Trash2, label: 'Delete Route', action: onDelete, danger: true },
  ];

  return (
    <div style={{ position: 'relative' }}
      onMouseLeave={() => setTimeout(() => setOpen(false), 200)}>
      <button onClick={e => { e.stopPropagation(); setOpen(p => !p); }}
        style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${open ? t.border : 'transparent'}`, background: open ? t.bgSec : 'transparent', color: t.tMut, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.12s' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = t.bgSec; (e.currentTarget as HTMLElement).style.borderColor = t.border; }}
        onMouseLeave={e => { if (!open) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'transparent'; } }}>
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 180 }}>
          {items.map((item, idx) => (
            <button key={item.label}
              onClick={() => { item.action(); setOpen(false); }}
              style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '8px 10px', border: 'none', borderTop: idx > 0 && (item as any).danger ? `1px solid ${t.border}` : 'none', background: 'transparent', color: (item as any).danger ? '#D93030' : (item as any).primary ? '#F54E02' : t.tPri, fontSize: 13, cursor: 'pointer', borderRadius: 7, textAlign: 'left' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = (item as any).danger ? 'rgba(217,48,48,0.08)' : t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
              <item.icon size={14} color={(item as any).danger ? '#D93030' : (item as any).primary ? '#F54E02' : t.tMut} />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export function RoutesSection({ t }: { t: AdminT }) {
  const [showModal,    setShowModal]    = useState(false);
  const [viewRoute,    setViewRoute]    = useState<Route | null>(null);
  const [editRoute,    setEditRoute]    = useState<Route | null>(null);
  const [deleteRoute,  setDeleteRoute]  = useState<Route | null>(null);
  const [filter, setFilter] = useState<'all' | 'running' | 'issues'>('all');

  const filtered = filter === 'all' ? ROUTES_ADMIN
    : filter === 'running' ? ROUTES_ADMIN.filter(r => r.status === 'active')
    : ROUTES_ADMIN.filter(r => r.status !== 'active' && r.status !== 'suspended');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {showModal   && <AddRouteModal   t={t} onClose={() => setShowModal(false)} />}
      {viewRoute   && <ViewRouteModal  t={t} route={viewRoute}   onClose={() => setViewRoute(null)}   />}
      {editRoute   && <EditRouteModal  t={t} route={editRoute}   onClose={() => setEditRoute(null)}   />}
      {deleteRoute && <DeleteRouteModal t={t} route={deleteRoute} onClose={() => setDeleteRoute(null)} />}
      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Routes</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}>10 routes · 98 stops · 284 km combined daily distance</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{ height: 38, padding: '0 16px', borderRadius: 9, border: 'none', background: '#F54E02', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> Add Route
        </button>
      </div>

      {/* ── KPI cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { Icon: Navigation, label: 'Active Routes',  value: '8',      sub: '2 suspended',         color: '#2E9E2E', bg: 'rgba(46,158,46,0.1)'  },
          { Icon: MapPin,     label: 'Total Stops',    value: '98',     sub: 'across all routes',   color: '#F54E02', bg: 'rgba(245,78,2,0.1)'   },
          { Icon: ArrowRight, label: 'Total Distance', value: '284 km', sub: 'combined daily',      color: '#F54E02', bg: 'rgba(245,78,2,0.1)'   },
          { Icon: Users,      label: 'Avg Occupancy',  value: '82%',    sub: 'active routes today', color: '#B07D0A', bg: 'rgba(232,168,0,0.1)'  },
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
          { key: 'all',     label: 'All Routes'       },
          { key: 'running', label: 'Running'           },
          { key: 'issues',  label: 'Needs Attention'  },
        ] as { key: typeof filter; label: string }[]).map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)}
            style={{ height: 34, padding: '0 14px', borderRadius: 8, border: filter === key ? 'none' : `1px solid ${t.border}`, background: filter === key ? '#F54E02' : 'transparent', color: filter === key ? '#fff' : t.tSec, fontSize: 12, fontWeight: filter === key ? 600 : 400, cursor: 'pointer' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden' }}>

        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '72px 1fr 210px 110px 170px 120px 52px',
          gap: 0,
          height: 42,
          padding: '0 24px',
          background: t.bgSec,
          borderBottom: `1px solid ${t.border}`,
          alignItems: 'center',
        }}>
          {['Route', 'Name & Info', 'Bus · Driver', 'Stops / Dist', 'Occupancy', 'Status', ''].map((h, i) => (
            <span key={i} style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.065em', paddingRight: 12 }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {filtered.map((r, i) => {
          const [occ, cap] = r.capacity.split('/').map(Number);
          const pct        = cap > 0 ? Math.round((occ / cap) * 100) : 0;
          const occColor   = pct >= 95 ? '#D93030' : pct >= 70 ? '#B07D0A' : '#2E9E2E';
          const isAlert    = r.status !== 'active' && r.status !== 'suspended';
          const accentClr  = r.status === 'overloaded' || r.status === 'breakdown' ? '#D93030' : isAlert ? '#B07D0A' : 'transparent';
          const isLast     = i === filtered.length - 1;

          return (
            <div key={r.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '72px 1fr 210px 110px 170px 120px 52px',
                gap: 0,
                alignItems: 'center',
                padding: '16px 24px',
                borderBottom: isLast ? 'none' : `1px solid ${t.border}`,
                borderLeft: `3px solid ${accentClr}`,
                transition: 'background 0.12s',
                cursor: 'default',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
            >

              {/* ── Route Number Badge ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{
                  width: 44, height: 44,
                  borderRadius: 12,
                  background: isAlert ? `${accentClr}18` : 'rgba(245,78,2,0.1)',
                  border: `1.5px solid ${isAlert ? accentClr + '40' : 'rgba(245,78,2,0.2)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: isAlert ? accentClr : '#F54E02', fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em' }}>{r.num}</span>
                </div>
              </div>

              {/* ── Name & Info ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 4, letterSpacing: '-0.01em' }}>{r.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#F54E02' }}>{r.monthlyFee}<span style={{ fontWeight: 400, color: t.tMut }}>/mo</span></span>
                  {isAlert && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <AlertTriangle size={11} color={accentClr} />
                      <span style={{ fontSize: 11, color: accentClr, fontWeight: 600 }}>
                        {r.status === 'noDriver' ? 'No driver assigned' : r.status === 'overloaded' ? 'Route overloaded' : r.status === 'noBus' ? 'No bus assigned' : 'Issue'}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              {/* ── Bus · Driver ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 6, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Bus size={12} color="#F54E02" />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: t.tPri, fontFamily: "'JetBrains Mono',monospace" }}>{r.busNo}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, paddingLeft: 2 }}>
                  {r.driver !== '—' ? (
                    <>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                        {r.driver.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                      </div>
                      <span style={{ fontSize: 12, color: t.tSec }}>{r.driver}</span>
                    </>
                  ) : (
                    <span style={{ fontSize: 12, color: '#B07D0A', fontStyle: 'italic', fontWeight: 600 }}>No driver</span>
                  )}
                </div>
              </div>

              {/* ── Stops / Distance ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, marginBottom: 3 }}>{r.stops} stops</div>
                <div style={{ fontSize: 12, color: t.tMut }}>{r.distance}</div>
              </div>

              {/* ── Occupancy ── */}
              <div style={{ paddingRight: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: t.tMut }}>{r.capacity} seats</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: pct > 0 ? occColor : t.tMut }}>{pct > 0 ? `${pct}%` : '—'}</span>
                </div>
                <div style={{ height: 5, borderRadius: 999, background: 'rgba(138,132,128,0.12)', overflow: 'hidden' }}>
                  {pct > 0 && (
                    <div style={{ height: '100%', width: `${Math.min(pct, 100)}%`, background: occColor, borderRadius: 999, transition: 'width 0.3s ease' }} />
                  )}
                </div>
                <div style={{ fontSize: 10, color: t.tMut, marginTop: 4 }}>{r.todayBoarding} boarded today</div>
              </div>

              {/* ── Status ── */}
              <div style={{ paddingRight: 16 }}>
                <RouteBadge status={r.status} />
              </div>

              {/* ── Action Menu ── */}
              <div>
                <RouteRowMenu route={r} t={t}
                  onView={() => setViewRoute(r)}
                  onEdit={() => setEditRoute(r)}
                  onAssign={() => setEditRoute(r)}
                  onDelete={() => setDeleteRoute(r)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}