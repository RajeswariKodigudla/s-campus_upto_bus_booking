import { useState } from 'react';
import {
  IdCard, Clock, XCircle, IndianRupee, Plus, Download, Eye, Pencil,
  Trash2, Bell, RefreshCw, CheckCircle2, X, MapPin,
  MoreHorizontal, Send, FileText, Check, MessageSquare,
} from 'lucide-react';
import type { AdminT, BusPass } from '../adminBusData';
import { PASSES } from '../adminBusData';
import { TH_STYLE, badgeStyle, avatarStyle } from '../tableStyles';

type PassFilter = 'all' | 'active' | 'expiring' | 'expired' | 'suspended';

// ── View Pass Modal ────────────────────────────────────────────────────────────
function ViewPassModal({ p, t, onClose }: { p: BusPass; t: AdminT; onClose: () => void }) {
  const statusColor = p.status === 'active' ? '#2E9E2E' : p.status === 'expiring' ? '#E8A800' : '#D93030';
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 20, width: '100%', maxWidth: 480, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', maxHeight: '92vh', overflowY: 'auto' };
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ height: 4, background: `linear-gradient(90deg,${statusColor},${statusColor}88)`, borderRadius: '20px 20px 0 0' }} />
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: '#fff' }}>{p.initials}</div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>{p.studentName}</div>
              <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono',monospace", color: t.tMut }}>{p.studentRoll}</div>
            </div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          {[
            ['Pass ID', p.passId], ['Pass Type', p.passType + ' Pass'],
            ['Route', p.route + ' — ' + p.routeName], ['Stop', p.stop],
            ['Valid Till', p.validTill], ['Days Remaining', p.daysRemaining < 0 ? `${Math.abs(p.daysRemaining)}d expired` : `${p.daysRemaining}d left`],
            ['Amount', p.amount], ['Payment', p.payStatus],
          ].map(([k, v]) => (
            <div key={k} style={{ background: t.bgSec, borderRadius: 9, padding: '10px 12px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{k}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: k === 'Pass ID' ? '#F54E02' : t.tPri, fontFamily: k === 'Pass ID' ? "'JetBrains Mono',monospace" : 'inherit' }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 9, background: p.status === 'active' ? 'rgba(46,158,46,0.08)' : p.status === 'expiring' ? 'rgba(232,168,0,0.08)' : 'rgba(217,48,48,0.08)', marginBottom: 20 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: statusColor }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: statusColor, textTransform: 'capitalize' }}>{p.status === 'expiring' ? 'Expiring Soon' : p.status.charAt(0).toUpperCase() + p.status.slice(1)}</span>
        </div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div></div>
  );
}

// ── Edit Pass Modal ────────────────────────────────────────────────────────────
function EditPassModal({ p, t, onClose }: { p: BusPass; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 20, width: '100%', maxWidth: 480, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', maxHeight: '92vh', overflowY: 'auto' };
  const inp: React.CSSProperties = { width: '100%', height: 40, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 12px', outline: 'none', boxSizing: 'border-box' };
  const lbl = (text: string) => <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{text}</div>;
  if (done) return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ padding: 32, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Check size={26} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Pass Updated!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>{p.passId} for {p.studentName} has been updated.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div></div>
  );
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ height: 4, background: 'linear-gradient(90deg,#F54E02,#C93A00)', borderRadius: '20px 20px 0 0' }} />
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Pencil size={18} color="#F54E02" /></div>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Edit Pass</div><div style={{ fontSize: 12, color: t.tMut }}>{p.passId} · {p.studentName}</div></div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={14} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Route')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }} defaultValue={p.route}>{['Route 01', 'Route 02', 'Route 03', 'Route 04', 'Route 05'].map(r => <option key={r}>{r}</option>)}</select></div>
            <div>{lbl('Stop')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }} defaultValue={p.stop}>{['Stop 1','Stop 2','Stop 3','Stop 4','Stop 5','Stop 6','Stop 7','Stop 8'].map(s => <option key={s}>{s}</option>)}</select></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>{lbl('Valid From')}<input type="date" style={{ ...inp, colorScheme: 'dark' }} defaultValue="2026-04-01" /></div>
            <div>{lbl('Valid Till')}<input type="date" style={{ ...inp, colorScheme: 'dark' }} defaultValue="2026-04-30" /></div>
          </div>
          <div>{lbl('Pass Status')}<select style={{ ...inp, cursor: 'pointer', appearance: 'none' }} defaultValue={p.status}>{['active','expiring','suspended'].map(s => <option key={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}</select></div>
          <div>{lbl('Admin Notes')}<textarea rows={2} style={{ ...inp, height: 'auto', padding: '9px 12px', resize: 'none' }} placeholder="Optional notes..." /></div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button onClick={() => setDone(true)} style={{ flex: 1, height: 46, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Save Changes</button>
          <button onClick={onClose} style={{ flex: 1, height: 46, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </div></div>
  );
}

// ── Renew Pass Modal ───────────────────────────────────────────────────────────
function RenewPassModal({ p, t, onClose }: { p: BusPass; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 20, width: '100%', maxWidth: 420, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', padding: 24 };
  if (done) return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><CheckCircle2 size={28} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#2E9E2E', marginBottom: 6 }}>Pass Renewed!</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>{p.passId} extended to 31 May 2026. Student notified.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div></div>
  );
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><RefreshCw size={18} color="#F54E02" /></div>
          <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Renew Pass</div>
        </div>
        <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={13} /></button>
      </div>
      <div style={{ background: t.bgSec, borderRadius: 10, padding: '12px 14px', marginBottom: 16 }}>
        {[['Student', p.studentName], ['Pass ID', p.passId], ['Current Expiry', p.validTill], ['Route', p.route]].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
            <span style={{ fontSize: 13, color: t.tSec }}>{k}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: t.tPri }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ background: t.bgSec, borderRadius: 10, padding: '12px 14px', marginBottom: 20, borderLeft: '3px solid #F54E02' }}>
        <div style={{ fontSize: 12, color: t.tMut, marginBottom: 4 }}>New validity period</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: t.tPri }}>1 May 2026 — 31 May 2026</div>
        <div style={{ fontSize: 13, color: '#F54E02', fontWeight: 600, marginTop: 4 }}>{p.amount} (same rate)</div>
      </div>
      <button onClick={() => setDone(true)} style={{ width: '100%', height: 48, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', marginBottom: 8, boxShadow: '0 4px 14px rgba(245,78,2,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <RefreshCw size={15} /> Confirm Renewal
      </button>
      <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
    </div></div>
  );
}

// ── Message / Reminder Modal ──────────────────────────────────────────────────
function MessageModal({ p, t, onClose, isReminder }: { p: BusPass; t: AdminT; onClose: () => void; isReminder?: boolean }) {
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState(isReminder ? `Your bus pass ${p.passId} expires on ${p.validTill}. Please renew at the college finance office or via S-Campus app.` : '');
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 20, width: '100%', maxWidth: 440, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', padding: 24 };
  if (sent) return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Check size={26} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>{isReminder ? 'Reminder Sent!' : 'Message Sent!'}</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 24 }}>{p.studentName} has been notified via SMS and app.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div></div>
  );
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{isReminder ? <Bell size={18} color="#F54E02" /> : <MessageSquare size={18} color="#F54E02" />}</div>
          <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>{isReminder ? 'Send Reminder' : 'Message Student'}</div><div style={{ fontSize: 12, color: t.tMut }}>to {p.studentName}</div></div>
        </div>
        <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={13} /></button>
      </div>
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>Message</div>
        <textarea rows={4} value={msg} onChange={e => setMsg(e.target.value)} style={{ width: '100%', borderRadius: 10, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '10px 12px', resize: 'none', outline: 'none', fontFamily: "'Inter',sans-serif", boxSizing: 'border-box' }} />
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['SMS', 'App Notification', 'Email'].map(ch => (
          <label key={ch} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 7, border: `1px solid ${t.border}`, cursor: 'pointer', fontSize: 12, color: t.tSec }}>
            <input type="checkbox" defaultChecked={ch !== 'Email'} style={{ accentColor: '#F54E02' }} /> {ch}
          </label>
        ))}
      </div>
      <button onClick={() => setSent(true)} disabled={!msg.trim()} style={{ width: '100%', height: 46, borderRadius: 10, border: 'none', background: msg.trim() ? '#F54E02' : t.bgSec, color: msg.trim() ? '#fff' : t.tMut, fontSize: 14, fontWeight: 600, cursor: msg.trim() ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
        <Send size={15} /> Send {isReminder ? 'Reminder' : 'Message'}
      </button>
      <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
    </div></div>
  );
}

