import { Play, QrCode, MapPin, TrendingUp, Truck, Users, Clock, CheckCircle } from 'lucide-react';
const busImage = { src: '/assets/7f71dce3aadfaf2daf63b03858449321ff1538ab.png' };
import type { DrvT, TripSel, View } from '../driverData';
import { STOPS } from '../driverData';

interface Props {
  t: DrvT; tripTab: TripSel; setTripTab: (v: TripSel) => void;
  currentStopId: number; setCurrentStopId: (id: number) => void;
  tripActive: boolean; setView: (v: View) => void;
  setQrState: (s: 'scan'|'success'|'failed'|null) => void;
}

export function RouteTab({ t, tripTab, setTripTab, currentStopId, setCurrentStopId, tripActive, setView, setQrState }: Props) {
  const br = t.br;

  const TRIPS = [
    { key:'morning', label:'Morning Trip', time:'6:30 – 9:15 AM',  students:38, badge:'DONE',     bc:'#2E9E2E', isDone:true,  isLive:false },
    { key:'evening', label:'Evening Trip', time:'4:00 – 6:45 PM',  students:42, badge:'LIVE',     bc: br,       isDone:false, isLive:true  },
    { key:'night',   label:'Night Trip',   time:'8:00 – 10:00 PM', students:28, badge:'UPCOMING', bc: t.tMut,   isDone:false, isLive:false },
  ] as { key: TripSel; label: string; time: string; students: number; badge: string; bc: string; isDone: boolean; isLive: boolean }[];

  const stopStatus = (id: number): 'done'|'current'|'upcoming'|'final' => {
    if (id < currentStopId) return 'done';
    if (id === currentStopId) return id === 12 ? 'final' : 'current';
    if (id === 12) return 'final';
    return 'upcoming';
  };

  const markArrived = () => {
    if (currentStopId < 12) setCurrentStopId(currentStopId + 1);
    else setView('endTrip');
  };

  const pct = Math.round(((currentStopId - 1) / 11) * 100);
  const currentStop = STOPS.find(s => s.id === currentStopId)!;
  const nextStop    = STOPS.find(s => s.id === currentStopId + 1);

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

      {/* ── Trip selector — redesigned ── */}
      <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, overflow:'hidden' }}>
        <div style={{ padding:'12px 16px', borderBottom:`1px solid ${t.border}`, display:'flex', alignItems:'center', gap:8 }}>
          <Truck style={{ width:14, height:14, color: t.tMut }} />
          <span style={{ fontSize:11, fontWeight:700, color: t.tMut, textTransform:'uppercase', letterSpacing:'0.07em' }}>Today's Trips</span>
        </div>
        <div style={{ display:'flex' }}>
          {TRIPS.map((tr, ti) => {
            const active = tripTab === tr.key;
            return (
              <button key={tr.key} onClick={() => setTripTab(tr.key)}
                style={{
                  flex:1, padding:'16px 14px', border:'none',
                  borderBottom: `3px solid ${active ? br : 'transparent'}`,
                  borderRight: ti < 2 ? `1px solid ${t.border}` : 'none',
                  background: active ? t.brBg : 'transparent',
                  cursor:'pointer', transition:'all 0.15s', textAlign:'left',
                  color: t.tPri,
                }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
                  <span style={{ fontSize:13, fontWeight:600, color: active ? br : t.tPri }}>{tr.label}</span>
                  <span style={{
                    fontSize:9, fontWeight:700, padding:'2px 7px', borderRadius:4,
                    color: tr.isDone ? '#2E9E2E' : tr.isLive ? '#fff' : t.tMut,
                    background: tr.isDone ? 'rgba(46,158,46,0.12)' : tr.isLive ? br : t.bgSec,
                  }}>
                    {tr.isLive && <span className="drv-pulse" style={{ display:'inline-block' }}>● </span>}{tr.badge}
                  </span>
                </div>
                <div style={{ fontSize:11, color: t.tMut, fontFamily:"'JetBrains Mono',monospace", marginBottom:5 }}>{tr.time}</div>
                <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                  <Users style={{ width:12, height:12, color: t.tMut }} />
                  <span style={{ fontSize:11, color: t.tMut }}>{tr.students} students</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Route summary — redesigned ── */}
      <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, overflow:'hidden' }}>
        {/* Header */}
        <div style={{ padding:'16px 20px', background: t.brBg, borderBottom:`1px solid ${t.brBd}`, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize:15, fontWeight:600, color: t.tPri, fontFamily:"'DM Sans',sans-serif", marginBottom:2 }}>Route 03 — North Campus Loop</div>
            <div style={{ display:'flex', alignItems:'center', gap:6 }}>
              <span style={{ fontSize:12, fontWeight:600, color: br }}>Stop {currentStopId} / 12</span>
              <span style={{ width:3, height:3, borderRadius:'50%', background: t.tMut, display:'inline-block' }} />
              <span style={{ fontSize:12, color: t.tMut }}>{pct}% complete</span>
            </div>
          </div>
          <span style={{ fontSize:11, fontWeight:700, color:'#2E9E2E', background:'rgba(46,158,46,0.12)', padding:'4px 10px', borderRadius:6, display:'flex', alignItems:'center', gap:5 }}>
            <CheckCircle style={{ width:12, height:12 }} /> On Time
          </span>
        </div>

        {/* Bus image hero */}
        <div style={{ position:'relative', overflow:'hidden', background: t.bgSec }}>
          <img
            src={busImage.src}
            alt="Route bus"
            style={{ width:'100%', height:180, objectFit:'cover', objectPosition:'center 60%', display:'block' }}
          />
          {/* Top-left gradient for text legibility */}
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(90deg, rgba(0,0,0,0.38) 0%, transparent 60%)' }} />
          {/* Bottom gradient */}
          <div style={{ position:'absolute', bottom:0, left:0, right:0, height:64, background:'linear-gradient(transparent, rgba(0,0,0,0.42))' }} />

          {/* Plate badge — top left */}
          <div style={{ position:'absolute', top:12, left:14, display:'flex', alignItems:'center', gap:7 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, background:'rgba(0,0,0,0.52)', backdropFilter:'blur(6px)', borderRadius:7, padding:'5px 11px', border:'1px solid rgba(255,255,255,0.12)' }}>
              <Truck style={{ width:12, height:12, color:'#F54E02' }} />
              <span style={{ fontSize:12, fontWeight:700, color:'#fff', fontFamily:"'JetBrains Mono',monospace" }}>TN-05-AB-1234</span>
            </div>
          </div>

          {/* Live pill — top right */}
          <div style={{ position:'absolute', top:12, right:14 }}>
            <span style={{ fontSize:11, fontWeight:700, color:'#2E9E2E', background:'rgba(0,0,0,0.52)', backdropFilter:'blur(6px)', padding:'4px 10px', borderRadius:6, border:'1px solid rgba(46,158,46,0.4)', display:'flex', alignItems:'center', gap:5 }}>
              <span className="drv-pulse" style={{ width:6, height:6, borderRadius:'50%', background:'#2E9E2E', display:'inline-block' }} />
              LIVE
            </span>
          </div>

          {/* Bottom overlay info */}
          <div style={{ position:'absolute', bottom:10, left:14, right:14, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color:'#fff', marginBottom:1 }}>Evening Trip · Route 03</div>
              <div style={{ fontSize:11, color:'rgba(255,255,255,0.72)' }}>Rajesh Kumar · 42 students onboard</div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:6, background:'rgba(245,78,2,0.88)', borderRadius:7, padding:'5px 11px' }}>
              <span style={{ fontSize:12, fontWeight:700, color:'#fff' }}>Stop {currentStopId}/12</span>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display:'flex', borderBottom:`1px solid ${t.border}` }}>
          {[
            { Icon: MapPin,         label:'Stops',    val:'12' },
            { Icon: TrendingUp,     label:'Distance', val:'28.4 km' },
            { Icon: Clock,          label:'Duration', val:'2h 45m' },
          ].map((s, i) => (
            <div key={i} style={{ flex:1, padding:'12px 16px', borderRight: i < 2 ? `1px solid ${t.border}` : 'none' }}>
              <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:3 }}>
                <s.Icon style={{ width:12, height:12, color: t.tMut }} />
                <span style={{ fontSize:10, fontWeight:600, color: t.tMut, textTransform:'uppercase', letterSpacing:'0.05em' }}>{s.label}</span>
              </div>
              <div style={{ fontSize:15, fontWeight:700, color: t.tPri, fontFamily:"'DM Sans',sans-serif" }}>{s.val}</div>
            </div>
          ))}
        </div>
        {/* Progress bar */}
        <div style={{ padding:'14px 20px' }}>
          <div style={{ height:8, borderRadius:999, background: t.border, overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${pct}%`, background:`linear-gradient(90deg, #F54E02, #C93A00)`, borderRadius:999, transition:'width 0.4s' }} />
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color: t.tMut, marginTop:5 }}>
            <span>S-Campus Main Gate</span>
            <span>Tambaram Station</span>
          </div>
        </div>
      </div>

      {/* Stop timeline */}
      <div style={{ background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'20px 24px' }}>
        {STOPS.map((stop, i) => {
          const st       = stopStatus(stop.id);
          const isDone   = st === 'done';
          const isCurr   = st === 'current';
          const isFinal  = st === 'final';
          const isUpcom  = st === 'upcoming';

          const dotColor  = isDone ? '#2E9E2E' : isCurr ? br : 'transparent';
          const dotBorder = isDone || isCurr ? 'none' : `2px solid ${t.bStr}`;
          const dotSize   = isCurr ? 20 : 14;
          const lineColor = isDone ? '#2E9E2E' : isCurr ? br : t.border;

          return (
            <div key={stop.id} style={{ display:'flex', gap:16, position:'relative' }}>
              {/* Timeline */}
              <div style={{ width:24, display:'flex', flexDirection:'column', alignItems:'center', flexShrink:0 }}>
                {i > 0 && <div style={{ width:2, height: isCurr ? 20 : 10, background: lineColor }} />}
                <div className={isCurr ? 'drv-ring' : ''} style={{ width:dotSize, height:dotSize, borderRadius: isFinal ? 3 : '50%', background: dotColor, border: dotBorder, flexShrink:0, zIndex:1, marginTop: i===0 ? 16 : 0, transition:'all 0.2s' }} />
                {i < STOPS.length - 1 && <div style={{ width:2, flex:1, minHeight: isCurr ? 28 : 10, background: t.border }} />}
              </div>

              {/* Content */}
              <div style={{ flex:1, paddingTop: i===0 ? 12 : 0, paddingBottom: isCurr ? 18 : 12 }}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', paddingTop: 4 }}>
                  <span style={{ fontSize: isCurr ? 16 : 14, fontWeight: isCurr ? 600 : 500, color: isCurr ? br : isDone ? t.tSec : t.tPri }}>
                    Stop {stop.id} — {stop.name}
                  </span>
                  <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0, marginLeft:12 }}>
                    {isDone && <span style={{ fontSize:12, fontFamily:"'JetBrains Mono',monospace", color: t.tMut }}>{stop.time}</span>}
                    {(isUpcom || isFinal) && stop.eta && <span style={{ fontSize:12, fontFamily:"'JetBrains Mono',monospace", color: t.tMut }}>ETA {stop.eta}</span>}
                    {isDone && <span style={{ fontSize:10, fontWeight:700, color:'#2E9E2E', background:'rgba(46,158,46,0.12)', padding:'2px 8px', borderRadius:4 }}>✓ DONE</span>}
                    {isCurr && <span className="drv-pulse" style={{ fontSize:10, fontWeight:700, color:'#fff', background: br, padding:'2px 9px', borderRadius:4 }}>● CURRENT</span>}
                  </div>
                </div>

                {isDone && <div style={{ fontSize:12, color: t.tMut, marginTop:3 }}>Departed on time · {stop.boarded} boarded</div>}
                {(isUpcom || isFinal) && stop.boarding > 0 && <div style={{ fontSize:12, color: t.tMut, marginTop:3 }}>{stop.boarding} boarding · {stop.alighting} alighting</div>}

                {isCurr && (
                  <div style={{ marginTop:12, background: t.brBg, border:`1px solid ${t.brBd}`, borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontSize:14, fontWeight:600, color: t.tPri, marginBottom:12 }}>
                      {stop.boarded} onboard · {stop.boarding} boarding here
                    </div>
                    <div style={{ display:'flex', gap:8, marginBottom:12 }}>
                      <button onClick={() => setQrState('scan')} style={{ flex:1, height:40, borderRadius:9, border:`1px solid ${br}`, background:'transparent', color: br, fontSize:13, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:7 }}>
                        <QrCode style={{ width:16, height:16 }} /> Scan QR
                      </button>
                      <button style={{ flex:1, height:40, borderRadius:9, border:`1px solid ${t.border}`, background:'transparent', color: t.tSec, fontSize:13, fontWeight:600, cursor:'pointer' }}>
                        Manual Count
                      </button>
                    </div>
                    <button onClick={markArrived} style={{ width:'100%', height:48, borderRadius:10, border:'none', background: br, color:'#fff', fontSize:14, fontWeight:700, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:9 }}>
                      <Play style={{ width:16, height:16 }} /> Mark Arrived & Continue →
                    </button>
                  </div>
                )}

                {isFinal && (
                  <div style={{ marginTop:6, display:'flex', alignItems:'center', gap:10 }}>
                    <span style={{ fontSize:11, fontWeight:600, color:'#7A5A00', background:'#FFF8E6', padding:'2px 8px', borderRadius:4 }}>FINAL DROP</span>
                    <button onClick={() => setView('endTrip')} style={{ fontSize:13, color:'#D93030', background:'none', border:'none', cursor:'pointer', fontWeight:600 }}>End Trip Here →</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom sticky bar */}
      {nextStop && (
        <div style={{ position:'sticky', bottom:0, background: t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'14px 20px', display:'flex', alignItems:'center', gap:16, boxShadow:'0 -4px 20px rgba(0,0,0,0.08)' }}>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:12, color: t.tMut, marginBottom:2 }}>Next Stop</div>
            <div style={{ fontSize:15, fontWeight:600, color: t.tPri }}>{nextStop.name}</div>
            {nextStop.eta && <div style={{ fontSize:12, fontFamily:"'JetBrains Mono',monospace", color: t.tMut, marginTop:2 }}>ETA {nextStop.eta} AM</div>}
          </div>
          <div style={{ display:'flex', gap:8, flexShrink:0 }}>
            <button style={{ height:44, padding:'0 16px', borderRadius:10, border:`1px solid ${t.border}`, background:'transparent', color: t.tSec, fontSize:13, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:7 }}>
              <MapPin style={{ width:15, height:15 }} /> Navigate ↗
            </button>
            <button onClick={markArrived} style={{ height:44, padding:'0 20px', borderRadius:10, border:'none', background: br, color:'#fff', fontSize:13, fontWeight:700, cursor:'pointer', display:'flex', alignItems:'center', gap:7 }}>
              <TrendingUp style={{ width:15, height:15 }} /> Mark Arrived →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}