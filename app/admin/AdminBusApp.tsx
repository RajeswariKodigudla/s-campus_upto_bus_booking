import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard, ClipboardList, IdCard, MapPin, Truck,
  Car, IndianRupee, BarChart2, AlertTriangle,
  Bus, ChevronLeft, ChevronRight, LogOut, Bell, Moon, Sun, Activity,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { drvTheme, DRIVER_ANIM } from '../driver/driverData';
import type { AdminSection, BookingRequest } from './adminBusData';
import { BOOKING_REQUESTS } from './adminBusData';
import { AdminBusRightPanel }  from './AdminBusRightPanel';
import { BroadcastModal }      from './modals/BroadcastModal';
import { EmergencyModal }      from './modals/EmergencyModal';
import { ApproveModal }        from './modals/ApproveModal';
import { RejectModal }         from './modals/RejectModal';
import { AddRouteModal }       from './modals/AddRouteModal';
import { AddBusModal }         from './modals/AddBusModal';
import { AddDriverModal }      from './modals/AddDriverModal';
import { OverviewSection }     from './sections/OverviewSection';
import { BookingsSection }     from './sections/BookingsSection';
import { PassesSection }       from './sections/PassesSection';
import { RoutesSection }       from './sections/RoutesSection';
import { FleetSection }        from './sections/FleetSection';
import { DriversSection }      from './sections/DriversSection';
import { PricingSection }      from './sections/PricingSection';
import { ReportsSection }      from './sections/ReportsSection';
import { ComplaintsSection }   from './sections/ComplaintsSection';
import { ActivitySection }     from './sections/ActivitySection';

// ── Sidebar nav items ─────────────────────────────────────────────────────────
const NAV_ITEMS: { key: AdminSection; label: string; Icon: typeof LayoutDashboard; badge?: string }[] = [
  { key: 'overview',   label: 'Overview',         Icon: LayoutDashboard },
  { key: 'bookings',   label: 'Booking Requests', Icon: ClipboardList,  badge: '23'  },
  { key: 'passes',     label: 'Pass Management',  Icon: IdCard          },
  { key: 'routes',     label: 'Routes',           Icon: MapPin          },
  { key: 'fleet',      label: 'Vehicles',         Icon: Truck           },
  { key: 'drivers',    label: 'Drivers',          Icon: Car             },
  { key: 'pricing',    label: 'Pricing',          Icon: IndianRupee     },
  { key: 'reports',    label: 'Reports',          Icon: BarChart2       },
  { key: 'complaints', label: 'Complaints',       Icon: AlertTriangle,  badge: '14' },
  { key: 'activity',   label: 'Activity Log',     Icon: Activity        },
];

const TITLES: Record<AdminSection, string> = {
  overview:   'Bus & Transport',
  bookings:   'Booking Requests',
  passes:     'Pass Management',
  routes:     'Routes',
  fleet:      'Vehicle Management',
  drivers:    'Drivers',
  pricing:    'Pricing',
  reports:    'Reports & Analytics',
  complaints: 'Complaints',
  activity:   'Activity Log',
};

const BREADCRUMBS: Record<AdminSection, string> = {
  overview:   'Admin › Transport',
  bookings:   'Admin › Transport › Bookings',
  passes:     'Admin › Transport › Passes',
  routes:     'Admin › Transport › Routes',
  fleet:      'Admin › Transport › Vehicles',
  drivers:    'Admin › Transport › Drivers',
  pricing:    'Admin › Transport › Pricing',
  reports:    'Admin › Transport › Reports',
  complaints: 'Admin › Transport › Complaints',
  activity:   'Admin › Transport › Activity',
};

