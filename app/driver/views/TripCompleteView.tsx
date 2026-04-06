import { DRIVER_ANIM } from '../driverData';
import type { DrvT } from '../driverData';

interface Props { t: DrvT; onBack: () => void; }

export function TripCompleteView({ t, onBack }: Props) {
  return (
    <div style={{ minHeight:'100vh', background: t.bgApp, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>
      <div style={{ maxWidth:480, width:'100%', padding:'0 24px', textAlign:'center' }}>
        <div className="drv-pop" style={{ width:80, height:80, borderRadius:'50%', background:'rgba(46,158,46,0.15)', border:'3px solid #2E9E2E', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 24px', fontSize:40 }}>
          ✓
        </div>
        <div style={{ fontSize:28, fontWeight:600, color: t.tPri, fontFamily:"'DM Sans',sans-serif", marginBottom:12 }}>Trip Completed!</div>
        <div style={{ fontSize:15, color: t.tSec, lineHeight:1.6, marginBottom:32 }}>
          Evening trip has been recorded successfully. Report submitted to Transport Office.
        </div>
        <div style={{ height:1, background: t.border, marginBottom:24 }} />
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'16px 20px', marginBottom:28, textAlign:'left' }}>
          <div style={{ fontSize:11, fontWeight:700, color: t.tMut, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:10 }}>Next Trip</div>
          <div style={{ fontSize:16, fontWeight:600, color: t.tPri, marginBottom:4 }}>Night Trip · 8:00 PM</div>
          <div style={{ fontSize:13, color: t.tSec }}>Route 03 — North Campus Loop</div>
          <div style={{ fontSize:13, color:'#F54E02', fontWeight:500, marginTop:6 }}>Starts in 1h 15m</div>
        </div>
        <button onClick={onBack} style={{ width:'100%', height:48, borderRadius:10, border:`1px solid ${t.border}`, background: t.bgCard, color: t.tSec, fontSize:15, fontWeight:600, cursor:'pointer' }}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