// ── Delete Pass Modal ──────────────────────────────────────────────────────────
function DeletePassModal({ p, t, onClose }: { p: BusPass; t: AdminT; onClose: () => void }) {
  const [done, setDone] = useState(false);
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 20, width: '100%', maxWidth: 400, boxShadow: '0 24px 64px rgba(0,0,0,0.4)', padding: 28 };
  if (done) return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}><Trash2 size={22} color="#D93030" /></div>
        <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri, marginBottom: 8 }}>Pass Deleted</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 20 }}>{p.passId} has been permanently removed.</div>
        <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Close</button>
      </div>
    </div></div>
  );
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(217,48,48,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}><Trash2 size={22} color="#D93030" /></div>
        <div style={{ fontSize: 17, fontWeight: 700, color: t.tPri, marginBottom: 6 }}>Delete Pass?</div>
        <div style={{ fontSize: 13, color: t.tSec }}>This will permanently delete <strong>{p.passId}</strong> for {p.studentName}.</div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
        <button onClick={() => setDone(true)} style={{ flex: 1, height: 44, borderRadius: 10, border: '1px solid rgba(217,48,48,0.3)', background: 'rgba(217,48,48,0.1)', color: '#D93030', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Delete Pass</button>
      </div>
    </div></div>
  );
}