// ── Admin Sidebar ─────────────────────────────────────────────────────────────
function AdminSidebar({
  section, setSection, navigate,
}: {
  section: AdminSection;
  setSection: (s: AdminSection) => void;
  navigate: (p: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [tooltip, setTooltip] = useState<{ label: string; y: number } | null>(null);
  const W = collapsed ? 68 : 240;

  return (
    <>
      {/* Tooltip when collapsed */}
      {collapsed && tooltip && (
        <div className="drv-ttip" style={{
          position: 'fixed', left: W + 10, top: tooltip.y - 16,
          background: '#1A1A1A', color: '#F0EDE8',
          padding: '8px 14px', borderRadius: 9, fontSize: 13, fontWeight: 500,
          whiteSpace: 'nowrap', zIndex: 9999, pointerEvents: 'none',
          boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.12)',
          letterSpacing: '-0.01em',
        }}>
          {tooltip.label}
          <div style={{ position: 'absolute', left: -6, top: '50%', transform: 'translateY(-50%)', width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderRight: '6px solid #2A2826' }} />
        </div>
      )}

      <div style={{
        width: W, flexShrink: 0, background: '#1A1A1A',
        display: 'flex', flexDirection: 'column', height: '100vh',
        overflow: 'hidden', transition: 'width 0.22s cubic-bezier(0.4,0,0.2,1)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}>
        {/* Logo — same height as topbar (64px) to align perfectly */}
        <div style={{
          height: 64, display: 'flex', alignItems: 'center',
          padding: collapsed ? '0 16px' : '0 16px 0 20px',
          borderBottom: '1px solid rgba(255,255,255,0.08)', flexShrink: 0,
          justifyContent: collapsed ? 'center' : 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexShrink: 0 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontSize: 13, fontWeight: 900, color: '#fff', fontFamily: "'DM Sans',sans-serif" }}>S</span>
            </div>
            {!collapsed && <span style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF', fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>S-Campus</span>}
          </div>
          {!collapsed && (
            <button onClick={() => setCollapsed(true)}
              style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', flexShrink: 0, transition: 'all 0.15s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.14)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
            >
              <ChevronLeft size={14} />
            </button>
          )}
        </div>

        {collapsed && (
          <button onClick={() => { setCollapsed(false); setTooltip(null); }}
            style={{ margin: '10px auto 0', width: 36, height: 36, borderRadius: 9, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', transition: 'all 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.14)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
          >
            <ChevronRight size={15} />
          </button>
        )}

        {/* Nav */}
        <div style={{ flex: 1, overflowY: 'auto', padding: `${collapsed ? 12 : 16}px ${collapsed ? 8 : 12}px`, scrollbarWidth: 'none' as any }}>
          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px', height: 32, marginBottom: 4 }}>
              <Bus size={13} color="rgba(255,255,255,0.3)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.09em' }}>Transport</span>
            </div>
          )}

          {NAV_ITEMS.map(({ key, label, Icon, badge }) => {
            const active = section === key;
            return (
              <button key={key}
                onClick={() => { setTooltip(null); setSection(key); }}
                onMouseEnter={e => {
                  if (!active) { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.85)'; }
                  if (collapsed) { const rect = (e.currentTarget as HTMLElement).getBoundingClientRect(); setTooltip({ label, y: rect.top + rect.height / 2 }); }
                }}
                onMouseLeave={e => {
                  if (!active) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.55)'; }
                  setTooltip(null);
                }}
                style={{
                  width: '100%', height: 44, display: 'flex', alignItems: 'center',
                  gap: collapsed ? 0 : 12, padding: '0 10px',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 2,
                  background: active ? 'rgba(245,78,2,0.18)' : 'transparent',
                  borderLeft: active && !collapsed ? '3px solid #F54E02' : '3px solid transparent',
                  color: active ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                  transition: 'all 0.15s',
                }}>
                <Icon style={{ width: 18, height: 18, flexShrink: 0, color: active ? '#F54E02' : 'inherit' }} />
                {!collapsed && (
                  <>
                    <span style={{ fontSize: 13, fontWeight: active ? 500 : 400, fontFamily: "'Inter',sans-serif", whiteSpace: 'nowrap', flex: 1, textAlign: 'left' }}>{label}</span>
                    {badge && (
                      <span style={{ fontSize: 10, fontWeight: 700, background: key === 'complaints' ? '#D93030' : '#F54E02', color: '#fff', borderRadius: 999, padding: '1px 7px', minWidth: 18, textAlign: 'center' }}>{badge}</span>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom user section */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: collapsed ? '14px 8px' : '12px 14px', flexShrink: 0 }}>
          {!collapsed ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0, border: '2px solid rgba(245,78,2,0.4)' }}>CA</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>College Admin</div>
                <div style={{ display: 'inline-block', fontSize: 10, fontWeight: 600, color: '#F54E02', background: 'rgba(245,78,2,0.2)', borderRadius: 999, padding: '1px 7px', marginTop: 2 }}>Admin</div>
              </div>
              <button onClick={() => navigate('/')}
                style={{ width: 28, height: 28, borderRadius: 7, background: 'none', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', transition: 'all 0.15s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#F54E02'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'}>
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff' }}>CA</div>
              <button onClick={() => navigate('/')}
                style={{ width: 28, height: 28, borderRadius: 7, background: 'none', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', transition: 'all 0.15s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#F54E02'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'}>
                <LogOut size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export function AdminBusApp() {
  const { isDark, toggleTheme } = useApp();
  const router = useRouter();
  const t = drvTheme(isDark);

  const [section,        setSection]        = useState<AdminSection>('overview');
  const [showBroadcast,  setShowBroadcast]  = useState(false);
  const [showEmergency,  setShowEmergency]  = useState(false);
  const [showAddRoute,   setShowAddRoute]   = useState(false);
  const [showAddBus,     setShowAddBus]     = useState(false);
  const [showAddDriver,  setShowAddDriver]  = useState(false);
  const [approveBooking, setApproveBooking] = useState<BookingRequest | null>(null);
  const [rejectBooking,  setRejectBooking]  = useState<BookingRequest | null>(null);
  const [bookings,       setBookings]       = useState<BookingRequest[]>([...BOOKING_REQUESTS]);

  const handleApprove = (id: string) => setBookings(bs => bs.map(b => b.id === id ? { ...b, status: 'approved' as const } : b));
  const handleReject  = (id: string) => setBookings(bs => bs.map(b => b.id === id ? { ...b, status: 'rejected' as const } : b));

  // ── Main 3-column layout (matches Driver exactly) ─────────────────────────
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: t.bgApp, fontFamily: "'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      {/* Permanently dark sidebar */}
      <AdminSidebar section={section} setSection={setSection} navigate={(path) => router.push(path)} />

      {/* Right of sidebar: topbar + content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        {/* ── TopBar — matches DriverTopBar exactly (64px) ── */}
        <div style={{
          height: 64, flexShrink: 0, background: t.bgCard,
          borderBottom: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center', padding: '0 24px',
          justifyContent: 'space-between',
        }}>
          {/* Left: breadcrumb + title */}
          <div>
            <div style={{ fontSize: 12, color: t.tMut, marginBottom: 2 }}>{BREADCRUMBS[section]}</div>
            <div style={{ fontSize: 20, fontWeight: 500, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.01em' }}>{TITLES[section]}</div>
          </div>
          {/* Right: bell + theme + avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              style={{ position: 'relative', width: 40, height: 40, borderRadius: 10, background: t.bgSec, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}>
              <Bell size={19} />
              <div style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: '50%', background: '#F54E02', border: `2px solid ${t.bgCard}` }} />
            </button>
            <button onClick={toggleTheme}
              style={{ width: 40, height: 40, borderRadius: 10, background: t.bgSec, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}>
              {isDark ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', border: '2px solid rgba(245,78,2,0.4)', cursor: 'pointer' }}>CA</div>
          </div>
        </div>

        {/* ── Content row: scrollable main + right panel ── */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Main scrollable content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px', scrollbarWidth: 'thin' as any, minWidth: 0 }}>
            {section === 'overview'   && <OverviewSection   t={t} onBroadcast={() => setShowBroadcast(true)} onNavigate={setSection} onAddRoute={() => setShowAddRoute(true)} />}
            {section === 'bookings'   && <BookingsSection   t={t} bookings={bookings} onApprove={setApproveBooking} onReject={setRejectBooking} />}
            {section === 'passes'     && <PassesSection     t={t} />}
            {section === 'routes'     && <RoutesSection     t={t} />}
            {section === 'fleet'      && <FleetSection      t={t} />}
            {section === 'drivers'    && <DriversSection    t={t} />}
            {section === 'pricing'    && <PricingSection    t={t} />}
            {section === 'reports'    && <ReportsSection    t={t} />}
            {section === 'complaints' && <ComplaintsSection t={t} />}
            {section === 'activity'   && <ActivitySection   t={t} />}
          </div>

          {/* Right panel — 460px, matches Driver exactly */}
          <AdminBusRightPanel
            t={t}
            onBroadcast={() => setShowBroadcast(true)}
            onEmergency={() => setShowEmergency(true)}
            onNavigate={(nextSection) => setSection(nextSection as AdminSection)}
          />
        </div>
      </div>

      {/* Modals */}
      {showBroadcast  && <BroadcastModal  t={t} onClose={() => setShowBroadcast(false)} />}
      {showEmergency  && <EmergencyModal  t={t} onClose={() => setShowEmergency(false)} />}
      {showAddRoute   && <AddRouteModal   t={t} onClose={() => setShowAddRoute(false)}  />}
      {showAddBus     && <AddBusModal     t={t} onClose={() => setShowAddBus(false)}    />}
      {showAddDriver  && <AddDriverModal  t={t} onClose={() => setShowAddDriver(false)} />}
      {approveBooking && <ApproveModal    t={t} booking={approveBooking} onConfirm={handleApprove} onClose={() => setApproveBooking(null)} />}
      {rejectBooking  && <RejectModal     t={t} booking={rejectBooking}  onConfirm={handleReject}  onClose={() => setRejectBooking(null)}  />}
    </div>
  );
}