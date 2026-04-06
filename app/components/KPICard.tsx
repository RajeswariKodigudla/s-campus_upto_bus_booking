import {
  Bus, Navigation, Users, IndianRupee, BarChart2,
  GraduationCap, Fuel, MapPin, Clock, Wrench,
  Home, Ticket, Briefcase, Library,
  Activity, TrendingUp, Banknote, Receipt, UserCheck,
  MoreHorizontal, ClipboardList,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { KPIData } from '../data/roleData';

// ── Icon picker ────────────────────────────────────────────────────────────────
function pickIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes('fleet') || l.includes('bus') || l.includes('vehicle')) return Bus;
  if (l.includes('route') || l.includes('navigation'))                    return Navigation;
  if (l.includes('student') || l.includes('boarding') || l.includes('pass holder')) return GraduationCap;
  if (l.includes('revenue') || l.includes('collection') || l.includes('earning')) return IndianRupee;
  if (l.includes('fuel') || l.includes('expense'))                        return Fuel;
  if (l.includes('utiliz') || l.includes('occupancy') || l.includes('seat')) return BarChart2;
  if (l.includes('breakdown') || l.includes('maintenance'))               return Wrench;
  if (l.includes('time') || l.includes('schedule') || l.includes('depart')) return Clock;
  if (l.includes('driver') || l.includes('assign'))                       return UserCheck;
  if (l.includes('hostel') || l.includes('warden') || l.includes('dorm'))  return Home;
  if (l.includes('pass') || l.includes('ticket'))                         return Ticket;
  if (l.includes('placement') || l.includes('company'))                   return Briefcase;
  if (l.includes('library') || l.includes('arriv'))                       return Library;
  if (l.includes('pending') || l.includes('due') || l.includes('unpaid')) return Receipt;
  if (l.includes('trip') || l.includes('today'))                          return MapPin;
  if (l.includes('trend') || l.includes('growth'))                        return TrendingUp;
  if (l.includes('fee') || l.includes('payment') || l.includes('amount')) return Banknote;
  if (l.includes('exam') || l.includes('request'))                        return ClipboardList;
  if (l.includes('user') || l.includes('member'))                         return Users;
  return Activity;
}

const ICON_BG_DARK:  string[] = [
  'rgba(245,78,2,0.22)', 'rgba(99,102,241,0.22)',
  'rgba(20,184,166,0.22)', 'rgba(245,158,11,0.22)',
];
const ICON_BG_LIGHT: string[] = [
  'rgba(245,78,2,0.14)', 'rgba(99,102,241,0.14)',
  'rgba(20,184,166,0.14)', 'rgba(245,158,11,0.14)',
];
const ICON_COLOR: string[] = ['#F54E02', '#818CF8', '#2DD4BF', '#F59E0B'];

interface KPICardProps {
  data: KPIData;
  index?: number;
  featured?: boolean;
}

export function KPICard({ data, index = 0, featured = false }: KPICardProps) {
  const { isDark } = useApp();
  const Icon = pickIcon(data.label);

  // ── Lifted dark-mode text palette for readability ──────────────────────────
  const cardBg    = isDark ? '#1E1D1C' : '#FFFFFF';
  const border    = isDark ? '#2A2826' : '#E8E4DE';

  // Featured card: all white-toned
  const textPri   = featured ? '#FFFFFF'               : (isDark ? '#F0EDE8' : '#141210');
  const textSec   = featured ? 'rgba(255,255,255,0.82)' : (isDark ? '#C8C2BA' : '#4A4540');   // ← lifted
  const textMuted = featured ? 'rgba(255,255,255,0.62)' : (isDark ? '#A09890' : '#7A7068');   // ← lifted
  const dotsCol   = featured ? 'rgba(255,255,255,0.55)' : (isDark ? '#7A7268' : '#C0B9B2');

  // ── Badge
  const statusKey = data.statusColor ?? 'green';
  const badgeMap: Record<string, { text: string; bg: string }> = {
    green:  { text: '#4ADE80', bg: 'rgba(74,222,128,0.16)'  },
    amber:  { text: '#FCD34D', bg: 'rgba(252,211,77,0.16)'  },
    red:    { text: '#F87171', bg: 'rgba(248,113,113,0.16)' },
    blue:   { text: '#60A5FA', bg: 'rgba(96,165,250,0.16)'  },
    orange: { text: '#FB923C', bg: 'rgba(251,146,60,0.16)'  },
  };
  const badge = featured
    ? { text: badgeMap[statusKey].text, bg: 'rgba(255,255,255,0.18)' }
    : badgeMap[statusKey];

  // ── Icon box
  const iconBg    = featured ? 'rgba(255,255,255,0.18)'
    : (isDark ? ICON_BG_DARK[index % 4] : ICON_BG_LIGHT[index % 4]);
  const iconColor = featured ? '#FFFFFF' : ICON_COLOR[index % 4];

  const featuredBg = 'linear-gradient(135deg, #F54E02 0%, #C93A00 55%, #8B2400 100%)';

  return (
    <div
      style={{
        flex: '1 1 0',
        minWidth: 180,
        background: featured ? featuredBg : cardBg,
        border: featured ? 'none' : `1px solid ${border}`,
        borderRadius: 16,
        padding: '20px 22px 18px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: featured
          ? '0 8px 32px rgba(245,78,2,0.35)'
          : (isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.06)'),
      }}
    >
      {featured && (
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 16,
          background: 'radial-gradient(ellipse at top right, rgba(255,255,255,0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
      )}

      {/* ── Top row ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={20} color={iconColor} strokeWidth={1.9} />
        </div>
        <button
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: dotsCol, padding: '2px 4px', borderRadius: 6,
            display: 'flex', alignItems: 'center',
          }}
        >
          <MoreHorizontal size={17} />
        </button>
      </div>

      {/* ── Label ── */}
      <div style={{
        fontSize: 13,           // ↑ was 12.5
        color: textMuted,
        fontFamily: "'Inter', sans-serif",
        fontWeight: 500,
        marginBottom: 8,
        lineHeight: 1.3,
        letterSpacing: '0.01em',
      }}>
        {data.label}
      </div>

      {/* ── Value + badge ── */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 9, marginBottom: 10, flexWrap: 'wrap' }}>
        <span style={{
          fontSize: 26,           // ↑ was 24
          fontWeight: 700,
          color: textPri,
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: '-0.025em',
          lineHeight: 1.1,
        }}>
          {data.value}
        </span>
        {data.statusText && (
          <span style={{
            fontSize: 12,         // ↑ was 11
            fontWeight: 700,
            color: badge.text,
            background: badge.bg,
            padding: '3px 8px',
            borderRadius: 6,
            fontFamily: "'Inter', sans-serif",
            letterSpacing: '0.01em',
            whiteSpace: 'nowrap',
          }}>
            {data.statusText}
          </span>
        )}
      </div>

      {/* ── Sub ── */}
      <div style={{
        fontSize: 13,             // ↑ was 11.5
        color: textSec,
        fontFamily: "'Inter', sans-serif",
        lineHeight: 1.5,
      }}>
        {data.sub}
      </div>
    </div>
  );
}

export function KPIStrip({ kpis }: { kpis: KPIData[] }) {
  return (
    <div style={{ display: 'flex', gap: 14 }}>
      {kpis.map((kpi, i) => (
        <KPICard key={i} data={kpi} index={i} featured={i === 0} />
      ))}
    </div>
  );
}
