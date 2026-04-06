import { useState } from 'react';
import { History, Eye, Download, CalendarDays, BellRing, ChevronRight, CheckCircle2 } from 'lucide-react';
import type { BusT, HistoryRow } from '../busBData';
import { HISTORY, RENEWAL_HISTORY } from '../busBData';

interface Props { t: BusT; isParent?: boolean; }

function StatusPill({ status, t }: { status: HistoryRow['status']; t: BusT }) {
  const cfg = {
    active:    { bg:t.sBg,   color:'#1F6E1F', dot:'#2E9E2E', label:'Active'    },
    pending:   { bg:t.wBg,   color:'#7A5A00', dot:'#E8A800', label:'Pending'   },
    cancelled: { bg:t.dBg,   color:'#A52020', dot:'#D93030', label:'Cancelled' },
    expired:   { bg:t.bgSec, color:t.tMut,    dot:'#A09990', label:'Expired'   },
  }[status];
  return (
    <span style={{ fontSize:11,fontWeight:600,color:cfg.color,background:cfg.bg,padding:'3px 10px',borderRadius:999,display:'inline-flex',alignItems:'center',gap:4 }}>
      <span style={{ width:5,height:5,borderRadius:'50%',background:cfg.dot,display:'inline-block' }}/>{cfg.label}
    </span>
  );
}

