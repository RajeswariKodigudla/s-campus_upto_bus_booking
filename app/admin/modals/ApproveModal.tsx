import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { AdminT, BookingRequest } from '../adminBusData';

interface Props {
  t: AdminT;
  booking: BookingRequest;
  onConfirm: (bookingId: string) => void;
  onClose: () => void;
}

const BUSES = [
  { label:'TN-05-AB-1234 (38/42 seats)', seats:4 },
  { label:'TN-05-EF-9012 (12/42 seats)', seats:30 },
];

export function ApproveModal({ t, booking, onConfirm, onClose }: Props) {
  const [bus, setBus]   = useState(BUSES[0].label);
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);
  const sel = BUSES.find(b => b.label === bus) || BUSES[0];

  const overlay: React.CSSProperties = { position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:9000, display:'flex', alignItems:'center', justifyContent:'center', padding:20 };
  const modal: React.CSSProperties  = { background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:20, width:'100%', maxWidth:440, padding:28, boxShadow:'0 24px 64px rgba(0,0,0,0.35)' };

  if (done) return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign:'center', padding:'8px 0 20px' }}>
          <div style={{ width:56, height:56, borderRadius:'50%', background:'rgba(46,158,46,0.15)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>
            <CheckCircle2 size={28} color="#2E9E2E" />
          </div>
          <div style={{ fontSize:16, fontWeight:600, color:'#2E9E2E', marginBottom:8, fontFamily:"'DM Sans',sans-serif" }}>Booking Approved!</div>
          <div style={{ fontSize:13, color:t.tSec }}>Pass BUS-2024-0847 generated. Student notified via SMS and app.</div>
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
            <div style={{ width:40, height:40, borderRadius:'50%', background:'rgba(46,158,46,0.15)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <CheckCircle2 size={20} color="#2E9E2E" />
            </div>
            <div style={{ fontSize:18, fontWeight:500, color:t.tPri, fontFamily:"'DM Sans',sans-serif" }}>Approve this booking?</div>
          </div>
          <button onClick={onClose} style={{ width:30, height:30, borderRadius:8, border:'none', background:t.bgSec, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:t.tMut }}>
            <X size={15} />
          </button>
        </div>

        {/* Summary card */}
        <div style={{ background:t.bgSec, borderRadius:12, padding:'14px 16px', marginBottom:16 }}>
          {[
            ['Student', booking.studentName],
            ['Route', `${booking.route} · ${booking.stop}`],
            ['Pass Type', booking.passType + ' Pass'],
            ['Amount', `${booking.amount} — ${booking.paymentStatus === 'Paid' ? 'Paid ' + booking.paymentMethod : 'Pending'}`],
          ].map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'5px 0' }}>
              <span style={{ fontSize:13, color:t.tSec }}>{k}</span>
              <span style={{ fontSize:13, fontWeight:500, color:t.tPri }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Bus select */}
        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:13, fontWeight:500, color:t.tPri, marginBottom:7 }}>Select bus to assign:</div>
          <select value={bus} onChange={e => setBus(e.target.value)}
            style={{ width:'100%', height:40, borderRadius:10, border:`1px solid ${t.border}`, background:t.bgSec, color:t.tPri, fontSize:13, padding:'0 12px', cursor:'pointer', outline:'none' }}>
            {BUSES.map(b => <option key={b.label} value={b.label}>{b.label}</option>)}
          </select>
          <div style={{ fontSize:12, color:'#2E9E2E', marginTop:5 }}>
            {sel.seats} seat{sel.seats !== 1 ? 's' : ''} remaining after this approval
          </div>
        </div>

        {/* Note */}
        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:13, fontWeight:500, color:t.tPri, marginBottom:7 }}>Message to student (optional)</div>
          <textarea value={note} onChange={e => setNote(e.target.value)} rows={2}
            placeholder="Add note for student notification..."
            style={{ width:'100%', borderRadius:10, border:`1px solid ${t.border}`, background:t.bgSec, color:t.tPri, fontSize:13, padding:'10px 12px', resize:'none', outline:'none', fontFamily:"'Inter',sans-serif", boxSizing:'border-box' }} />
        </div>

        <button onClick={() => { onConfirm(booking.id); setDone(true); }}
          style={{ width:'100%', height:52, borderRadius:10, border:'none', background:'#F54E02', color:'#fff', fontSize:14, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8, marginBottom:10, boxShadow:'0 4px 16px rgba(245,78,2,0.35)' }}>
          <CheckCircle2 size={16} /> Approve &amp; Generate Pass
        </button>
        <button onClick={onClose}
          style={{ width:'100%', height:44, borderRadius:10, border:`1px solid ${t.border}`, background:'transparent', color:t.tSec, fontSize:14, fontWeight:500, cursor:'pointer' }}>
          Cancel
        </button>
      </div>
    </div>
  );
}
