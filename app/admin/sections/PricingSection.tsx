import { useState } from 'react';
import { IndianRupee, Check, Pencil, X, Save, Tag, Percent, MoreHorizontal, Trash2, Eye, Copy } from 'lucide-react';
import type { AdminT, PricingRow } from '../adminBusData';
import { PRICING } from '../adminBusData';
import { TH_STYLE } from '../tableStyles';

// ── Row three-dot menu ────────────────────────────────────────────────────────
function PricingRowMenu({ row, t, onEdit }: { row: PricingRow; t: AdminT; onEdit: () => void }) {
  const [open, setOpen] = useState(false);
  type Item = { icon: any; label: string; action: () => void; primary?: boolean; danger?: boolean; divider?: boolean };
  const items: Item[] = [
    { icon: Eye,    label: 'View History',  action: () => {}             },
    { icon: Pencil, label: 'Edit Pricing',  action: onEdit, primary: true },
    { icon: Copy,   label: 'Duplicate Row', action: () => {}             },
    { icon: Trash2, label: 'Remove Route',  action: () => {}, danger: true, divider: true },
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
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 180 }}>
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

// ── Waiver row menu ───────────────────────────────────────────────────────────
function WaiverRowMenu({ t }: { t: AdminT }) {
  const [open, setOpen] = useState(false);
  type Item = { icon: any; label: string; danger?: boolean; divider?: boolean };
  const items: Item[] = [
    { icon: Pencil, label: 'Edit Waiver'   },
    { icon: Eye,    label: 'View Details'  },
    { icon: X,      label: 'Remove Waiver', danger: true, divider: true },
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
        <div onClick={e => e.stopPropagation()} style={{ position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 9999, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 11, padding: 5, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 168 }}>
          {items.map(item => (
            <div key={item.label}>
              {item.divider && <div style={{ height: 1, background: t.border, margin: '4px 0' }} />}
              <button onClick={() => setOpen(false)}
                style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', padding: '8px 10px', border: 'none', background: 'transparent', color: item.danger ? '#D93030' : t.tPri, fontSize: 13, cursor: 'pointer', borderRadius: 7, textAlign: 'left' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = item.danger ? 'rgba(217,48,48,0.08)' : t.bgSec}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <item.icon size={14} color={item.danger ? '#D93030' : t.tMut} />{item.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export function PricingSection({ t }: { t: AdminT }) {
  const [rows, setRows]         = useState<PricingRow[]>(PRICING.map(p => ({ ...p })));
  const [editingId, setEditId]  = useState<string | null>(null);
  const [draft, setDraft]       = useState<Partial<PricingRow>>({});
  const [platformFee, setPF]    = useState(20);
  const [gstPct, setGst]        = useState(18);
  const [hasChanges, setHasChg] = useState(false);
  const [saved, setSaved]       = useState(false);

  const previewRow   = rows.find(r => r.id === '3') || rows[0];
  const previewBase  = editingId === previewRow.id && draft.monthlyFee !== undefined ? Number(draft.monthlyFee) : previewRow.monthlyFee;
  const previewGST   = ((previewBase + platformFee) * gstPct) / 100;
  const previewTotal = previewBase + platformFee + previewGST;

  const startEdit  = (row: PricingRow) => { setEditId(row.id); setDraft({ monthlyFee: row.monthlyFee, oneTimeFee: row.oneTimeFee }); };
  const saveEdit   = (id: string)      => { setRows(rs => rs.map(r => r.id === id ? { ...r, ...draft } : r)); setEditId(null); setDraft({}); setHasChg(true); };
  const cancelEdit = ()                => { setEditId(null); setDraft({}); };

  const inp: React.CSSProperties = { height: 36, borderRadius: 8, border: `1.5px solid #F54E02`, background: t.bgSec, color: t.tPri, fontSize: 13, padding: '0 10px', outline: 'none', width: 100, fontFamily: "'JetBrains Mono',monospace" };

  // Columns: Route# | Route Name | Distance | Monthly | One-Time | Platform | GST | ⋯
  const COLS = '64px 1fr 90px 148px 130px 90px 60px 48px';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: t.tPri, fontFamily: "'DM Sans',sans-serif", margin: '0 0 4px' }}>Pricing</h1>
          <p style={{ fontSize: 13, color: t.tSec, margin: 0 }}>Set bus pass prices per route. Changes apply to <strong style={{ color: t.tPri }}>new bookings only.</strong></p>
        </div>
        <button onClick={() => { setSaved(true); setHasChg(false); setTimeout(() => setSaved(false), 2000); }} disabled={!hasChanges}
          style={{ height: 38, padding: '0 16px', borderRadius: 9, border: 'none', background: hasChanges ? '#F54E02' : t.bgSec, color: hasChanges ? '#fff' : t.tMut, fontSize: 13, fontWeight: 600, cursor: hasChanges ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: 6, boxShadow: hasChanges ? '0 2px 12px rgba(245,78,2,0.3)' : 'none', transition: 'all 0.2s' }}>
          {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Changes</>}
        </button>
      </div>

      {/* Pricing table */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Tag size={15} color="#F54E02" />
          <span style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Route Fee Configuration</span>
        </div>

        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, height: 44, padding: '0 20px', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
          {['Route', 'Route Name', 'Distance', 'Monthly Fee', 'One-Time Fee', 'Platform', 'GST', ''].map((h, i) => (
            <span key={i} style={{ ...TH_STYLE, color: t.tMut, display: 'flex', alignItems: 'center' }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {rows.map((row, i) => {
          const isEditing = editingId === row.id;
          return (
            <div key={row.id}
              style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, alignItems: 'center', minHeight: 64, padding: '0 20px', borderBottom: i < rows.length - 1 ? `1px solid ${t.border}` : 'none', background: isEditing ? 'rgba(245,78,2,0.04)' : 'transparent', borderLeft: isEditing ? '3px solid #F54E02' : '3px solid transparent', transition: 'background 0.15s' }}
              onMouseEnter={e => !isEditing && ((e.currentTarget as HTMLElement).style.background = t.bgSec)}
              onMouseLeave={e => !isEditing && ((e.currentTarget as HTMLElement).style.background = 'transparent')}>

              <div style={{ width: 36, height: 36, borderRadius: 9, background: 'rgba(245,78,2,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#F54E02' }}>{row.route.replace('Route ', '')}</span>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{row.routeName}</div>
                <div style={{ fontSize: 11, color: t.tMut }}>Bus pass route</div>
              </div>

              <span style={{ fontSize: 12, color: t.tSec }}>{row.distance}</span>

              <div>
                {isEditing ? (
                  <input type="number" value={draft.monthlyFee ?? row.monthlyFee} onChange={e => setDraft(d => ({ ...d, monthlyFee: Number(e.target.value) }))} style={inp} />
                ) : (
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: t.tPri }}>₹{row.monthlyFee.toLocaleString('en-IN')}</div>
                    <div style={{ fontSize: 10, color: t.tMut }}>per month</div>
                  </div>
                )}
              </div>

              <div>
                {isEditing ? (
                  <input type="number" value={draft.oneTimeFee ?? row.oneTimeFee} onChange={e => setDraft(d => ({ ...d, oneTimeFee: Number(e.target.value) }))} style={inp} />
                ) : (
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>₹{row.oneTimeFee}</div>
                    <div style={{ fontSize: 10, color: t.tMut }}>per trip</div>
                  </div>
                )}
              </div>

              <span style={{ fontSize: 13, color: t.tSec }}>₹{row.platformFee}</span>
              <span style={{ fontSize: 13, color: t.tSec }}>{row.gstPct}%</span>

              {isEditing ? (
                <div style={{ display: 'flex', gap: 4 }}>
                  <button onClick={() => saveEdit(row.id)} style={{ width: 30, height: 30, borderRadius: 7, border: 'none', background: 'rgba(46,158,46,0.12)', color: '#2E9E2E', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Check size={14} /></button>
                  <button onClick={cancelEdit} style={{ width: 30, height: 30, borderRadius: 7, border: 'none', background: t.bgSec, color: t.tMut, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><X size={14} /></button>
                </div>
              ) : (
                <PricingRowMenu row={row} t={t} onEdit={() => startEdit(row)} />
              )}
            </div>
          );
        })}
      </div>

      {/* Global settings + Preview */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <Percent size={15} color="#F54E02" />
            <span style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Global Fee Settings</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Platform Fee', sub: 'Applied to all bookings', val: platformFee, onChange: (v: number) => { setPF(v); setHasChg(true); }, prefix: '₹', suffix: '' },
              { label: 'GST Rate',     sub: 'On subtotal + platform fee', val: gstPct, onChange: (v: number) => { setGst(v); setHasChg(true); }, prefix: '', suffix: '%' },
            ].map(({ label, sub, val, onChange, prefix, suffix }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: t.bgSec, borderRadius: 10 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: t.tPri }}>{label}</div>
                  <div style={{ fontSize: 11, color: t.tMut }}>{sub}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {prefix && <span style={{ fontSize: 12, color: t.tMut }}>{prefix}</span>}
                  <input type="number" value={val} onChange={e => onChange(Number(e.target.value))}
                    style={{ width: 64, height: 32, borderRadius: 7, border: `1px solid ${t.border}`, background: t.bgCard, color: t.tPri, fontSize: 13, padding: '0 8px', outline: 'none', textAlign: 'right' }} />
                  {suffix && <span style={{ fontSize: 12, color: t.tSec }}>{suffix}</span>}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, padding: '10px 12px', background: t.bgSec, borderRadius: 8, borderLeft: '3px solid rgba(245,78,2,0.5)' }}>
            <span style={{ fontSize: 12, color: t.tSec }}>Affects all <strong style={{ color: t.tPri }}>future</strong> bookings. Historical records unchanged.</span>
          </div>
        </div>

        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <IndianRupee size={15} color="#F54E02" />
            <span style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Student Fee Breakdown</span>
          </div>
          <div style={{ fontSize: 12, color: t.tMut, marginBottom: 18 }}>Preview: {previewRow.route} — {previewRow.routeName}</div>
          {[
            ['Monthly Pass Fee', `₹${previewBase.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`],
            ['Platform Fee',     `₹${platformFee.toFixed(2)}`],
            [`GST (${gstPct}%)`, `₹${previewGST.toFixed(2)}`],
          ].map(([lbl, val], i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '11px 0', borderBottom: `1px solid ${t.border}` }}>
              <span style={{ fontSize: 13, color: t.tSec }}>{lbl}</span>
              <span style={{ fontSize: 13, color: t.tPri }}>{val}</span>
            </div>
          ))}
          <div style={{ borderTop: `2px dashed ${t.border}`, margin: '10px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>Total Student Pays</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#F54E02', fontFamily: "'DM Sans',sans-serif" }}>₹{previewTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
      </div>

      {/* Scholarship & Waivers */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: 14, fontWeight: 600, color: t.tPri }}>Scholarship & Fee Waivers</span>
            <div style={{ fontSize: 11, color: t.tMut, marginTop: 2 }}>2 active waivers</div>
          </div>
          <button style={{ height: 32, padding: '0 12px', borderRadius: 8, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 12, cursor: 'pointer' }}>+ Add Waiver</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 90px 140px 110px 48px', gap: 12, height: 44, padding: '0 20px', background: t.bgSec, borderBottom: `1px solid ${t.border}` }}>
          {['Student', 'Category', 'Discount', 'Applied By', 'Valid Till', ''].map((h, i) => (
            <span key={i} style={{ ...TH_STYLE, color: t.tMut, display: 'flex', alignItems: 'center' }}>{h}</span>
          ))}
        </div>
        {[
          { name: 'Vivek Rajan',  cat: 'Merit Scholarship', disc: '50%',  by: 'Principal', till: 'Apr 2026' },
          { name: 'Meena Murali', cat: 'SC/ST Waiver',      disc: '100%', by: 'Finance',   till: 'Mar 2027' },
        ].map((row, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 160px 90px 140px 110px 48px', gap: 12, alignItems: 'center', minHeight: 60, padding: '0 20px', borderBottom: i === 0 ? `1px solid ${t.border}` : 'none', transition: 'background 0.12s' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = t.bgSec}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
            <span style={{ fontSize: 13, fontWeight: 600, color: t.tPri }}>{row.name}</span>
            <span style={{ fontSize: 12, color: t.tSec }}>{row.cat}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#2E9E2E' }}>{row.disc}</span>
            <span style={{ fontSize: 12, color: t.tSec }}>{row.by}</span>
            <span style={{ fontSize: 12, color: t.tSec }}>{row.till}</span>
            <WaiverRowMenu t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}
