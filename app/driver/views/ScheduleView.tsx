import { ArrowLeft, Truck, Users, Clock, MapPin, CheckCircle } from 'lucide-react';
import { WEEK_DAYS, SCHEDULE_TRIPS, DRIVER_ANIM } from '../driverData';
import type { DrvT } from '../driverData';

interface Props { t: DrvT; schedDay: number; setSchedDay: (i: number) => void; onBack: () => void; }

export function ScheduleView({ t, schedDay, setSchedDay, onBack }: Props) {
  const br = t.br;
  const todayIdx = WEEK_DAYS.findIndex(d => d.isToday);

  const totalStudents = SCHEDULE_TRIPS.reduce((s, tr) => s + tr.students, 0);
  const totalTrips = SCHEDULE_TRIPS.length;
  const totalDistance = 28.4 * totalTrips;

  return (
    <div style={{ minHeight: '100vh', background: t.bgApp, fontFamily: "'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      {/* ── Top bar ── */}
      <div style={{ background: t.bgCard, borderBottom: `1px solid ${t.border}`, padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}>
          <ArrowLeft style={{ width: 17, height: 17 }} />
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif" }}>Full Schedule</div>
          <div style={{ fontSize: 12, color: t.tMut, marginTop: 1 }}>Route 03 — North Campus Loop</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 9, padding: '7px 14px' }}>
          <Truck style={{ width: 14, height: 14, color: br }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: br }}>TN-05-AB-1234</span>
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '28px 24px' }}>

        {/* ── Hero stats strip ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 }}>
          {[
            { Icon: Users,  label: 'Students Today', val: String(totalStudents), sub: 'Across all trips'   },
            { Icon: Truck,      label: 'Total Trips',    val: String(totalTrips),    sub: 'Mon–Sat schedule'   },
            { Icon: MapPin,     label: 'Total Distance', val: `${totalDistance} km`, sub: 'Per day · 12 stops' },
          ].map((s, i) => (
            <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: t.brBg, border: `1px solid ${t.brBd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <s.Icon style={{ width: 20, height: 20, color: br }} />
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em' }}>{s.val}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: t.tSec, marginTop: 1 }}>{s.label}</div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 1 }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Week day selector ── */}
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '16px 20px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 14 }}>Select Day</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {WEEK_DAYS.map((d, i) => {
              const active = schedDay === i;
              const isToday = !!d.isToday;
              return (
                <button key={i} onClick={() => d.hasTrip && setSchedDay(i)}
                  style={{
                    flex: 1, height: 72, borderRadius: 12,
                    border: `1.5px solid ${active ? br : isToday ? t.brBd : t.border}`,
                    background: active ? br : isToday ? t.brBg : t.bgSec,
                    color: active ? '#fff' : d.hasTrip ? t.tPri : t.tMut,
                    cursor: d.hasTrip ? 'pointer' : 'default',
                    opacity: d.hasTrip ? 1 : 0.4,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
                    transition: 'all 0.15s',
                    boxShadow: active ? '0 2px 12px rgba(245,78,2,0.3)' : 'none',
                  }}>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.06em', opacity: active ? 0.85 : 0.7 }}>{d.day}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{d.date}</div>
                  {isToday && !active && <div style={{ fontSize: 9, fontWeight: 700, color: br, letterSpacing: '0.04em' }}>TODAY</div>}
                  {d.hasTrip && <div style={{ width: 4, height: 4, borderRadius: '50%', background: active ? 'rgba(255,255,255,0.6)' : br, marginTop: 1 }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Schedule for selected day ── */}
        {!WEEK_DAYS[schedDay].hasTrip ? (
          <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: '60px 40px', textAlign: 'center' as const }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Clock style={{ width: 26, height: 26, color: t.tMut }} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 600, color: t.tPri, marginBottom: 8 }}>No trips today</div>
            <div style={{ fontSize: 14, color: t.tMut }}>Rest up — you're back on duty tomorrow.</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Day header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: t.tPri }}>
                {WEEK_DAYS[schedDay].day === 'THU' ? 'Thursday, April 2, 2026'
                  : `${WEEK_DAYS[schedDay].day}, April ${WEEK_DAYS[schedDay].date}, 2026`}
              </span>
              {WEEK_DAYS[schedDay].isToday && (
                <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', background: br, padding: '2px 9px', borderRadius: 5 }}>TODAY</span>
              )}
            </div>

            {SCHEDULE_TRIPS.map((trip, i) => {
              const isDone     = trip.status === 'done';
              const isLive     = trip.status === 'live';
              const isUpcoming = trip.status === 'upcoming';
              const accentColor = isDone ? '#2E9E2E' : isLive ? br : t.bStr;

              return (
                <div key={i} style={{
                  background: t.bgCard, border: `1px solid ${isLive ? t.brBd : t.border}`,
                  borderLeft: `4px solid ${accentColor}`,
                  borderRadius: 14, overflow: 'hidden',
                  boxShadow: isLive ? '0 2px 20px rgba(245,78,2,0.1)' : 'none',
                }}>
                  <div style={{ padding: '18px 22px' }}>
                    {/* Header row */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 11, background: isLive ? t.brBg : isDone ? 'rgba(46,158,46,0.1)' : t.bgSec, border: `1px solid ${isLive ? t.brBd : isDone ? 'rgba(46,158,46,0.25)' : t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Truck style={{ width: 20, height: 20, color: isLive ? br : isDone ? '#2E9E2E' : t.tMut }} />
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                            <span style={{ fontSize: 17, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif" }}>{trip.name}</span>
                            {isDone && (
                              <span style={{ fontSize: 10, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.12)', padding: '2px 9px', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 4 }}>
                                <CheckCircle style={{ width: 11, height: 11 }} /> DONE
                              </span>
                            )}
                            {isLive && (
                              <span className="drv-pulse" style={{ fontSize: 10, fontWeight: 700, color: '#fff', background: br, padding: '2px 9px', borderRadius: 5 }}>● LIVE</span>
                            )}
                            {isUpcoming && (
                              <span style={{ fontSize: 10, fontWeight: 700, color: t.tMut, background: t.bgSec, padding: '2px 9px', borderRadius: 5 }}>UPCOMING</span>
                            )}
                          </div>
                          <div style={{ fontSize: 13, color: t.tSec }}>{trip.route}</div>
                        </div>
                      </div>
                    </div>

                    {/* Stats row */}
                    <div style={{ display: 'flex', gap: 0, background: t.bgSec, borderRadius: 10, overflow: 'hidden' }}>
                      {[
                        { Icon: Clock,     label: 'Time',     val: trip.duration        },
                        { Icon: Users, label: 'Students', val: `${trip.students}`   },
                        { Icon: MapPin,    label: 'Stops',    val: '12 stops'           },
                      ].map((stat, si) => (
                        <div key={si} style={{ flex: 1, padding: '12px 16px', borderRight: si < 2 ? `1px solid ${t.border}` : 'none' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                            <stat.Icon style={{ width: 13, height: 13, color: t.tMut }} />
                            <span style={{ fontSize: 10, fontWeight: 600, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.06em' }}>{stat.label}</span>
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>{stat.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live trip progress bar */}
                  {isLive && (
                    <div style={{ padding: '0 22px 16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: t.tMut, marginBottom: 6 }}>
                        <span>Progress</span>
                        <span style={{ color: br, fontWeight: 600 }}>Stop 7 / 12</span>
                      </div>
                      <div style={{ height: 6, borderRadius: 999, background: t.border, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: '58%', background: br, borderRadius: 999 }} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}