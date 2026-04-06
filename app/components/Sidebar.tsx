import type { ComponentType } from 'react';
import {
  LayoutGrid, MapPin, Bus, Fuel, IndianRupee, BarChart2,
  Bell, Settings, Navigation, Users, Library, Building2,
  LogOut, GraduationCap, AlertCircle, TrendingUp, Moon,
  ChevronLeft, ChevronRight, Ticket, Clock, UserCheck,
  Banknote, Receipt, ClipboardList, BookOpen, Home,
  Briefcase, ShieldCheck, QrCode, History, RotateCcw,
  FileText, CalendarDays, Wrench, CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NavGroup } from '../data/roleData';

const ICON_MAP: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  LayoutGrid, MapPin, Bus, Fuel, IndianRupee, BarChart2,
  Bell, Settings, Navigation, Users, Library, Building2,
  LogOut, GraduationCap, AlertCircle, TrendingUp, Moon,
  Ticket, Clock, UserCheck, Banknote, Receipt, ClipboardList,
  BookOpen, Home, Briefcase, ShieldCheck, QrCode, History,
  RotateCcw, FileText, CalendarDays, Wrench, CheckCircle2,
  // aliases
  Timer: Clock,
  Car: UserCheck,
  CreditCard: Ticket,
  BarChart3: BarChart2,
  CheckSquare2: CheckCircle2,
  AlertTriangle: AlertCircle,
  RefreshCw: RotateCcw,
};

function NavIcon({ name, size = 18 }: { name: string; size?: number }) {
  const Icon = ICON_MAP[name] || LayoutGrid;
  return <Icon size={size} />;
}

interface SidebarProps {
  navGroups: NavGroup[];
}

export function Sidebar({ navGroups }: SidebarProps) {
  const { isDark, currentRole, logout, sidebarCollapsed, toggleSidebar } = useApp();

  const sidebarBg = '#0F0E0D';

  const roleInitials: Record<string, { initials: string; color: string }> = {
    'Super Admin': { initials: 'VS', color: '#7C3AED' },
    'College Admin': { initials: 'PN', color: '#0891B2' },
    'HOD': { initials: 'MK', color: '#059669' },
    'Faculty & Staff': { initials: 'AR', color: '#D97706' },
    'Exam Cell': { initials: 'KS', color: '#DC2626' },
    'Finance': { initials: 'RI', color: '#1D4ED8' },
    'Placement Cell': { initials: 'SV', color: '#7C3AED' },
    'Librarian': { initials: 'PL', color: '#0F766E' },
    'Warden': { initials: 'LD', color: '#B45309' },
    'Driver': { initials: 'RK', color: '#F54E02' },
    'Student': { initials: 'AM', color: '#0891B2' },
    'Parent': { initials: 'SM', color: '#059669' },
  };

  const userInfo = currentRole ? roleInitials[currentRole] : { initials: '??', color: '#6B6560' };

  return (
    <div
      className="flex flex-col h-full transition-all duration-200 relative"
      style={{
        width: sidebarCollapsed ? 72 : 256,
        background: sidebarBg,
        borderRight: '1px solid rgba(255,255,255,0.06)',
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-16" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F54E02', flexShrink: 0 }} />
            <span style={{ color: '#FFFFFF', fontSize: 17, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.02em' }}>
              S-Campus
            </span>
          </div>
        )}
        {sidebarCollapsed && (
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F54E02', margin: '0 auto' }} />
        )}
        <button
          onClick={toggleSidebar}
          className="flex items-center justify-center rounded-lg transition-all duration-150"
          style={{
            width: 28, height: 28,
            color: 'rgba(255,255,255,0.4)',
            background: 'rgba(255,255,255,0.05)',
            border: 'none', cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-4 px-3" style={{ scrollbarWidth: 'none' }}>
        {navGroups.map((group) => (
          <div key={group.group} className="mb-5">
            {!sidebarCollapsed && (
              <div style={{
                fontSize: 11,          /* ↑ was 10 */
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.42)',  /* ↑ was 0.28 */
                textTransform: 'uppercase',
                padding: '0 8px 7px',
                fontFamily: "'Inter', sans-serif",
              }}>
                {group.group}
              </div>
            )}
            {group.items.map((item) => (
              <button
                key={item.label}
                className="flex items-center w-full transition-all duration-150 mb-0.5"
                style={{
                  gap: 10, padding: sidebarCollapsed ? '10px 0' : '10px 12px',
                  borderRadius: 10, height: 44,  /* ↑ was 42 */
                  background: item.active ? 'rgba(245,78,2,0.18)' : 'transparent',
                  color: item.active ? '#FFFFFF' : 'rgba(255,255,255,0.65)',  /* ↑ was 0.52 */
                  border: 'none', cursor: 'pointer',
                  justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                  borderLeft: item.active ? '3px solid #F54E02' : '3px solid transparent',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,        /* ↑ was 13.5 */
                  fontWeight: item.active ? 500 : 400,
                }}
                onMouseEnter={e => {
                  if (!item.active) {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.9)';  /* ↑ was 0.85 */
                  }
                }}
                onMouseLeave={e => {
                  if (!item.active) {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.65)';  /* ↑ was 0.52 */
                  }
                }}
              >
                <span style={{ color: item.active ? '#F54E02' : 'inherit', flexShrink: 0, display: 'flex' }}>
                  <NavIcon name={item.icon} size={18} />
                </span>
                {!sidebarCollapsed && <span style={{ whiteSpace: 'nowrap' }}>{item.label}</span>}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* User Profile */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '12px' }}>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center rounded-full flex-shrink-0"
            style={{
              width: 36, height: 36,
              background: userInfo.color,
              fontSize: 13, fontWeight: 600, color: '#fff',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {userInfo.initials}
          </div>
          {!sidebarCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 13, fontWeight: 500, color: '#FFFFFF', fontFamily: "'Inter', sans-serif" }}>
                  {currentRole === 'Driver' ? 'Rajesh Kumar' :
                   currentRole === 'Student' ? 'Arjun Mehta' :
                   currentRole === 'Parent' ? 'Suresh Mehta' :
                   currentRole === 'HOD' ? 'Dr. Meena Krishnan' :
                   currentRole === 'Faculty & Staff' ? 'Anil Rajan' :
                   currentRole === 'Exam Cell' ? 'Kavitha Sundaram' :
                   currentRole === 'Finance' ? 'Ramesh Iyer' :
                   currentRole === 'Placement Cell' ? 'Sunita Verma' :
                   currentRole === 'Librarian' ? 'Padma Lakshmanan' :
                   currentRole === 'Warden' ? 'Mrs. Lakshmi Devi' :
                   currentRole === 'College Admin' ? 'Pradeep Nair' : 'Vikram Sharma'}
                </div>
                <div style={{
                  fontSize: 10.5, fontWeight: 500, color: '#F54E02',
                  background: 'rgba(245,78,2,0.18)', borderRadius: 100,
                  padding: '1px 8px', display: 'inline-block', marginTop: 2,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {currentRole}
                </div>
              </div>
              <button
                onClick={logout}
                style={{ color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}