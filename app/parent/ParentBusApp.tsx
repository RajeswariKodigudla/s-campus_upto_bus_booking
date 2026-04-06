import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Bus, IdCard, Navigation, History, GraduationCap,
  ChevronLeft, ChevronRight, ChevronDown, LogOut, AlertTriangle, Settings,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { drvTheme, DRIVER_ANIM } from '../driver/driverData';
import type { ParentTabKey, PassState } from '../student/busBData';
import { DriverTopBar }   from '../driver/DriverTopBar';
import { ParentRightPanel } from '../student/BusRightPanel';
import { MyPassTab }        from '../student/tabs/MyPassTab';
import { BookTripTab }      from '../student/tabs/BookTripTab';
import { TrackBusTab }      from '../student/tabs/TrackBusTab';
import { HistoryTab }       from '../student/tabs/HistoryTab';
import { CancelModal }      from '../student/modals/CancelModal';

const CHILDREN = [
  { name:'Priya Sharma', roll:'2022CS045', passStatus:'active'  },
  { name:'Arjun Sharma', roll:'2024ME011', passStatus:'noPass'  },
];

// ── Parent Sidebar ─────────────────────────────────────────────────────────────
function ParentSidebar({ tab, setTab, navigate, child, childIdx, setChildIdx }: {
  tab: ParentTabKey; setTab: (t: ParentTabKey) => void; navigate: (p: string) => void;
  child: typeof CHILDREN[0]; childIdx: number; setChildIdx: (i: number) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [tooltip, setTooltip] = useState<{ label: string; y: number } | null>(null);
  const [showChildDD, setShowChildDD] = useState(false);
  const W = collapsed ? 68 : 240;

  const NAV_TABS: { key: ParentTabKey; label: string; Icon: typeof Bus }[] = [
    { key:'wardPass',   label:"Child's Pass",   Icon:IdCard     },
    { key:'bookPriya',  label:'Book a Trip',    Icon:Bus        },
    { key:'trackPriya', label:'Track Bus',      Icon:Navigation },
    { key:'history',    label:'History',        Icon:History    },
  ];

  return (
    <>
      {collapsed && tooltip && (
        <div className="drv-ttip" style={{ position:'fixed', left:W+10, top:tooltip.y-16, background:'#1A1A1A', color:'#F0EDE8', padding:'8px 14px', borderRadius:9, fontSize:13, fontWeight:500, whiteSpace:'nowrap', zIndex:9999, pointerEvents:'none', boxShadow:'0 6px 20px rgba(0,0,0,0.4)', border:'1px solid rgba(255,255,255,0.12)' }}>
          {tooltip.label}
          <div style={{ position:'absolute', left:-6, top:'50%', transform:'translateY(-50%)', width:0, height:0, borderTop:'5px solid transparent', borderBottom:'5px solid transparent', borderRight:'6px solid #2A2826' }}/>
        </div>
      )}
      <div style={{ width:W, flexShrink:0, background:'#1A1A1A', display:'flex', flexDirection:'column', height:'100vh', overflow:'hidden', transition:'width 0.22s cubic-bezier(0.4,0,0.2,1)' }}>
        {/* Logo */}
        <div style={{ height:64, display:'flex', alignItems:'center', padding:collapsed?'0 16px':'0 16px 0 20px', borderBottom:'1px solid rgba(255,255,255,0.08)', flexShrink:0, justifyContent:collapsed?'center':'space-between', overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, overflow:'hidden', flexShrink:0 }}>
            <div style={{ width:28, height:28, borderRadius:8, background:'#F54E02', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <span style={{ fontSize:13, fontWeight:900, color:'#fff', fontFamily:"'DM Sans',sans-serif" }}>S</span>
            </div>
            {!collapsed && <span style={{ fontSize:17, fontWeight:700, color:'#FFFFFF', fontFamily:"'DM Sans',sans-serif", letterSpacing:'-0.02em', whiteSpace:'nowrap' }}>S-Campus</span>}
          </div>
          {!collapsed && (
            <button onClick={() => setCollapsed(true)} style={{ width:28, height:28, borderRadius:7, background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'rgba(255,255,255,0.5)', transition:'all 0.15s', flexShrink:0 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.14)'; (e.currentTarget as HTMLElement).style.color='#fff'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.5)'; }}>
              <ChevronLeft size={14}/>
            </button>
          )}
        </div>
        {collapsed && (
          <button onClick={() => { setCollapsed(false); setTooltip(null); }} style={{ margin:'10px auto 0', width:36, height:36, borderRadius:9, background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'rgba(255,255,255,0.5)', transition:'all 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.14)'; (e.currentTarget as HTMLElement).style.color='#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.5)'; }}>
            <ChevronRight size={15}/>
          </button>
        )}

        {/* Child selector pill */}
        {!collapsed && (
          <div style={{ margin:'10px 12px 0', position:'relative' }}>
            <button onClick={() => setShowChildDD(!showChildDD)} style={{ width:'100%', display:'flex', alignItems:'center', gap:8, padding:'8px 12px', borderRadius:10, background:'rgba(245,78,2,0.12)', border:'1px solid rgba(245,78,2,0.25)', cursor:'pointer' }}>
              <GraduationCap size={14} color="#F54E02"/>
              <span style={{ fontSize:12, fontWeight:500, color:'rgba(255,255,255,0.8)', flex:1, textAlign:'left', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                Viewing: {child.name}
              </span>
              <ChevronDown size={11} color="rgba(255,255,255,0.4)"/>
            </button>
            {showChildDD && (
              <div style={{ position:'absolute', top:'100%', left:0, right:0, marginTop:4, background:'#1A1A1A', border:'1px solid rgba(255,255,255,0.12)', borderRadius:10, overflow:'hidden', zIndex:200, boxShadow:'0 8px 24px rgba(0,0,0,0.4)' }}>
                {CHILDREN.map((c, i) => (
                  <div key={i} onClick={() => { setChildIdx(i); setShowChildDD(false); }} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', cursor:'pointer', borderBottom:i<CHILDREN.length-1?'1px solid rgba(255,255,255,0.08)':'none' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.06)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background='transparent'}>
                    <div style={{ width:28, height:28, borderRadius:'50%', background:'rgba(245,78,2,0.2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <span style={{ fontSize:11, fontWeight:700, color:'#F54E02' }}>{c.name.split(' ').map(n=>n[0]).join('')}</span>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13, fontWeight:500, color:'#F0EDE8' }}>{c.name}</div>
                      <div style={{ fontSize:11, color:'rgba(255,255,255,0.4)', fontFamily:"'JetBrains Mono',monospace" }}>{c.roll}</div>
                    </div>
                    {childIdx === i && <CheckCircle2 size={14} color="#F54E02"/>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Nav */}
        <div style={{ flex:1, overflowY:'auto', padding:`${collapsed?12:10}px ${collapsed?8:12}px`, scrollbarWidth:'none' as any, marginTop:collapsed?0:8 }}>
          <div style={{ marginBottom:collapsed?6:24 }}>
            {!collapsed && <div style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.3)', textTransform:'uppercase', letterSpacing:'0.09em', padding:'0 8px', marginBottom:4 }}>TRANSPORT</div>}
            {collapsed && <div style={{ height:4 }}/>}
            {NAV_TABS.map(({ key, label, Icon }) => {
              const active = tab === key;
              return (
                <button key={key} onClick={() => { setTooltip(null); setTab(key); }}
                  onMouseEnter={e => {
                    if (!active) { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.85)'; }
                    if (collapsed) { const rect = (e.currentTarget as HTMLElement).getBoundingClientRect(); setTooltip({ label, y: rect.top + rect.height / 2 }); }
                  }}
                  onMouseLeave={e => {
                    if (!active) { (e.currentTarget as HTMLElement).style.background='transparent'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.55)'; }
                    setTooltip(null);
                  }}
                  style={{ width:'100%', height:44, display:'flex', alignItems:'center', gap:collapsed?0:12, padding:'0 10px', justifyContent:collapsed?'center':'flex-start', borderRadius:10, border:'none', cursor:'pointer', marginBottom:2, background:active?'rgba(245,78,2,0.18)':'transparent', borderLeft:active&&!collapsed?'3px solid #F54E02':'3px solid transparent', color:active?'#FFFFFF':'rgba(255,255,255,0.55)', transition:'all 0.15s' }}>
                  <Icon style={{ width:20, height:20, flexShrink:0, color:active?'#F54E02':'inherit' }}/>
                  {!collapsed && <span style={{ fontSize:13.5, fontWeight:active?500:400, fontFamily:"'Inter',sans-serif", whiteSpace:'nowrap', overflow:'hidden' }}>{label}</span>}
                </button>
              );
            })}
          </div>
          <div>
            {!collapsed && <div style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.3)', textTransform:'uppercase', letterSpacing:'0.09em', padding:'0 8px', marginBottom:4 }}>ACCOUNT</div>}
            {[{ label:'Settings', Icon:Settings, action:()=>{} }].map(({ label, Icon, action }) => (
              <button key={label} onClick={action}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.85)'; if(collapsed){const rect=(e.currentTarget as HTMLElement).getBoundingClientRect(); setTooltip({label,y:rect.top+rect.height/2});} }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='transparent'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.55)'; setTooltip(null); }}
                style={{ width:'100%', height:44, display:'flex', alignItems:'center', gap:collapsed?0:12, padding:'0 10px', justifyContent:collapsed?'center':'flex-start', borderRadius:10, border:'none', cursor:'pointer', marginBottom:2, background:'transparent', borderLeft:'3px solid transparent', color:'rgba(255,255,255,0.55)', transition:'all 0.15s' }}>
                <Icon style={{ width:20, height:20, flexShrink:0 }}/>
                {!collapsed && <span style={{ fontSize:13.5, fontFamily:"'Inter',sans-serif" }}>{label}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* User + Log Out */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', padding:collapsed?'10px 8px':'10px 12px', display:'flex', alignItems:'center', gap:8, justifyContent:collapsed?'center':'flex-start', flexShrink:0 }}>
          {collapsed ? (
            <button onClick={() => navigate('/')}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='rgba(217,48,48,0.2)'; (e.currentTarget as HTMLElement).style.color='#FF6B6B'; const rect=(e.currentTarget as HTMLElement).getBoundingClientRect(); setTooltip({label:'Log Out',y:rect.top+rect.height/2}); }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.45)'; setTooltip(null); }}
              style={{ width:36, height:36, borderRadius:9, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'rgba(255,255,255,0.45)', transition:'all 0.15s', flexShrink:0 }}>
              <LogOut size={16}/>
            </button>
          ) : (
            <>
              <div style={{ width:34, height:34, borderRadius:'50%', background:'#F54E02', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, color:'#fff', flexShrink:0, border:'2px solid rgba(245,78,2,0.4)' }}>RS</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:500, color:'#FFFFFF', fontFamily:"'Inter',sans-serif", whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>Rajesh Sharma</div>
                <div style={{ fontSize:10, fontWeight:600, color:'#F54E02', background:'rgba(245,78,2,0.2)', borderRadius:4, padding:'1px 6px', display:'inline-block', marginTop:2 }}>Parent</div>
              </div>
              <button onClick={() => navigate('/')}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='rgba(217,48,48,0.2)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(217,48,48,0.4)'; (e.currentTarget as HTMLElement).style.color='#FF6B6B'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.45)'; }}
                title="Log Out"
                style={{ width:32, height:32, borderRadius:8, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'rgba(255,255,255,0.45)', transition:'all 0.15s', flexShrink:0 }}>
                <LogOut size={15}/>
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export function ParentBusApp() {
  const { isDark, toggleTheme } = useApp();
  const router = useRouter();
  const t = drvTheme(isDark);

  const [tab, setTab]               = useState<ParentTabKey>('wardPass');
  const [childIdx, setChildIdx]     = useState(0);
  const [showCancel, setShowCancel] = useState(false);
  const [unreadCount] = useState(4);

  const child = CHILDREN[childIdx];
  // Derive passState from selected child — Arjun has no pass, Priya has active pass
  const passState: PassState = child.passStatus === 'active' ? 'active' : 'noPass';

  const TABS: { key: ParentTabKey; label: string; Icon: typeof Bus }[] = [
    { key:'wardPass',   label:"Child's Pass",  Icon:IdCard     },
    { key:'bookPriya',  label:'Book a Trip',   Icon:Bus        },
    { key:'trackPriya', label:'Track Bus',     Icon:Navigation },
    { key:'history',    label:'History',       Icon:History    },
  ];

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden', background:t.bgApp, fontFamily:"'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      <ParentSidebar tab={tab} setTab={setTab} navigate={(path) => router.push(path)} child={child} childIdx={childIdx} setChildIdx={setChildIdx}/>

      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>
        <DriverTopBar t={t} isDark={isDark} toggleTheme={toggleTheme} unreadCount={unreadCount} setView={() => {}} initials="RS" title="Parent Portal" breadcrumb="Parent › Transport" />

        {/* Tab nav */}
        <div style={{ background:isDark?'#141210':t.bgCard, padding:'8px 12px', display:'flex', gap:2, flexShrink:0, borderBottom:isDark?'none':`1px solid ${t.border}` }}>
          {TABS.map(tb => {
            const active = tab === tb.key;
            return (
              <button key={tb.key} onClick={() => setTab(tb.key)} style={{ flex:1, height:44, padding:'0 12px', border:'none', borderRadius:10, background:active?'#F54E02':'transparent', color:active?'#FFFFFF':isDark?'rgba(255,255,255,0.45)':t.tSec, fontSize:14, fontWeight:active?700:400, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:9, transition:'all 0.18s', letterSpacing:active?'-0.01em':0, boxShadow:active?'0 2px 12px rgba(245,78,2,0.4)':'none' }}
                onMouseEnter={e => { if(!active){ (e.currentTarget as HTMLElement).style.color=isDark?'rgba(255,255,255,0.75)':t.tPri; (e.currentTarget as HTMLElement).style.background=isDark?'transparent':t.bgSec; } }}
                onMouseLeave={e => { if(!active){ (e.currentTarget as HTMLElement).style.color=isDark?'rgba(255,255,255,0.45)':t.tSec; (e.currentTarget as HTMLElement).style.background='transparent'; } }}>
                <tb.Icon style={{ width:16, height:16, strokeWidth:active?2.2:1.8 } as any}/>
                {tb.label}
              </button>
            );
          })}
        </div>

        <div style={{ flex:1, display:'flex', overflow:'hidden' }}>
          <div style={{ flex:1, overflowY:'auto', padding:'24px', scrollbarWidth:'thin' as any }}>
            {tab==='wardPass'   && <MyPassTab   t={t} passState={passState} onBook={()=>setTab('bookPriya')} onTrack={()=>setTab('trackPriya')} onCancel={()=>setShowCancel(true)} isParent/>}
            {tab==='bookPriya'  && <BookTripTab t={t} isParent childName={child.name} onConfirm={()=>{}}/>}
            {tab==='trackPriya' && <TrackBusTab t={t} isParent/>}
            {tab==='history'    && <HistoryTab  t={t} isParent/>}
          </div>
          <ParentRightPanel t={t} onBook={()=>setTab('bookPriya')} onTrack={()=>setTab('trackPriya')}/>
        </div>
      </div>

      {showCancel && <CancelModal t={t} onClose={() => setShowCancel(false)}/>}
    </div>
  );
}