import { useState } from 'react';
import {
  Bus, CheckCircle2, ChevronRight, CreditCard, Building2,
  IndianRupee, Info, ShieldCheck, RefreshCw, Eye, CalendarDays,
  MapPin, Navigation, Clock, BellRing,
} from 'lucide-react';
import type { BusT, BookStep, PayMethod, PassType } from '../busBData';
import { ROUTES, STOPS_R03 } from '../busBData';

interface Props { t: BusT; isParent?: boolean; onConfirm?: () => void; childName?: string; }

const childName = 'Priya Sharma';
const TIME_SLOTS = [
  { key: 'morning', label: 'Morning Trip',  time: '06:30 AM', detail: 'Departs campus — arrives Stop 4 ~07:22 AM' },
  { key: 'evening', label: 'Evening Trip',  time: '04:00 PM', detail: 'Departs campus — arrives Stop 4 ~04:38 PM' },
  { key: 'night',   label: 'Night Trip',    time: '08:00 PM', detail: 'Departs campus — arrives Stop 4 ~08:42 PM' },
];

// ── Step Progress Bar ──────────────────────────────────────────────────────────
function StepBar({ step, t, isOneTime }: { step: BookStep; t: BusT; isOneTime: boolean }) {
  const br = t.br;
  const steps = isOneTime
    ? ['Route & Date', 'Choose Stop', 'Review & Pay', 'Confirmed']
    : ['Choose Route',  'Choose Stop', 'Review & Pay', 'Confirmed'];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 28, padding: '0 4px' }}>
      {steps.map((label, i) => {
        const n = (i + 1) as BookStep;
        const done = step > n;
        const curr = step === n;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < 3 ? 1 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, flexShrink: 0 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: done || curr ? br : 'transparent', border: done || curr ? 'none' : `2px solid ${t.bStr}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: curr ? '0 2px 10px rgba(245,78,2,0.35)' : 'none' }}>
                {done
                  ? <CheckCircle2 size={15} color="#fff" strokeWidth={2.5} />
                  : <span style={{ fontSize: 12, fontWeight: 700, color: curr ? '#fff' : t.tMut }}>{n}</span>
                }
              </div>
              <span style={{ fontSize: 11, fontWeight: curr ? 700 : 400, color: curr ? br : done ? t.tSec : t.tMut, whiteSpace: 'nowrap' }}>{label}</span>
            </div>
            {i < 3 && <div style={{ flex: 1, height: 2, background: step > n ? br : t.border, margin: '0 6px', marginBottom: 20 }} />}
          </div>
        );
      })}
    </div>
  );
}

// ── Child banner (parent only) ─────────────────────────────────────────────────
function ChildBanner({ t }: { t: BusT }) {
  return (
    <div style={{ background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 10, padding: '11px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: t.br + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `1px solid ${t.brBd}` }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: t.br }}>PS</span>
      </div>
      <span style={{ fontSize: 14, fontWeight: 500, color: t.tPri, flex: 1 }}>Booking for: {childName} · 2022CS045 · B.Tech CSE Year 3</span>
    </div>
  );
}

// ── Step 1 ────────────────────────────────────────────────────────────────────
function Step1({
  t, passType, setPassType, selectedRoute, setSelectedRoute,
  tripDate, setTripDate, tripSlot, setTripSlot, onNext, isParent,
}: {
  t: BusT; passType: PassType; setPassType: (p: PassType) => void;
  selectedRoute: number | null; setSelectedRoute: (id: number) => void;
  tripDate: string; setTripDate: (d: string) => void;
  tripSlot: string; setTripSlot: (s: string) => void;
  onNext: () => void; isParent?: boolean;
}) {
  const br = t.br;
  const canContinue = selectedRoute !== null && (passType === 'monthly' || (tripDate !== '' && tripSlot !== ''));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {isParent && <ChildBanner t={t} />}

      {/* Pass type toggle */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {([
          { key: 'monthly' as PassType, title: 'Monthly Pass',  price: '₹1,200/month', sub: 'Unlimited trips · Route assigned', note: 'Best for daily commuters', Icon: IndianRupee },
          { key: 'oneTime' as PassType, title: 'One-Time Trip', price: '₹45 / trip',   sub: 'Single journey, choose date & time', note: 'Good for occasional travel', Icon: Bus },
        ]).map(p => (
          <div key={p.key} onClick={() => setPassType(p.key)} style={{ padding: '20px', borderRadius: 14, cursor: 'pointer', position: 'relative', transition: 'all 0.15s', background: passType === p.key ? t.brBg : t.bgCard, border: passType === p.key ? `1.5px solid ${br}` : `1px solid ${t.border}` }}
            onMouseEnter={e => { if (passType !== p.key) (e.currentTarget as HTMLElement).style.background = t.bgSec; }}
            onMouseLeave={e => { if (passType !== p.key) (e.currentTarget as HTMLElement).style.background = t.bgCard; }}>
            {passType === p.key && <CheckCircle2 size={18} color={br} style={{ position: 'absolute', top: 14, right: 14 }} />}
            <div style={{ width: 40, height: 40, borderRadius: 10, background: passType === p.key ? t.brBg : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <p.Icon size={22} color={passType === p.key ? br : t.tMut} />
            </div>
            <div style={{ fontSize: 17, fontWeight: 600, color: t.tPri, marginBottom: 4 }}>{p.title}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: passType === p.key ? br : t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 8 }}>{p.price}</div>
            <div style={{ fontSize: 13, color: t.tSec, marginBottom: 2 }}>{p.sub}</div>
            <div style={{ fontSize: 12, color: t.tMut }}>{p.note}</div>
          </div>
        ))}
      </div>

      {/* One-time trip: date + time slot */}
      {passType === 'oneTime' && (
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Select Trip Date & Time</div>

          {/* Date picker */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Date</div>
            <input
              type="date"
              value={tripDate}
              onChange={e => setTripDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              style={{ width: '100%', height: 44, borderRadius: 10, border: `1px solid ${tripDate ? br : t.border}`, background: t.bgSec, color: t.tPri, fontSize: 14, padding: '0 14px', outline: 'none', cursor: 'pointer', boxSizing: 'border-box' }}
            />
          </div>

          {/* Time slot */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Trip Time</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {TIME_SLOTS.map(slot => (
                <div key={slot.key} onClick={() => setTripSlot(slot.key)}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 10, border: tripSlot === slot.key ? `1.5px solid ${br}` : `1px solid ${t.border}`, background: tripSlot === slot.key ? t.brBg : 'transparent', cursor: 'pointer', transition: 'all 0.12s' }}
                  onMouseEnter={e => { if (tripSlot !== slot.key) (e.currentTarget as HTMLElement).style.background = t.bgSec; }}
                  onMouseLeave={e => { if (tripSlot !== slot.key) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                  <div style={{ width: 36, height: 36, borderRadius: 9, background: tripSlot === slot.key ? br : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Clock size={18} color={tripSlot === slot.key ? '#fff' : t.tMut} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: tripSlot === slot.key ? br : t.tPri }}>{slot.label}</div>
                    <div style={{ fontSize: 12, color: t.tSec, marginTop: 2 }}>{slot.detail}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: tripSlot === slot.key ? br : t.tPri, fontFamily: "'DM Sans',sans-serif" }}>{slot.time}</div>
                    <div style={{ fontSize: 12, color: t.tMut, marginTop: 2 }}>₹45</div>
                  </div>
                  {tripSlot === slot.key && <CheckCircle2 size={18} color={br} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Route selection */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Available Routes</div>
        {ROUTES.map(r => (
          <div key={r.id} onClick={() => setSelectedRoute(r.id)}
            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderRadius: 14, border: selectedRoute === r.id ? `1.5px solid ${br}` : `1px solid ${t.border}`, background: selectedRoute === r.id ? t.brBg : t.bgCard, cursor: 'pointer', marginBottom: 8, position: 'relative', transition: 'all 0.15s' }}
            onMouseEnter={e => { if (selectedRoute !== r.id) (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = ''; }}>
            {selectedRoute === r.id && <CheckCircle2 size={18} color={br} style={{ position: 'absolute', top: 12, right: 14 }} />}
            <span style={{ fontSize: 15, fontWeight: 700, color: '#fff', background: br, padding: '4px 12px', borderRadius: 7, flexShrink: 0 }}>Route {r.num}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>{r.name}</div>
              <div style={{ fontSize: 12, color: t.tSec }}>{r.stops} stops · {r.km} km · {r.days}</div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: br }}>
                {passType === 'oneTime' ? `₹${r.tripFee}/trip` : `₹${r.monthlyFee.toLocaleString()}/mo`}
              </div>
              <div style={{ fontSize: 11, color: t.tMut }}>
                {passType === 'oneTime' ? `₹${r.monthlyFee.toLocaleString()}/mo also avail.` : `₹${r.tripFee}/trip also avail.`}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: t.iBg, border: `1px solid rgba(26,122,196,0.2)`, borderRadius: 8, padding: '10px 12px', display: 'flex', gap: 8 }}>
        <Info size={14} color="#1A7AC4" style={{ flexShrink: 0, marginTop: 1 }} />
        <span style={{ fontSize: 12, color: '#1056A0' }}>
          {passType === 'oneTime'
            ? 'One-time trip tickets are valid for a single journey on the selected date and time only.'
            : 'Monthly pass gives unlimited trips on the assigned route for the entire calendar month.'}
        </span>
      </div>

      <button onClick={onNext} disabled={!canContinue}
        style={{ width: '100%', height: 52, borderRadius: 10, border: 'none', background: canContinue ? br : t.border, color: canContinue ? '#fff' : t.tMut, fontSize: 15, fontWeight: 600, cursor: canContinue ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: canContinue ? 1 : 0.55, boxShadow: canContinue ? '0 2px 12px rgba(245,78,2,0.35)' : 'none' }}>
        Continue — Choose Boarding Stop <ChevronRight size={18} />
      </button>
    </div>
  );
}

// ── Step 2 ────────────────────────────────────────────────────────────────────
function Step2({ t, selectedRoute, selectedStop, setSelectedStop, onNext, onBack, passType, tripDate, tripSlot, isParent }: {
  t: BusT; selectedRoute: number | null; selectedStop: number | null; setSelectedStop: (id: number) => void;
  onNext: () => void; onBack: () => void; passType: PassType; tripDate: string; tripSlot: string; isParent?: boolean;
}) {
  const br = t.br;
  const route = ROUTES.find(r => r.id === selectedRoute);
  const slot  = TIME_SLOTS.find(s => s.key === tripSlot);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {isParent && <ChildBanner t={t} />}

      {/* Selection summary pill */}
      <div style={{ background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 10, padding: '11px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Bus size={15} color={br} />
        <span style={{ fontSize: 13, fontWeight: 500, color: t.tPri, flex: 1 }}>
          Route {route?.num} — {route?.name}
          {passType === 'oneTime' && tripDate && slot && ` · ${tripDate} · ${slot.label} (${slot.time})`}
        </span>
        <button onClick={onBack} style={{ fontSize: 13, color: br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, flexShrink: 0 }}>Change</button>
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
        {passType === 'oneTime' ? 'Your Boarding Stop' : `Stops on Route ${route?.num ?? '03'}`}
      </div>

      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        {STOPS_R03.map((s, i) => (
          <div key={s.id} onClick={() => setSelectedStop(s.id)}
            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', height: 64, borderBottom: i < STOPS_R03.length - 1 ? `1px solid ${t.border}` : 'none', background: selectedStop === s.id ? t.brBg : 'transparent', borderLeft: selectedStop === s.id ? `3px solid ${br}` : '3px solid transparent', cursor: 'pointer', transition: 'all 0.1s' }}
            onMouseEnter={e => { if (selectedStop !== s.id) (e.currentTarget as HTMLElement).style.background = t.bgSec; }}
            onMouseLeave={e => { if (selectedStop !== s.id) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: selectedStop === s.id ? br : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: selectedStop === s.id ? '#fff' : t.tSec }}>{s.id}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: t.tPri }}>{s.name}</div>
              <div style={{ fontSize: 12, color: t.tMut }}>{s.area}</div>
            </div>
            {selectedStop === s.id
              ? <CheckCircle2 size={20} color={br} />
              : <span style={{ fontSize: 12, color: t.tMut }}>{s.km} km</span>}
          </div>
        ))}
      </div>

      <div style={{ background: t.iBg, border: `1px solid rgba(26,122,196,0.2)`, borderRadius: 8, padding: '10px 12px', display: 'flex', gap: 8 }}>
        <Info size={14} color="#1A7AC4" style={{ flexShrink: 0, marginTop: 1 }} />
        <span style={{ fontSize: 12, color: '#1056A0' }}>
          {passType === 'oneTime'
            ? 'This is your pickup point for the selected trip. Make sure to be at the stop 5 minutes before departure.'
            : 'This is your daily boarding and drop point for the entire month.'}
        </span>
      </div>

      <button onClick={onNext} disabled={!selectedStop}
        style={{ width: '100%', height: 52, borderRadius: 10, border: 'none', background: selectedStop ? br : t.border, color: selectedStop ? '#fff' : t.tMut, fontSize: 15, fontWeight: 600, cursor: selectedStop ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: selectedStop ? 1 : 0.55, boxShadow: selectedStop ? '0 2px 12px rgba(245,78,2,0.35)' : 'none' }}>
        Continue — Review & Pay <ChevronRight size={18} />
      </button>
    </div>
  );
}

// ── Step 3 ────────────────────────────────────────────────────────────────────
function Step3({ t, selectedRoute, selectedStop, passType, tripDate, tripSlot, payMethod, setPayMethod, agreed, setAgreed, onPay, processing, isParent, childName }: {
  t: BusT; selectedRoute: number | null; selectedStop: number | null;
  passType: PassType; tripDate: string; tripSlot: string;
  payMethod: PayMethod; setPayMethod: (m: PayMethod) => void;
  agreed: boolean; setAgreed: (v: boolean) => void;
  onPay: () => void; processing: boolean; isParent?: boolean; childName?: string;
}) {
  const br = t.br;
  const route = ROUTES.find(r => r.id === selectedRoute);
  const stop  = STOPS_R03.find(s => s.id === selectedStop);
  const slot  = TIME_SLOTS.find(s => s.key === tripSlot);

  const isOneTime = passType === 'oneTime';
  const base      = isOneTime ? (route?.tripFee ?? 45) : (route?.monthlyFee ?? 1200);
  const platform  = isOneTime ? 5 : 20;
  const gst       = Math.round((base + platform) * 0.18);
  const total     = base + platform + gst;

  const PAY_OPTS = [
    { key: 'upi'        as PayMethod, Icon: CreditCard, title: 'UPI',            sub: 'Pay via any UPI app'          },
    { key: 'card'       as PayMethod, Icon: CreditCard, title: 'Card Payment',   sub: 'Visa, Mastercard, RuPay'      },
    { key: 'netbanking' as PayMethod, Icon: Building2,  title: 'Net Banking',    sub: 'All major banks'              },
    { key: 'college'    as PayMethod, Icon: Building2,  title: 'Pay at College', sub: 'Cash/DD at finance office', warn: !isOneTime },
  ];

  const canPay = !!payMethod && agreed;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {isParent && <ChildBanner t={t} />}
      <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: 20 }}>
        {/* Summary */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: '24px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>Booking Summary</div>
          <div style={{ height: 1, background: t.border, marginBottom: 12 }} />
          {[
            ...(isParent ? [{ l: 'Student', v: childName }, { l: 'Roll No.', v: '2022CS045', mono: true }] : []),
            { l: 'Pass Type',   v: isOneTime ? 'One-Time Trip' : 'Monthly Pass' },
            { l: 'Route',       v: `Route ${route?.num} — ${route?.name ?? '—'}` },
            { l: 'Boarding Stop', v: `Stop ${stop?.id} — ${stop?.name ?? '—'}` },
            ...(isOneTime && tripDate ? [{ l: 'Trip Date', v: tripDate }, { l: 'Trip Time', v: slot ? `${slot.label} · ${slot.time}` : '—' }] : []),
            ...(isOneTime ? [] : [{ l: 'Valid From', v: '1 Apr 2026' }, { l: 'Valid Till', v: '30 Apr 2026' }]),
          ].map((row, i, arr) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 40, borderBottom: i < arr.length - 1 ? `1px solid ${t.border}` : 'none' }}>
              <span style={{ fontSize: 13, color: t.tMut }}>{row.l}</span>
              <span style={{ fontSize: 14, color: t.tPri, fontFamily: (row as any).mono ? "'JetBrains Mono',monospace" : 'inherit' }}>{row.v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: t.border, margin: '8px 0' }} />
          {[
            { l: isOneTime ? 'One-Time Fare' : `Route ${route?.num ?? '03'} Monthly`, v: `₹${base}.00` },
            { l: 'Platform Fee', v: `₹${platform}.00` },
            { l: 'GST (18%)',    v: `₹${gst}.${isOneTime ? '00' : '60'}` },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', height: 40, alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: t.tMut }}>{row.l}</span>
              <span style={{ fontSize: 14, color: t.tPri }}>{row.v}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px dashed ${t.bStr}`, marginTop: 4 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 56 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: t.tPri, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Amount</span>
            <span style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif" }}>
              ₹{total}{isOneTime ? '.00' : '.60'}
            </span>
          </div>
          {isOneTime && (
            <div style={{ background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 8, padding: '10px 12px', display: 'flex', gap: 8 }}>
              <BellRing size={13} color={br} style={{ flexShrink: 0, marginTop: 1 }} />
              <span style={{ fontSize: 12, color: br }}>
                One-time trip · {slot?.label} · {tripDate ? new Date(tripDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
              </span>
            </div>
          )}
        </div>

        {/* Payment */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>Payment Method</div>
          {PAY_OPTS.filter(p => !isOneTime || p.key !== 'college').map(p => (
            <div key={String(p.key)} onClick={() => setPayMethod(p.key)}
              style={{ padding: '14px 16px', borderRadius: 12, border: payMethod === p.key ? `1.5px solid ${br}` : `1px solid ${t.border}`, background: payMethod === p.key ? t.brBg : t.bgCard, cursor: 'pointer', marginBottom: 8, transition: 'all 0.12s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: payMethod === p.key ? t.brBg : t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <p.Icon size={18} color={payMethod === p.key ? br : t.tMut} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: t.tPri }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: t.tMut }}>{p.sub}</div>
                </div>
              </div>
              {p.warn && <div style={{ background: t.wBg, borderRadius: 6, padding: '6px 8px', marginTop: 8, fontSize: 11, color: '#7A5A00' }}>Pass stays pending until payment is verified at office</div>}
            </div>
          ))}
          {isOneTime && (
            <div style={{ background: t.iBg, border: `1px solid rgba(26,122,196,0.2)`, borderRadius: 8, padding: '10px 12px', marginBottom: 12, display: 'flex', gap: 8 }}>
              <Info size={13} color="#1A7AC4" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: '#1056A0' }}>One-time trips require online payment. Pay at college is not available.</span>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 12 }}>
            <div onClick={() => setAgreed(!agreed)}
              style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${agreed ? br : t.bStr}`, background: agreed ? br : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, marginTop: 1 }}>
              {agreed && <CheckCircle2 size={12} color="#fff" strokeWidth={3} />}
            </div>
            <span style={{ fontSize: 13, color: t.tSec, lineHeight: 1.5 }}>
              I agree to the <span style={{ color: br }}>transport usage terms</span> and understand that
              {isOneTime ? ' one-time tickets are non-refundable.' : ' monthly passes are non-refundable once activated.'}
            </span>
          </div>
        </div>
      </div>

      <button onClick={onPay} disabled={!canPay || processing}
        style={{ width: '100%', height: 52, borderRadius: 10, border: 'none', background: canPay ? br : t.border, color: canPay ? '#fff' : t.tMut, fontSize: 15, fontWeight: 600, cursor: canPay ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: canPay ? 1 : 0.4, boxShadow: canPay ? '0 2px 14px rgba(245,78,2,0.4)' : 'none' }}>
        {processing
          ? <><span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'drv-spin .8s linear infinite', display: 'inline-block' }} /> Processing...</>
          : <><CreditCard size={16} /> Pay ₹{total}{isOneTime ? '.00' : '.60'} and Confirm</>}
      </button>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <ShieldCheck size={14} color={t.tMut} /><span style={{ fontSize: 12, color: t.tMut }}>Secured by S-Campus payment gateway</span>
      </div>
    </div>
  );
}

// ── Step 4 ────────────────────────────────────────────────────────────────────
function Step4({ t, passType, tripDate, tripSlot, payMethod, selectedRoute, selectedStop, onViewPass, isParent, childName }: {
  t: BusT; passType: PassType; tripDate: string; tripSlot: string;
  payMethod: PayMethod; selectedRoute: number | null; selectedStop: number | null;
  onViewPass: () => void; isParent?: boolean; childName?: string;
}) {
  const br = t.br;
  const isOneTime = passType === 'oneTime';
  const route  = ROUTES.find(r => r.id === selectedRoute);
  const stop   = STOPS_R03.find(s => s.id === selectedStop);
  const slot   = TIME_SLOTS.find(s => s.key === tripSlot);
  const amount = isOneTime ? '₹59.00' : '₹1,439.60';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px' }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(46,158,46,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 20px rgba(46,158,46,0.07)', marginBottom: 24, animation: 'drv-pop 0.4s cubic-bezier(.34,1.56,.64,1) forwards' }}>
        <CheckCircle2 size={46} color="#2E9E2E" strokeWidth={1.5} />
      </div>
      <div style={{ fontSize: 28, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", textAlign: 'center', marginBottom: 8 }}>
        {isParent ? `${childName}'s trip booked!` : isOneTime ? 'Trip Booked!' : 'Pass Activated!'}
      </div>
      <div style={{ fontSize: 15, color: t.tSec, textAlign: 'center', maxWidth: 480, marginBottom: 28 }}>
        {isOneTime
          ? `Your ${slot?.label} on ${tripDate ? new Date(tripDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'} has been confirmed. QR code sent to your registered mobile.`
          : payMethod === 'college'
            ? 'Your request is under admin review. You will be notified within 1–2 working days.'
            : 'Payment successful. Your monthly bus pass is now active.'}
      </div>
      <div style={{ background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 14, padding: '20px 28px', width: '100%', maxWidth: 480, marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Booking Reference</div>
        <div style={{ fontSize: 24, fontWeight: 700, color: br, fontFamily: "'JetBrains Mono',monospace", marginBottom: 14 }}>
          {isOneTime ? 'TRP-2026-04-0099' : 'BKG-2026-04-0042'}
        </div>
        <div style={{ height: 1, background: t.brBd, marginBottom: 8 }} />
        {[
          { l: 'Pass Type',    v: isOneTime ? 'One-Time Trip' : 'Monthly Pass' },
          { l: 'Route',        v: `Route ${route?.num} — ${route?.name ?? '—'}` },
          { l: 'Stop',         v: `Stop ${stop?.id} — ${stop?.name ?? '—'}` },
          ...(isOneTime && slot ? [{ l: 'Trip Date', v: tripDate }, { l: 'Departure', v: slot.time }] : [{ l: 'Valid', v: '1 Apr 2026 to 30 Apr 2026' }]),
          { l: 'Amount Paid',  v: amount },
        ].map((row, i, arr) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', height: 38, alignItems: 'center', borderBottom: i < arr.length - 1 ? `0.5px solid ${t.brBd}` : 'none' }}>
            <span style={{ fontSize: 13, color: t.tMut }}>{row.l}</span>
            <span style={{ fontSize: 14, color: row.l === 'Amount Paid' ? '#1F6E1F' : t.tPri }}>{row.v}</span>
          </div>
        ))}
        <div style={{ marginTop: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#1F6E1F', background: t.sBg, padding: '4px 12px', borderRadius: 999 }}>● Paid</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button style={{ height: 44, padding: '0 20px', borderRadius: 10, border: `1px solid ${t.border}`, background: 'transparent', color: t.tPri, fontSize: 14, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
          <RefreshCw size={15} /> Download Receipt
        </button>
        <button onClick={onViewPass} style={{ height: 44, padding: '0 24px', borderRadius: 10, border: 'none', background: br, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7, boxShadow: '0 2px 12px rgba(245,78,2,0.35)' }}>
          <Eye size={15} /> {isParent ? 'View My Child\'s Pass' : isOneTime ? 'View My Ticket' : 'View My Pass'}
        </button>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export function BookTripTab({ t, isParent, onConfirm, childName: childNameProp }: Props) {
  const resolvedChildName = childNameProp || childName;
  const [step, setStep]               = useState<BookStep>(1);
  const [passType, setPassType]       = useState<PassType>('monthly');
  const [selectedRoute, setSelectedRoute] = useState<number | null>(3);
  const [selectedStop, setSelectedStop]   = useState<number | null>(null);
  const [tripDate, setTripDate]       = useState('');
  const [tripSlot, setTripSlot]       = useState('');
  const [payMethod, setPayMethod]     = useState<PayMethod>(null);
  const [agreed, setAgreed]           = useState(false);
  const [processing, setProcessing]   = useState(false);

  // Reset one-time fields when switching to monthly
  const handleSetPassType = (p: PassType) => {
    setPassType(p);
    if (p === 'monthly') { setTripDate(''); setTripSlot(''); }
  };

  const handlePay = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 1500));
    setProcessing(false);
    setStep(4);
    onConfirm?.();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {/* Hero */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', position: 'relative', marginBottom: 20 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'linear-gradient(180deg,#F54E02 0%,#C93A00 100%)' }} />
        <div style={{ padding: '18px 24px 18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: t.tMut, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>Saturday, April 4, 2026</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 4 }}>
              {isParent ? `Book a Trip for ${childName}` : 'Book a Trip'}
            </div>
            <div style={{ fontSize: 13, color: t.tSec }}>Monthly pass or one-time trip — 4 simple steps</div>
          </div>
          {/* Step indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <span style={{ fontSize: 12, color: t.tMut }}>Step</span>
            {([1,2,3,4] as BookStep[]).map(n => (
              <div key={n} style={{ width: 28, height: 28, borderRadius: '50%', background: step === n ? t.br : step > n ? 'rgba(46,158,46,0.15)' : t.bgSec, border: `1px solid ${step === n ? t.br : step > n ? 'rgba(46,158,46,0.3)' : t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={() => step > n && setStep(n)}>
                {step > n
                  ? <CheckCircle2 size={13} color="#2E9E2E" strokeWidth={2.5} />
                  : <span style={{ fontSize: 11, fontWeight: 700, color: step === n ? '#fff' : t.tMut }}>{n}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '24px 28px' }}>
        <StepBar step={step} t={t} isOneTime={passType === 'oneTime'} />
        {step === 1 && (
          <Step1 t={t} passType={passType} setPassType={handleSetPassType}
            selectedRoute={selectedRoute} setSelectedRoute={setSelectedRoute}
            tripDate={tripDate} setTripDate={setTripDate}
            tripSlot={tripSlot} setTripSlot={setTripSlot}
            onNext={() => setStep(2)} isParent={isParent} />
        )}
        {step === 2 && (
          <Step2 t={t} selectedRoute={selectedRoute} selectedStop={selectedStop}
            setSelectedStop={setSelectedStop} onNext={() => setStep(3)} onBack={() => setStep(1)}
            passType={passType} tripDate={tripDate} tripSlot={tripSlot} isParent={isParent} />
        )}
        {step === 3 && (
          <Step3 t={t} selectedRoute={selectedRoute} selectedStop={selectedStop}
            passType={passType} tripDate={tripDate} tripSlot={tripSlot}
            payMethod={payMethod} setPayMethod={setPayMethod}
            agreed={agreed} setAgreed={setAgreed}
            onPay={handlePay} processing={processing} isParent={isParent}
            childName={resolvedChildName} />
        )}
        {step === 4 && (
          <Step4 t={t} passType={passType} tripDate={tripDate} tripSlot={tripSlot}
            payMethod={payMethod} selectedRoute={selectedRoute} selectedStop={selectedStop}
            onViewPass={() => setStep(1)} isParent={isParent} childName={resolvedChildName} />
        )}
      </div>
    </div>
  );
}