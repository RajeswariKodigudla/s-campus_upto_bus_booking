import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LayoutGrid, MapPin, Users, UserCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { drvTheme, DRIVER_ANIM, PASSENGERS, NOTIFICATIONS } from './driverData';
import type { TabKey, View, Duty, TripSel, PaxF, Urgency, NotifF, Passenger } from './driverData';
import { DriverSidebar }       from './DriverSidebar';
import { DriverTopBar }        from './DriverTopBar';
import { DriverRightPanel }    from './DriverRightPanel';
import { HomeTab }             from './tabs/HomeTab';
import { RouteTab }            from './tabs/RouteTab';
import { PassengersTab }       from './tabs/PassengersTab';
import { ProfileTab }          from './tabs/ProfileTab';
import { StartTripView }       from './views/StartTripView';
import { EndTripView }         from './views/EndTripView';
import { TripCompleteView }    from './views/TripCompleteView';
import { ReportIssueView }     from './views/ReportIssueView';
import { NotificationsView }   from './views/NotificationsView';
import { ScheduleView }        from './views/ScheduleView';
import { QRModal }             from './modals/QRModal';
import { StudentSheet }        from './modals/StudentSheet';

export function DriverApp() {
  const { isDark, toggleTheme } = useApp();
  const router = useRouter();
  const t = drvTheme(isDark);

  // ── Navigation
  const [view,    setView]    = useState<View>('main');
  const [tab,     setTab]     = useState<TabKey>('home');

  // ── Duty & Trip
  const [duty,        setDuty]        = useState<Duty>('on');
  const [tripTab,     setTripTab]     = useState<TripSel>('morning');
  const [tripActive,  setTripActive]  = useState(true);
  const [currentStopId, setCurrentStopId] = useState(7);

  // ── Start Trip
  const [checked, setChecked] = useState<boolean[]>(Array(7).fill(false));
  const [odo,     setOdo]     = useState('48250');

  // ── End Trip
  const [endOdo,       setEndOdo]       = useState('');
  const [hasIncident,  setHasIncident]  = useState(false);
  const [remarks,      setRemarks]      = useState('');

  // ── Report Issue
  const [issueType,        setIssueType]        = useState('');
  const [issueDesc,        setIssueDesc]        = useState('');
  const [urgency,          setUrgency]          = useState<Urgency>('medium');
  const [photos,           setPhotos]           = useState<(string|null)[]>([null,null,null,null]);
  const [showEmerWarning,  setShowEmerWarning]  = useState(false);

  // ── Passengers
  const [passengers,   setPassengers]   = useState<Passenger[]>([...PASSENGERS]);
  const [paxFilter,    setPaxFilter]    = useState<PaxF>('all');
  const [tripFilter,   setTripFilter]   = useState('Morning');
  const [stopFilter,   setStopFilter]   = useState('All');
  const [searchQuery,  setSearchQuery]  = useState('');
  const [selectedPax,  setSelectedPax]  = useState<Passenger | null>(null);
  const [selectMode,   setSelectMode]   = useState(false);
  const [selectedIds,  setSelectedIds]  = useState<string[]>([]);

  // ── Notifications
  const [notifications, setNotifications] = useState([...NOTIFICATIONS]);
  const [notifFilter,   setNotifFilter]   = useState<NotifF>('all');

  // ── Schedule
  const [schedDay, setSchedDay] = useState(3);

  // ── QR
  const [qrState, setQrState] = useState<'scan'|'success'|'failed'|null>(null);

  // ── Profile settings
  const [soundAlerts, setSoundAlerts] = useState(true);

  // ── Computed
  const unreadCount = notifications.filter(n => !n.read).length;

  // ── Helpers
  const markRead = (id: number) =>
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = () =>
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const clearAll = () =>
    setNotifications([]);
  const updatePaxStatus = (roll: string, status: 'boarded'|'waiting'|'absent') =>
    setPassengers(prev => prev.map(p => p.roll === roll ? { ...p, status, time: status === 'boarded' ? '07:22 AM' : '' } : p));
  const bulkUpdate = (ids: string[], status: 'boarded'|'absent') => {
    setPassengers(prev => prev.map(p => ids.includes(p.roll) ? { ...p, status, time: status === 'boarded' ? '07:22 AM' : '' } : p));
    setSelectedIds([]);
    setSelectMode(false);
  };

  const goMain = () => setView('main');

  // ── Full-screen views ─────────────────────────────────────────────────────
  if (view === 'startTrip') return (
    <StartTripView t={t} checked={checked} setChecked={setChecked} odo={odo} setOdo={setOdo}
      tripTab={tripTab}
      onBack={goMain} onComplete={() => { setTripActive(true); setChecked(Array(7).fill(false)); goMain(); }} />
  );
  if (view === 'endTrip') return (
    <EndTripView t={t} endOdo={endOdo} setEndOdo={setEndOdo} hasIncident={hasIncident}
      setHasIncident={setHasIncident} remarks={remarks} setRemarks={setRemarks}
      onBack={goMain} onComplete={() => { setTripActive(false); setView('tripComplete'); }} />
  );
  if (view === 'tripComplete') return (
    <TripCompleteView t={t} onBack={() => { goMain(); setTab('home'); }} />
  );
  if (view === 'reportIssue') return (
    <ReportIssueView t={t} issueType={issueType} setIssueType={setIssueType}
      issueDesc={issueDesc} setIssueDesc={setIssueDesc} urgency={urgency} setUrgency={setUrgency}
      photos={photos} setPhotos={setPhotos} showEmerWarning={showEmerWarning}
      setShowEmerWarning={setShowEmerWarning} onBack={goMain} onSubmit={goMain} />
  );
  if (view === 'notifications') return (
    <NotificationsView t={t} notifications={notifications} filter={notifFilter}
      setFilter={setNotifFilter} markRead={markRead} markAllRead={markAllRead}
      clearAll={clearAll} onBack={goMain} />
  );
  if (view === 'schedule') return (
    <ScheduleView t={t} schedDay={schedDay} setSchedDay={setSchedDay} onBack={goMain} />
  );

  // ── Main 3-column layout ──────────────────────────────────────────────────
  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden', background: t.bgApp, fontFamily:"'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      <DriverSidebar t={t} tab={tab} setTab={setTab} setView={setView} navigate={(path) => router.push(path)} />

      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>
        <DriverTopBar t={t} toggleTheme={toggleTheme} unreadCount={unreadCount} setView={setView} isDark={isDark} />

        {/* Tab nav strip */}
        <div style={{
          background: isDark ? '#141210' : t.bgCard,
          padding: '8px 12px',
          display: 'flex',
          gap: 2,
          flexShrink: 0,
          borderBottom: isDark ? 'none' : `1px solid ${t.border}`,
        }}>
          {([
            { key:'home',       label:"Today's Duty", Icon: LayoutGrid  },
            { key:'route',      label:'My Route',      Icon: MapPin      },
            { key:'passengers', label:'Passengers',    Icon: Users       },
            { key:'profile',    label:'My Profile',    Icon: UserCircle  },
          ] as { key: TabKey; label: string; Icon: typeof LayoutGrid }[]).map(tb => {
            const active = tab === tb.key;
            return (
              <button key={tb.key} onClick={() => setTab(tb.key)} style={{
                flex:1, height:44, padding:'0 12px', border:'none', borderRadius:10,
                background: active
                  ? '#F54E02'
                  : isDark ? 'transparent' : 'transparent',
                color: active
                  ? '#FFFFFF'
                  : isDark ? 'rgba(255,255,255,0.45)' : t.tSec,
                fontSize:14, fontWeight: active ? 700 : 400,
                cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:9,
                transition:'all 0.18s', letterSpacing: active ? '-0.01em' : 0,
                boxShadow: active ? '0 2px 12px rgba(245,78,2,0.4)' : 'none',
              }}
                onMouseEnter={e => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.color = isDark ? 'rgba(255,255,255,0.75)' : t.tPri;
                    (e.currentTarget as HTMLElement).style.background = isDark ? 'transparent' : t.bgSec;
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.color = isDark ? 'rgba(255,255,255,0.45)' : t.tSec;
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }
                }}
              >
                <tb.Icon style={{ width:16, height:16, strokeWidth: active ? 2.2 : 1.8 } as any} />
                {tb.label}
              </button>
            );
          })}
        </div>

        <div style={{ flex:1, display:'flex', overflow:'hidden' }}>
          {/* Main scrollable content */}
          <div style={{ flex:1, overflowY:'auto', padding:'24px', scrollbarWidth:'thin' as any }}>
            {tab==='home' && (
              <HomeTab t={t} duty={duty} setDuty={setDuty} tripActive={tripActive}
                setTripActive={setTripActive} setView={setView} setTab={setTab} />
            )}
            {tab==='route' && (
              <RouteTab t={t} tripTab={tripTab} setTripTab={setTripTab}
                currentStopId={currentStopId} setCurrentStopId={setCurrentStopId}
                tripActive={tripActive} setView={setView} setQrState={setQrState} />
            )}
            {tab==='passengers' && (
              <PassengersTab t={t} passengers={passengers} paxFilter={paxFilter}
                setPaxFilter={setPaxFilter} tripFilter={tripFilter} setTripFilter={setTripFilter}
                stopFilter={stopFilter} setStopFilter={setStopFilter}
                searchQuery={searchQuery} setSearchQuery={setSearchQuery}
                setSelectedPax={setSelectedPax} selectMode={selectMode} setSelectMode={setSelectMode}
                selectedIds={selectedIds} setSelectedIds={setSelectedIds}
                bulkUpdate={bulkUpdate} setQrState={setQrState} />
            )}
            {tab==='profile' && (
              <ProfileTab t={t} isDark={isDark} toggleTheme={toggleTheme}
                soundAlerts={soundAlerts} setSoundAlerts={setSoundAlerts}
                setView={setView} navigate={(path) => router.push(path)} />
            )}
          </div>

          <DriverRightPanel t={t} tripActive={tripActive} setView={setView}
            setTripActive={setTripActive} notifications={notifications} />
        </div>
      </div>

      {/* Overlay modals */}
      {qrState && (
        <QRModal state={qrState} setState={setQrState} t={t}
          onBoarded={(roll) => { updatePaxStatus(roll, 'boarded'); }} />
      )}
      {selectedPax && (
        <StudentSheet t={t} student={selectedPax} onClose={() => setSelectedPax(null)}
          onUpdate={(roll, status) => { updatePaxStatus(roll, status); setSelectedPax(null); }} />
      )}
    </div>
  );
}