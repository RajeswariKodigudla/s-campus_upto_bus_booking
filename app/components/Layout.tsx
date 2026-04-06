import { useApp } from '../context/AppContext';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { NavGroup } from '../data/roleData';

interface LayoutProps {
  children: React.ReactNode;
  rightPanel?: React.ReactNode;
  navGroups: NavGroup[];
  title: string;
  breadcrumb: string;
  rightSlot?: React.ReactNode;
}

export function Layout({ children, rightPanel, navGroups, title, breadcrumb, rightSlot }: LayoutProps) {
  const { isDark } = useApp();
  const appBg = isDark ? '#131211' : '#ECEAE7';

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: appBg }}>
      <Sidebar navGroups={navGroups} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <TopBar title={title} breadcrumb={breadcrumb} rightSlot={rightSlot} />

        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Main scroll area */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '20px 22px',
              scrollbarWidth: 'thin',
              scrollbarColor: isDark ? 'rgba(255,255,255,0.07) transparent' : 'rgba(0,0,0,0.07) transparent',
            }}
          >
            {children}
          </div>

          {/* Right panel — fixed width 340px */}
          {rightPanel && (
            <div style={{ overflowY: 'auto', flexShrink: 0, scrollbarWidth: 'none' }}>
              {rightPanel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
