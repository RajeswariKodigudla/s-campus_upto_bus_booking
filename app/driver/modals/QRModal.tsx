import { useState } from 'react';
import { X, QrCode, Search } from 'lucide-react';
import { DRIVER_ANIM } from '../driverData';
import type { DrvT } from '../driverData';

interface Props {
  state: 'scan' | 'success' | 'failed';
  setState: (s: 'scan'|'success'|'failed'|null) => void;
  t: DrvT;
  onBoarded?: (roll: string) => void;
}

export function QRModal({ state, setState, t, onBoarded }: Props) {
  const br = '#F54E02';
  const [showManual, setShowManual] = useState(false);
  const [manualRoll, setManualRoll] = useState('');
  const [manualError, setManualError] = useState('');

  // Valid demo rolls (subset of PASSENGERS)
  const VALID_ROLLS = ['2022CS045','2022ME022','2022IT034','2023CS112','2022CS087'];

  const handleManualSearch = () => {
    const roll = manualRoll.trim().toUpperCase();
    if (!roll) { setManualError('Enter a roll number'); return; }
    if (VALID_ROLLS.includes(roll)) {
      setManualError('');
      setState('success');
    } else {
      setManualError('Roll number not found or pass expired');
      setState('failed');
    }
  };

  const QR_SCAN = (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', padding:'24px 32px', flex:1, justifyContent:'center' }}>
      {/* Viewfinder */}
      <div style={{ width:260, height:260, background:'#0A0908', borderRadius:16, position:'relative', overflow:'hidden', marginBottom:16, flexShrink:0, border:`1px solid rgba(255,255,255,0.1)` }}>
        <QrCode style={{ width:90, height:90, color:'rgba(255,255,255,0.05)', position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)' } as any} />
        {([
          { top:10, left:10,  borderTop:`3px solid ${br}`, borderLeft:`3px solid ${br}` },
          { top:10, right:10, borderTop:`3px solid ${br}`, borderRight:`3px solid ${br}` },
          { bottom:10, left:10,  borderBottom:`3px solid ${br}`, borderLeft:`3px solid ${br}` },
          { bottom:10, right:10, borderBottom:`3px solid ${br}`, borderRight:`3px solid ${br}` },
        ] as any[]).map((pos, i) => (
          <div key={i} style={{ position:'absolute', width:24, height:24, ...pos }} />
        ))}
        <div className="drv-scan" style={{ position:'absolute', left:10, right:10, height:2, background: br, boxShadow:`0 0 8px ${br}`, borderRadius:999 }} />
      </div>

      <p style={{ fontSize:15, color:'rgba(255,255,255,0.65)', textAlign:'center', marginBottom:12 }}>
        Point camera at student's bus pass QR code
      </p>

      {/* Progress */}
      <div style={{ width:'100%', maxWidth:300, marginBottom:16 }}>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.5)', marginBottom:6, display:'flex', justifyContent:'space-between' }}>
          <span>Scanned: 12 / 42</span><span>28%</span>
        </div>
        <div style={{ height:6, borderRadius:999, background:'rgba(255,255,255,0.1)', overflow:'hidden' }}>
          <div style={{ height:'100%', width:'28%', background: br, borderRadius:999 }} />
        </div>
      </div>

      <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)', marginBottom:12 }}>— OR —</div>

      {/* Manual entry toggle */}
      {!showManual ? (
        <button onClick={() => setShowManual(true)}
          style={{ width:'100%', maxWidth:300, height:44, borderRadius:10, border:'1px solid rgba(255,255,255,0.2)', background:'transparent', color:'rgba(255,255,255,0.8)', fontSize:14, cursor:'pointer', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
          <Search size={15} /> Enter Roll Number Manually
        </button>
      ) : (
        <div style={{ width:'100%', maxWidth:300, marginBottom:16 }}>
          <div style={{ display:'flex', gap:8, marginBottom:6 }}>
            <input
              value={manualRoll}
              onChange={e => { setManualRoll(e.target.value.toUpperCase()); setManualError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleManualSearch()}
              placeholder="e.g. 2022CS045"
              style={{ flex:1, height:44, borderRadius:10, border:`1px solid ${manualError ? '#D93030' : 'rgba(255,255,255,0.25)'}`, background:'rgba(255,255,255,0.08)', color:'#fff', fontSize:14, padding:'0 14px', outline:'none', fontFamily:"'JetBrains Mono',monospace" }}
              autoFocus
            />
            <button onClick={handleManualSearch}
              style={{ height:44, padding:'0 16px', borderRadius:10, border:'none', background: br, color:'#fff', fontSize:13, fontWeight:600, cursor:'pointer', flexShrink:0 }}>
              Search
            </button>
          </div>
          {manualError && <div style={{ fontSize:12, color:'#D93030', marginBottom:4 }}>{manualError}</div>}
          <button onClick={() => { setShowManual(false); setManualRoll(''); setManualError(''); }}
            style={{ fontSize:12, color:'rgba(255,255,255,0.4)', background:'none', border:'none', cursor:'pointer' }}>
            ← Back to QR scan
          </button>
        </div>
      )}

      {/* Demo buttons */}
      <div style={{ display:'flex', gap:10, width:'100%', maxWidth:300 }}>
        <button onClick={() => setState('success')} style={{ flex:1, height:42, borderRadius:9, border:'none', background:'rgba(46,158,46,0.25)', color:'#2E9E2E', fontSize:13, fontWeight:600, cursor:'pointer' }}>✓ Valid Demo</button>
        <button onClick={() => setState('failed')}  style={{ flex:1, height:42, borderRadius:9, border:'none', background:'rgba(217,48,48,0.25)', color:'#D93030', fontSize:13, fontWeight:600, cursor:'pointer' }}>✗ Expired Demo</button>
      </div>
    </div>
  );

  const QR_SUCCESS = (
    <div className="drv-slide" style={{ position:'absolute', bottom:0, left:0, right:0, background: t.bgCard, borderRadius:'20px 20px 0 0', borderLeft:`4px solid #2E9E2E`, padding:'24px 28px 32px' }}>
      <div style={{ width:36, height:4, borderRadius:999, background: t.bStr, margin:'0 auto 20px' }} />
      <div className="drv-pop" style={{ width:60, height:60, borderRadius:'50%', background:'rgba(46,158,46,0.15)', border:'2px solid #2E9E2E', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px', fontSize:28 }}>✓</div>
      <div style={{ fontSize:16, fontWeight:600, color:'#2E9E2E', textAlign:'center', marginBottom:10 }}>✓ VALID PASS</div>
      <div style={{ fontSize:20, fontWeight:500, color: t.tPri, textAlign:'center', fontFamily:"'DM Sans',sans-serif", marginBottom:6 }}>Rahul Kumar</div>
      <div style={{ fontSize:13, color: t.tMut, textAlign:'center', marginBottom:4 }}>Roll: 2022ME022 · B.Tech Mech</div>
      <div style={{ fontSize:12, color: t.tMut, textAlign:'center', marginBottom:20 }}>Route 03 · Stop 3 — Vadapalani · Valid till 31 Mar 2026</div>
      <button onClick={() => { onBoarded?.('2022ME022'); setState('scan'); setShowManual(false); setManualRoll(''); }}
        style={{ width:'100%', height:46, borderRadius:10, border:'none', background: br, color:'#fff', fontSize:14, fontWeight:700, cursor:'pointer' }}>
        Mark Boarded → Next Student
      </button>
    </div>
  );

  const QR_FAILED = (
    <div className="drv-slide" style={{ position:'absolute', bottom:0, left:0, right:0, background: t.bgCard, borderRadius:'20px 20px 0 0', borderLeft:`4px solid #D93030`, padding:'24px 28px 32px' }}>
      <div style={{ width:36, height:4, borderRadius:999, background: t.bStr, margin:'0 auto 20px' }} />
      <div className="drv-shake" style={{ width:60, height:60, borderRadius:'50%', background:'rgba(217,48,48,0.15)', border:'2px solid #D93030', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px', fontSize:28 }}>✗</div>
      <div style={{ fontSize:16, fontWeight:600, color:'#D93030', textAlign:'center', marginBottom:10 }}>✗ INVALID / EXPIRED PASS</div>
      <div style={{ fontSize:20, fontWeight:500, color: t.tPri, textAlign:'center', fontFamily:"'DM Sans',sans-serif", marginBottom:6 }}>
        {manualRoll || 'Ravi Kumar'}
      </div>
      <div style={{ fontSize:13, color: t.tMut, textAlign:'center', marginBottom:4 }}>
        {manualRoll ? `Roll: ${manualRoll}` : 'Roll: 2022ME022'}
      </div>
      <div style={{ fontSize:12, color:'#D93030', textAlign:'center', marginBottom:20 }}>Pass expired or not found in system</div>
      <div style={{ display:'flex', gap:10 }}>
        <button onClick={() => { setState('scan'); setShowManual(false); setManualRoll(''); setManualError(''); }}
          style={{ flex:1, height:46, borderRadius:10, border:'1px solid #E8A800', background:'rgba(232,168,0,0.1)', color:'#7A5A00', fontSize:13, fontWeight:600, cursor:'pointer' }}>
          Allow Manually
        </button>
        <button onClick={() => { setState('scan'); setShowManual(false); setManualRoll(''); setManualError(''); }}
          style={{ flex:1, height:46, borderRadius:10, border:'1px solid #D93030', background:'rgba(217,48,48,0.1)', color:'#D93030', fontSize:13, fontWeight:600, cursor:'pointer' }}>
          Deny Boarding
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.88)', zIndex:200, display:'flex', flexDirection:'column' }}
      onClick={e => { if (e.target === e.currentTarget) setState(null); }}>
      <style>{DRIVER_ANIM}</style>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 20px', background:'#000', flexShrink:0 }}>
        <span style={{ fontSize:16, fontWeight:600, color:'#fff' }}>Scan Bus Pass</span>
        <button onClick={() => setState(null)} style={{ width:32, height:32, borderRadius:8, background:'rgba(255,255,255,0.12)', border:'none', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ flex:1, position:'relative', display:'flex', flexDirection:'column', overflow:'hidden' }}>
        {state === 'scan' && QR_SCAN}
        {(state === 'success' || state === 'failed') && (
          <>
            <div style={{ opacity:0.3, flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'24px 32px' }}>
              <div style={{ width:260, height:200, background:'#0A0908', borderRadius:16 }} />
            </div>
            {state === 'success' && QR_SUCCESS}
            {state === 'failed'  && QR_FAILED}
          </>
        )}
      </div>
    </div>
  );
}