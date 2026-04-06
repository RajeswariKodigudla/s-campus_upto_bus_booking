import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { CHECKLIST_ITEMS, DRIVER_ANIM } from '../driverData';
import type { DrvT, TripSel } from '../driverData';

interface Props {
  t: DrvT; checked: boolean[]; setChecked: (v: boolean[]) => void;
  odo: string; setOdo: (v: string) => void;
  onBack: () => void; onComplete: () => void;
  tripTab?: TripSel;
}

export function StartTripView({ t, checked, setChecked, odo, setOdo, onBack, onComplete, tripTab = 'morning' }: Props) {
  const [loading, setLoading] = useState(false);
  const br = t.br;
  const allChecked = checked.every(Boolean) && odo.trim() !== '';
  const checkedCount = checked.filter(Boolean).length;

  const toggle = (i: number) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
  };

  const handleBegin = async () => {
    if (!allChecked) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    onComplete();
  };

  return (
    <div style={{ minHeight:'100vh', background: t.bgApp, fontFamily:"'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      {/* Header */}
      <div style={{ background: t.bgCard, borderBottom:`1px solid ${t.border}`, padding:'0 32px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <button onClick={onBack} style={{ width:36, height:36, borderRadius:9, border:`1px solid ${t.border}`, background: t.bgSec, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color: t.tSec }}>
            <ArrowLeft size={17} />
          </button>
          <div>
            <div style={{ fontSize:11, color: t.tMut, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:2 }}>Pre-Trip Safety Checklist</div>
            <div style={{ fontSize:18, fontWeight:600, color: t.tPri, fontFamily:"'DM Sans',sans-serif" }}>
              Start {tripTab === 'morning' ? 'Morning' : tripTab === 'evening' ? 'Evening' : 'Night'} Trip
            </div>
          </div>
        </div>
        <button onClick={onBack} style={{ fontSize:13, color: t.tSec, background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:6 }}>
          <X size={15} /> Cancel
        </button>
      </div>

      <div style={{ maxWidth:680, margin:'0 auto', padding:'32px 24px' }}>

        {/* Progress bar */}
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'16px 20px', marginBottom:20 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
            <span style={{ fontSize:13, color: t.tSec }}>All items must be confirmed before trip can begin</span>
            <span style={{ fontSize:13, fontWeight:600, color: checkedCount === 7 ? '#2E9E2E' : t.tPri }}>{checkedCount} / 7 checked</span>
          </div>
          <div style={{ height:8, borderRadius:999, background: t.border, overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${(checkedCount/7)*100}%`, background:'#2E9E2E', borderRadius:999, transition:'width 0.3s' }} />
          </div>
        </div>

        {/* Checklist */}
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, overflow:'hidden', marginBottom:20 }}>
          {CHECKLIST_ITEMS.map((item, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:14, padding:'0 20px', height:56, borderBottom: i < CHECKLIST_ITEMS.length - 1 ? `1px solid ${t.border}` : 'none' }}>
              {/* Custom checkbox */}
              <div onClick={() => toggle(i)}
                style={{ width:22, height:22, borderRadius:6, border:`2px solid ${checked[i] ? br : t.bStr}`, background: checked[i] ? br : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, transition:'all 0.15s' }}>
                {checked[i] && <span style={{ color:'#fff', fontSize:14, fontWeight:700, lineHeight:1 }}>✓</span>}
              </div>
              <span style={{ flex:1, fontSize:15, color: checked[i] ? t.tSec : t.tPri, textDecoration: checked[i] ? 'line-through' : 'none' }}>{item}</span>
              <button onClick={() => toggle(i)}
                style={{ height:32, padding:'0 14px', borderRadius:7, border:`1px solid ${checked[i] ? '#2E9E2E' : t.border}`, background: checked[i] ? 'rgba(46,158,46,0.12)' : t.bgSec, color: checked[i] ? '#2E9E2E' : t.tSec, fontSize:12, fontWeight:600, cursor:'pointer', flexShrink:0, transition:'all 0.15s' }}>
                {checked[i] ? '✓ Done' : 'Check'}
              </button>
            </div>
          ))}
        </div>

        {/* Odometer */}
        <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'20px', marginBottom:24 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:600, color: t.tPri, marginBottom:8 }}>
            Odometer at Start (km) <span style={{ color: br }}>*</span>
          </label>
          <input type="number" value={odo} onChange={e => setOdo(e.target.value)}
            style={{ width:'100%', height:52, borderRadius:10, border:`1px solid ${t.border}`, background: t.bgSec, padding:'0 16px', fontSize:18, fontWeight:500, color: t.tPri, outline:'none', fontFamily:"'JetBrains Mono',monospace", boxSizing:'border-box' }}
            onFocus={e => (e.target as HTMLElement).style.borderColor = br}
            onBlur={e => (e.target as HTMLElement).style.borderColor = t.border}
          />
          <div style={{ fontSize:12, color: t.tMut, marginTop:6 }}>Last recorded: 48,248 km</div>
        </div>

        {/* Begin button */}
        <button onClick={handleBegin} disabled={!allChecked || loading}
          style={{ width:'100%', height:52, borderRadius:10, border:'none', background: allChecked ? br : t.bStr, color: allChecked ? '#fff' : t.tMut, fontSize:16, fontWeight:700, cursor: allChecked ? 'pointer' : 'not-allowed', display:'flex', alignItems:'center', justifyContent:'center', gap:10, opacity: allChecked ? 1 : 0.5, transition:'all 0.2s' }}>
          {loading ? (
            <><div className="drv-spin" style={{ width:18, height:18, border:'2.5px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%' }} /> Submitting...</>
          ) : (
            `Begin Trip Now →`
          )}
        </button>
        {!allChecked && (
          <div style={{ textAlign:'center', fontSize:13, color: t.tMut, marginTop:10 }}>
            Complete all {7 - checkedCount} remaining checks to proceed
          </div>
        )}
      </div>
    </div>
  );
}