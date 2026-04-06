import { useState } from 'react';
import { XCircle, X, ArrowLeft } from 'lucide-react';
import type { AdminT, BookingRequest } from '../adminBusData';

interface Props {
  t: AdminT;
  booking: BookingRequest;
  onConfirm: (bookingId: string) => void;
  onClose: () => void;
}

const REASONS = [
  'Route is at full capacity',
  'Invalid stop selection',
  'Duplicate booking',
  'Payment verification failed',
  'Other',
];

export function RejectModal({ t, booking, onConfirm, onClose }: Props) {
  const [reason, setReason] = useState('');
  const [notes,  setNotes]  = useState('');
  const [done,   setDone]   = useState(false);
  const canSubmit = reason !== '' && (reason !== 'Other' || notes.trim().length > 0);

  const overlay: React.CSSProperties = { position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:9000, display:'flex', alignItems:'center', justifyContent:'center', padding:20 };
  const modal: React.CSSProperties   = { background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:20, width:'100%', maxWidth:440, padding:28, boxShadow:'0 24px 64px rgba(0,0,0,0.35)' };

  if (done) return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign:'center', padding:'8px 0 20px' }}>
          <div style={{ width:56, height:56, borderRadius:'50%', background:'rgba(217,48,48,0.15)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>
            <XCircle size={28} color="#D93030" />
          </div>
          <div style={{ fontSize:16, fontWeight:600, color:'#D93030', marginBottom:8, fontFamily:"'DM Sans',sans-serif" }}>Booking Rejected</div>
          <div style={{ fontSize:13, color:t.tSec }}>Student {booking.studentName} has been notified with reason.</div>
        </div>
        <button onClick={onClose} style={{ width:'100%', height:44, borderRadius:10, border:`1px solid ${t.border}`, background:'transparent', color:t.tSec, fontSize:14, fontWeight:500, cursor:'pointer' }}>Close</button>
      </div>
    </div>
  );

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:40, height:40, borderRadius:'50%', background:'rgba(217,48,48,0.15)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <XCircle size={20} color="#D93030" />
            </div>
            <div style={{ fontSize:18, fontWeight:500, color:t.tPri, fontFamily:"'DM Sans',sans-serif" }}>Reject this booking?</div>
          </div>
          <button onClick={onClose} style={{ width:30, height:30, borderRadius:8, border:'none', background:t.bgSec, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:t.tMut }}>
            <X size={15} />
          </button>
        </div>

        {/* Summary */}
        <div style={{ background:t.bgSec, borderRadius:12, padding:'12px 16px', marginBottom:16 }}>
          {[['Student', booking.studentName], ['Route', `${booking.route} · ${booking.stop}`], ['Amount', booking.amount]].map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'4px 0' }}>
              <span style={{ fontSize:13, color:t.tSec }}>{k}</span>
              <span style={{ fontSize:13, fontWeight:500, color:t.tPri }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Reason radio list */}
        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:13, fontWeight:500, color:t.tPri, marginBottom:10 }}>Reason for rejection (required):</div>
          {REASONS.map(r => (
            <label key={r} style={{ display:'flex', alignItems:'center', gap:9, padding:'8px 12px', borderRadius:8, cursor:'pointer', background: reason===r ? t.dBg : 'transparent', marginBottom:3, transition:'background 0.15s' }}>
              <input type="radio" name="reject-reason" value={r} checked={reason===r} onChange={() => setReason(r)}
                style={{ accentColor:'#D93030', width:14, height:14, flexShrink:0 }} />
              <span style={{ fontSize:13, color: reason===r ? '#D93030' : t.tSec, fontWeight: reason===r ? 500 : 400 }}>{r}</span>
            </label>
          ))}
        </div>

        {reason === 'Other' && (
          <div style={{ marginBottom:14 }}>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2}
              placeholder="Describe reason (required for Other)..."
              style={{ width:'100%', borderRadius:10, border:`1px solid ${t.border}`, background:t.bgSec, color:t.tPri, fontSize:13, padding:'10px 12px', resize:'none', outline:'none', fontFamily:"'Inter',sans-serif", boxSizing:'border-box' }} />
          </div>
        )}

        {/* Info strip */}
        <div style={{ background:t.iBg, borderRadius:9, padding:'9px 13px', marginBottom:18 }}>
          <span style={{ fontSize:12, color:'#1A7AC4' }}>Student will be notified with this reason.</span>
        </div>

        <button onClick={() => { if (canSubmit) { onConfirm(booking.id); setDone(true); } }}
          disabled={!canSubmit}
          style={{ width:'100%', height:52, borderRadius:10, background: canSubmit ? t.dBg : t.bgSec, color: canSubmit ? '#D93030' : t.tMut, fontSize:14, fontWeight:600, cursor: canSubmit ? 'pointer' : 'not-allowed', display:'flex', alignItems:'center', justifyContent:'center', gap:8, marginBottom:10, border: canSubmit ? '1px solid rgba(217,48,48,0.3)' : `1px solid ${t.border}` } as any}>
          <XCircle size={16} /> Confirm Rejection
        </button>
        <button onClick={onClose}
          style={{ width:'100%', height:44, borderRadius:10, border:`1px solid ${t.border}`, background:'transparent', color:t.tSec, fontSize:14, fontWeight:500, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:7 }}>
          <ArrowLeft size={14} /> Go Back
        </button>
      </div>
    </div>
  );
}
