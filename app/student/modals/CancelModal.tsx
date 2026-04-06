import { useState } from 'react';
import { X, AlertTriangle, XCircle, Check, Bus } from 'lucide-react';
import type { BusT } from '../busBData';

interface Props { t: BusT; onClose: () => void; }

const REASONS = [
  'I no longer need the bus service',
  'Shifting to a different route',
  'Financial reasons',
  'College holidays or exam break',
  'Other',
];

export function CancelModal({ t, onClose }: Props) {
  const [reason, setReason] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [done, setDone] = useState(false);
  const br = t.br;

  const handleCancel = () => {
    if (!reason || !confirmed) return;
    setDone(true);
  };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:20 }}>
      <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:20, width:'100%', maxWidth:480, boxShadow:'0 20px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.1)', overflow:'hidden' }}>

        {done ? (
          <div style={{ padding:'40px 32px', textAlign:'center' }}>
            <div style={{ width:56, height:56, borderRadius:'50%', background:t.sBg, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
              <Check size={28} color={t.success} strokeWidth={2.5}/>
            </div>
            <div style={{ fontSize:20, fontWeight:500, color:t.tPri, fontFamily:"'DM Sans',sans-serif", marginBottom:6 }}>Booking Cancelled</div>
            <div style={{ fontSize:13, color:t.tMut, fontFamily:"'JetBrains Mono',monospace", marginBottom:24 }}>Ref: CNCL-2026-0042</div>
            <button onClick={onClose} style={{ height:44, padding:'0 24px', borderRadius:10, border:'none', background:br, color:'#fff', fontSize:14, fontWeight:600, cursor:'pointer', display:'inline-flex', alignItems:'center', gap:8, boxShadow:'0 2px 12px rgba(245,78,2,0.35)' }}>
              <Bus size={15}/> Book a New Pass
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div style={{ padding:'18px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:`1px solid ${t.border}` }}>
              <span style={{ fontSize:18, fontWeight:500, color:t.tPri }}>Cancel Booking</span>
              <button onClick={onClose} style={{ width:32, height:32, borderRadius:8, border:'none', background:t.bgSec, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
                <X size={16} color={t.tMut}/>
              </button>
            </div>

            <div style={{ padding:'20px 24px', display:'flex', flexDirection:'column', gap:16 }}>
              {/* Booking summary */}
              <div>
                <div style={{ fontSize:14, color:t.tPri, marginBottom:3 }}>Route 03 — North · Stop 4 — Vadapalani Junction</div>
                <div style={{ fontSize:13, color:t.tSec, marginBottom:2 }}>Monthly Pass · Valid 1 Apr to 30 Apr 2026</div>
                <div style={{ fontSize:13, color:t.tMut }}>Amount paid: ₹1,439.60</div>
              </div>

              <div style={{ height:1, background:t.border }}/>

              {/* Refund policy */}
              <div style={{ background:t.wBg, border:`1px solid rgba(232,168,0,0.25)`, borderRadius:10, padding:'12px 14px', display:'flex', gap:10 }}>
                <div style={{ width:32, height:32, borderRadius:8, background:'rgba(232,168,0,0.15)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <AlertTriangle size={16} color={t.warn}/>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:'#7A5A00', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:4 }}>CANCELLATION POLICY</div>
                  <div style={{ fontSize:13, color:t.tSec, lineHeight:1.5 }}>Monthly passes are non-refundable once activated. One-time trips can be cancelled up to 30 minutes before departure.</div>
                </div>
              </div>

              {/* Reason */}
              <div>
                <div style={{ fontSize:11, fontWeight:700, color:t.tMut, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:8 }}>REASON FOR CANCELLATION</div>
                {REASONS.map((r, i) => (
                  <div key={i} onClick={() => setReason(r)} style={{ display:'flex', alignItems:'center', gap:12, height:48, borderBottom:i<REASONS.length-1?`1px solid ${t.border}`:'none', cursor:'pointer' }}>
                    <div style={{ width:16, height:16, borderRadius:'50%', border:`2px solid ${reason===r?br:t.bStr}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      {reason===r && <div style={{ width:7, height:7, borderRadius:'50%', background:br }}/>}
                    </div>
                    <span style={{ fontSize:14, color:reason===r?t.tPri:t.tSec, fontWeight:reason===r?500:400 }}>{r}</span>
                  </div>
                ))}
              </div>

              {/* Confirm checkbox */}
              <div style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
                <div onClick={()=>setConfirmed(!confirmed)} style={{ width:18, height:18, borderRadius:4, border:`2px solid ${confirmed?br:t.bStr}`, background:confirmed?br:'transparent', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, marginTop:1 }}>
                  {confirmed && <Check size={11} color="#fff" strokeWidth={3}/>}
                </div>
                <span style={{ fontSize:13, color:t.tSec, lineHeight:1.5 }}>I understand this cancellation is permanent and cannot be undone</span>
              </div>

              {/* Buttons */}
              <button onClick={handleCancel} disabled={!reason||!confirmed} style={{ width:'100%', height:48, borderRadius:10, border:`1px solid ${t.danger}`, background:(!reason||!confirmed)?'transparent':t.dBg, color:(!reason||!confirmed)?t.tMut:'#A52020', fontSize:14, fontWeight:600, cursor:(!reason||!confirmed)?'not-allowed':'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8, opacity:(!reason||!confirmed)?0.4:1 }}>
                <XCircle size={17}/> Cancel My Booking
              </button>
              <button onClick={onClose} style={{ width:'100%', height:48, borderRadius:10, border:'none', background:br, color:'#fff', fontSize:14, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8, boxShadow:'0 2px 12px rgba(245,78,2,0.35)' }}>
                <Check size={17}/> Keep My Booking
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
