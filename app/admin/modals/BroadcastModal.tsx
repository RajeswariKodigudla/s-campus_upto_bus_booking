import { useState } from 'react';
import {
  Megaphone, X, CheckCircle2, Bell, MessageSquare, Mail,
  ChevronDown, Users, Bus, AlertTriangle, MapPin,
} from 'lucide-react';
import type { AdminT } from '../adminBusData';

interface Props { t: AdminT; onClose: () => void; }

const ALERT_TYPES = [
  { id: 'delay',    label: 'Bus Delay',     icon: '🕐' },
  { id: 'cancel',   label: 'Cancellation',  icon: '🚫' },
  { id: 'route',    label: 'Route Change',  icon: '🔀' },
  { id: 'notice',   label: 'General Notice',icon: '📢' },
  { id: 'emergency',label: 'Emergency',     icon: '🚨' },
];

const ROUTES = ['All Routes', 'Route 01', 'Route 02', 'Route 03', 'Route 04', 'Route 05'];

const TEMPLATES: Record<string, string> = {
  delay:    'Bus Route {route} is delayed by approximately {mins} minutes due to traffic. Please wait at your stop.',
  cancel:   'Bus service for Route {route} is cancelled today. Please arrange alternate transport.',
  route:    'Route {route} has been temporarily changed. Please check the updated route map in the app.',
  notice:   'Important transport update from Sharda University. Please read carefully.',
  emergency:'Emergency: All bus services have been suspended. Please stay at your current location.',
};

