// Shared table design tokens used across all admin sections
import type { AdminT } from './adminBusData';

export const TH_STYLE = {
  fontSize: 11, fontWeight: 700,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.065em',
};

export const ROW_BASE: React.CSSProperties = {
  display: 'grid', alignItems: 'center',
  minHeight: 64, padding: '0 20px',
  transition: 'background 0.12s', cursor: 'default',
};

export const HEADER_BASE: React.CSSProperties = {
  display: 'grid', alignItems: 'center',
  height: 44, padding: '0 20px',
};

// Status badge helper
export type BadgeVariant = 'green' | 'amber' | 'red' | 'muted' | 'orange';
export const BADGE_VARIANTS: Record<BadgeVariant, { color: string; bg: string }> = {
  green:  { color: '#2E9E2E', bg: 'rgba(46,158,46,0.1)'   },
  amber:  { color: '#B07D0A', bg: 'rgba(232,168,0,0.12)'  },
  red:    { color: '#D93030', bg: 'rgba(217,48,48,0.1)'   },
  muted:  { color: '#8A8480', bg: 'rgba(138,132,128,0.1)' },
  orange: { color: '#F54E02', bg: 'rgba(245,78,2,0.1)'    },
};

export function badgeStyle(variant: BadgeVariant): React.CSSProperties {
  const v = BADGE_VARIANTS[variant];
  return {
    display: 'inline-block',
    fontSize: 11, fontWeight: 600,
    color: v.color, background: v.bg,
    padding: '3px 9px', borderRadius: 6,
    whiteSpace: 'nowrap',
  };
}

export function avatarStyle(size = 36): React.CSSProperties {
  return {
    width: size, height: size, borderRadius: '50%',
    background: '#F54E02', color: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: size > 40 ? 13 : 11, fontWeight: 700,
    flexShrink: 0,
  };
}

export function actionBtn(t: AdminT): React.CSSProperties {
  return {
    width: 32, height: 32, borderRadius: 8,
    border: 'none', background: 'transparent',
    color: t.tMut, display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', transition: 'all 0.12s',
  };
}
