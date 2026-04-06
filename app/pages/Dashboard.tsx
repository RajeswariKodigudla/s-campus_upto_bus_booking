import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Download, Plus, LayoutGrid } from 'lucide-react';
import { useApp, RoleType } from '../context/AppContext';
import { ROLE_CONFIGS, ALL_ROLES } from '../data/roleData';
import { Layout } from '../components/Layout';
import { KPIStrip } from '../components/KPICard';
import { FeatureGrid } from '../components/FeatureGrid';
import { DashboardCharts } from '../components/DashboardCharts';
import { RightPanel } from '../components/RightPanel';
import { DriverDashboard } from './DriverDashboard';
import { StudentBusApp } from '../student/StudentBusApp';
import { ParentBusApp }  from '../parent/ParentBusApp';
import { AdminBusApp }   from '../admin/AdminBusApp';

// ── Role Switcher ──────────────────────────────────────────────────────────────
function RoleSwitcher() {
  const { isDark, currentRole, login } = useApp();
  const border = isDark ? '#2A2826' : '#E8E4DE';
  const bg     = isDark ? '#272523' : '#F5F4F2';
  const text   = isDark ? '#F0EDE8' : '#141210';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <LayoutGrid size={13} color={isDark ? '#A09890' : '#7A7068'} />
      <span style={{ fontSize: 12, color: isDark ? '#A09890' : '#7A7068', fontFamily: "'Inter', sans-serif" }}>
        Role:
      </span>
      <div style={{ position: 'relative' }}>
        <select
          value={currentRole || ''}
          onChange={e => login(e.target.value as RoleType)}
          style={{
            padding: '5px 26px 5px 9px',
            borderRadius: 8,
            border: `1px solid ${border}`,
            background: bg,
            color: text,
            fontSize: 12.5,
            fontFamily: "'Inter', sans-serif",
            cursor: 'pointer',
            outline: 'none',
            appearance: 'none',
          }}
        >
          {ALL_ROLES.map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <span style={{ position: 'absolute', right: 7, top: '50%', transform: 'translateY(-50%)', color: '#F54E02', pointerEvents: 'none', fontSize: 9 }}>▼</span>
      </div>
    </div>
  );
}

// ── Role-specific action buttons ───────────────────────────────────────────────
const ROLE_ACTIONS: Record<RoleType, Array<{ label: string; variant: 'outline' | 'filled' }>> = {
  'Super Admin':    [ { label: 'Export Report', variant: 'outline' }, { label: '+ Add Route',   variant: 'filled'  } ],
  'College Admin':  [ { label: 'Export Report', variant: 'outline' }, { label: '+ Issue Pass',  variant: 'filled'  } ],
  'HOD':            [ { label: 'View Report',   variant: 'outline' }, { label: 'Approve Passes',variant: 'filled'  } ],
  'Faculty & Staff':[ { label: 'Trip History',  variant: 'outline' }, { label: 'Book a Trip',   variant: 'filled'  } ],
  'Exam Cell':      [ { label: 'View Buses',    variant: 'outline' }, { label: '+ Book Exam Bus',variant: 'filled' } ],
  'Finance':        [ { label: 'Export',        variant: 'outline' }, { label: '+ Collect Fee', variant: 'filled'  } ],
  'Placement Cell': [ { label: 'View History',  variant: 'outline' }, { label: '+ Book Visit',  variant: 'filled'  } ],
  'Librarian':      [ { label: 'Schedule',      variant: 'outline' }, { label: 'View Arrivals', variant: 'filled'  } ],
  'Warden':         [ { label: 'Student List',  variant: 'outline' }, { label: 'Evening Check', variant: 'filled'  } ],
  'Driver':         [ { label: 'Trip Log',      variant: 'outline' }, { label: 'Start Trip',    variant: 'filled'  } ],
  'Student':        [ { label: 'Download QR',   variant: 'outline' }, { label: 'Book a Trip',   variant: 'filled'  } ],
  'Parent':         [ { label: 'Trip History',  variant: 'outline' }, { label: 'Track Ward',    variant: 'filled'  } ],
};

function ActionButtons({ role }: { role: RoleType }) {
  const { isDark } = useApp();
  const actions = ROLE_ACTIONS[role] || [];
  const border  = isDark ? '#2A2826' : '#E8E4DE';
  const bg      = isDark ? '#272523' : '#F5F4F2';
  const text    = isDark ? '#9E988E' : '#6B6560';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {actions.map((a, i) => (
        <button
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '7px 14px',
            borderRadius: 9,
            border: a.variant === 'filled' ? 'none' : `1px solid ${border}`,
            background: a.variant === 'filled' ? '#F54E02' : bg,
            color: a.variant === 'filled' ? '#fff' : text,
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'Inter', sans-serif",
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.85'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
        >
          {a.variant === 'outline' && <Download size={12} strokeWidth={2.2} />}
          {a.variant === 'filled'  && <Plus size={12} strokeWidth={2.5} />}
          {a.label}
        </button>
      ))}
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export function Dashboard() {
  const { currentRole, isLoggedIn, isDark } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) router.push('/');
  }, [isLoggedIn, router]);

  if (!currentRole || !isLoggedIn) return null;

  // ── Driver role gets its own mobile-first portal ──────────────────────────
  if (currentRole === 'Driver')        return <DriverDashboard />;
  if (currentRole === 'Student')       return <StudentBusApp />;
  if (currentRole === 'Parent')        return <ParentBusApp />;
  if (currentRole === 'College Admin') return <AdminBusApp />;

  const config     = ROLE_CONFIGS[currentRole];
  const border     = isDark ? '#2A2826' : '#E8E4DE';
  const textMuted  = isDark ? '#A09890' : '#7A7068';   // ← lifted
  const textSec    = isDark ? '#C8C2BA' : '#4A4540';   // ← lifted (unused below but kept)

  const rightPanel = (
    <RightPanel
      activities={config.activities}
      liveBuses={config.liveBuses}
      role={currentRole}
    />
  );

  return (
    <Layout
      navGroups={config.navGroups}
      title={config.pageTitle}
      breadcrumb={config.breadcrumb}
      rightSlot={<RoleSwitcher />}
      rightPanel={rightPanel}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* ── Action bar ─────────────────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            background: isDark ? '#1E1D1C' : '#FFFFFF',
            border: `1px solid ${border}`,
            borderRadius: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: textMuted, fontFamily: "'Inter', sans-serif", marginBottom: 2 }}>
              Thursday, April 2, 2026 · Academic Year 2025–26
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: isDark ? '#F0EDE8' : '#141210', fontFamily: "'DM Sans', sans-serif" }}>
              {currentRole} — Bus & Transport Module
            </div>
          </div>
          <ActionButtons role={currentRole} />
        </div>

        {/* ── KPI Stats Strip ────────────────────────────────────────── */}
        <KPIStrip kpis={config.kpis} />

        {/* ── Charts ─────────────────────────────────────────────────────── */}
        <DashboardCharts chartData={config.chartData} routeUtil={config.routeUtil} />

        {/* ── Feature Grid ───────────────────────────────────────────────── */}
        <FeatureGrid features={config.features} />

      </div>
    </Layout>
  );
}