export function HistoryTab({ t, isParent }: Props) {
  const [filter, setFilter] = useState<HistoryRow['status'] | 'all'>('all');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);
  const br = t.br;
  const filtered = HISTORY.filter(h => filter === 'all' || h.status === filter);
  const colTemplate = isParent ? '100px 90px 70px 1fr 75px 90px 85px 65px' : '100px 70px 1fr 75px 90px 85px 65px';
  const cols = isParent ? ['Date','Student','Pass Type','Route','Stop','Amount','Status','Actions'] : ['Date','Pass Type','Route','Stop','Amount','Status','Actions'];

  const handleExport = async () => {
    setExporting(true);
    await new Promise(r => setTimeout(r, 1200));
    setExporting(false);
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Hero header */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'linear-gradient(180deg,#F54E02 0%,#C93A00 100%)' }} />
        <div style={{ padding: '18px 24px 18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: t.tMut, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>Saturday, April 4, 2026</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', marginBottom: 8 }}>Booking History</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 8, padding: '5px 11px' }}>
                <History size={13} color={br}/><span style={{ fontSize:12,fontWeight:600,color:br }}>6 Records</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.bgSec, border: `1px solid ${t.border}`, borderRadius: 8, padding: '5px 11px' }}>
                <span style={{ fontSize:12,color:t.tSec }}>Academic Year 2025–26</span>
              </div>
            </div>
          </div>
          <button onClick={handleExport} disabled={exporting}
            style={{ height:40, padding:'0 16px', borderRadius:9, border:`1px solid ${exported ? 'rgba(46,158,46,0.4)' : t.border}`, background: exported ? 'rgba(46,158,46,0.08)' : 'transparent', color: exported ? '#2E9E2E' : t.tSec, fontSize:13, fontWeight:500, cursor:'pointer', display:'flex', alignItems:'center', gap:7, transition:'all 0.2s' }}>
            {exporting
              ? <><span style={{ width:12, height:12, border:'2px solid rgba(0,0,0,0.2)', borderTopColor:t.tSec, borderRadius:'50%', animation:'drv-spin .8s linear infinite', display:'inline-block' }}/> Exporting...</>
              : exported
                ? <><CheckCircle2 size={14}/> Downloaded!</>
                : <><Download size={14}/> Export</>
            }
          </button>
        </div>
      </div>

      {/* Summary chips — matches Driver's KPI style (4 cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 14 }}>
        {[
          { label:isParent?'Passes for Priya':'Active Passes', value:'3', badge:'● This Year', badgeColor:br, badgeBg:'rgba(245,78,2,0.12)', iconBg:'rgba(245,78,2,0.15)', Icon:History, sub:'Monthly passes' },
          { label:'Total Spend',  value:'₹4,319', badge:'● 2025–26', badgeColor:'#E8A800', badgeBg:'rgba(232,168,0,0.12)', iconBg:'rgba(232,168,0,0.12)', Icon:CalendarDays, sub:'This academic year' },
          { label:'Pending',      value:'1',      badge:'● Review',  badgeColor:'#E8A800', badgeBg:'rgba(232,168,0,0.12)',  iconBg:'rgba(232,168,0,0.12)',  Icon:BellRing,     sub:'Awaiting admin approval' },
          { label:'Cancelled',    value:'2',      badge:'● Records', badgeColor:t.tMut,    badgeBg:t.bgSec,                 iconBg:t.bgSec,                 Icon:Eye,           sub:'Past cancellations' },
        ].map((k,i)=>(
          <div key={i} style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, padding:'20px' }}>
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:14 }}>
              <div style={{ width:38,height:38,borderRadius:10,background:k.iconBg,display:'flex',alignItems:'center',justifyContent:'center' }}>
                <k.Icon style={{ width:20,height:20,color:k.badgeColor }}/>
              </div>
              <span style={{ fontSize:11,fontWeight:700,color:k.badgeColor,background:k.badgeBg,padding:'3px 9px',borderRadius:5 }}>{k.badge}</span>
            </div>
            <div style={{ fontSize:11,color:t.tMut,marginBottom:5,textTransform:'uppercase',letterSpacing:'0.05em',fontWeight:600 }}>{k.label}</div>
            <div style={{ fontSize:26,fontWeight:700,color:t.tPri,fontFamily:"'DM Sans',sans-serif",letterSpacing:'-0.02em',lineHeight:1.1,marginBottom:5 }}>{k.value}</div>
            <div style={{ fontSize:12,color:t.tSec }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Filter row */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
        <div style={{ display:'flex', gap:6 }}>
          {(['all','active','pending','cancelled','expired'] as const).map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{ height:36, padding:'0 14px', borderRadius:8, border:`1px solid ${filter===f?br:t.border}`, background:filter===f?t.brBg:'transparent', color:filter===f?br:t.tSec, fontSize:13, fontWeight:filter===f?600:400, cursor:'pointer', textTransform:'capitalize' }}>
              {f}
            </button>
          ))}
        </div>
        <button style={{ height:36, padding:'0 14px', borderRadius:9, border:`1px solid ${t.border}`, background:'transparent', color:t.tSec, fontSize:13, cursor:'pointer', display:'flex', alignItems:'center', gap:6 }}>
          <CalendarDays size={14}/> Date Range
        </button>
      </div>

      {/* Table */}
      <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:colTemplate, padding:'0 16px', height:40, alignItems:'center', background:t.bgSec, borderBottom:`1px solid ${t.border}` }}>
          {cols.map(c=>(
            <div key={c} style={{ fontSize:11,fontWeight:700,color:t.tMut,textTransform:'uppercase',letterSpacing:'0.05em' }}>{c}</div>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div style={{ padding:'48px 20px', textAlign:'center' }}>
            <History size={40} color={t.tMut} style={{ marginBottom:12 }}/>
            <div style={{ fontSize:15,fontWeight:500,color:t.tPri,marginBottom:4 }}>No booking history yet</div>
            <div style={{ fontSize:13,color:t.tSec }}>Your past bookings will appear here</div>
          </div>
        ) : filtered.map((h,i)=>(
          <div key={h.id}>
            <div style={{ display:'grid', gridTemplateColumns:colTemplate, padding:'0 16px', height:50, alignItems:'center', borderBottom:`1px solid ${t.border}`, cursor:'pointer', transition:'background 0.12s' }}
              onClick={()=>setExpanded(expanded===h.id?null:h.id)}
              onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background=t.bgSec}
              onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
              <span style={{ fontSize:12,color:t.tPri,fontFamily:"'JetBrains Mono',monospace" }}>{h.date}</span>
              {isParent && <span style={{ fontSize:12,color:t.tSec }}>Priya Sharma</span>}
              <span style={{ fontSize:11,color:t.tSec,background:t.bgSec,padding:'2px 8px',borderRadius:4,display:'inline-block' }}>{h.passType}</span>
              <span style={{ fontSize:13,color:t.tPri }}>{h.route}</span>
              <span style={{ fontSize:12,color:t.tSec }}>{h.stop}</span>
              <span style={{ fontSize:13,color:t.tPri }}>{h.amount}</span>
              <StatusPill status={h.status} t={t}/>
              <div style={{ display:'flex', gap:10 }}>
                <button style={{ background:'none',border:'none',cursor:'pointer',padding:0 }}><Eye size={15} color={br}/></button>
                <button style={{ background:'none',border:'none',cursor:'pointer',padding:0 }}><Download size={15} color={br}/></button>
              </div>
            </div>
            {expanded===h.id && (
              <div style={{ background:t.bgSec, padding:'14px 20px', borderBottom:`1px solid ${t.border}`, display:'flex', gap:28, flexWrap:'wrap' }}>
                <div><div style={{ fontSize:11,color:t.tMut,marginBottom:3,textTransform:'uppercase',letterSpacing:'0.05em' }}>REF</div><div style={{ fontSize:13,fontFamily:"'JetBrains Mono',monospace",color:t.tPri }}>{h.id}</div></div>
                <div><div style={{ fontSize:11,color:t.tMut,marginBottom:3,textTransform:'uppercase',letterSpacing:'0.05em' }}>PAYMENT</div><div style={{ fontSize:13,color:t.tPri }}>{h.payMethod}</div></div>
                <div><div style={{ fontSize:11,color:t.tMut,marginBottom:3,textTransform:'uppercase',letterSpacing:'0.05em' }}>ROUTE</div><div style={{ fontSize:13,color:t.tPri }}>{h.route}</div></div>
                {h.status !== 'cancelled' && h.status !== 'expired' && (
                  <button style={{ marginLeft:'auto',height:32,padding:'0 14px',borderRadius:8,border:`1px solid #D93030`,background:t.dBg,color:'#A52020',fontSize:12,fontWeight:500,cursor:'pointer' }}>Cancel Booking</button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Renewal History (parent) */}
      {isParent && (
        <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, overflow:'hidden' }}>
          <div style={{ padding:'14px 20px', borderBottom:`1px solid ${t.border}`, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:32,height:32,borderRadius:9,background:t.brBg,display:'flex',alignItems:'center',justifyContent:'center' }}>
                <BellRing size={16} color={br}/>
              </div>
              <div>
                <div style={{ fontSize:14,fontWeight:600,color:t.tPri }}>Renewal History</div>
                <div style={{ fontSize:11,color:t.tMut,marginTop:1 }}>Last 6 months</div>
              </div>
            </div>
            <button style={{ fontSize:13,color:br,background:'none',border:'none',cursor:'pointer',fontWeight:500,display:'flex',alignItems:'center',gap:4 }}>
              <Download size={13}/> Download All
            </button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'90px 1fr 1fr 110px 80px 55px', padding:'0 16px', height:36, alignItems:'center', background:t.bgSec, borderBottom:`1px solid ${t.border}` }}>
            {['Month','Amount','Payment Method','Date Paid','Status','Receipt'].map(c=>(
              <div key={c} style={{ fontSize:11,fontWeight:700,color:t.tMut,textTransform:'uppercase',letterSpacing:'0.05em' }}>{c}</div>
            ))}
          </div>
          {RENEWAL_HISTORY.map((r,i)=>(
            <div key={i} style={{ display:'grid', gridTemplateColumns:'90px 1fr 1fr 110px 80px 55px', padding:'0 16px', height:46, alignItems:'center', borderBottom:i<RENEWAL_HISTORY.length-1?`1px solid ${t.border}`:'none', transition:'background 0.12s' }}
              onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background=t.bgSec}
              onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
              <span style={{ fontSize:13,color:t.tPri }}>{r.month}</span>
              <span style={{ fontSize:13,color:t.tPri }}>{r.amount}</span>
              <span style={{ fontSize:13,color:t.tSec }}>{r.method}</span>
              <span style={{ fontSize:13,color:t.tSec }}>{r.datePaid}</span>
              <StatusPill status={r.status} t={t}/>
              <button style={{ background:'none',border:'none',cursor:'pointer',padding:0 }}><Download size={14} color={br}/></button>
            </div>
          ))}
          <div style={{ padding:'14px 20px', borderTop:`1px solid ${t.border}`, display:'flex', justifyContent:'flex-end' }}>
            <span style={{ fontSize:14,fontWeight:600,color:t.tPri }}>Total paid this year: <span style={{ color:br }}>₹8,637.60</span></span>
          </div>
        </div>
      )}

      {/* Recent Alerts bottom — matches Driver HomeTab */}
      <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:14, overflow:'hidden' }}>
        <div style={{ padding:'14px 20px', display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:`1px solid ${t.border}` }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <BellRing size={15} color={br}/>
            <span style={{ fontSize:13,fontWeight:600,color:t.tPri }}>Recent Activity</span>
          </div>
          <button style={{ fontSize:13,color:br,background:'none',border:'none',cursor:'pointer',fontWeight:500,display:'flex',alignItems:'center',gap:4 }}>See all <ChevronRight size={13}/></button>
        </div>
        {[
          { msg:`Pass auto-renewed for April 2026 — ₹1,439.60 charged`,  src:'Payment System',  time:'2 hr ago'  },
          { msg:`Monthly pass for March 2026 expired on 31 Mar 2026`,     src:'System',          time:'4 days ago' },
        ].map((a,i)=>(
          <div key={i} style={{ display:'flex', gap:14, alignItems:'flex-start', padding:'14px 20px', borderBottom:i<1?`1px solid ${t.border}`:'none' }}>
            <div style={{ width:34,height:34,borderRadius:9,background:t.brBg,border:`1px solid ${t.brBd}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
              <BellRing size={15} color={br}/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13,color:t.tPri,lineHeight:1.45,marginBottom:3 }}>{a.msg}</div>
              <div style={{ fontSize:11,color:t.tMut }}>{a.src} · {a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}