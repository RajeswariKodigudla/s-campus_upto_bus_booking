import {
  ChevronRight, LogOut, Moon, Sun,
  Bell, Volume2, HelpCircle, Phone,
  Star, Truck, ShieldCheck, Users, Clock, TrendingUp, CheckCircle2,
} from 'lucide-react';
const driverPhoto = { src: '/assets/b4f1978489dcb2881a782f53cdc5f493988e7ee9.png' };
import type { DrvT, View } from '../driverData';

interface Props {
  t: DrvT; isDark: boolean; toggleTheme: () => void;
  soundAlerts: boolean; setSoundAlerts: (v: boolean) => void;
  setView: (v: View) => void;
  navigate: (p: string) => void;
}

function Toggle({ on, onToggle, t }: { on: boolean; onToggle: () => void; t: DrvT }) {
  return (
    <div onClick={onToggle} style={{ width: 44, height: 24, borderRadius: 999, background: on ? '#F54E02' : t.bStr, cursor: 'pointer', position: 'relative' as const, transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute' as const, top: 3, left: on ? 23 : 3, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
    </div>
  );
}

export function ProfileTab({ t, isDark, toggleTheme, soundAlerts, setSoundAlerts, setView, navigate }: Props) {
  const br = t.br;

  const STAT_ICONS = [
    { Icon: Star,         val: '4.8',   lbl: 'Rating', color: br, solid: true  },
    { Icon: Truck,        val: '847',   lbl: 'Trips',  color: br, solid: false },
    { Icon: ShieldCheck,  val: '8 Yrs', lbl: 'Exp.',   color: br, solid: false },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>

      {/* ── Hero strip ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '22px 28px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 20 }}>
        {/* Avatar */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#FFF1EC', border: `3px solid ${br}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: br }}>RK</div>
          <div style={{ position: 'absolute', bottom: 3, right: 3, width: 14, height: 14, borderRadius: '50%', background: '#2E9E2E', border: `2.5px solid ${t.bgCard}` }} />
        </div>

        {/* Name & role */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 22, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.01em', marginBottom: 5 }}>Rajesh Kumar</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5, flexWrap: 'wrap' as const }}>
            <span style={{ fontSize: 13, color: t.tSec }}>Driver · Route 03 — North Campus Loop</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: br, background: t.brBg, border: `1px solid ${t.brBd}`, padding: '2px 9px', borderRadius: 5 }}>● On Duty</span>
          </div>
          <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono',monospace", color: t.tMut }}>EMP-DRV-0042</div>
        </div>

        {/* Stats strip */}
        <div style={{ display: 'flex', background: t.bgSec, borderRadius: 12, overflow: 'hidden', flexShrink: 0, border: `1px solid ${t.border}` }}>
          {STAT_ICONS.map((s, i) => (
            <div key={i} style={{ padding: '14px 22px', textAlign: 'center' as const, borderRight: i < 2 ? `1px solid ${t.border}` : 'none', minWidth: 88 }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 5 }}>
                <s.Icon size={16} color={s.color} fill={s.solid ? s.color : 'none'} />
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif" }}>{s.val}</div>
              <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Two-column grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' }}>

        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Assignment */}
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px 22px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 16 }}>My Assignment</div>
            {[
              { l: 'Route',    v: 'Route 03 — North Campus Loop', mono: false },
              { l: 'Bus No.',  v: 'TN-05-AB-1234',                 mono: true  },
              { l: 'Bus Type', v: '52-seater · AC · Diesel',       mono: false },
              { l: 'Stops',    v: '12 stops · 28.4 km',            mono: false },
              { l: 'Days',     v: 'Mon–Sat · 3 trips/day',         mono: false },
            ].map(({ l, v, mono }, i, arr) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < arr.length - 1 ? `1px solid ${t.border}` : 'none' }}>
                <span style={{ fontSize: 13, color: t.tSec, flexShrink: 0 }}>{l}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: t.tPri, fontFamily: mono ? "'JetBrains Mono',monospace" : 'inherit', textAlign: 'right' as const, marginLeft: 12 }}>{v}</span>
              </div>
            ))}

            <div style={{ height: 1, background: t.border, margin: '16px 0 14px' }} />
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 12 }}>Licence</div>
            {[
              { l: 'Licence No.', v: 'TN-05-2019-0042819', special: false, mono: true  },
              { l: 'Status',      v: '● Valid',             special: true,  mono: false },
              { l: 'Expires',     v: '15 Aug 2027',         special: false, mono: false },
            ].map(({ l, v, special, mono }, i) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? `1px solid ${t.border}` : 'none' }}>
                <span style={{ fontSize: 13, color: t.tSec }}>{l}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: special ? '#2E9E2E' : t.tPri, fontFamily: mono ? "'JetBrains Mono',monospace" : 'inherit' }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Today's summary */}
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>

            {/* Photo hero */}
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <img
                src={driverPhoto.src}
                alt="Rajesh Kumar on duty"
                style={{ width: '100%', height: 180, objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
              {/* Gradient overlays */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.25) 0%, transparent 50%)' }} />

              {/* Date badge — top left */}
              <div style={{ position: 'absolute', top: 12, left: 14 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.9)', background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)', padding: '4px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.12)' }}>
                  Thursday, Apr 3 · 2025–26
                </span>
              </div>

              {/* On Duty badge — top right */}
              <div style={{ position: 'absolute', top: 12, right: 14 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#2E9E2E', background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)', padding: '4px 10px', borderRadius: 6, border: '1px solid rgba(46,158,46,0.4)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span className="drv-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block' }} />
                  On Duty
                </span>
              </div>

              {/* Bottom overlay — name + route */}
              <div style={{ position: 'absolute', bottom: 12, left: 14, right: 14, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 2 }}>Rajesh Kumar</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>Route 03 — North Campus Loop</div>
                </div>
                <div style={{ background: 'rgba(245,78,2,0.9)', borderRadius: 7, padding: '5px 11px', backdropFilter: 'blur(4px)' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>TN-05-AB-1234</div>
                </div>
              </div>
            </div>

            {/* Summary label */}
            <div style={{ padding: '16px 20px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em' }}>Today's Summary</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#2E9E2E', background: t.sBg, padding: '2px 9px', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle2 size={11} /> 2 trips done
              </span>
            </div>

            {/* Stat tiles */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '0 16px 16px' }}>
              {[
                { Icon: Users,      val: '80',   lbl: 'Students transported', accent: true  },
                { Icon: CheckCircle2, val: '94%', lbl: 'On-time score',        accent: false },
                { Icon: TrendingUp, val: '48.2', lbl: 'km driven',             accent: false },
                { Icon: Clock,      val: '6h 15m', lbl: 'Duty hours today',    accent: false },
              ].map((s, i) => (
                <div key={i} style={{
                  background: s.accent ? t.brBg : t.bgSec,
                  border: `1px solid ${s.accent ? t.brBd : t.border}`,
                  borderRadius: 10, padding: '14px',
                  display: 'flex', flexDirection: 'column', gap: 8,
                }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: s.accent ? 'rgba(245,78,2,0.18)' : t.bgCard, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <s.Icon size={15} color={s.accent ? '#F54E02' : t.tSec} />
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: s.accent ? '#F54E02' : t.tPri, fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontSize: 11, color: t.tMut, marginTop: 4, lineHeight: 1.4 }}>{s.lbl}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Preferences */}
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px 22px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 6 }}>Preferences</div>
            {[
              {
                Icon: isDark ? Moon : Sun,
                label: 'Dark Mode',
                right: <Toggle on={isDark} onToggle={toggleTheme} t={t} />,
              },
              {
                Icon: Bell,
                label: 'Notifications',
                right: (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontSize: 13, color: t.tMut }}>On</span>
                    <ChevronRight size={14} color={t.tMut} />
                  </div>
                ),
              },
              {
                Icon: Volume2,
                label: 'Trip Sound Alerts',
                right: <Toggle on={soundAlerts} onToggle={() => setSoundAlerts(!soundAlerts)} t={t} />,
              },
            ].map((row, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: i < 2 ? `1px solid ${t.border}` : 'none' }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <row.Icon size={17} color={t.tSec} />
                </div>
                <span style={{ flex: 1, fontSize: 14, color: t.tPri }}>{row.label}</span>
                {row.right}
              </div>
            ))}
          </div>

          {/* Support */}
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px 22px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 6 }}>Help & Support</div>
            {[
              { Icon: HelpCircle, label: 'Help & FAQ' },
              { Icon: Phone,      label: 'Call Transport Office' },
            ].map((row, i) => (
              <button key={i} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', background: 'none', border: 'none', borderBottom: i < 1 ? `1px solid ${t.border}` : 'none', cursor: 'pointer', textAlign: 'left' as const }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <row.Icon size={17} color={t.tSec} />
                </div>
                <span style={{ flex: 1, fontSize: 14, color: t.tPri }}>{row.label}</span>
                <ChevronRight size={14} color={t.tMut} />
              </button>
            ))}
          </div>

          {/* App version */}
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '16px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: t.tPri }}>S-Campus Driver App</div>
              <div style={{ fontSize: 11, color: t.tMut, marginTop: 2, fontFamily: "'JetBrains Mono',monospace" }}>v2.1.4 · Build 240402</div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#2E9E2E', background: 'rgba(46,158,46,0.12)', padding: '3px 10px', borderRadius: 5 }}>Up to date</span>
          </div>

          {/* Sign Out */}
          <button onClick={() => navigate('/')}
            style={{ width: '100%', height: 50, borderRadius: 12, border: `1px solid ${t.danger}`, background: t.dBg, color: t.danger, fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transition: 'all 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#D93030'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = t.dBg; (e.currentTarget as HTMLElement).style.color = t.danger; }}
          >
            <LogOut size={17} />
            Sign Out of S-Campus
          </button>
        </div>
      </div>
    </div>
  );
}