// ── Issue Pass Modal ──────────────────────────────────────────────────────────
function IssuePassModal({ t, onClose }: { t: AdminT; onClose: () => void }) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [passType, setPassType] = useState<'Monthly' | 'One-Time'>('Monthly');
  const overlay: React.CSSProperties = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 };
  const modal: React.CSSProperties = { background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 18, width: '100%', maxWidth: 520, padding: 28, boxShadow: '0 24px 64px rgba(0,0,0,0.35)', maxHeight: '90vh', overflowY: 'auto' };
  const inp: React.CSSProperties = { width: '100%', height: 40, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 12px', outline: 'none', boxSizing: 'border-box' };
  const lbl: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: t.tSec, marginBottom: 6, display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' };
  if (step === 'success') return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ textAlign: 'center', padding: '16px 0 24px' }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(46,158,46,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}><CheckCircle2 size={28} color="#2E9E2E" /></div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#2E9E2E', marginBottom: 8 }}>Pass Generated!</div>
        <div style={{ fontSize: 13, color: t.tSec, lineHeight: 1.6 }}>Pass <strong>BUS-2024-0848</strong> issued for Priya Sharma.<br />Student notified via SMS and app.</div>
      </div>
      <button onClick={onClose} style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 14, cursor: 'pointer' }}>Close</button>
    </div></div>
  );
  return (
    <div style={overlay} onClick={onClose}><div style={modal} onClick={e => e.stopPropagation()}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IdCard size={20} color="#F54E02" /></div>
          <div><div style={{ fontSize: 17, fontWeight: 700, color: t.tPri }}>Issue New Pass</div><div style={{ fontSize: 12, color: t.tMut }}>Generate a bus pass for a student</div></div>
        </div>
        <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: t.bgSec, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.tMut }}><X size={15} /></button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div><span style={lbl}>Student</span><input style={inp} placeholder="Search by name or roll no..." /></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div><span style={lbl}>Route</span><select style={{ ...inp, cursor: 'pointer', appearance: 'none' }}><option>Route 03 — East Corridor</option><option>Route 01 — North Campus</option></select></div>
          <div><span style={lbl}>Pickup Stop</span><select style={{ ...inp, cursor: 'pointer', appearance: 'none' }}><option>Stop 4 — Vadapalani</option><option>Stop 1 — S-Campus Gate</option></select></div>
        </div>
        <div>
          <span style={lbl}>Pass Type</span>
          <div style={{ display: 'flex', background: t.bgSec, padding: 3, borderRadius: 9, border: `1px solid ${t.border}` }}>
            {(['Monthly', 'One-Time'] as const).map(type => (
              <button key={type} onClick={() => setPassType(type)} style={{ flex: 1, height: 36, borderRadius: 7, border: 'none', background: passType === type ? '#F54E02' : 'transparent', color: passType === type ? '#fff' : t.tSec, fontSize: 13, fontWeight: passType === type ? 600 : 400, cursor: 'pointer' }}>{type} Pass</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div><span style={lbl}>Valid From</span><input type="date" style={inp} defaultValue="2026-04-05" /></div>
          <div><span style={lbl}>Valid Till</span><input type="date" style={inp} defaultValue="2026-04-30" /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div><span style={lbl}>Amount</span><input style={{ ...inp, background: t.bgApp, color: t.tSec }} value="₹1,085.60" readOnly /></div>
          <div><span style={lbl}>Payment</span><select style={{ ...inp, cursor: 'pointer', appearance: 'none' }}><option>Online — Paid</option><option>Pay at College</option><option>Scholarship</option></select></div>
        </div>
        <div><span style={lbl}>Notes (optional)</span><textarea rows={2} style={{ ...inp, height: 'auto', padding: '9px 12px', resize: 'none' }} placeholder="Add admin notes..." /></div>
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button onClick={() => setStep('success')} style={{ width: '100%', height: 48, borderRadius: 10, border: 'none', background: '#F54E02', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 16px rgba(245,78,2,0.3)' }}><IdCard size={16} /> Generate Pass</button>
        <button onClick={onClose} style={{ width: '100%', height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
      </div>
    </div></div>
  );
}

// ── Validity bar ──────────────────────────────────────────────────────────────
function ValidityBar({ days }: { days: number }) {
  const pct = Math.max(0, Math.min(100, (days / 30) * 100));
  const color = days > 20 ? '#2E9E2E' : days > 7 ? '#B07D0A' : '#D93030';
  const label = days < 0 ? `${Math.abs(days)}d ago` : days === 0 ? 'Today' : `${days}d left`;
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color, marginBottom: 4 }}>{label}</div>
      <div style={{ height: 4, borderRadius: 999, background: 'rgba(138,132,128,0.15)' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 999 }} />
      </div>
    </div>
  );
}

function passBadge(status: BusPass['status']) {
  const v = status === 'active' ? 'green' : status === 'expiring' ? 'amber' : status === 'expired' ? 'red' : 'muted';
  const l = status === 'active' ? 'Active' : status === 'expiring' ? 'Expiring' : status === 'expired' ? 'Expired' : 'Suspended';
  return <span style={badgeStyle(v as any)}>{l}</span>;
}

// ── Row three-dot menu ────────────────────────────────────────────────────────
function PassRowMenu({ p, t, onView, onEdit, onRemind, onRenew, onMessage, onDelete }: {
  p: BusPass; t: AdminT;
  onView: () => void; onEdit: () => void; onRemind: () => void;
  onRenew: () => void; onMessage: () => void; onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  type Item = { icon: any; label: string; action: () => void; primary?: boolean; danger?: boolean; divider?: boolean };
  const items: Item[] = [
    { icon: Eye,      label: 'View Details',      action: onView    },
    { icon: Pencil,   label: 'Edit Pass',          action: onEdit    },
    ...(p.status === 'expiring' ? [{ icon: Bell,      label: 'Send Reminder', action: onRemind, primary: true }] : []),
    ...(p.status === 'expired' || p.status === 'suspended' ? [{ icon: RefreshCw, label: 'Renew Pass', action: onRenew, primary: true }] : []),
    { icon: Send,     label: 'Message Student',   action: onMessage },
    { icon: FileText, label: 'Download Pass PDF', action: () => {}  },
    { icon: Trash2,   label: 'Delete Pass',       action: onDelete, danger: true, divider: true },
  ];
  return (
    <div style={{ position: 'relative' }} onMouseLeave={() => setTimeout(() => setOpen(false), 250)}>
      <button onClick={e => { e.stopPropagation(); setOpen(p => !p); }}
        style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${open ? t.border : 'transparent'}`, background: open ? t.bgSec : 'transparent', color: t.tMut, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.12s' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = t.bgSec; (e.currentTarget as HTMLElement).style.borderColor = t.border; }}
        onMouseLeave={e => { if (!open) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'transparent'; } }}>
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 192 }}>
          {items.map(item => (
            <div key={item.label}>
              {item.divider && <div style={{ height: 1, background: t.border, margin: '4px 0' }} />}
              <button onClick={() => { item.action(); setOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '8px 10px', border: 'none', background: 'transparent', color: item.danger ? '#D93030' : item.primary ? '#F54E02' : t.tPri, fontSize: 13, cursor: 'pointer', borderRadius: 7, textAlign: 'left' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = item.danger ? 'rgba(217,48,48,0.08)' : t.bgSec}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <item.icon size={14} color={item.danger ? '#D93030' : item.primary ? '#F54E02' : t.tMut} />{item.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export function PassesSection({ t }: { t: AdminT }) {
  const [filter,     setFilter]     = useState<PassFilter>('all');
  const [showModal,  setShowModal]  = useState(false);
  const [viewPass,   setViewPass]   = useState<BusPass | null>(null);
  const [editPass,   setEditPass]   = useState<BusPass | null>(null);
  const [remindPass, setRemindPass] = useState<BusPass | null>(null);
  const [renewPass,  setRenewPass]  = useState<BusPass | null>(null);
  const [msgPass,    setMsgPass]    = useState<BusPass | null>(null);
  const [deletePass, setDeletePass] = useState<BusPass | null>(null);

  const filtered = filter === 'all' ? PASSES : PASSES.filter(p => p.status === filter);
  const counts = {
    all: PASSES.length, active: PASSES.filter(p => p.status === 'active').length,
    expiring: PASSES.filter(p => p.status === 'expiring').length,
    expired: PASSES.filter(p => p.status === 'expired').length,
    suspended: PASSES.filter(p => p.status === 'suspended').length,
  };
  const COLS = '44px 1fr 160px 150px 100px 90px 100px 44px';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {showModal   && <IssuePassModal  t={t} onClose={() => setShowModal(false)} />}
      {viewPass    && <ViewPassModal   p={viewPass}   t={t} onClose={() => setViewPass(null)}   />}
      {editPass    && <EditPassModal   p={editPass}   t={t} onClose={() => setEditPass(null)}   />}
      {remindPass  && <MessageModal    p={remindPass} t={t} onClose={() => setRemindPass(null)} isReminder />}
      {renewPass   && <RenewPassModal  p={renewPass}  t={t} onClose={() => setRenewPass(null)}  />}
      {msgPass     && <MessageModal    p={msgPass}    t={t} onClose={() => setMsgPass(null)}    />}
      {deletePass  && <DeletePassModal p={deletePass} t={t} onClose={() => setDeletePass(null)} />}

      {/* ── Page header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Pass Management</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}><strong style={{ color: '#B07D0A', fontWeight: 600 }}>{counts.expiring} expiring</strong> within 30 days · <strong style={{ color: '#D93030', fontWeight: 600 }}>{counts.expired} expired</strong> not renewed.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}><Download size={14} /> Export</button>
          <button onClick={() => setShowModal(true)} style={{ height: 38, padding: '0 16px', borderRadius: 9, border: 'none', background: '#F54E02', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}><Plus size={14} /> Issue New Pass</button>
        </div>
      </div>

      {/* ── KPI cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { Icon: IdCard,      label: 'Active Passes',   value: counts.active,    sub: 'across all routes',  color: '#2E9E2E', bg: 'rgba(46,158,46,0.1)'  },
          { Icon: Clock,       label: 'Expiring Soon',   value: counts.expiring,  sub: 'within 30 days',     color: '#B07D0A', bg: 'rgba(232,168,0,0.1)'  },
          { Icon: XCircle,     label: 'Expired',         value: counts.expired,   sub: 'not renewed yet',    color: '#D93030', bg: 'rgba(217,48,48,0.1)'  },
          { Icon: IndianRupee, label: 'Monthly Revenue', value: '₹10.16L',        sub: 'from pass fees',     color: '#F54E02', bg: 'rgba(245,78,2,0.1)'   },
        ].map(({ Icon, label, value, sub, color, bg }) => (
          <div key={label} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}><Icon size={20} color={color} /></div>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.065em', marginBottom: 5 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", lineHeight: 1, marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 12, color: t.tSec }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* ── Filter pills ── */}
      <div style={{ display: 'flex', gap: 6 }}>
        {([
          { key: 'all', label: 'All', count: counts.all },
          { key: 'active', label: 'Active', count: counts.active },
          { key: 'expiring', label: 'Expiring Soon', count: counts.expiring },
          { key: 'expired', label: 'Expired', count: counts.expired },
          { key: 'suspended', label: 'Suspended', count: counts.suspended },
        ] as { key: PassFilter; label: string; count: number }[]).map(({ key, label, count }) => {
          const isActive = filter === key;
          return (
            <button key={key} onClick={() => setFilter(key)}
              style={{ height: 34, padding: '0 12px', borderRadius: 8, border: isActive ? 'none' : `1px solid ${t.border}`, background: isActive ? '#F54E02' : 'transparent', color: isActive ? '#fff' : t.tSec, fontSize: 12, fontWeight: isActive ? 600 : 400, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
              {label}
              <span style={{ fontSize: 10, background: isActive ? 'rgba(255,255,255,0.25)' : t.bgSec, color: isActive ? '#fff' : t.tMut, borderRadius: 999, padding: '1px 6px' }}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* ── Table ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, height: 44, padding: '0 20px', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
          {['', 'Student', 'Pass · Route', 'Type · Valid Till', 'Days Left', 'Amount', 'Status', ''].map((h, idx) => (
            <span key={idx} style={{ ...TH_STYLE, color: t.tMut, display: 'flex', alignItems: 'center' }}>{h}</span>
          ))}
        </div>
        {filtered.map((p, i) => {
          const accentColor = p.status === 'expiring' ? '#B07D0A' : p.status === 'expired' || p.status === 'suspended' ? '#D93030' : 'transparent';
          return (
            <div key={p.id}
              style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, alignItems: 'center', minHeight: 64, padding: '10px 20px', borderBottom: i < filtered.length - 1 ? `1px solid ${t.border}` : 'none', borderLeft: `3px solid ${accentColor}`, transition: 'background 0.12s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
              <div style={avatarStyle(36)}>{p.initials}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.studentName}</div>
                <div style={{ fontSize: 11, color: t.tMut }}>{p.studentRoll}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: t.tMut, marginBottom: 3, background: t.bgSec, padding: '1px 6px', borderRadius: 4, display: 'inline-block' }}>{p.passId}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                  <MapPin size={11} color="#F54E02" />
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#F54E02' }}>{p.route}</span>
                  <span style={{ fontSize: 11, color: t.tMut }}>· {p.stop}</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: t.tPri, marginBottom: 2 }}>{p.passType} Pass</div>
                <div style={{ fontSize: 11, color: t.tMut }}>Till {p.validTill}</div>
              </div>
              <ValidityBar days={p.daysRemaining} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri, marginBottom: 2 }}>{p.amount}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: p.payStatus === 'Paid' ? '#2E9E2E' : '#B07D0A' }}>{p.payStatus}</div>
              </div>
              {passBadge(p.status)}
              <PassRowMenu p={p} t={t}
                onView={() => setViewPass(p)}
                onEdit={() => setEditPass(p)}
                onRemind={() => setRemindPass(p)}
                onRenew={() => setRenewPass(p)}
                onMessage={() => setMsgPass(p)}
                onDelete={() => setDeletePass(p)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
