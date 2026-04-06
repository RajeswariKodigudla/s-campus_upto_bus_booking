import type { ComponentType } from 'react';
import {
  Bus, MapPin, Clock, UserCheck, Fuel, Navigation, Bell, Settings,
  Ticket, Banknote, Receipt, Gauge, ClipboardList, BookOpen, Home,
  Briefcase, ShieldCheck, GraduationCap, AlertCircle, TrendingUp,
  QrCode, Users, Wrench, FileText, RotateCcw, LayoutGrid,
  Building2, CalendarDays, BarChart2, CheckCircle2, History,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FeatureItem } from '../data/roleData';

const ICON_MAP: Record<string, ComponentType<{ size?: number; color?: string; strokeWidth?: number }>> = {
  Bus, MapPin, Clock, UserCheck, Fuel, Navigation, Bell, Settings,
  Ticket, Banknote, Receipt, Gauge, ClipboardList, BookOpen, Home,
  Briefcase, ShieldCheck, GraduationCap, AlertCircle, TrendingUp,
  QrCode, Users, Wrench, FileText, RotateCcw, LayoutGrid,
  Building2, CalendarDays, BarChart2, CheckCircle2, History,
  // aliases
  Timer: Clock,
  Car: UserCheck,
  IndianRupee: Banknote,
  BarChart3: BarChart2,
  CreditCard: Ticket,
  CheckSquare2: CheckCircle2,
  AlertTriangle: AlertCircle,
  RefreshCw: RotateCcw,
  FileWarning: AlertCircle,
  Wallet: Receipt,
  Phone: Bell,
};

interface FeatureGridProps {
  features: FeatureItem[];
}

export function FeatureGrid({ features }: FeatureGridProps) {
  const { isDark } = useApp();

  const bg          = isDark ? '#1C1B1A' : '#FFFFFF';
  const border      = isDark ? '#2E2C2A' : '#E8E4DE';
  const tileBg      = isDark ? '#242220' : '#F8F7F5';
  const tileBorder  = isDark ? '#2E2C2A' : '#EDEBE8';
  const textPrimary = isDark ? '#F0EDE8' : '#141210';
  const textSub     = isDark ? '#C8C2BA' : '#4A4540';   // ← lifted from #9E988E

  return (
    <div
      style={{
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 14,
        padding: '20px 20px',
      }}
    >
      {/* Header */}
      <div
        style={{
          fontSize: 15,             /* ↑ was 14 */
          fontWeight: 600,
          color: textPrimary,
          fontFamily: "'DM Sans', sans-serif",
          marginBottom: 16,
        }}
      >
        Quick Access
        <span
          style={{
            marginLeft: 8,
            fontSize: 12,           /* ↑ was 11 */
            fontWeight: 500,
            color: '#F54E02',
            background: 'rgba(245,78,2,0.08)',
            borderRadius: 6,
            padding: '2px 8px',
          }}
        >
          {features.length} features
        </span>
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
          gap: 8,
        }}
      >
        {features.map((f) => {
          const Icon = ICON_MAP[f.icon] || Bus;
          return (
            <button
              key={f.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,            /* ↑ was 10 */
                padding: '13px 14px', /* ↑ was 11px 13px */
                background: tileBg,
                border: `1px solid ${tileBorder}`,
                borderRadius: 10,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.12s, background 0.12s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = '#F54E02';
                (e.currentTarget as HTMLElement).style.background = isDark ? '#2A2826' : '#F1EDE9';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = tileBorder;
                (e.currentTarget as HTMLElement).style.background = tileBg;
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 34,        /* ↑ was 32 */
                  height: 34,
                  borderRadius: 9,
                  background: 'rgba(245,78,2,0.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={17} color="#F54E02" strokeWidth={1.8} />  {/* ↑ was 16 */}
              </div>

              {/* Text */}
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 13.5,   /* ↑ was 12.5 */
                    fontWeight: 600,
                    color: textPrimary,
                    fontFamily: "'Inter', sans-serif",
                    lineHeight: 1.3,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {f.name}
                </div>
                <div
                  style={{
                    fontSize: 12,     /* ↑ was 11 */
                    color: textSub,
                    fontFamily: "'Inter', sans-serif",
                    marginTop: 2,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {f.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}