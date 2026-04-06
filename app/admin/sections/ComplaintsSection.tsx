import { TH_STYLE, badgeStyle, avatarStyle } from '../tableStyles';
import { useState } from 'react';
import {
  AlertTriangle, CheckCircle2, Car, Wrench,
  Eye, Check, Filter, Download, X, ChevronDown,
  MoreHorizontal, Send, Trash2, RefreshCw,
} from 'lucide-react';
import type { AdminT, Complaint } from '../adminBusData';
import { COMPLAINTS } from '../adminBusData';

type StatusFilter = 'all' | 'open' | 'inProgress' | 'resolved' | 'closed';

// ── Complaint Detail Panel ────────────────────────────────────────────────────
function ComplaintPanel({ complaint, t, onClose }: { complaint: Complaint; t: AdminT; onClose: () => void }) {
  const [status, setStatus] = useState(complaint.status);
  const [notes, setNotes]   = useState('');
  const [msg, setMsg]       = useState('');
  const [done, setDone]     = useState(false);

  return (
    <>
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.25)', zIndex: 8000 }} onClick={onClose} />
      <div style={{ position: 'fixed', top: 64, right: 0, bottom: 0, width: 420, background: t.bgCard, borderLeft: `1px solid ${t.border}`, boxShadow: '-8px 0 32px rgba(0,0,0,0.15)', zIndex: 8001, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: t.tMut, marginBottom: 6 }}>{complaint.complaintId}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {complaint.priority === 'High' ? <span style={badgeStyle('red')}>{complaint.priority}</span> : complaint.priority === 'Medium' ? <span style={badgeStyle('amber')}>{complaint.priority}</span> : <span style={badgeStyle('muted')}>{complaint.priority}</span>}
              {status === 'open' ? <span style={badgeStyle('red')}>Open</span> : status === 'inProgress' ? <span style={badgeStyle('amber')}>In Progress</span> : status === 'resolved' ? <span style={badgeStyle('green')}>Resolved</span> : <span style={badgeStyle('muted')}>Closed</span>}
            </div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px', scrollbarWidth: 'none' as any }}>
          {/* Filed by */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ ...TH_STYLE, color: t.tMut, marginBottom: 10 }}>Filed By</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', background: t.bgSec, borderRadius: 11 }}>
              <div style={avatarStyle(36)}>{complaint.initials}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>{complaint.filedBy}</div>
                <div style={{ fontSize: 12, color: t.tMut, marginTop: 2 }}>{complaint.filedByType} · {complaint.route}</div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ ...TH_STYLE, color: t.tMut, marginBottom: 10 }}>Complaint Details</div>
            <div style={{ background: t.bgSec, borderRadius: 10, overflow: 'hidden' }}>
              {[['Category', complaint.category], ['Route', complaint.route], ['Filed On', complaint.filedOn]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: `1px solid ${t.border}` }}>
                  <span style={{ fontSize: 12, color: t.tSec }}>{k}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: t.tPri }}>{v}</span>
                </div>
              ))}
              <div style={{ padding: '12px 14px' }}>
                <div style={{ fontSize: 11, color: t.tMut, marginBottom: 5 }}>Description</div>
                <div style={{ fontSize: 13, color: t.tPri, lineHeight: 1.6 }}>{complaint.description}</div>
              </div>
            </div>
          </div>

          {!done && (
            <div style={{ marginBottom: 18 }}>
              <div style={{ ...TH_STYLE, color: t.tMut, marginBottom: 10 }}>Admin Actions</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: t.tPri, marginBottom: 6 }}>Update Status</div>
                  <div style={{ position: 'relative' }}>
                    <select value={status} onChange={e => setStatus(e.target.value as any)}
                      style={{ width: '100%', height: 38, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 28px 0 12px', outline: 'none', cursor: 'pointer', appearance: 'none' }}>
                      <option value="open">Open</option>
                      <option value="inProgress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                    <ChevronDown size={12} color={t.tMut} style={{ position: 'absolute', right: 9, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: t.tPri, marginBottom: 6 }}>Internal Notes</div>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3}
                    placeholder="Add internal notes (not visible to student)..."
                    style={{ width: '100%', borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 12, padding: '9px 12px', resize: 'none', outline: 'none', fontFamily: "'Inter',sans-serif", boxSizing: 'border-box' }} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: t.tPri, marginBottom: 6 }}>Message to Student / Parent</div>
                  <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={3}
                    placeholder="Your response..."
                    style={{ width: '100%', borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 12, padding: '9px 12px', resize: 'none', outline: 'none', fontFamily: "'Inter',sans-serif", boxSizing: 'border-box' }} />
                </div>
              </div>
            </div>
          )}

          {done && (
            <div style={{ textAlign: 'center', padding: '20px', background: 'rgba(46,158,46,0.08)', borderRadius: 11, marginBottom: 16 }}>
              <CheckCircle2 size={28} color="#2E9E2E" style={{ margin: '0 auto 10px', display: 'block' }} />
              <div style={{ fontSize: 14, fontWeight: 700, color: '#2E9E2E', marginBottom: 4 }}>Complaint Resolved</div>
              <div style={{ fontSize: 12, color: t.tSec }}>{complaint.filedBy} has been notified.</div>
            </div>
          )}
        </div>

        {/* Footer */}
        {!done ? (
          <div style={{ padding: '16px 20px', borderTop: `1px solid ${t.border}`, display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
            <button onClick={() => setDone(true)} style={{ width: '100%', height: 46, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Check size={16} /> Resolve & Notify
            </button>
            <button onClick={onClose} style={{ width: '100%', height: 40, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
          </div>
        ) : (
          <div style={{ padding: '16px 20px', borderTop: `1px solid ${t.border}`, flexShrink: 0 }}>
            <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
          </div>
        )}
      </div>
    </>
  );
}

function priorityBadge(p: Complaint['priority']) {
  return p === 'High' ? <span style={badgeStyle('red')}>{p}</span>
    : p === 'Medium' ? <span style={badgeStyle('amber')}>{p}</span>
    : <span style={badgeStyle('muted')}>{p}</span>;
}

function statusBadge(s: Complaint['status']) {
  return s === 'open' ? <span style={badgeStyle('red')}>Open</span>
    : s === 'inProgress' ? <span style={badgeStyle('amber')}>In Progress</span>
    : s === 'resolved' ? <span style={badgeStyle('green')}>Resolved</span>
    : <span style={badgeStyle('muted')}>Closed</span>;
}

export function ComplaintsSection({ t }: { t: AdminT }) {
  const [filter, setFilter]     = useState<StatusFilter>('open');
  const [selected, setSelected] = useState<Complaint | null>(null);
  const filtered = filter === 'all' ? COMPLAINTS : COMPLAINTS.filter(c => c.status === filter);

  // Columns: Avatar+Name | Category | Route | Filed On | Priority | Status | ⋯
  const COLS = '1fr 140px 80px 100px 90px 110px 44px';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {selected && <ComplaintPanel complaint={selected} t={t} onClose={() => setSelected(null)} />}

      {/* ── Page header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Complaints</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}><strong style={{ color: '#D93030', fontWeight: 600 }}>14 open</strong> · 47 resolved this month · avg. 2 days resolution time</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Filter size={14} /> Filter
          </button>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* ── KPI cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { Icon: AlertTriangle, label: 'Open Complaints',     value: '14', sub: 'need resolution',        color: '#D93030', bg: 'rgba(217,48,48,0.1)'  },
          { Icon: CheckCircle2,  label: 'Resolved This Month', value: '47', sub: 'avg 2 days',             color: '#2E9E2E', bg: 'rgba(46,158,46,0.1)'  },
          { Icon: Car,           label: 'Driver Complaints',   value: '6',  sub: 'this month',             color: '#F54E02', bg: 'rgba(245,78,2,0.1)'   },
          { Icon: Wrench,        label: 'Breakdown Reports',   value: '3',  sub: 'this month',             color: '#B07D0A', bg: 'rgba(232,168,0,0.1)'  },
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

      {/* ── Filter pills ── */}
      <div style={{ display: 'flex', gap: 6 }}>
        {([
          { key: 'all',        label: 'All'         },
          { key: 'open',       label: 'Open'        },
          { key: 'inProgress', label: 'In Progress' },
          { key: 'resolved',   label: 'Resolved'    },
          { key: 'closed',     label: 'Closed'      },
        ] as { key: StatusFilter; label: string }[]).map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)}
            style={{ height: 34, padding: '0 14px', borderRadius: 8, border: filter === key ? 'none' : `1px solid ${t.border}`, background: filter === key ? '#F54E02' : 'transparent', color: filter === key ? '#fff' : t.tSec, fontSize: 12, fontWeight: filter === key ? 600 : 400, cursor: 'pointer' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, height: 44, padding: '0 20px', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
          {['Filed By', 'Category', 'Route', 'Filed On', 'Priority', 'Status', 'Actions'].map(h => (
            <span key={h} style={{ ...TH_STYLE, color: t.tMut, display: 'flex', alignItems: 'center' }}>{h}</span>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ padding: '48px 20px', textAlign: 'center' }}>
            <CheckCircle2 size={28} color={t.tMut} style={{ margin: '0 auto 10px', display: 'block' }} />
            <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 4 }}>All clear!</div>
            <div style={{ fontSize: 12, color: t.tMut }}>{filter === 'open' ? 'No open complaints.' : 'No complaints match this filter.'}</div>
          </div>
        )}

        {/* Rows */}
        {filtered.map((c, i) => {
          const isOpen   = c.status === 'open';
          const isInProg = c.status === 'inProgress';
          const accentColor = isOpen ? '#D93030' : isInProg ? '#B07D0A' : 'transparent';
          return (
            <div key={c.id}
              onClick={() => setSelected(c)}
              style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, alignItems: 'center', minHeight: 64, padding: '0 20px', borderBottom: i < filtered.length - 1 ? `1px solid ${t.border}` : 'none', borderLeft: `3px solid ${accentColor}`, cursor: 'pointer', transition: 'background 0.12s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={avatarStyle(34)}>{c.initials}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{c.filedBy}</div>
                  <div style={{ fontSize: 11, color: t.tMut }}>{c.filedByType} · <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>{c.complaintId}</span></div>
                </div>
              </div>

              <span style={{ fontSize: 12, color: t.tSec }}>{c.category}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#F54E02' }}>{c.route}</span>
              <span style={{ fontSize: 12, color: t.tSec }}>{c.filedOn}</span>
              {priorityBadge(c.priority)}
              {statusBadge(c.status)}

              <div onClick={e => e.stopPropagation()}>
                <ComplaintRowMenu c={c} t={t} onView={() => setSelected(c)} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Row three-dot menu ────────────────────────────────────────────────────────
function ComplaintRowMenu({ c, t, onView }: { c: Complaint; t: AdminT; onView: () => void }) {
  const [open, setOpen] = useState(false);
  const isOpen   = c.status === 'open';
  const isInProg = c.status === 'inProgress';
  type Item = { icon: any; label: string; action: () => void; primary?: boolean; danger?: boolean; divider?: boolean };
  const items: Item[] = [
    { icon: Eye,          label: 'View Details',     action: onView            },
    ...(isOpen || isInProg ? [{ icon: Check,    label: 'Resolve & Notify',  action: onView, primary: true  }] : []),
    ...(isOpen             ? [{ icon: RefreshCw, label: 'Mark In Progress', action: () => {}               }] : []),
    { icon: Send,          label: 'Send Message',    action: () => {}           },
    { icon: Trash2,        label: 'Delete Complaint',action: () => {}, danger: true, divider: true },
  ];
  return (
    <div style={{ position: 'relative' }} onMouseLeave={() => setTimeout(() => setOpen(false), 250)}>
      <button onClick={e => { e.stopPropagation(); setOpen(p => !p); }}
        style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${open ? t.border : 'transparent'}`, background: open ? t.bgSec : 'transparent', color: t.tMut, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.12s' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = t.bgSec; (e.currentTarget as HTMLElement).style.borderColor = t.border; }}
        onMouseLeave={e => { if (!open) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'transparent'; } }}>
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 196 }}>
          {items.map(item => (
            <div key={item.label}>
              {item.divider && <div style={{ height: 1, background: t.border, margin: '4px 0' }} />}
              <button onClick={() => { item.action(); setOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '8px 10px', border: 'none', background: 'transparent', color: item.danger ? '#D93030' : item.primary ? '#F54E02' : t.tPri, fontSize: 13, cursor: 'pointer', borderRadius: 7, textAlign: 'left' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = item.danger ? 'rgba(217,48,48,0.08)' : t.bgSec}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <item.icon size={14} color={item.danger ? '#D93030' : item.primary ? '#F54E02' : t.tMut} />{item.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}