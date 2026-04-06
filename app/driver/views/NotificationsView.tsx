import { useState, useEffect } from 'react';
import { ArrowLeft, Bell, Check } from 'lucide-react';
import { DRIVER_ANIM } from '../driverData';
import type { DrvT, Notification, NotifF } from '../driverData';

interface Props {
  t: DrvT; notifications: Notification[];
  filter: NotifF; setFilter: (f: NotifF) => void;
  markRead: (id: number) => void; markAllRead: () => void;
  clearAll: () => void; onBack: () => void;
}

export function NotificationsView({ t, notifications, filter, setFilter, markRead, markAllRead, clearAll, onBack }: Props) {
  const br = t.br;

  // Auto-mark all as read after 2.5s (user has "seen" them)
  useEffect(() => {
    const timer = setTimeout(() => { markAllRead(); }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const FTABS: { key: NotifF; label: string }[] = [
    { key: 'all',    label: 'All'    },
    { key: 'trips',  label: 'Trips'  },
    { key: 'admin',  label: 'Admin'  },
    { key: 'system', label: 'System' },
  ];

  const filtered = filter === 'all' ? notifications : notifications.filter(n => n.type === filter || (filter === 'admin' && n.type === 'alert'));
  const unread = notifications.filter(n => !n.read).length;

  const byDate: Record<string, Notification[]> = {};
  filtered.forEach(n => {
    if (!byDate[n.date]) byDate[n.date] = [];
    byDate[n.date].push(n);
  });

  return (
    <div style={{ minHeight: '100vh', background: t.bgApp, fontFamily: "'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      {/* ── Top bar ── */}
      <div style={{ background: t.bgCard, borderBottom: `1px solid ${t.border}`, padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}>
            <ArrowLeft size={17} />
          </button>
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", display: 'flex', alignItems: 'center', gap: 10 }}>
              Notifications
              {unread > 0 && (
                <span style={{ fontSize: 12, fontWeight: 700, color: '#fff', background: br, borderRadius: 999, padding: '1px 9px', letterSpacing: '0.01em' }}>{unread} new</span>
              )}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={markAllRead} style={{ height: 36, padding: '0 14px', borderRadius: 8, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tSec, fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> Mark all read
          </button>
          <button onClick={clearAll} style={{ height: 36, padding: '0 14px', borderRadius: 8, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tSec, fontSize: 12, cursor: 'pointer' }}>Clear all</button>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: '0 auto', padding: '28px 24px' }}>

        {/* ── Summary strip ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Total',    val: notifications.length, color: t.tPri    },
            { label: 'Unread',   val: unread,                color: br        },
            { label: 'Trips',    val: notifications.filter(n => n.type === 'trips').length, color: br },
            { label: 'System',   val: notifications.filter(n => n.type === 'system').length, color: t.tSec },
          ].map((s, i) => (
            <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 12, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: i === 1 ? t.brBg : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Bell size={16} color={i === 1 ? br : t.tMut} />
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: s.color, fontFamily: "'DM Sans',sans-serif" }}>{s.val}</div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Filter pills ── */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
          {FTABS.map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              style={{
                height: 36, padding: '0 18px', borderRadius: 999,
                border: `1.5px solid ${filter === f.key ? br : t.border}`,
                background: filter === f.key ? br : t.bgCard,
                color: filter === f.key ? '#fff' : t.tSec,
                fontSize: 13, fontWeight: filter === f.key ? 600 : 400,
                cursor: 'pointer', transition: 'all 0.15s',
              }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* ── Notification groups ── */}
        {filtered.length === 0 ? (
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: '60px 40px', textAlign: 'center' as const }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Bell size={26} color={t.tMut} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 500, color: t.tPri, marginBottom: 6 }}>All caught up</div>
            <div style={{ fontSize: 14, color: t.tMut }}>No notifications to show.</div>
          </div>
        ) : (
          Object.entries(byDate).map(([date, items]) => (
            <div key={date} style={{ marginBottom: 28 }}>
              {/* Date group header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em' }}>
                  {date === 'TODAY' ? 'Today — Thursday, April 2' : date === 'YESTERDAY' ? 'Yesterday — Wednesday, April 1' : 'Earlier'}
                </div>
                <div style={{ flex: 1, height: 1, background: t.border }} />
                <span style={{ fontSize: 11, color: t.tMut }}>{items.length} {items.length === 1 ? 'alert' : 'alerts'}</span>
              </div>

              {/* Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {items.map((n) => (
                  <div key={n.id} onClick={() => markRead(n.id)}
                    style={{
                      display: 'flex', gap: 14, padding: '16px 20px',
                      background: t.bgCard,
                      border: `1px solid ${!n.read ? t.brBd : t.border}`,
                      borderLeft: `4px solid ${!n.read ? br : 'transparent'}`,
                      borderRadius: 12,
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = t.bgCard}
                  >
                    {/* Icon — consistent for all */}
                    <div style={{
                      width: 42, height: 42, borderRadius: 11, flexShrink: 0,
                      background: !n.read ? t.brBg : t.bgSec,
                      border: `1px solid ${!n.read ? t.brBd : t.border}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {!n.read
                        ? <Bell fill={br} size={18} />
                        : <Bell size={18} color={t.tMut} />
                      }
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, marginBottom: 4 }}>
                        <div style={{ fontSize: 14, fontWeight: n.read ? 400 : 600, color: t.tPri, lineHeight: 1.3 }}>{n.title}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
                          <span style={{ fontSize: 11, color: t.tMut, whiteSpace: 'nowrap' as const }}>{n.time}</span>
                          {!n.read && <div style={{ width: 7, height: 7, borderRadius: '50%', background: br, flexShrink: 0 }} />}
                        </div>
                      </div>
                      <div style={{ fontSize: 13, color: t.tSec, lineHeight: 1.45, marginBottom: 6 }}>{n.body}</div>
                      {/* Type badge */}
                      <span style={{
                        fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.06em',
                        padding: '2px 8px', borderRadius: 4,
                        color: n.type === 'trips' ? br : n.type === 'admin' ? '#1A7AC4' : n.type === 'alert' ? '#E8A800' : t.tMut,
                        background: n.type === 'trips' ? t.brBg : n.type === 'admin' ? t.iBg : n.type === 'alert' ? t.wBg : t.bgSec,
                      }}>
                        {n.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}