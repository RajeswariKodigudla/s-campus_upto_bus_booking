import { AlertCircle, CheckCircle2, Info, XCircle, Zap, FileBarChart, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActivityItem, LiveBusCard, RoleType } from '../data/roleData';

const ACTIVITY_ICON = {
  info:    Info,
  success: CheckCircle2,
  warning: AlertCircle,
  error:   XCircle,
};

// Lifted activity colors — more vivid so they read clearly on dark bg
const ACTIVITY_COLOR_DARK  = { info: '#94A3B8', success: '#4ADE80', warning: '#FCD34D', error: '#F87171' };
const ACTIVITY_COLOR_LIGHT = { info: '#64748B', success: '#059669', warning: '#B45309', error: '#DC2626' };

const STATUS_COLOR: Record<string, string> = {
  running:   '#4ADE80',
  delayed:   '#FCD34D',
  breakdown: '#F87171',
  off:       '#6B7280',
};
const STATUS_LABEL: Record<string, string> = {
  running:   'Running',
  delayed:   'Delayed',
  breakdown: 'Breakdown',
  off:       'Off Today',
};

const QUICK_ACTIONS: Partial<Record<RoleType, Array<{ label: string; icon: typeof Plus; variant: 'primary' | 'secondary' }>>> = {
  'Super Admin':    [ { label: '+ Add Route',    icon: Plus,         variant: 'primary'   }, { label: 'Fleet Report',    icon: FileBarChart, variant: 'secondary' } ],
  'College Admin':  [ { label: '+ Issue Pass',   icon: Plus,         variant: 'primary'   }, { label: 'Fleet Report',    icon: FileBarChart, variant: 'secondary' } ],
  'Finance':        [ { label: '+ Record Fee',   icon: Plus,         variant: 'primary'   }, { label: 'Export Report',   icon: FileBarChart, variant: 'secondary' } ],
  'Driver':         [ { label: 'Start Trip',     icon: Zap,          variant: 'primary'   }, { label: 'Report Issue',    icon: AlertCircle,  variant: 'secondary' } ],
  'Student':        [ { label: 'Book a Trip',    icon: Plus,         variant: 'primary'   }, { label: 'Download QR',     icon: FileBarChart, variant: 'secondary' } ],
  'Parent':         [ { label: 'Track Ward',     icon: Zap,          variant: 'primary'   }, { label: 'Pay Pass Fee',    icon: Plus,         variant: 'secondary' } ],
  'HOD':            [ { label: 'Approve Passes', icon: CheckCircle2, variant: 'primary'   }, { label: 'View Report',     icon: FileBarChart, variant: 'secondary' } ],
  'Faculty & Staff':[ { label: 'Book Trip',      icon: Plus,         variant: 'primary'   }, { label: 'Track Bus',       icon: Zap,          variant: 'secondary' } ],
  'Warden':         [ { label: 'Evening Check',  icon: CheckCircle2, variant: 'primary'   }, { label: 'Night Trip',      icon: Plus,         variant: 'secondary' } ],
  'Exam Cell':      [ { label: 'Book Exam Bus',  icon: Plus,         variant: 'primary'   }, { label: 'Notify Students', icon: Zap,          variant: 'secondary' } ],
  'Placement Cell': [ { label: 'Book Visit Bus', icon: Plus,         variant: 'primary'   }, { label: 'Student List',    icon: FileBarChart, variant: 'secondary' } ],
  'Librarian':      [ { label: 'View Schedule',  icon: FileBarChart, variant: 'primary'   }, { label: 'Arrival Count',   icon: Zap,          variant: 'secondary' } ],
};

interface RightPanelProps {
  activities: ActivityItem[];
  liveBuses:  LiveBusCard[];
  role?: RoleType;
}

