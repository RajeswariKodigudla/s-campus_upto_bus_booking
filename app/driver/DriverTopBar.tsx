import { Bell, Moon, Sun } from 'lucide-react';
import type { DrvT, View } from './driverData';

interface Props {
  t: DrvT; isDark: boolean;
  toggleTheme: () => void;
  unreadCount: number;
  setView: (v: View | string) => void;
  initials?: string;
  title?: string;
  breadcrumb?: string;
}

export function DriverTopBar({ t, isDark, toggleTheme, unreadCount, setView, initials = 'RK', title = 'Driver Portal', breadcrumb = 'Driver › Transport' }: Props) {
  return (
    <div style={{ height: 64, background: t.bgCard, borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', padding: '0 24px', justifyContent: 'space-between', flexShrink: 0 }}>
      {/* Left */}
      <div>
        <div style={{ fontSize: 12, color: t.tMut, marginBottom: 2 }}>{breadcrumb}</div>
        <div style={{ fontSize: 20, fontWeight: 500, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.01em' }}>{title}</div>
      </div>
      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Bell */}
        <button
          onClick={() => setView('notifications')}
          style={{ position: 'relative', width: 40, height: 40, borderRadius: 10, background: t.bgSec, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}
        >
          <Bell size={19} />
          {unreadCount > 0 && (
            <div style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: '50%', background: '#F54E02', border: `2px solid ${t.bgCard}` }} />
          )}
        </button>
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          style={{ width: 40, height: 40, borderRadius: 10, background: t.bgSec, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}
        >
          {isDark ? <Moon size={17} /> : <Sun size={17} />}
        </button>
        {/* Avatar */}
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', border: '2px solid rgba(245,78,2,0.4)', cursor: 'pointer' }}>{initials}</div>
      </div>
    </div>
  );
}