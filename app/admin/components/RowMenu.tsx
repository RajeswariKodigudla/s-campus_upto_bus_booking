import { useState, useEffect, useRef } from 'react';
import { MoreHorizontal } from 'lucide-react';
import type { AdminT } from '../adminBusData';
import type { LucideIcon } from 'lucide-react';

export interface MenuItem {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  danger?: boolean;
  divider?: boolean; // shows a thin separator above this item
}

interface Props {
  items: MenuItem[];
  t: AdminT;
}

export function RowMenu({ items, t }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }} onClick={e => e.stopPropagation()}>
      {/* Trigger */}
      <button
        onClick={() => setOpen(prev => !prev)}
        style={{
          width: 32, height: 32, borderRadius: 8,
          border: `1px solid ${open ? t.border : 'transparent'}`,
          background: open ? t.bgSec : 'transparent',
          color: t.tMut, display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer',
          transition: 'all 0.12s',
        }}
        onMouseEnter={e => {
          if (!open) {
            (e.currentTarget as HTMLElement).style.background = t.bgSec;
            (e.currentTarget as HTMLElement).style.borderColor = t.border;
          }
        }}
        onMouseLeave={e => {
          if (!open) {
            (e.currentTarget as HTMLElement).style.background = 'transparent';
            (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
          }
        }}
      >
        <MoreHorizontal size={16} />
      </button>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: 'absolute', right: 0, top: 'calc(100% + 6px)',
          zIndex: 9999,
          background: t.bgCard,
          border: `1px solid ${t.border}`,
          borderRadius: 12,
          padding: '5px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.1)',
          minWidth: 192,
          animation: 'fadeInDown 0.1s ease',
        }}>
          {items.map((item, idx) => (
            <div key={item.label}>
              {item.divider && idx > 0 && (
                <div style={{ height: 1, background: t.border, margin: '4px 0' }} />
              )}
              <button
                onClick={() => { item.onClick(); setOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 9,
                  width: '100%', padding: '8px 10px',
                  border: 'none', background: 'transparent',
                  color: item.danger ? '#D93030' : t.tPri,
                  fontSize: 13, cursor: 'pointer',
                  borderRadius: 8, textAlign: 'left',
                  transition: 'background 0.1s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = item.danger
                    ? 'rgba(217,48,48,0.08)' : t.bgSec;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }}
              >
                <item.icon size={14} color={item.danger ? '#D93030' : t.tMut} />
                {item.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
