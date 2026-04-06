import { useState } from 'react';
import {
  LayoutGrid, MapPin, Users, UserCircle,
  AlertTriangle, Settings,
  LogOut, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { DRIVER_ANIM } from './driverData';
import type { DrvT, TabKey, View } from './driverData';

interface Props {
  t: DrvT; tab: TabKey;
  setTab: (t: TabKey) => void;
  setView: (v: View) => void;
  navigate: (path: string) => void;
}

const NAV = [
  { group: 'MY TRIPS', items: [
    { key: 'home',       label: "Today's Duty", Icon: LayoutGrid   },
    { key: 'route',      label: 'My Route',      Icon: MapPin       },
    { key: 'passengers', label: 'Passengers',    Icon: Users        },
  ]},
  { group: 'ACCOUNT', items: [
    { key: '_profile',   label: 'My Profile',   Icon: UserCircle  },
    { key: '_report',    label: 'Report Issue', Icon: AlertTriangle },
    { key: '_settings',  label: 'Settings',     Icon: Settings      },
  ]},
];

export function DriverSidebar({ t, tab, setTab, setView, navigate }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [tooltip, setTooltip] = useState<{ label: string; y: number } | null>(null);
  const W = collapsed ? 68 : 240;

  return (
    <>
      <style>{DRIVER_ANIM}</style>
      {/* Floating tooltip when collapsed */}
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
          {/* Arrow */}
          <div style={{ position: 'absolute', left: -6, top: '50%', transform: 'translateY(-50%)', width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderRight: '6px solid #2A2826' }} />
        </div>
      )}

      <div style={{
        width: W, flexShrink: 0, background: '#1A1A1A',
        display: 'flex', flexDirection: 'column', height: '100vh',
        overflow: 'hidden', transition: 'width 0.22s cubic-bezier(0.4,0,0.2,1)',
      }}>

        {/* ── Logo strip ── */}
        <div style={{
          height: 64, display: 'flex', alignItems: 'center',
          padding: collapsed ? '0 16px' : '0 16px 0 20px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          flexShrink: 0,
          justifyContent: collapsed ? 'center' : 'space-between',
          overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, overflow: 'hidden', flexShrink: 0 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8, background: '#F54E02',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <span style={{ fontSize: 13, fontWeight: 900, color: '#fff', fontFamily: "'DM Sans',sans-serif" }}>S</span>
            </div>
            {!collapsed && (
              <span style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF', fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>S-Campus</span>
            )}
          </div>
          {!collapsed && (
            <button onClick={() => setCollapsed(true)} style={{
              width: 28, height: 28, borderRadius: 7, background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', transition: 'all 0.15s', flexShrink: 0,
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.14)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
            >
              <ChevronLeft size={14} />
            </button>
          )}
        </div>

        {/* Expand button when collapsed */}
        {collapsed && (
          <button onClick={() => { setCollapsed(false); setTooltip(null); }} style={{
            margin: '10px auto 0', width: 36, height: 36, borderRadius: 9,
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'rgba(255,255,255,0.5)', transition: 'all 0.15s',
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.14)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
          >
            <ChevronRight size={15} />
          </button>
        )}

        {/* ── Nav ── */}
        <div style={{ flex: 1, overflowY: 'auto', padding: `${collapsed ? 12 : 16}px ${collapsed ? 8 : 12}px`, scrollbarWidth: 'none' as any }}>
          {NAV.map(group => (
            <div key={group.group} style={{ marginBottom: collapsed ? 6 : 24 }}>
              {!collapsed && (
                <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' as const, letterSpacing: '0.09em', padding: '0 8px', marginBottom: 4 }}>
                  {group.group}
                </div>
              )}
              {collapsed && <div style={{ height: 4 }} />}

              {group.items.map(({ key, label, Icon }) => {
                const isTab  = !key.startsWith('_');
                const active = isTab ? tab === key : (key === '_profile' && tab === 'profile');
                const isRep  = key === '_report';
                return (
                  <button key={key}
                    onClick={() => {
                      setTooltip(null);
                      if (isTab) setTab(key as TabKey);
                      else if (isRep) setView('reportIssue');
                      else if (key === '_profile') setTab('profile');
                      else setTab('profile');
                    }}
                    onMouseEnter={e => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)';
                        (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.85)';
                      }
                      if (collapsed) {
                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                        setTooltip({ label, y: rect.top + rect.height / 2 });
                      }
                    }}
                    onMouseLeave={e => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.background = 'transparent';
                        (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.55)';
                      }
                      setTooltip(null);
                    }}
                    style={{
                      width: '100%', height: 44,
                      display: 'flex', alignItems: 'center',
                      gap: collapsed ? 0 : 12,
                      padding: '0 10px',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 2,
                      background: active ? 'rgba(245,78,2,0.18)' : 'transparent',
                      borderLeft: active && !collapsed ? '3px solid #F54E02' : '3px solid transparent',
                      color: active ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                      transition: 'all 0.15s',
                    }}
                  >
                    <Icon style={{ width: 20, height: 20, flexShrink: 0, color: active ? '#F54E02' : 'inherit' }} />
                    {!collapsed && (
                      <span style={{ fontSize: 13.5, fontWeight: active ? 500 : 400, fontFamily: "'Inter',sans-serif", whiteSpace: 'nowrap', overflow: 'hidden' }}>
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* ── User section ── */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: collapsed ? '14px 8px' : '12px 14px',
          display: 'flex', alignItems: 'center',
          gap: collapsed ? 0 : 10,
          justifyContent: collapsed ? 'center' : 'flex-start',
          flexShrink: 0,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%', background: '#F54E02',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0,
            border: '2px solid rgba(245,78,2,0.4)',
          }}>RK</div>
          {!collapsed && (
            <>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#FFFFFF', fontFamily: "'Inter',sans-serif", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Rajesh Kumar</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: '#F54E02', background: 'rgba(245,78,2,0.2)', borderRadius: 4, padding: '1px 6px', display: 'inline-block', marginTop: 2 }}>Driver</div>
              </div>
              <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', padding: 4, borderRadius: 6, transition: 'all 0.15s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#F54E02'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.35)'}
              >
                <LogOut style={{ width: 17, height: 17 }} />
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}