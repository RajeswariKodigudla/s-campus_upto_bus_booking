import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { DRIVER_ANIM } from '../driverData';
import type { DrvT } from '../driverData';

interface Props {
  t: DrvT; endOdo: string; setEndOdo: (v: string) => void;
  hasIncident: boolean; setHasIncident: (v: boolean) => void;
  remarks: string; setRemarks: (v: string) => void;
  onBack: () => void; onComplete: () => void;
}

export function EndTripView({ t, endOdo, setEndOdo, hasIncident, setHasIncident, remarks, setRemarks, onBack, onComplete }: Props) {
  const [loading, setLoading] = useState(false);
  const br = t.br;
  const canSubmit = endOdo.trim() !== '';

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    onComplete();
  };

  return (
    <div style={{ minHeight:'100vh', background: t.bgApp, fontFamily:"'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      {/* Header */}
      <div style={{ background: t.bgCard, borderBottom:`1px solid ${t.border}`, padding:'0 32px', height:64, display:'flex', alignItems:'center', gap:14 }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:9, border:`1px solid ${t.border}`, background: t.bgSec, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color: t.tSec }}>
          <ArrowLeft size={17} />
        </button>
        <div style={{ fontSize:18, fontWeight:600, color: t.tPri, fontFamily:"'DM Sans',sans-serif" }}>End Evening Trip</div>
      </div>

      <div style={{ maxWidth:680, margin:'0 auto', padding:'32px 24px' }}>

        {/* Trip Summary */}
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'20px', marginBottom:20 }}>
          <div style={{ fontSize:11, fontWeight:700, color: t.tMut, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:14 }}>Trip Summary</div>
          {[
            ['Route',    'Route 03 — North Campus Loop'],
            ['Duration', '2h 45m  (4:00 PM – 6:45 PM)'],
            ['Students', '38 boarded · 4 absent · 0 issues'],
            ['Distance', '28.4 km'],
          ].map(([l, v]) => (
            <div key={l} style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:`1px solid ${t.border}` }}>
              <span style={{ fontSize:14, color: t.tSec }}>{l}</span>
              <span style={{ fontSize:14, fontWeight:500, color: t.tPri }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Odometer */}
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'20px', marginBottom:20 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:600, color: t.tPri, marginBottom:8 }}>
            Odometer at End (km) <span style={{ color: br }}>*</span>
          </label>
          <input type="number" value={endOdo} onChange={e => setEndOdo(e.target.value)} placeholder="e.g. 48278"
            style={{ width:'100%', height:52, borderRadius:10, border:`1px solid ${t.border}`, background: t.bgSec, padding:'0 16px', fontSize:18, fontWeight:500, color: t.tPri, outline:'none', fontFamily:"'JetBrains Mono',monospace", boxSizing:'border-box' }}
            onFocus={e => (e.target as HTMLElement).style.borderColor = br}
            onBlur={e => (e.target as HTMLElement).style.borderColor = t.border}
          />
        </div>

        {/* Incidents */}
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'20px', marginBottom:20 }}>
          <div style={{ fontSize:14, fontWeight:600, color: t.tPri, marginBottom:14 }}>Any incidents during this trip?</div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[{ val:false, label:'No incidents' },{ val:true, label:'Yes — add report' }].map(opt => (
              <label key={String(opt.val)} style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}>
                <div onClick={() => setHasIncident(opt.val)}
                  style={{ width:20, height:20, borderRadius:'50%', border:`2px solid ${hasIncident===opt.val ? br : t.bStr}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, cursor:'pointer' }}>
                  {hasIncident===opt.val && <div style={{ width:8, height:8, borderRadius:'50%', background: br }} />}
                </div>
                <span style={{ fontSize:14, color: t.tPri }}>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Remarks */}
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'20px', marginBottom:24 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:600, color: t.tPri, marginBottom:8 }}>Remarks (optional)</label>
          <textarea value={remarks} onChange={e => setRemarks(e.target.value)} rows={3}
            placeholder="e.g., Minor traffic at Koyambedu..."
            style={{ width:'100%', borderRadius:10, border:`1px solid ${t.border}`, background: t.bgSec, padding:'12px 14px', fontSize:14, color: t.tPri, outline:'none', resize:'vertical', fontFamily:"'Inter',sans-serif", boxSizing:'border-box', lineHeight:1.5 }}
            onFocus={e => (e.target as HTMLElement).style.borderColor = br}
            onBlur={e => (e.target as HTMLElement).style.borderColor = t.border}
          />
        </div>

        {/* Submit */}
        <button onClick={handleSubmit} disabled={!canSubmit || loading}
          style={{ width:'100%', height:52, borderRadius:10, border:'none', background: canSubmit ? br : t.bStr, color: canSubmit ? '#fff' : t.tMut, fontSize:16, fontWeight:700, cursor: canSubmit ? 'pointer' : 'not-allowed', display:'flex', alignItems:'center', justifyContent:'center', gap:10, opacity: canSubmit ? 1 : 0.5, transition:'all 0.2s' }}>
          {loading ? (
            <><div className="drv-spin" style={{ width:18, height:18, border:'2.5px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%' }} /> Submitting...</>
          ) : (
            'End Trip & Submit'
          )}
        </button>
      </div>
    </div>
  );
}