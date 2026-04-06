import { X, Phone } from 'lucide-react';
import { DRIVER_ANIM } from '../driverData';
import type { DrvT, Passenger } from '../driverData';

interface Props {
  t: DrvT; student: Passenger;
  onClose: () => void;
  onUpdate: (roll: string, status: 'boarded'|'waiting'|'absent') => void;
}

export function StudentSheet({ t, student: p, onClose, onUpdate }: Props) {
  const br = '#F54E02';

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', zIndex:100, display:'flex', alignItems:'flex-end', justifyContent:'center' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <style>{DRIVER_ANIM}</style>
      <div className="drv-slide" style={{ width:'100%', maxWidth:520, background: t.bgCard, borderRadius:'20px 20px 0 0', padding:'0 0 32px', boxShadow:'0 -8px 40px rgba(0,0,0,0.25)' }}>
        {/* Drag handle */}
        <div style={{ width:36, height:4, borderRadius:999, background: t.bStr, margin:'14px auto 20px' }} />

        {/* Close */}
        <div style={{ display:'flex', justifyContent:'flex-end', padding:'0 20px', marginBottom:10 }}>
          <button onClick={onClose} style={{ width:32, height:32, borderRadius:8, background: t.bgSec, border:`1px solid ${t.border}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color: t.tSec }}>
            <X size={15} />
          </button>
        </div>

        {/* Student info */}
        <div style={{ textAlign:'center', padding:'0 24px 20px', borderBottom:`1px solid ${t.border}` }}>
          <div style={{ width:56, height:56, borderRadius:'50%', background: p.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, fontWeight:700, color:'#fff', margin:'0 auto 12px' }}>{p.initials}</div>
          <div style={{ fontSize:20, fontWeight:500, color: t.tPri, fontFamily:"'DM Sans',sans-serif", marginBottom:4 }}>{p.name}</div>
          <div style={{ fontSize:13, color: t.tSec, marginBottom:2 }}>{p.dept} · {p.year}</div>
          <div style={{ fontSize:12, fontFamily:"'JetBrains Mono',monospace", color: t.tMut }}>{p.roll}</div>
        </div>

        {/* Pass & contact details */}
        <div style={{ padding:'16px 24px', borderBottom:`1px solid ${t.border}` }}>
          {[
            ['Pass ID',    p.passId,    "'JetBrains Mono',monospace" ],
            ['Valid Till', p.passValid, "'Inter',sans-serif"         ],
            ['Stop',       p.stop,      "'Inter',sans-serif"         ],
          ].map(([l, v, font]) => (
            <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0', borderBottom:`1px solid ${t.border}` }}>
              <span style={{ fontSize:13, color: t.tSec }}>{l}</span>
              <span style={{ fontSize:13, color: t.tPri, fontFamily: font as string, fontWeight:500 }}>{v}</span>
            </div>
          ))}
          {/* Status */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0' }}>
            <span style={{ fontSize:13, color: t.tSec }}>Current Status</span>
            <span style={{ fontSize:12, fontWeight:600, padding:'3px 10px', borderRadius:5,
              color:   p.status==='boarded'?'#2E9E2E':p.status==='absent'?'#D93030':'#7A5A00',
              background: p.status==='boarded'?'rgba(46,158,46,0.12)':p.status==='absent'?'rgba(217,48,48,0.12)':'rgba(232,168,0,0.12)' }}>
              {p.status==='boarded'?'✓ Boarded':p.status==='absent'?'✗ Absent':'⏳ Waiting'}
            </span>
          </div>
          {/* Parent contact */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0', borderTop:`1px solid ${t.border}` }}>
            <div>
              <div style={{ fontSize:12, color: t.tMut, marginBottom:2 }}>Parent Contact</div>
              <div style={{ fontSize:13, fontFamily:"'JetBrains Mono',monospace", color: t.tPri }}>{p.phone}</div>
            </div>
            <button style={{ width:38, height:38, borderRadius:9, border:`1px solid ${t.border}`, background: t.bgSec, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color: t.tSec }}>
              <Phone size={16} />
            </button>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ padding:'20px 24px 0', display:'flex', gap:10 }}>
          <button onClick={() => onUpdate(p.roll, 'boarded')}
            style={{ flex:1, height:48, borderRadius:10, border:'none', background: p.status==='boarded' ? '#2E9E2E' : 'rgba(46,158,46,0.12)', color: p.status==='boarded' ? '#fff' : '#2E9E2E', fontSize:14, fontWeight:600, cursor:'pointer', transition:'all 0.15s' }}>
            ✓ Boarded
          </button>
          <button onClick={() => onUpdate(p.roll, 'waiting')}
            style={{ flex:1, height:48, borderRadius:10, border:`1px solid ${t.border}`, background: p.status==='waiting' ? t.bgSec : 'transparent', color: t.tSec, fontSize:14, fontWeight:600, cursor:'pointer', transition:'all 0.15s' }}>
            ○ Pending
          </button>
          <button onClick={() => onUpdate(p.roll, 'absent')}
            style={{ flex:1, height:48, borderRadius:10, border:`1px solid ${t.danger}`, background: p.status==='absent' ? 'rgba(217,48,48,0.12)' : 'transparent', color:'#D93030', fontSize:14, fontWeight:600, cursor:'pointer', transition:'all 0.15s' }}>
            ✗ Absent
          </button>
        </div>

        <div style={{ padding:'12px 24px 0' }}>
          <button onClick={onClose} style={{ width:'100%', height:40, borderRadius:10, border:`1px solid ${t.border}`, background:'transparent', color: t.tSec, fontSize:14, cursor:'pointer' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}