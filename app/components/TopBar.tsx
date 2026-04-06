import { Bell, Moon, Sun, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TopBarProps {
  title: string;
  breadcrumb: string;
  rightSlot?: React.ReactNode;
}

export function TopBar({ title, breadcrumb, rightSlot }: TopBarProps) {
  const { isDark, toggleTheme, currentRole } = useApp();

  const bg       = isDark ? '#1E1D1C' : '#FFFFFF';
  const textPri  = isDark ? '#F0EDE8' : '#141210';
  const textSec  = isDark ? '#C8C2BA' : '#4A4540';    // ← lifted
  const border   = isDark ? '#2A2826' : '#E8E4DE';
  const btnBg    = isDark ? '#272523' : '#F5F4F2';
  const btnBdr   = isDark ? '#2E2C2A' : '#E8E4DE';

  const parts = breadcrumb.split(' / ');

  const initials =
    currentRole === 'Student'         ? 'AM' :
    currentRole === 'Parent'          ? 'SM' :
    currentRole === 'Driver'          ? 'RK' :
    currentRole === 'HOD'             ? 'MK' :
    currentRole === 'Finance'         ? 'RI' :
    currentRole === 'Exam Cell'       ? 'KS' :
    currentRole === 'Placement Cell'  ? 'SV' :
    currentRole === 'Librarian'       ? 'PL' :
    currentRole === 'Warden'          ? 'LD' :
    currentRole === 'Faculty & Staff' ? 'AR' :
    currentRole === 'College Admin'   ? 'PN' : 'VS';

  return (
    <div style={{
      height: 62,               /* ↑ was 58 */
      background: bg,
      borderBottom: `1px solid ${border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px',
      flexShrink: 0, position: 'sticky', top: 0, zIndex: 10,
    }}>
      {/* Left — breadcrumb + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
            {parts.map((p, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{
                  fontSize: 12,         /* ↑ was 11 */
                  color: textSec,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {p}
                </span>
                {i < parts.length - 1 && <ChevronRight size={11} color={textSec} />}
              </span>
            ))}
          </div>
          <div style={{
            fontSize: 17,             /* ↑ was 16 */
            fontWeight: 600,
            color: textPri,
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
          }}>
            {title}
          </div>
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {rightSlot}

        <div style={{ width: 1, height: 22, background: border }} />

        {/* Bell */}
        <div style={{ position: 'relative' }}>
          <button style={{
            width: 36, height: 36, borderRadius: 9,
            background: btnBg, border: `1px solid ${btnBdr}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: textSec,
          }}>
            <Bell size={16} />
          </button>
          <div style={{
            position: 'absolute', top: -3, right: -3,
            width: 16, height: 16, borderRadius: '50%',
            background: '#F54E02',
            fontSize: 9, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, border: `2px solid ${bg}`,
          }}>3</div>
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          style={{
            width: 36, height: 36, borderRadius: 9,
            background: btnBg, border: `1px solid ${btnBdr}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: isDark ? '#F54E02' : textSec,
            transition: 'all 0.15s',
          }}
        >
          {isDark ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        {/* Avatar */}
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#F54E02',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 700, color: '#fff',
          fontFamily: "'Inter', sans-serif",
          cursor: 'pointer', flexShrink: 0,
          boxShadow: '0 0 0 2.5px rgba(245,78,2,0.28)',
        }}>
          {initials}
        </div>
      </div>
    </div>
  );
}
