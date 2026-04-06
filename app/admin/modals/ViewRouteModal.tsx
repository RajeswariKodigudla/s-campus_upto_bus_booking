import { X, Bus, Users, MapPin, Navigation, IndianRupee, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { AdminT, Route } from '../adminBusData';
const busImage = { src: '/assets/7f71dce3aadfaf2daf63b03858449321ff1538ab.png' };

interface Props { t: AdminT; route: Route; onClose: () => void; }

const ROUTE_STOPS: Record<string, { name: string; dist: string; boarding: number }[]> = {
  '1': [
    { name: 'College Gate (Start)', dist: '0 km',    boarding: 0  },
    { name: 'Sector 14, Noida',     dist: '2.1 km',  boarding: 12 },
    { name: 'Amity Crossing',       dist: '5.4 km',  boarding: 8  },
    { name: 'DND Flyway Toll',      dist: '9.2 km',  boarding: 5  },
    { name: 'Mayur Vihar Phase 1',  dist: '13.8 km', boarding: 7  },
    { name: 'Laxmi Nagar Metro',    dist: '17.5 km', boarding: 4  },
    { name: 'Preet Vihar',          dist: '20.1 km', boarding: 2  },
  ],
  '2': [
    { name: 'College Gate (Start)', dist: '0 km',    boarding: 0  },
    { name: 'Porur Junction',       dist: '3.2 km',  boarding: 9  },
    { name: 'Vadapalani',           dist: '7.4 km',  boarding: 6  },
    { name: 'Anna Nagar West',      dist: '12.1 km', boarding: 8  },
    { name: 'Koyambedu CMBT',       dist: '16.8 km', boarding: 5  },
    { name: 'Tambaram',             dist: '22 km',   boarding: 3  },
  ],
  '3': [
    { name: 'College Gate (Start)', dist: '0 km',    boarding: 0  },
    { name: 'East Greens',          dist: '2.8 km',  boarding: 5  },
    { name: 'NH-24 Bypass',         dist: '6.4 km',  boarding: 8  },
    { name: 'CISF Colony',          dist: '10.2 km', boarding: 4  },
    { name: 'Corridorhalli',        dist: '14.1 km', boarding: 3  },
    { name: 'East Terminus',        dist: '18 km',   boarding: 2  },
  ],
  '4': [
    { name: 'College Gate (Start)', dist: '0 km',    boarding: 0  },
    { name: 'Sector 62',            dist: '3.1 km',  boarding: 10 },
    { name: 'Bypass Toll',          dist: '8.4 km',  boarding: 7  },
    { name: 'Ghaziabad',            dist: '14.2 km', boarding: 9  },
    { name: 'Meerut Road',          dist: '20 km',   boarding: 8  },
    { name: 'West Hub',             dist: '28 km',   boarding: 5  },
    { name: 'West Terminus',        dist: '32 km',   boarding: 3  },
  ],
  '5': [
    { name: 'College Gate (Start)', dist: '0 km',    boarding: 0  },
    { name: 'Central Park',         dist: '2.5 km',  boarding: 7  },
    { name: 'City Mall',            dist: '6.2 km',  boarding: 5  },
    { name: 'Rail Station',         dist: '10.8 km', boarding: 6  },
    { name: 'Hospital Road',        dist: '15.3 km', boarding: 4  },
    { name: 'Central Terminus',     dist: '24 km',   boarding: 6  },
  ],
};

const statusCfg = {
  active:     { label: 'Active',     color: '#2E9E2E', bg: 'rgba(46,158,46,0.12)'  },
  noDriver:   { label: 'No Driver',  color: '#E8A800', bg: 'rgba(232,168,0,0.12)'  },
  overloaded: { label: 'Overloaded', color: '#D93030', bg: 'rgba(217,48,48,0.12)'  },
  breakdown:  { label: 'Breakdown',  color: '#D93030', bg: 'rgba(217,48,48,0.12)'  },
  suspended:  { label: 'Suspended',  color: '#888',    bg: 'rgba(138,132,128,0.12)'},
  noBus:      { label: 'No Bus',     color: '#E8A800', bg: 'rgba(232,168,0,0.12)'  },
};

export function ViewRouteModal({ t, route, onClose }: Props) {
  const stops = ROUTE_STOPS[route.id] || ROUTE_STOPS['1'];
  const cfg   = statusCfg[route.status];
  const [occ, cap] = route.capacity.split('/').map(Number);
  const pct = cap > 0 ? Math.round((occ / cap) * 100) : 0;

  const overlay: React.CSSProperties = {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)',
    zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
  };
  const modal: React.CSSProperties = {
    background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 22,
    width: '100%', maxWidth: 600, boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
    maxHeight: '92vh', overflowY: 'auto', scrollbarWidth: 'none',
  };

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={e => e.stopPropagation()}>

        {/* Hero */}
        <div style={{ position: 'relative', height: 160, overflow: 'hidden', borderRadius: '22px 22px 0 0' }}>
          <img src={busImage.src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 55%' }} alt="Bus" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.7) 100%)' }} />
          <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, width: 32, height: 32, borderRadius: 9, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <X size={14} />
          </button>
          {/* Route badge */}
          <div style={{ position: 'absolute', top: 16, left: 20, background: '#F54E02', padding: '4px 14px', borderRadius: 8, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: '0.06em' }}>ROUTE {route.num}</span>
          </div>
          <div style={{ position: 'absolute', bottom: 18, left: 22 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', fontFamily: "'DM Sans',sans-serif", letterSpacing: '-0.02em' }}>{route.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 999, background: cfg.bg, border: `1px solid ${cfg.color}44` }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: cfg.color }}>{cfg.label}</span>
              </div>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{route.stops} stops · {route.distance}</span>
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 22px 24px' }}>

          {/* Stats grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
            {[
              { Icon: Bus,          val: route.busNo,      label: 'Bus Assigned',  color: '#F54E02' },
              { Icon: Users,        val: `${occ}/${cap}`,  label: 'Passengers',    color: '#F54E02' },
              { Icon: IndianRupee,  val: route.monthlyFee, label: 'Monthly Fare',  color: '#F54E02' },
              { Icon: Navigation,   val: `${pct}%`,        label: 'Occupancy',     color: '#F54E02' },
            ].map(s => (
              <div key={s.label} style={{ background: t.bgSec, borderRadius: 12, padding: '12px', textAlign: 'center', border: `1px solid ${t.border}` }}>
                <s.Icon size={14} color={s.color} style={{ marginBottom: 5 }} />
                <div style={{ fontSize: 15, fontWeight: 700, color: t.tPri, lineHeight: 1, fontFamily: "'DM Sans',sans-serif" }}>{s.val}</div>
                <div style={{ fontSize: 10, color: t.tMut, marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Bus & Driver */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
            <div style={{ background: t.bgSec, borderRadius: 12, padding: '14px 16px', border: `1px solid ${t.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bus size={13} color="#F54E02" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Assigned Bus</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.tPri, fontFamily: "'JetBrains Mono',monospace" }}>{route.busNo}</div>
              <div style={{ fontSize: 11, color: t.tMut, marginTop: 2 }}>{route.status === 'noBus' ? 'No bus assigned' : '42-seater AC'}</div>
            </div>
            <div style={{ background: t.bgSec, borderRadius: 12, padding: '14px 16px', border: `1px solid ${t.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Users size={13} color="#F54E02" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Assigned Driver</span>
              </div>
              {route.driver && route.driver !== '—' ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#F54E02', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                      {route.driver.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{route.driver}</div>
                      <div style={{ fontSize: 10, color: t.tMut }}>Active Driver</div>
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <AlertTriangle size={13} color="#E8A800" />
                  <span style={{ fontSize: 12, color: '#E8A800', fontWeight: 600 }}>No driver assigned</span>
                </div>
              )}
            </div>
          </div>

          {/* Occupancy bar */}
          <div style={{ background: t.bgSec, borderRadius: 12, padding: '14px 16px', marginBottom: 20, border: `1px solid ${t.border}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={13} color="#F54E02" />
                <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Today's Occupancy</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#F54E02' }}>{pct}%</span>
            </div>
            <div style={{ height: 8, borderRadius: 999, background: t.border, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, #F54E02, #C93A00)', borderRadius: 999 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
              <span style={{ fontSize: 11, color: t.tMut }}>{occ} students on board today</span>
              <span style={{ fontSize: 11, color: t.tMut }}>{cap} total capacity</span>
            </div>
          </div>

          {/* Stops timeline */}
          <div style={{ marginBottom: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 14 }}>Stops Timeline</div>
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{ position: 'absolute', left: 11, top: 12, bottom: 12, width: 2, background: `linear-gradient(to bottom, #F54E02, ${t.border})` }} />
              {stops.map((stop, i) => {
                const isFirst = i === 0;
                const isLast  = i === stops.length - 1;
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: isLast ? 0 : 14, position: 'relative' }}>
                    {/* Dot */}
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: isFirst ? '#F54E02' : isLast ? '#2E9E2E' : t.bgCard, border: `2.5px solid ${isFirst ? '#F54E02' : isLast ? '#2E9E2E' : t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
                      {isFirst ? <MapPin size={10} color="#fff" /> : isLast ? <CheckCircle2 size={10} color="#fff" /> : <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F54E02', display: 'block' }} />}
                    </div>
                    {/* Content */}
                    <div style={{ flex: 1, paddingBottom: isLast ? 0 : 2 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 13, fontWeight: isFirst || isLast ? 700 : 500, color: isFirst ? '#F54E02' : t.tPri }}>{stop.name}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          {stop.boarding > 0 && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                              <Users size={10} color={t.tMut} />
                              <span style={{ fontSize: 11, color: t.tMut }}>{stop.boarding}</span>
                            </div>
                          )}
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={10} color={t.tMut} />
                            <span style={{ fontSize: 11, color: t.tMut, fontFamily: "'JetBrains Mono',monospace" }}>{stop.dist}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button onClick={onClose}
            style={{ width: '100%', height: 46, borderRadius: 12, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 14, cursor: 'pointer' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
