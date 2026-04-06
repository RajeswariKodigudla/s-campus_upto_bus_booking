import { useState } from 'react';
import {
  IdCard, Bus, MapPin, Timer, Navigation, Download, Share2, QrCode,
  AlertTriangle, XCircle, CheckCircle2, RefreshCw, Info, ChevronRight,
  BellRing, Plus, Circle, Clock, Truck,
} from 'lucide-react';
import type { BusT, PassState } from '../busBData';
import { UPCOMING_TRIPS, ROUTE_STOPS_LIVE } from '../busBData';

interface Props {
  t: BusT;
  passState: PassState;
  onBook: () => void;
  onTrack: () => void;
  onCancel?: () => void;
  isParent?: boolean;
}

const childName = 'Priya Sharma';

// ── Status Banner ──────────────────────────────────────────────────────────────
function PassBanner({ t, state, onBook, onTrack, isParent }: {
  t: BusT; state: PassState; onBook: () => void; onTrack: () => void; isParent?: boolean;
}) {
  const br = t.br;
  const personName = isParent ? childName : 'You';

  if (state === 'active') return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'linear-gradient(180deg,#F54E02 0%,#C93A00 100%)' }} />
      <div style={{ padding: '18px 24px 18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: t.brBg, border: `1px solid ${t.brBd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <IdCard size={24} color={br} />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: br, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
              {isParent ? `${childName}'s Bus Pass — Active` : 'Your Bus Pass is Active'}
            </div>
            <div style={{ fontSize: 20, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', marginBottom: 6 }}>BUS-2024-0245</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' as const }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 8, padding: '4px 10px' }}>
                <Truck size={12} color={br} /><span style={{ fontSize: 12, fontWeight: 600, color: br }}>Route 03 — North</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.bgSec, border: `1px solid ${t.border}`, borderRadius: 8, padding: '4px 10px' }}>
                <MapPin size={12} color={t.tSec} /><span style={{ fontSize: 12, color: t.tSec }}>Stop 4 — Vadapalani</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span className="drv-pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block' }} />
                <span style={{ fontSize: 12, color: t.tSec }}>Valid till 30 Apr 2026</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.brBd}`, background: 'transparent', color: br, fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download size={13} /> Download
          </button>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.brBd}`, background: 'transparent', color: br, fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <QrCode size={13} /> View QR
          </button>
          <button onClick={onTrack} style={{ height: 36, padding: '0 14px', borderRadius: 9, border: 'none', background: br, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 2px 10px rgba(245,78,2,0.3)' }}>
            <Navigation size={13} /> Track Bus
          </button>
        </div>
      </div>
    </div>
  );

  if (state === 'noPass') return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '32px 24px', textAlign: 'center' }}>
      <div style={{ width: 64, height: 64, borderRadius: 16, background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
        <Bus size={32} color={t.tMut} />
      </div>
      <div style={{ fontSize: 18, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 6 }}>
        {isParent ? `${childName} has no active bus pass` : 'No active bus pass'}
      </div>
      <div style={{ fontSize: 14, color: t.tSec, marginBottom: 22 }}>
        {isParent ? `Book a pass to activate bus service for ${childName}` : 'Book a pass to access college transport'}
      </div>
      <button onClick={onBook} style={{ height: 48, padding: '0 32px', borderRadius: 10, border: 'none', background: t.br, color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, boxShadow: '0 2px 12px rgba(245,78,2,0.35)' }}>
        <Bus size={16} /> {isParent ? `Book a Pass for ${childName}` : 'Book a Bus Pass'}
      </button>
    </div>
  );

  if (state === 'pendingPayment') return (
    <div style={{ background: t.wBg, border: `1px solid rgba(232,168,0,0.3)`, borderRadius: 14, padding: '18px 24px', display: 'flex', gap: 16 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(232,168,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <AlertTriangle size={22} color="#E8A800" />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#7A5A00', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5 }}>Payment Pending</div>
        <div style={{ fontSize: 14, color: t.tPri, marginBottom: 3 }}>Route 03 — North · Stop 4 — Vadapalani</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 8 }}>Please pay at the college finance office to activate the pass</div>
        <button style={{ fontSize: 13, color: t.br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>View Booking Details <ChevronRight size={13} /></button>
      </div>
    </div>
  );

  if (state === 'pendingApproval') return (
    <div style={{ background: t.iBg, border: `1px solid rgba(26,122,196,0.3)`, borderRadius: 14, padding: '18px 24px', display: 'flex', gap: 16 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(26,122,196,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Timer size={22} color="#1A7AC4" />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#1056A0', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5 }}>Under Admin Review</div>
        <div style={{ fontSize: 14, color: t.tPri, marginBottom: 3 }}>Route 03 — North · Stop 4</div>
        <div style={{ fontSize: 13, color: t.tSec, marginBottom: 3 }}>Payment received. Approval within 1–2 working days.</div>
        <button style={{ fontSize: 13, color: t.br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4 }}>View Details <ChevronRight size={13} /></button>
      </div>
    </div>
  );

  if (state === 'expiringSoon') return (
    <div style={{ background: t.wBg, border: `1.5px solid rgba(232,168,0,0.4)`, borderRadius: 14, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(232,168,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <AlertTriangle size={22} color="#E8A800" />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#7A5A00', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Pass Expires Soon</div>
        <div style={{ fontSize: 13, color: '#7A5A00' }}>Expires in 12 days — 30 Apr 2026. Renew to avoid disruption.</div>
      </div>
      <button onClick={onBook} style={{ height: 36, padding: '0 16px', borderRadius: 9, border: 'none', background: t.br, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        <RefreshCw size={13} /> Renew Now
      </button>
    </div>
  );

  if (state === 'expired') return (
    <div style={{ background: t.dBg, border: `1.5px solid rgba(217,48,48,0.3)`, borderRadius: 14, padding: '18px 24px', display: 'flex', gap: 16 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(217,48,48,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <XCircle size={22} color="#D93030" />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#A52020', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5 }}>Pass Expired</div>
        <div style={{ fontSize: 13, color: '#A52020', marginBottom: 14 }}>
          {isParent ? `${childName}'s` : 'Your'} pass expired on 31 Mar 2026. Cannot board the bus.
        </div>
        <button onClick={onBook} style={{ height: 40, padding: '0 20px', borderRadius: 9, border: 'none', background: t.br, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <RefreshCw size={14} /> Renew Pass Now
        </button>
      </div>
    </div>
  );

  if (state === 'cancelled') return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '28px 24px', textAlign: 'center' }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
        <XCircle size={26} color={t.tMut} />
      </div>
      <div style={{ fontSize: 17, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 5 }}>Booking Cancelled</div>
      <div style={{ fontSize: 13, color: t.tSec, marginBottom: 20 }}>Ref: CNCL-2026-0042</div>
      <button onClick={onBook} style={{ height: 44, padding: '0 24px', borderRadius: 10, border: 'none', background: t.br, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <Bus size={15} /> Book a New Pass
      </button>
    </div>
  );

  return null;
}

// ── QR Pass Card ───────────────────────────────────────────────────────────────
function QRPassCard({ t, isParent }: { t: BusT; isParent?: boolean }) {
  const br = t.br;
  const GRID_FILL = [0,1,5,6,7,8,14,15,16,21,22,28,35,42,43,48,49,50,56,57,62,63,3,11,17,25,31,38,45,53,9,18,27,36];
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IdCard size={16} color={br} />
        </div>
        <span style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>{isParent ? "Child's Bus Pass" : 'My Bus Pass'}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 120, height: 120, border: `1.5px solid ${br}`, borderRadius: 10, background: t.bgSec, display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: 2, padding: 10, marginBottom: 12 }}>
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} style={{ borderRadius: 1, background: GRID_FILL.includes(i) ? t.tPri : 'transparent' }} />
          ))}
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri, marginBottom: 2 }}>Priya Sharma</div>
        <div style={{ fontSize: 12, color: t.tMut, fontFamily: "'JetBrains Mono',monospace", marginBottom: 2 }}>2022CS045</div>
        <div style={{ fontSize: 12, color: t.tSec, marginBottom: 2 }}>Route 03 — North · Stop 4</div>
        <div style={{ fontSize: 12, color: t.tMut, marginBottom: 14 }}>Valid till 30 Apr 2026</div>
        <div style={{ display: 'flex', gap: 8, width: '100%' }}>
          <button style={{ flex: 1, height: 34, borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <Download size={12} /> Download
          </button>
          <button style={{ flex: 1, height: 34, borderRadius: 9, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <Share2 size={12} /> Share
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Upcoming Trips ─────────────────────────────────────────────────────────────
function UpcomingTrips({ t, onBook, onCancel }: { t: BusT; onBook: () => void; onCancel?: () => void }) {
  const trips = UPCOMING_TRIPS;
  const statusCfg = {
    confirmed: { bg: t.sBg,   color: '#1F6E1F', dot: '#2E9E2E', label: 'Confirmed' },
    pending:   { bg: t.wBg,   color: '#7A5A00', dot: '#E8A800', label: 'Pending'   },
    cancelled: { bg: t.dBg,   color: '#A52020', dot: '#D93030', label: 'Cancelled' },
  };
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={16} color={t.br} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Upcoming Trips</div>
            <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>Next 3 booked trips</div>
          </div>
        </div>
        <button onClick={onBook} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 500, color: t.br, background: 'none', border: 'none', cursor: 'pointer' }}>
          + Book more
        </button>
      </div>
      {/* Header row */}
      <div style={{ display: 'grid', gridTemplateColumns: '105px 1fr 80px 55px 90px 80px', padding: '0 16px', height: 36, alignItems: 'center', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
        {['Date', 'Route / Stop', 'Time', 'Seat', 'Status', 'Action'].map(h => (
          <div key={h} style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</div>
        ))}
      </div>
      {trips.length === 0 ? (
        <div style={{ padding: '36px 20px', textAlign: 'center' }}>
          <Bus size={36} color={t.tMut} style={{ marginBottom: 10 }} />
          <div style={{ fontSize: 14, fontWeight: 500, color: t.tPri, marginBottom: 4 }}>No upcoming trips</div>
          <button onClick={onBook} style={{ fontSize: 13, color: t.br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Book a trip →</button>
        </div>
      ) : trips.map((tr, i) => {
        const ss = statusCfg[tr.status];
        return (
          <div key={tr.id} style={{ display: 'grid', gridTemplateColumns: '105px 1fr 80px 55px 90px 80px', padding: '0 16px', height: 50, alignItems: 'center', borderBottom: i < trips.length - 1 ? `1px solid ${t.border}` : 'none', transition: 'background 0.12s' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
            <div style={{ fontSize: 12, color: t.tPri, fontFamily: "'JetBrains Mono',monospace" }}>{tr.date}</div>
            <div><div style={{ fontSize: 13, color: t.tPri }}>{tr.route}</div><div style={{ fontSize: 11, color: t.tMut }}>{tr.stop}</div></div>
            <div style={{ fontSize: 12, color: t.tPri, fontFamily: "'JetBrains Mono',monospace" }}>{tr.time}</div>
            <div style={{ fontSize: 12, color: t.tPri, fontFamily: "'JetBrains Mono',monospace" }}>{tr.seat}</div>
            <span style={{ fontSize: 11, fontWeight: 600, color: ss.color, background: ss.bg, padding: '3px 9px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: ss.dot, display: 'inline-block' }} />{ss.label}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {tr.status !== 'cancelled' && <button onClick={onCancel} style={{ fontSize: 12, color: '#D93030', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Cancel</button>}
              <button style={{ fontSize: 12, color: t.br, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><Download size={13} /></button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Mini Live Tracker ──────────────────────────────────────────────────────────
function LiveTrackerCard({ t, onTrack }: { t: BusT; onTrack: () => void }) {
  const br = t.br;
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: t.brBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Navigation size={16} color={br} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Live Tracking</div>
            <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>Route 03 — 8 min to your stop</div>
          </div>
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.12)', padding: '3px 9px', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 5 }}>
          <span className="drv-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#2E9E2E', display: 'inline-block' }} />LIVE
        </span>
      </div>
      <div style={{ padding: '14px 20px' }}>
        {ROUTE_STOPS_LIVE.slice(0, 6).map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < 5 ? 6 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, paddingTop: 2 }}>
              {s.done ? <CheckCircle2 size={14} color="#2E9E2E" strokeWidth={2.5} />
                : s.current ? <div className="drv-ring" style={{ width: 14, height: 14, borderRadius: '50%', background: br, border: `2px solid ${br}`, flexShrink: 0 }} />
                : <Circle size={14} color={t.bStr} strokeWidth={2} />}
              {i < 5 && <div style={{ width: 1.5, height: 14, background: s.done ? '#2E9E2E' : t.border, borderRadius: 1, marginTop: 2 }} />}
            </div>
            <div style={{ paddingBottom: 6, flex: 1 }}>
              <span style={{ fontSize: 13, fontWeight: s.current ? 700 : 500, color: s.current ? br : s.done ? t.tSec : t.tMut }}>
                {s.name}
              </span>
              {s.current && <span style={{ marginLeft: 6, fontSize: 10, fontWeight: 700, color: '#fff', background: br, padding: '1px 6px', borderRadius: 4 }}>NOW</span>}
            </div>
          </div>
        ))}
        <button onClick={onTrack} style={{ marginTop: 12, fontSize: 13, color: br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, padding: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
          Open full tracker <ChevronRight size={13} />
        </button>
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${t.border}`, fontSize: 12, color: t.tSec }}>
          Driver: Rajesh Kumar · <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>TN-05-AB-1234</span>
        </div>
      </div>
    </div>
  );
}

// ── Recent Alerts ──────────────────────────────────────────────────────────────
function RecentAlerts({ t }: { t: BusT }) {
  const alerts = [
    { msg: 'Bus is 8 min away — ETA 04:38 PM at Stop 4', src: 'Live GPS',         time: '5 min ago'  },
    { msg: 'Pass auto-renewed for April 2026',            src: 'Payment System',   time: '2 hr ago'   },
    { msg: 'Night trip cancelled for today',              src: 'Transport Office', time: '10:00 AM'   },
  ];
  return (
    <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <BellRing size={15} color={t.br} />
          <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Recent Alerts</span>
        </div>
        <button style={{ fontSize: 13, color: t.br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
          See all <ChevronRight size={13} />
        </button>
      </div>
      {alerts.map((a, i) => (
        <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '14px 20px', borderBottom: i < alerts.length - 1 ? `1px solid ${t.border}` : 'none' }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: t.brBg, border: `1px solid ${t.brBd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <BellRing size={15} color={t.br} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: t.tPri, lineHeight: 1.45, marginBottom: 3 }}>{a.msg}</div>
            <div style={{ fontSize: 11, color: t.tMut }}>{a.src} · {a.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Quick Actions Row ──────────────────────────────────────────────────────────
function QuickActionsRow({ t, onBook, onTrack, isParent }: { t: BusT; onBook: () => void; onTrack: () => void; isParent?: boolean }) {
  const br = t.br;
  const [qrVisible, setQrVisible] = useState(false);
  const QUICK = [
    { Icon: Plus,        label: isParent ? 'Book for Priya' : 'Book a Pass',   sub: 'New or renewed pass',   color: br,   featured: true,  action: onBook },
    { Icon: QrCode,      label: 'Show QR Pass',    sub: 'For bus boarding',      color: br,   featured: false, action: () => setQrVisible(v => !v) },
    { Icon: Navigation,  label: isParent ? 'Track Priya' : 'Track My Bus',     sub: 'Live route location',   color: br,   featured: false, action: onTrack },
    { Icon: Download,    label: 'Download Pass',   sub: 'Save PDF to device',    color: br,   featured: false, action: () => alert('Pass downloaded as PDF') },
  ];
  return (
    <div>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 16 }}>Quick Actions</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
          {QUICK.map((q, i) => (
            <button key={i} onClick={q.action}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, padding: '16px', borderRadius: 12, border: `1px solid ${q.featured ? br : t.border}`, background: q.featured ? t.brBg : t.bgCard, cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = q.featured ? t.brBg : t.bgCard}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: q.featured ? br : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <q.Icon style={{ width: 18, height: 18, color: q.featured ? '#fff' : q.color }} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{q.label}</div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 2 }}>{q.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Inline QR popup */}
      {qrVisible && (
        <div style={{ background: t.bgCard, border: `1px solid ${t.brBd}`, borderRadius: 14, padding: '20px', marginTop: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Scan at bus boarding</div>
          <div style={{ width: 140, height: 140, border: `2px solid ${br}`, borderRadius: 12, background: t.bgSec, display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: 2, padding: 12 }}>
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} style={{ borderRadius: 1, background: [0,1,5,6,7,8,14,15,16,21,22,28,35,42,43,48,49,50,56,57,62,63,3,11,17,25,31,38,45,53,9,18,27,36].includes(i) ? t.tPri : 'transparent' }} />
            ))}
          </div>
          <div style={{ fontSize: 12, color: t.tMut, fontFamily: "'JetBrains Mono',monospace" }}>BUS-2024-0245</div>
          <button onClick={() => setQrVisible(false)} style={{ height: 32, padding: '0 16px', borderRadius: 8, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 12, cursor: 'pointer' }}>Close</button>
        </div>
      )}
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────────
export function MyPassTab({ t, passState, onBook, onTrack, onCancel, isParent }: Props) {
  const br = t.br;

  const KPIS = [
    {
      featured: true,
      Icon: IdCard, label: isParent ? "Child's Pass" : 'Pass Status',
      value: passState === 'active' ? 'Active' : passState === 'expired' ? 'Expired' : passState === 'expiringSoon' ? 'Expiring' : 'No Pass',
      chips: ['BUS-2024-0245'], chipSub: 'Valid till 30 Apr 2026',
    },
    {
      featured: false, iconBg: 'rgba(245,78,2,0.15)', iconColor: br,
      Icon: Bus, label: isParent ? "Child's Route" : 'My Route', value: 'Route 03',
      badge: '● 12 Stops', badgeColor: br, badgeBg: 'rgba(245,78,2,0.12)',
      sub: 'North Campus Loop',
    },
    {
      featured: false, iconBg: 'rgba(245,78,2,0.15)', iconColor: br,
      Icon: MapPin, label: isParent ? "Child's Stop" : 'My Stop', value: 'Stop 4',
      badge: '● 9.1 km', badgeColor: br, badgeBg: 'rgba(245,78,2,0.12)',
      sub: 'Vadapalani Junction',
    },
    {
      featured: false, iconBg: 'rgba(245,78,2,0.15)', iconColor: br,
      Icon: Timer, label: 'Next Bus', value: '04:30 PM',
      badge: '● On Time', badgeColor: '#2E9E2E', badgeBg: 'rgba(46,158,46,0.12)',
      sub: 'Route 03 — in 42 min',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Greeting Hero — clean, no state switcher ── */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'linear-gradient(180deg,#F54E02 0%,#C93A00 100%)' }} />
        <div style={{ padding: '18px 24px 18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: t.tMut, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Saturday, April 4, 2026</span>
              <span style={{ width: 3, height: 3, borderRadius: '50%', background: t.bStr, display: 'inline-block' }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: t.tMut, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Academic Year 2025–26</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', marginBottom: 8 }}>
              {isParent ? `Good morning — viewing Priya's transport` : 'Good morning, Priya'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 8, padding: '5px 11px' }}>
                <Bus size={13} color={br} />
                <span style={{ fontSize: 12, fontWeight: 600, color: br }}>Route 03 — North</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.bgSec, border: `1px solid ${t.border}`, borderRadius: 8, padding: '5px 11px' }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: t.tSec, fontFamily: "'JetBrains Mono',monospace" }}>BUS-2024-0245</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.bgSec, border: `1px solid ${t.border}`, borderRadius: 8, padding: '5px 11px' }}>
                <MapPin size={12} color={t.tSec} />
                <span style={{ fontSize: 12, color: t.tSec }}>Stop 4 — Vadapalani</span>
              </div>
            </div>
          </div>
          {/* Pass status badge only — no confusing switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7,
              background: passState === 'active' ? 'rgba(46,158,46,0.12)' : passState === 'expired' ? 'rgba(217,48,48,0.12)' : 'rgba(232,168,0,0.12)',
              border: `1px solid ${passState === 'active' ? 'rgba(46,158,46,0.25)' : passState === 'expired' ? 'rgba(217,48,48,0.25)' : 'rgba(232,168,0,0.25)'}`,
              borderRadius: 10, padding: '10px 16px',
            }}>
              <span className="drv-pulse" style={{
                width: 8, height: 8, borderRadius: '50%', display: 'inline-block',
                background: passState === 'active' ? '#2E9E2E' : passState === 'expired' ? '#D93030' : '#E8A800',
              }} />
              <span style={{
                fontSize: 13, fontWeight: 700,
                color: passState === 'active' ? '#1F6E1F' : passState === 'expired' ? '#A52020' : '#7A5A00',
                textTransform: 'capitalize',
              }}>
                Pass {passState === 'active' ? 'Active' : passState === 'expired' ? 'Expired' : passState === 'expiringSoon' ? 'Expiring Soon' : passState}
              </span>
            </div>
            {passState === 'active' && (
              <button onClick={onTrack} style={{ height: 44, padding: '0 20px', borderRadius: 10, border: 'none', background: br, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 2px 12px rgba(245,78,2,0.35)' }}>
                <Navigation size={15} /> Track Bus
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Status Banner */}
      <PassBanner t={t} state={passState} onBook={onBook} onTrack={onTrack} isParent={isParent} />

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 14 }}>
        {KPIS.map((k, i) => k.featured ? (
          <div key={i} style={{ background: 'linear-gradient(145deg,#F54E02 0%,#C93A00 100%)', borderRadius: 14, padding: '20px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
            <div style={{ position: 'absolute', bottom: -10, left: -10, width: 60, height: 60, borderRadius: '50%', background: 'rgba(0,0,0,0.08)' }} />
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <k.Icon style={{ width: 22, height: 22, color: '#fff' }} />
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>{k.label}</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#fff', fontFamily: "'DM Sans',sans-serif", lineHeight: 1, marginBottom: 10 }}>{k.value}</div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
              {k.chips?.map((c, ci) => <span key={ci} style={{ fontSize: 11, fontWeight: 600, color: '#fff', background: 'rgba(255,255,255,0.22)', borderRadius: 6, padding: '2px 10px' }}>{c}</span>)}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)' }}>{k.chipSub}</div>
          </div>
        ) : (
          <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: (k as any).iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <k.Icon style={{ width: 20, height: 20, color: (k as any).iconColor }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: (k as any).badgeColor, background: (k as any).badgeBg, padding: '3px 9px', borderRadius: 5 }}>{(k as any).badge}</span>
            </div>
            <div style={{ fontSize: 11, color: t.tMut, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{k.label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 5 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: t.tSec }}>{(k as any).sub}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <QuickActionsRow t={t} onBook={onBook} onTrack={onTrack} isParent={isParent} />

      {/* Row 1 — QR Pass Card  |  Live Tracker (side by side) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <QRPassCard t={t} isParent={isParent} />
        <LiveTrackerCard t={t} onTrack={onTrack} />
      </div>

      {/* Row 2 — Upcoming Trips (full width) */}
      <UpcomingTrips t={t} onBook={onBook} onCancel={onCancel} />

      {/* Row 3 — Recent Alerts (full width) */}
      <RecentAlerts t={t} />

    </div>
  );
}