export function BroadcastModal({ t, onClose }: Props) {
  const [students,  setStudents]  = useState(true);
  const [parents,   setParents]   = useState(true);
  const [drivers,   setDrivers]   = useState(false);
  const [alertType, setAlertType] = useState('delay');
  const [targetRoute, setTarget]  = useState('All Routes');
  const [message,   setMessage]   = useState('');
  const [appOn,     setAppOn]     = useState(true);
  const [smsOn,     setSmsOn]     = useState(true);
  const [emailOn,   setEmailOn]   = useState(false);
  const [sent,      setSent]      = useState(false);
  const [showRouteDD, setRouteDD] = useState(false);

  const total = (students ? 847 : 0) + (parents ? 812 : 0) + (drivers ? 12 : 0);
  const canSend = message.trim().length > 0 && total > 0;
  const currentType = ALERT_TYPES.find(a => a.id === alertType)!;

  const useTemplate = () => setMessage(TEMPLATES[alertType] || '');

  const overlay: React.CSSProperties = {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.65)',
    backdropFilter: 'blur(4px)',
    zIndex: 9000, display: 'flex',
    alignItems: 'center', justifyContent: 'center', padding: 20,
  };
  const modal: React.CSSProperties = {
    background: t.bgCard,
    border: `1px solid ${t.border}`,
    borderRadius: 22,
    width: '100%', maxWidth: 580,
    boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
    maxHeight: '92vh', overflowY: 'auto',
    scrollbarWidth: 'none',
  };
  const sLabel: React.CSSProperties = {
    fontSize: 11, fontWeight: 700, color: t.tMut,
    textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8, display: 'block',
  };
  const inputStyle: React.CSSProperties = {
    width: '100%', height: 40, borderRadius: 10,
    border: `1px solid ${t.border}`, background: t.bgSec,
    color: t.tPri, fontSize: 13, padding: '0 12px',
    outline: 'none', boxSizing: 'border-box',
  };

  if (sent) return (
    <div style={overlay} onClick={onClose}>
      <div style={{ ...modal, maxWidth: 440, padding: '36px 32px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(245,78,2,0.12)', border: '2px solid rgba(245,78,2,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
          <CheckCircle2 size={30} color="#F54E02" />
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: t.tPri, marginBottom: 8, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em' }}>Broadcast Sent!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 6, lineHeight: 1.6 }}>
          <strong style={{ color: currentType.icon }}>{currentType.label}</strong> alert delivered to{' '}
          <strong style={{ color: '#F54E02' }}>{total.toLocaleString()} recipients</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
          {appOn  && <span style={{ fontSize: 11, color: '#F54E02', background: 'rgba(245,78,2,0.1)', padding: '3px 10px', borderRadius: 6, fontWeight: 600 }}>App</span>}
          {smsOn  && <span style={{ fontSize: 11, color: '#2E9E2E', background: 'rgba(46,158,46,0.1)',  padding: '3px 10px', borderRadius: 6, fontWeight: 600 }}>SMS</span>}
          {emailOn && <span style={{ fontSize: 11, color: '#1A7AC4', background: 'rgba(26,122,196,0.1)', padding: '3px 10px', borderRadius: 6, fontWeight: 600 }}>Email</span>}
        </div>
        <button onClick={onClose} style={{ width: '100%', height: 46, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
          Close
        </button>
      </div>
    </div>
  );

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>

        {/* ── Orange accent strip ── */}
        <div style={{ height: 4, background: 'linear-gradient(90deg, #F54E02, #C93A00, #F54E02)', backgroundSize: '200% 100%' }} />

        <div style={{ padding: '22px 26px 26px' }}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(245,78,2,0.12)', border: '1px solid rgba(245,78,2,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Megaphone size={20} color="#F54E02" />
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri, letterSpacing: '-0.01em', fontFamily: "'DM Sans',sans-serif" }}>Broadcast Alert</div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>Send transport update to selected recipients</div>
              </div>
            </div>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}>
              <X size={15} />
            </button>
          </div>

          {/* ── Recipients ── */}
          <div style={{ marginBottom: 18 }}>
            <span style={sLabel}>Recipients</span>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { label: 'Students', count: 847, icon: Users, active: students, toggle: () => setStudents(p => !p) },
                { label: 'Parents',  count: 812, icon: Users, active: parents,  toggle: () => setParents(p  => !p) },
                { label: 'Drivers',  count: 12,  icon: Bus,   active: drivers,  toggle: () => setDrivers(p  => !p) },
              ].map(seg => (
                <button key={seg.label} onClick={seg.toggle}
                  style={{ flex: 1, padding: '10px 8px', borderRadius: 11, border: `1.5px solid ${seg.active ? '#F54E02' : t.border}`, background: seg.active ? 'rgba(245,78,2,0.08)' : 'transparent', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transition: 'all 0.15s' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: seg.active ? 'rgba(245,78,2,0.15)' : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <seg.icon size={14} color={seg.active ? '#F54E02' : t.tMut} />
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: seg.active ? t.tPri : t.tMut }}>{seg.count.toLocaleString()}</div>
                  <div style={{ fontSize: 10, color: seg.active ? t.tSec : t.tMut }}>{seg.label}</div>
                </button>
              ))}
            </div>
            {total > 0 && (
              <div style={{ fontSize: 12, color: '#F54E02', fontWeight: 600, textAlign: 'center', marginTop: 8 }}>
                Total reach: {total.toLocaleString()} recipients
              </div>
            )}
          </div>

          {/* ── Alert Type + Target Route ── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
            <div>
              <span style={sLabel}>Alert Type</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {ALERT_TYPES.map(a => (
                  <button key={a.id} onClick={() => setAlertType(a.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 12px', borderRadius: 9, border: `1.5px solid ${alertType === a.id ? '#F54E02' : t.border}`, background: alertType === a.id ? 'rgba(245,78,2,0.08)' : 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s' }}>
                    <span style={{ fontSize: 14 }}>{a.icon}</span>
                    <span style={{ fontSize: 12, fontWeight: alertType === a.id ? 600 : 400, color: alertType === a.id ? t.tPri : t.tSec }}>{a.label}</span>
                    {alertType === a.id && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#F54E02', marginLeft: 'auto' }} />}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Target route */}
              <div>
                <span style={sLabel}>Target Route</span>
                <div style={{ position: 'relative' }}>
                  <button onClick={() => setRouteDD(p => !p)}
                    style={{ ...inputStyle, display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', height: 40 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <MapPin size={12} color="#F54E02" />
                      <span style={{ fontSize: 13, color: t.tPri }}>{targetRoute}</span>
                    </div>
                    <ChevronDown size={13} color={t.tMut} />
                  </button>
                  {showRouteDD && (
                    <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 10, marginTop: 4, zIndex: 100, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
                      {ROUTES.map(r => (
                        <button key={r} onClick={() => { setTarget(r); setRouteDD(false); }}
                          style={{ width: '100%', padding: '10px 14px', textAlign: 'left', background: targetRoute === r ? 'rgba(245,78,2,0.08)' : 'transparent', border: 'none', color: targetRoute === r ? '#F54E02' : t.tPri, fontSize: 13, cursor: 'pointer' }}>
                          {r}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Delivery channels */}
              <div>
                <span style={sLabel}>Channels</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                    { label: 'App Push',  icon: Bell,          active: appOn,   set: setAppOn,   color: '#F54E02' },
                    { label: 'SMS',       icon: MessageSquare, active: smsOn,   set: setSmsOn,   color: '#2E9E2E' },
                    { label: 'Email',     icon: Mail,          active: emailOn, set: setEmailOn, color: '#1A7AC4' },
                  ].map(ch => (
                    <label key={ch.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderRadius: 8, border: `1px solid ${ch.active ? `${ch.color}33` : t.border}`, background: ch.active ? `${ch.color}0D` : 'transparent', cursor: 'pointer', transition: 'all 0.15s' }}>
                      <input type="checkbox" checked={ch.active} onChange={() => ch.set(p => !p)} style={{ accentColor: ch.color, width: 14, height: 14 }} />
                      <ch.icon size={12} color={ch.active ? ch.color : t.tMut} />
                      <span style={{ fontSize: 12, color: ch.active ? t.tPri : t.tMut, fontWeight: ch.active ? 600 : 400 }}>{ch.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Message ── */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={sLabel}>Message</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button onClick={useTemplate} style={{ fontSize: 11, color: '#F54E02', background: 'rgba(245,78,2,0.1)', border: 'none', borderRadius: 6, padding: '3px 10px', cursor: 'pointer', fontWeight: 600 }}>
                  Use Template
                </button>
                <span style={{ fontSize: 11, color: message.length > 280 ? '#D93030' : t.tMut }}>{message.length}/300</span>
              </div>
            </div>
            <textarea value={message} onChange={e => setMessage(e.target.value.slice(0, 300))} rows={4}
              placeholder="Write your alert message here…"
              style={{ width: '100%', borderRadius: 10, border: `1px solid ${message.length > 280 ? '#D93030' : t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '10px 12px', resize: 'none', outline: 'none', fontFamily: "'Inter',sans-serif", boxSizing: 'border-box', lineHeight: 1.6 }} />
          </div>

          {/* ── Notification Preview ── */}
          {message.trim() && (
            <div style={{ background: t.bgSec, borderRadius: 12, padding: '12px 14px', marginBottom: 18, border: `1px solid ${t.border}` }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Preview</div>
              <div style={{ background: '#1C1C1E', borderRadius: 12, padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 12, fontWeight: 900, color: '#fff' }}>S</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>S-Campus Transport</span>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)' }}>now</span>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#fff', marginBottom: 2 }}>
                      {currentType.icon} {currentType.label}
                    </div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>{message.slice(0, 80)}{message.length > 80 ? '…' : ''}</div>
                    {targetRoute !== 'All Routes' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 5 }}>
                        <MapPin size={9} color="rgba(255,255,255,0.4)" />
                        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{targetRoute}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── Send ── */}
          {total === 0 && (
            <div style={{ display: 'flex', gap: 8, padding: '9px 12px', background: 'rgba(232,168,0,0.08)', border: '1px solid rgba(232,168,0,0.25)', borderRadius: 9, marginBottom: 14 }}>
              <AlertTriangle size={14} color="#E8A800" />
              <span style={{ fontSize: 12, color: '#E8A800' }}>Select at least one recipient group.</span>
            </div>
          )}
          <button onClick={() => { if (canSend) setSent(true); }} disabled={!canSend}
            style={{ width: '100%', height: 52, borderRadius: 12, border: 'none', background: canSend ? '#F54E02' : t.bgSec, color: canSend ? '#fff' : t.tMut, fontSize: 14, fontWeight: 700, cursor: canSend ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, marginBottom: 10, boxShadow: canSend ? '0 4px 20px rgba(245,78,2,0.35)' : 'none', transition: 'all 0.2s', letterSpacing: '-0.01em' }}>
            <Megaphone size={16} />
            Send to {total > 0 ? `${total.toLocaleString()} Recipients` : 'Recipients'}
          </button>
          <button onClick={onClose}
            style={{ width: '100%', height: 44, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
