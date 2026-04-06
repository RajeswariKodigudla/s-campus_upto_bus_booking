import { useState } from 'react';
import {
  Search, QrCode, X, ChevronDown,
  CheckCircle, Clock, XCircle, List,
  Check,
} from 'lucide-react';
import type { DrvT, Passenger, PaxF } from '../driverData';

interface Props {
  t: DrvT; passengers: Passenger[];
  paxFilter: PaxF; setPaxFilter: (f: PaxF) => void;
  tripFilter: string; setTripFilter: (v: string) => void;
  stopFilter: string; setStopFilter: (v: string) => void;
  searchQuery: string; setSearchQuery: (v: string) => void;
  setSelectedPax: (p: Passenger | null) => void;
  selectMode: boolean; setSelectMode: (v: boolean) => void;
  selectedIds: string[]; setSelectedIds: (ids: string[]) => void;
  bulkUpdate: (ids: string[], status: 'boarded'|'absent') => void;
  setQrState: (s: 'scan'|'success'|'failed'|null) => void;
}

export function PassengersTab({ t, passengers, paxFilter, setPaxFilter, tripFilter, setTripFilter, stopFilter, setStopFilter, searchQuery, setSearchQuery, setSelectedPax, selectMode, setSelectMode, selectedIds, setSelectedIds, bulkUpdate, setQrState }: Props) {
  const br = t.br;
  const [showTripDrop, setShowTripDrop] = useState(false);
  const [showStopDrop, setShowStopDrop] = useState(false);

  const allStops = ['All', ...Array.from(new Set(passengers.map(p => p.stop)))];

  const filtered = passengers.filter(p => {
    const matchFilter = paxFilter === 'all' || p.status === paxFilter;
    const matchStop   = stopFilter === 'All' || p.stop === stopFilter;
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.roll.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchStop && matchSearch;
  });

  const stopGroups = Array.from(new Set(filtered.map(p => p.stop)));
  const counts = {
    all:     passengers.length,
    boarded: passengers.filter(p => p.status === 'boarded').length,
    waiting: passengers.filter(p => p.status === 'waiting').length,
    absent:  passengers.filter(p => p.status === 'absent').length,
  };

  const toggleSelect = (roll: string) => {
    setSelectedIds(selectedIds.includes(roll) ? selectedIds.filter(id => id !== roll) : [...selectedIds, roll]);
  };

  const FILTERS: { key: PaxF; label: string; count: number; Icon: typeof List }[] = [
    { key:'all',     label:'All Riders', count: counts.all,     Icon: List         },
    { key:'boarded', label:'On Bus',     count: counts.boarded, Icon: CheckCircle   },
    { key:'waiting', label:'At Stop',    count: counts.waiting, Icon: Clock         },
    { key:'absent',  label:'Absent',     count: counts.absent,  Icon: XCircle       },
  ];

  const DROP_BTN = (label: string, value: string, open: boolean, setOpen: (v: boolean) => void, options: string[], onSelect: (v: string) => void) => (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setOpen(!open)} style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgCard, color: t.tSec, fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
        {label}: {value} <ChevronDown style={{ width: 13, height: 13 }} />
      </button>
      {open && (
        <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: 4, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.15)', zIndex: 50, minWidth: 180, overflow: 'hidden' }}
          onClick={() => setOpen(false)}>
          {options.map(o => (
            <button key={o} onClick={() => onSelect(o)} style={{ width: '100%', padding: '10px 14px', border: 'none', background: value === o ? t.brBg : 'transparent', color: value === o ? br : t.tPri, fontSize: 13, cursor: 'pointer', textAlign: 'left' as const, display: 'block' }}>{o}</button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'relative' }}>

      {/* Bulk action bar */}
      {selectMode && (
        <div style={{ background: t.brBg, border: `1px solid ${t.brBd}`, borderRadius: 12, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <button onClick={() => { setSelectMode(false); setSelectedIds([]); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: br, display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600 }}>
            <X style={{ width: 16, height: 16 }} /> Cancel
          </button>
          <span style={{ fontSize: 14, fontWeight: 600, color: t.tPri, flex: 1 }}>{selectedIds.length} selected</span>
          <button onClick={() => bulkUpdate(selectedIds, 'boarded')} disabled={selectedIds.length === 0}
            style={{ height: 36, padding: '0 14px', borderRadius: 8, border: 'none', background: '#2E9E2E', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', opacity: selectedIds.length === 0 ? 0.5 : 1, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check style={{ width: 14, height: 14 }} /> Mark On Bus
          </button>
          <button onClick={() => bulkUpdate(selectedIds, 'absent')} disabled={selectedIds.length === 0}
            style={{ height: 36, padding: '0 14px', borderRadius: 8, border: `1px solid #D93030`, background: 'transparent', color: '#D93030', fontSize: 13, fontWeight: 600, cursor: 'pointer', opacity: selectedIds.length === 0 ? 0.5 : 1, display: 'flex', alignItems: 'center', gap: 6 }}>
            <X style={{ width: 14, height: 14 }} /> Mark Absent
          </button>
        </div>
      )}

      {/* Filter header */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 12, padding: '14px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' as const }}>
          {DROP_BTN('Trip', tripFilter, showTripDrop, setShowTripDrop, ['Morning','Evening','Night'], (v) => setTripFilter(v))}
          {DROP_BTN('Stop', stopFilter, showStopDrop, setShowStopDrop, allStops, (v) => setStopFilter(v))}
          <div style={{ flex: 1, position: 'relative', minWidth: 200 }}>
            <Search style={{ width: 15, height: 15, position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: t.tMut } as any} />
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search name or roll number…"
              style={{ width: '100%', height: 38, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, padding: '0 12px 0 36px', fontSize: 13, color: t.tPri, outline: 'none', boxSizing: 'border-box' as const }}
              onFocus={e => (e.target as HTMLElement).style.borderColor = br}
              onBlur={e  => (e.target as HTMLElement).style.borderColor = t.border} />
          </div>
          {!selectMode && (
            <button onClick={() => setSelectMode(true)}
              style={{ height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, color: t.tSec, fontSize: 13, cursor: 'pointer' }}>Select</button>
          )}
        </div>

        {/* Status filter stat tabs — brand colors */}
        <div style={{ display: 'flex', background: t.bgSec, borderRadius: 10, padding: 3, gap: 3 }}>
          {FILTERS.map(f => {
            const active = paxFilter === f.key;
            return (
              <button key={f.key} onClick={() => setPaxFilter(f.key)} style={{
                flex: 1, padding: '11px 4px', borderRadius: 8, border: 'none',
                background: active ? br : 'transparent',
                cursor: 'pointer', transition: 'all 0.15s',
                boxShadow: active ? '0 2px 10px rgba(245,78,2,0.3)' : 'none',
              }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
                  <f.Icon style={{ width: 15, height: 15, color: active ? '#fff' : t.tMut } as any} />
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'DM Sans',sans-serif", color: active ? '#fff' : t.tPri }}>{f.count}</div>
                <div style={{ fontSize: 10, marginTop: 2, color: active ? 'rgba(255,255,255,0.85)' : t.tSec, fontWeight: active ? 600 : 400 }}>{f.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Passenger list */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: t.tMut, fontSize: 14 }}>No passengers match the current filters.</div>
        ) : (
          stopGroups.map((stop) => {
            const stopPax = filtered.filter(p => p.stop === stop);
            return (
              <div key={stop}>
                <div style={{ padding: '10px 16px', background: t.bgSec, fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.06em' }}>
                  {stop} · {stopPax.length} students
                </div>
                {stopPax.map((p) => {
                  const isSelected = selectedIds.includes(p.roll);
                  return (
                    <div key={p.roll}
                      onClick={() => selectMode ? toggleSelect(p.roll) : setSelectedPax(p)}
                      style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderBottom: `1px solid ${t.border}`, cursor: 'pointer', background: isSelected ? t.brBg : 'transparent', transition: 'background 0.1s' }}
                      onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = t.bgSec; }}
                      onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      {selectMode && (
                        <div style={{ width: 20, height: 20, borderRadius: 5, border: `2px solid ${isSelected ? br : t.bStr}`, background: isSelected ? br : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          {isSelected && <Check style={{ width: 12, height: 12, color: '#fff' }} />}
                        </div>
                      )}

                      {/* Avatar — brand primary color */}
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                        {p.initials}
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>{p.name}</div>
                        <div style={{ fontSize: 12, color: t.tMut, marginTop: 2 }}>{p.roll} · {p.dept} · {p.year}</div>
                      </div>

                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div style={{ fontSize: 12, color: t.tSec, marginBottom: 5 }}>{p.stop.split(' ').slice(0, 2).join(' ')}</div>
                        {p.status === 'boarded' && (
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 5 }}>
                            <CheckCircle style={{ width: 14, height: 14, color: '#2E9E2E' } as any} />
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#2E9E2E' }}>On Bus</div>
                            <div style={{ fontSize: 11, color: t.tMut, marginLeft: 2 }}>{p.time}</div>
                          </div>
                        )}
                        {p.status === 'waiting' && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, color: '#7A5A00', background: '#FFF8E6', padding: '4px 9px', borderRadius: 6 }}>
                            <Clock style={{ width: 12, height: 12 }} /> At Stop
                          </span>
                        )}
                        {p.status === 'absent' && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, color: '#A52020', background: '#FDEAEA', padding: '4px 9px', borderRadius: 6 }}>
                            <XCircle style={{ width: 12, height: 12 }} /> Absent
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })
        )}
      </div>

      {/* FAB — QR scan */}
      <button onClick={() => setQrState('scan')}
        style={{ position: 'fixed', bottom: 32, right: 328, width: 56, height: 56, borderRadius: '50%', background: br, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 16px rgba(245,78,2,0.45)', zIndex: 30 }}
        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#D94200'}
        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = br}>
        <QrCode style={{ width: 26, height: 26, color: '#fff' }} />
      </button>
    </div>
  );
}