export function RightPanel({ activities, liveBuses, role }: RightPanelProps) {
  const { isDark } = useApp();

  // ── Lifted dark-mode palette ──────────────────────────────────────────────
  const panelBg   = isDark ? '#161514' : '#F0EFED';
  const cardBg    = isDark ? '#1E1D1C' : '#FFFFFF';
  const innerBg   = isDark ? '#272523' : '#F5F4F2';
  const border    = isDark ? '#2A2826' : '#E8E4DE';
  const innerBdr  = isDark ? '#322E2B' : '#EDEBE8';
  const textPri   = isDark ? '#F0EDE8' : '#141210';
  const textSec   = isDark ? '#C8C2BA' : '#4A4540';   // ← lifted from #9E988E
  const textMuted = isDark ? '#A09890' : '#7A7068';   // ← lifted from #5E5A56
  const divider   = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)';

  const actions = role ? (QUICK_ACTIONS[role] ?? []) : [];

  return (
    <div style={{
      width: 340, minWidth: 340, flexShrink: 0,
      background: panelBg,
      borderLeft: `1px solid ${border}`,
      display: 'flex', flexDirection: 'column',
      gap: 12, padding: '16px 14px',
      overflowY: 'auto', scrollbarWidth: 'none',
    }}>

      {/* ── Quick Actions ────────────────────────────────────────────────── */}
      {actions.length > 0 && (
        <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: '15px 16px' }}>
          <div style={{
            fontSize: 12,           /* ↑ was 11 */
            fontWeight: 600,
            color: textMuted,
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            fontFamily: "'Inter', sans-serif",
            marginBottom: 12,
          }}>
            Quick Actions
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {actions.map((a, i) => {
              const Icon = a.icon;
              return (
                <button
                  key={i}
                  style={{
                    flex: 1,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: 6, padding: '9px 6px',
                    borderRadius: 9,
                    border: a.variant === 'primary' ? 'none' : `1px solid ${innerBdr}`,
                    background: a.variant === 'primary' ? '#F54E02' : innerBg,
                    color: a.variant === 'primary' ? '#fff' : textSec,
                    fontSize: 12.5,       /* ↑ was 11.5 */
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: "'Inter', sans-serif",
                    transition: 'opacity 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.85'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
                >
                  <Icon size={14} strokeWidth={2.2} />
                  {a.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Live Fleet ───────────────────────────────────────────────────── */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: '15px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: textPri, fontFamily: "'DM Sans', sans-serif" }}>
            Live Fleet
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, color: '#4ADE80', fontFamily: "'Inter', sans-serif" }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ADE80', display: 'inline-block', boxShadow: '0 0 6px #4ADE80' }} />
            LIVE
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {liveBuses.map((bus, i) => (
            <div
              key={i}
              style={{
                background: innerBg, border: `1px solid ${innerBdr}`,
                borderRadius: 10, padding: '13px 14px',
                cursor: 'pointer', transition: 'border-color 0.12s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = '#F54E02'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = innerBdr}
            >
              {/* Bus No + Status */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{
                  fontSize: 13,       /* ↑ was 12 */
                  fontWeight: 700,
                  color: textPri,
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.02em',
                }}>
                  {bus.busNo}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: STATUS_COLOR[bus.status] }} />
                  <span style={{
                    fontSize: 12,     /* ↑ was 10.5 */
                    fontWeight: 600,
                    color: STATUS_COLOR[bus.status],
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {STATUS_LABEL[bus.status]}
                  </span>
                </div>
              </div>

              {/* Route */}
              <div style={{ fontSize: 12.5, color: textSec, fontFamily: "'Inter', sans-serif", marginBottom: 4 }}>
                {bus.route}
              </div>

              {/* Driver + Stop */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 }}>
                <span style={{ fontSize: 12, color: textMuted, fontFamily: "'Inter', sans-serif" }}>
                  {bus.driver === '— Unassigned —' ? 'No driver assigned' : bus.driver}
                </span>
                <span style={{
                  fontSize: 12,       /* ↑ was 11 */
                  fontWeight: 600,
                  color: bus.occupancyPct >= 95 ? '#F87171' : '#F54E02',
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {bus.stop}
                </span>
              </div>

              {/* Occupancy bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{
                  flex: 1, height: 5,
                  borderRadius: 999,
                  background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)',
                }}>
                  <div style={{
                    height: '100%', borderRadius: 999,
                    width: `${bus.occupancyPct}%`,
                    background: bus.occupancyPct >= 95 ? '#DC2626' : '#F54E02',
                    transition: 'width 0.3s',
                  }} />
                </div>
                <span style={{
                  fontSize: 12,       /* ↑ was 10.5 */
                  color: textMuted,
                  fontFamily: "'JetBrains Mono', monospace",
                  flexShrink: 0,
                }}>
                  {bus.occupancy}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Activity Feed ─────────────────────────────────────────────────── */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: '15px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: textPri, fontFamily: "'DM Sans', sans-serif" }}>
            Activity
          </span>
          <button style={{
            fontSize: 12.5,         /* ↑ was 11 */
            color: '#F54E02',
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: "'Inter', sans-serif", padding: 0, fontWeight: 500,
          }}>
            See all
          </button>
        </div>

        <div>
          {activities.map((item, i) => {
            const Icon  = ACTIVITY_ICON[item.type];
            const color = isDark ? ACTIVITY_COLOR_DARK[item.type] : ACTIVITY_COLOR_LIGHT[item.type];
            return (
              <div key={i} style={{
                display: 'flex', gap: 11,
                padding: '10px 0',
                borderBottom: i < activities.length - 1 ? `1px solid ${divider}` : 'none',
                alignItems: 'flex-start',
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: `${color}1A`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, marginTop: 1,
                }}>
                  <Icon size={14} color={color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 12.5,     /* ↑ was 11.5 */
                    color: textPri,
                    fontFamily: "'Inter', sans-serif",
                    lineHeight: 1.45,
                  }}>
                    {item.message}
                  </div>
                  <div style={{
                    fontSize: 11.5,     /* ↑ was 10.5 */
                    color: textMuted,
                    fontFamily: "'Inter', sans-serif",
                    marginTop: 3,
                  }}>
                    {item.time}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Next Departures ───────────────────────────────────────────────── */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: '15px 16px' }}>
        <div style={{
          fontSize: 14,             /* ↑ was 13 */
          fontWeight: 600,
          color: textPri,
          fontFamily: "'DM Sans', sans-serif",
          marginBottom: 13,
        }}>
          Next Departures
        </div>
        {[
          { time: '04:30 PM', route: 'Route 01 — North', seats: '8 left'  },
          { time: '04:45 PM', route: 'Route 02 — South', seats: '14 left' },
          { time: '05:00 PM', route: 'Route 04 — West',  seats: 'Full'    },
        ].map((d, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 0',
            borderBottom: i < 2 ? `1px solid ${divider}` : 'none',
          }}>
            <div>
              <div style={{
                fontSize: 14,       /* ↑ was 13 */
                fontWeight: 700,
                color: '#F54E02',
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                {d.time}
              </div>
              <div style={{
                fontSize: 12,       /* ↑ was 11 */
                color: textSec,
                fontFamily: "'Inter', sans-serif",
                marginTop: 2,
              }}>
                {d.route}
              </div>
            </div>
            <span style={{
              fontSize: 12,         /* ↑ was 11 */
              fontWeight: 600,
              color: d.seats === 'Full' ? '#F87171' : '#4ADE80',
              background: d.seats === 'Full' ? 'rgba(248,113,113,0.12)' : 'rgba(74,222,128,0.12)',
              padding: '4px 10px',
              borderRadius: 6,
              fontFamily: "'Inter', sans-serif",
            }}>
              {d.seats}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
