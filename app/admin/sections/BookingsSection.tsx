import { useState } from 'react';
import {
  CheckCircle2, XCircle, Clock, IndianRupee,
  Search, Filter, Download, Eye, ChevronDown,
  RefreshCw, MoreHorizontal, Send, FileText, Trash2,
} from 'lucide-react';
import type { AdminT, BookingRequest } from '../adminBusData';
import { TH_STYLE, badgeStyle, avatarStyle } from '../tableStyles';

type StatusFilter = 'all' | 'pending' | 'approved' | 'rejected' | 'paymentPending';

function statusBadge(status: BookingRequest['status']) {
  const v = status === 'approved' ? 'green' : status === 'rejected' ? 'red' : 'amber';
  const l = status === 'approved' ? 'Approved' : status === 'rejected' ? 'Rejected' : status === 'paymentPending' ? 'Pmt. Pending' : 'Pending';
  return <span style={badgeStyle(v as any)}>{l}</span>;
}

// ── Row three-dot menu ────────────────────────────────────────────────────────
function BookingRowMenu({ b, t, onApprove, onReject }: {
  b: BookingRequest; t: AdminT; onApprove: () => void; onReject: () => void;
}) {
  const [open, setOpen] = useState(false);
  const isPending    = b.status === 'pending';
  const isPayPending = b.status === 'paymentPending';
  const isRejected   = b.status === 'rejected';

  type Item = { icon: any; label: string; action: () => void; primary?: boolean; danger?: boolean; divider?: boolean };
  const items: Item[] = [
    { icon: Eye,          label: 'View Details',   action: () => {} },
    ...(isPending    ? [{ icon: CheckCircle2, label: 'Approve',       action: onApprove, primary: true }] : []),
    ...(isPending    ? [{ icon: XCircle,      label: 'Reject',        action: onReject,  danger: true  }] : []),
    ...(isPayPending ? [{ icon: CheckCircle2, label: 'Mark as Paid',  action: () => {}, primary: true  }] : []),
    ...(isRejected   ? [{ icon: RefreshCw,    label: 'Reconsider',    action: () => {}                 }] : []),
    { icon: Send,         label: 'Send Message',   action: () => {} },
    { icon: FileText,     label: 'View Receipt',   action: () => {} },
    { icon: Trash2,       label: 'Delete Request', action: () => {}, danger: true, divider: true },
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
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 192 }}>
          {items.map(item => (
            <div key={item.label}>
              {item.divider && <div style={{ height: 1, background: t.border, margin: '4px 0' }} />}
              <button onClick={() => { item.action(); setOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '8px 10px', border: 'none', background: 'transparent', color: item.danger ? '#D93030' : item.primary ? '#F54E02' : t.tPri, fontSize: 13, cursor: 'pointer', borderRadius: 7, textAlign: 'left' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = item.danger ? 'rgba(217,48,48,0.08)' : t.bgSec}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <item.icon size={14} color={item.danger ? '#D93030' : item.primary ? '#F54E02' : t.tMut} />
                {item.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
interface Props { t: AdminT; bookings: BookingRequest[]; onApprove: (b: BookingRequest) => void; onReject: (b: BookingRequest) => void; }

export function BookingsSection({ t, bookings, onApprove, onReject }: Props) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('pending');
  const [search, setSearch] = useState('');

  const filtered = bookings.filter(b => {
    const ms = statusFilter === 'all' || b.status === statusFilter;
    const mq = !search || b.studentName.toLowerCase().includes(search.toLowerCase()) || b.refNo.toLowerCase().includes(search.toLowerCase());
    return ms && mq;
  });

  const counts = {
    all:            bookings.length,
    pending:        bookings.filter(b => b.status === 'pending').length,
    approved:       bookings.filter(b => b.status === 'approved').length,
    rejected:       bookings.filter(b => b.status === 'rejected').length,
    paymentPending: bookings.filter(b => b.status === 'paymentPending').length,
  };

  // Columns: Avatar | Student | Route·Stop | Pass·Amount | Date | Status | ⋯
  const COLS = '44px 1fr 170px 140px 90px 120px 44px';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Booking Requests</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}>
            Review and action student requests. <strong style={{ color: '#B07D0A', fontWeight: 600 }}>{counts.pending} pending</strong> your review.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download size={14} /> Export
          </button>
          <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: 'none', background: '#F54E02', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={14} /> Approve All Pending
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { Icon: Clock,        label: 'Pending',         value: counts.pending,        sub: 'Awaiting review',       color: '#B07D0A', bg: 'rgba(232,168,0,0.1)'  },
          { Icon: CheckCircle2, label: 'Approved',        value: counts.approved,       sub: 'Passes activated',      color: '#2E9E2E', bg: 'rgba(46,158,46,0.1)'  },
          { Icon: XCircle,      label: 'Rejected',        value: counts.rejected,       sub: 'Route full or invalid', color: '#D93030', bg: 'rgba(217,48,48,0.1)'  },
          { Icon: IndianRupee,  label: 'Payment Pending', value: counts.paymentPending, sub: 'Pay at college',        color: '#B07D0A', bg: 'rgba(232,168,0,0.1)'  },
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

      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {([
            { key: 'all',            label: 'All',          count: counts.all             },
            { key: 'pending',        label: 'Pending',      count: counts.pending         },
            { key: 'approved',       label: 'Approved',     count: counts.approved        },
            { key: 'rejected',       label: 'Rejected',     count: counts.rejected        },
            { key: 'paymentPending', label: 'Pmt. Pending', count: counts.paymentPending  },
          ] as { key: StatusFilter; label: string; count: number }[]).map(({ key, label, count }) => {
            const active = statusFilter === key;
            return (
              <button key={key} onClick={() => setStatusFilter(key)}
                style={{ height: 34, padding: '0 12px', borderRadius: 8, border: active ? 'none' : `1px solid ${t.border}`, background: active ? '#F54E02' : 'transparent', color: active ? '#fff' : t.tSec, fontSize: 12, fontWeight: active ? 600 : 400, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
                {label}
                <span style={{ fontSize: 10, background: active ? 'rgba(255,255,255,0.25)' : t.bgSec, color: active ? '#fff' : t.tMut, borderRadius: 999, padding: '1px 6px' }}>{count}</span>
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ position: 'relative' }}>
            <Search size={13} color={t.tMut} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or ref..."
              style={{ height: 34, paddingLeft: 30, paddingRight: 10, borderRadius: 8, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 12, outline: 'none', width: 200 }} />
          </div>
          {['All Routes', 'Pass Type'].map(ph => (
            <div key={ph} style={{ position: 'relative' }}>
              <select style={{ height: 34, padding: '0 28px 0 10px', borderRadius: 8, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tSec, fontSize: 12, cursor: 'pointer', outline: 'none', appearance: 'none', width: 120 }}>
                <option>{ph}</option>
              </select>
              <ChevronDown size={10} color={t.tMut} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            </div>
          ))}
          <button style={{ height: 34, padding: '0 12px', borderRadius: 8, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
            <Filter size={13} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, height: 44, padding: '0 20px', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
          {['', 'Student', 'Route · Stop', 'Pass · Amount', 'Submitted', 'Status', ''].map((h, i) => (
            <span key={i} style={{ ...TH_STYLE, color: t.tMut, display: 'flex', alignItems: 'center' }}>{h}</span>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ padding: '48px 20px', textAlign: 'center' }}>
            <CheckCircle2 size={28} color={t.tMut} style={{ margin: '0 auto 10px', display: 'block' }} />
            <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 4 }}>All clear!</div>
            <div style={{ fontSize: 12, color: t.tMut }}>No requests match your filter.</div>
          </div>
        )}

        {filtered.map((b, i) => {
          const isPending    = b.status === 'pending';
          const isPayPending = b.status === 'paymentPending';
          const accentColor  = isPending || isPayPending ? '#B07D0A' : b.status === 'rejected' ? '#D93030' : 'transparent';
          return (
            <div key={b.id}
              style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, alignItems: 'center', minHeight: 64, padding: '10px 20px', borderBottom: i < filtered.length - 1 ? `1px solid ${t.border}` : 'none', borderLeft: `3px solid ${accentColor}`, transition: 'background 0.12s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>

              <div style={avatarStyle(36)}>{b.initials}</div>

              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.studentName}</div>
                <div style={{ fontSize: 11, color: t.tMut }}>{b.studentId}</div>
                <div style={{ fontSize: 10, color: t.tMut, marginTop: 1, fontFamily: "'JetBrains Mono',monospace" }}>{b.refNo}</div>
              </div>

              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#F54E02', marginBottom: 2 }}>{b.route}</div>
                <div style={{ fontSize: 11, color: t.tMut, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.stop.split(' — ')[0]}</div>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, marginBottom: 2 }}>{b.amount}</div>
                <div style={{ fontSize: 11, color: t.tMut }}>{b.passType} · {b.paymentMethod}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: b.paymentStatus === 'Paid' ? '#2E9E2E' : '#B07D0A', marginTop: 1 }}>{b.paymentStatus}</div>
              </div>

              <div>
                <div style={{ fontSize: 12, color: t.tPri }}>{b.submittedDate}</div>
                <div style={{ fontSize: 10, color: t.tMut }}>{b.submittedAgo}</div>
              </div>

              {statusBadge(b.status)}

              <BookingRowMenu b={b} t={t} onApprove={() => onApprove(b)} onReject={() => onReject(b)} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
