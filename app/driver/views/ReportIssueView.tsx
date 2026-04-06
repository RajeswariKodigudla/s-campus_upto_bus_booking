import { useState } from 'react';
import {
  ArrowLeft, X, Camera, MapPin,
  AlertTriangle, CheckCircle, AlertCircle,
  XCircle, Flame, Send, Phone,
} from 'lucide-react';
import { ISSUE_TYPES, DRIVER_ANIM } from '../driverData';
import type { DrvT, Urgency } from '../driverData';

interface Props {
  t: DrvT; issueType: string; setIssueType: (v: string) => void;
  issueDesc: string; setIssueDesc: (v: string) => void;
  urgency: Urgency; setUrgency: (v: Urgency) => void;
  photos: (string | null)[]; setPhotos: (v: (string | null)[]) => void;
  showEmerWarning: boolean; setShowEmerWarning: (v: boolean) => void;
  onBack: () => void; onSubmit: () => void;
}

const URGENCIES: { key: Urgency; label: string; sub: string; Icon: typeof CheckCircle; color: string; bgColor: string }[] = [
  { key: 'low',       label: 'Low',       sub: 'Minor issue',      Icon: CheckCircle,  color: '#1A7AC4', bgColor: 'rgba(26,122,196,0.12)'  },
  { key: 'medium',    label: 'Medium',    sub: 'Needs attention',   Icon: AlertCircle,  color: '#E8A800', bgColor: 'rgba(232,168,0,0.12)'   },
  { key: 'high',      label: 'High',      sub: 'Urgent',            Icon: XCircle,      color: '#D93030', bgColor: 'rgba(217,48,48,0.12)'   },
  { key: 'emergency', label: 'Emergency', sub: 'Alert all admins',  Icon: Flame,        color: '#D93030', bgColor: 'rgba(217,48,48,0.12)'   },
];

export function ReportIssueView({ t, issueType, setIssueType, issueDesc, setIssueDesc, urgency, setUrgency, photos, setPhotos, showEmerWarning, setShowEmerWarning, onBack, onSubmit }: Props) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const br = t.br;
  const canSubmit = issueType !== '' && issueDesc.trim() !== '' && !!urgency;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  const addPhoto = (i: number) => { const n = [...photos]; n[i] = `Photo ${i + 1}`; setPhotos(n); };
  const removePhoto = (i: number) => { const n = [...photos]; n[i] = null; setPhotos(n); };
  const handleUrgency = (u: Urgency) => { setUrgency(u); setShowEmerWarning(u === 'emergency'); };

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase' as const, letterSpacing: '0.07em', marginBottom: 12 }}>{children}</div>
  );

  return (
    <div style={{ minHeight: '100vh', background: t.bgApp, fontFamily: "'Inter',sans-serif" }}>
      <style>{DRIVER_ANIM}</style>

      {/* ── Header ── */}
      <div style={{ background: t.bgCard, borderBottom: `1px solid ${t.border}`, padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 9, border: `1px solid ${t.border}`, background: t.bgSec, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}>
            <ArrowLeft size={17} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(217,48,48,0.1)', border: '1px solid rgba(217,48,48,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={18} color="#D93030" />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif" }}>Report an Issue</div>
              <div style={{ fontSize: 12, color: t.tMut }}>Sent immediately to Transport Manager & College Admin</div>
            </div>
          </div>
        </div>
        <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 9, background: t.bgSec, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: t.tSec }}>
          <X size={18} />
        </button>
      </div>

      {/* ── Success screen ── */}
      {submitted ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 64px)' }}>
          <div style={{ maxWidth: 440, width: '100%', padding: '0 24px', textAlign: 'center' }}>
            <div className="drv-pop" style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(46,158,46,0.12)', border: '3px solid #2E9E2E', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 38 }}>✓</div>
            <div style={{ fontSize: 26, fontWeight: 600, color: t.tPri, fontFamily: "'DM Sans',sans-serif", marginBottom: 10 }}>Report Submitted</div>
            <div style={{ fontSize: 14, color: t.tSec, lineHeight: 1.6, marginBottom: 8 }}>
              Your issue has been logged and sent to the Transport Manager and College Admin.
            </div>
            <div style={{ fontSize: 13, fontFamily: "'JetBrains Mono',monospace", color: '#2E9E2E', background: 'rgba(46,158,46,0.1)', border: '1px solid rgba(46,158,46,0.25)', borderRadius: 8, padding: '8px 16px', display: 'inline-block', marginBottom: 28 }}>
              REF: RPT-{new Date().toISOString().slice(2,10).replace(/-/g,'')}-{Math.floor(Math.random()*9000+1000)}
            </div>
            <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '16px 20px', marginBottom: 24, textAlign: 'left' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: t.tMut, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Issue Summary</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: t.tSec }}>Type</span>
                <span style={{ fontSize: 13, color: t.tPri, fontWeight: 500 }}>{issueType || 'Mechanical'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: t.tSec }}>Urgency</span>
                <span style={{ fontSize: 13, color: urgency === 'emergency' || urgency === 'high' ? '#D93030' : urgency === 'medium' ? '#E8A800' : t.tPri, fontWeight: 600, textTransform: 'capitalize' }}>{urgency}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, color: t.tSec }}>Photos</span>
                <span style={{ fontSize: 13, color: t.tPri }}>{photos.filter(Boolean).length} attached</span>
              </div>
            </div>
            <button onClick={() => { onSubmit(); }}
              style={{ width: '100%', height: 48, borderRadius: 10, border: `1px solid ${t.border}`, background: t.bgCard, color: t.tSec, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
              Back to Dashboard
            </button>
          </div>
        </div>
      ) : (
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '28px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 20, alignItems: 'start' }}>

            {/* ── LEFT COLUMN ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

              {/* Issue Type */}
              <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden' }}>
                <div style={{ padding: '14px 20px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertTriangle style={{ width: 15, height: 15, color: t.tMut }} />
                  <SectionLabel>Issue Type *</SectionLabel>
                </div>
                <div>
                  {ISSUE_TYPES.map((type, i) => (
                    <div key={type} onClick={() => setIssueType(type)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 14, padding: '13px 20px',
                        borderBottom: i < ISSUE_TYPES.length - 1 ? `1px solid ${t.border}` : 'none',
                        cursor: 'pointer',
                        background: issueType === type ? t.brBg : 'transparent',
                        transition: 'background 0.1s',
                      }}
                      onMouseEnter={e => { if (issueType !== type) (e.currentTarget as HTMLElement).style.background = t.bgSec; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = issueType === type ? t.brBg : 'transparent'; }}
                    >
                      <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${issueType === type ? br : t.bStr}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'border-color 0.15s' }}>
                        {issueType === type && <div style={{ width: 8, height: 8, borderRadius: '50%', background: br }} />}
                      </div>
                      <span style={{ fontSize: 14, color: issueType === type ? t.tPri : t.tSec, fontWeight: issueType === type ? 500 : 400 }}>{type}</span>
                      {issueType === type && <CheckCircle style={{ width: 15, height: 15, color: br, marginLeft: 'auto' }} />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Location */}
              <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <MapPin size={15} color={t.tMut} />
                  <SectionLabel>Current Location</SectionLabel>
                </div>
                <div style={{ background: t.bgSec, border: `1px solid ${t.border}`, borderRadius: 10, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 9, background: 'rgba(46,158,46,0.12)', border: '1px solid rgba(46,158,46,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={17} color="#2E9E2E" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, color: t.tPri, fontWeight: 500, marginBottom: 2 }}>Anna Nagar Water Tank, Chennai</div>
                    <div style={{ fontSize: 11, color: t.tMut }}>13.0785° N, 80.2182° E · Updated 2 min ago</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#2E9E2E', background: 'rgba(46,158,46,0.12)', padding: '2px 8px', borderRadius: 4 }}>● Auto</span>
                    <button style={{ fontSize: 12, color: br, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Edit</button>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <SectionLabel>Description *</SectionLabel>
                  <span style={{ fontSize: 12, color: charCount > 450 ? '#D93030' : t.tMut }}>{charCount} / 500</span>
                </div>
                <textarea rows={5} value={issueDesc}
                  onChange={e => { setIssueDesc(e.target.value); setCharCount(e.target.value.length); }}
                  maxLength={500} placeholder="Describe the issue — what happened, when, and where..."
                  style={{ width: '100%', borderRadius: 10, border: `1px solid ${t.border}`, background: t.bgSec, padding: '12px 14px', fontSize: 14, color: t.tPri, outline: 'none', resize: 'vertical' as const, fontFamily: "'Inter',sans-serif", boxSizing: 'border-box' as const, lineHeight: 1.6 }}
                  onFocus={e => (e.target as HTMLElement).style.borderColor = br}
                  onBlur={e  => (e.target as HTMLElement).style.borderColor = t.border}
                />
              </div>
            </div>

            {/* ── RIGHT COLUMN ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

              {/* Urgency */}
              <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <AlertCircle size={15} color={t.tMut} />
                  <SectionLabel>Urgency Level *</SectionLabel>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {URGENCIES.map(u => (
                    <button key={u.key} onClick={() => handleUrgency(u.key)}
                      style={{
                        padding: '14px 12px', borderRadius: 11,
                        border: `${urgency === u.key ? '2px' : '1.5px'} solid ${urgency === u.key ? u.color : t.border}`,
                        background: urgency === u.key ? u.bgColor : t.bgSec,
                        cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                        transition: 'all 0.15s',
                      }}>
                      <div style={{ width: 36, height: 36, borderRadius: 9, background: urgency === u.key ? u.bgColor : t.bgCard, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${urgency === u.key ? u.color : t.border}` }}>
                        <u.Icon size={18} color={urgency === u.key ? u.color : t.tMut} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: urgency === u.key ? u.color : t.tSec }}>{u.label}</span>
                      <span style={{ fontSize: 11, color: t.tMut, textAlign: 'center' as const }}>{u.sub}</span>
                    </button>
                  ))}
                </div>

                {/* Emergency warning */}
                {showEmerWarning && (
                  <div style={{ marginTop: 12, background: 'rgba(217,48,48,0.08)', border: '1px solid rgba(217,48,48,0.25)', borderRadius: 10, padding: '12px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                      <AlertTriangle size={16} color="#D93030" />
                      <div style={{ fontSize: 13, color: '#A52020', lineHeight: 1.45 }}>
                        This will alert <strong>all admins immediately</strong>. Confirm only if it's a real emergency.
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => setShowEmerWarning(false)} style={{ flex: 1, height: 34, borderRadius: 7, border: '1px solid #D93030', background: 'transparent', color: '#D93030', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Confirm Emergency</button>
                      <button onClick={() => { setUrgency('high'); setShowEmerWarning(false); }} style={{ flex: 1, height: 34, borderRadius: 7, border: `1px solid ${t.border}`, background: t.bgCard, color: t.tSec, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Change Level</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Photos */}
              <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <Camera size={15} color={t.tMut} />
                  <SectionLabel>Photos (optional)</SectionLabel>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {photos.map((ph, i) => (
                    <div key={i}
                      style={{ aspectRatio: '1', borderRadius: 10, border: `2px dashed ${ph ? br : t.bStr}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' as const, background: ph ? t.brBg : t.bgSec, overflow: 'hidden', transition: 'all 0.15s' }}
                      onClick={() => !ph && addPhoto(i)}>
                      {ph ? (
                        <>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                            <Camera size={20} color={br} />
                            <div style={{ fontSize: 11, fontWeight: 600, color: br }}>{ph}</div>
                          </div>
                          <button onClick={e => { e.stopPropagation(); removePhoto(i); }}
                            style={{ position: 'absolute', top: 6, right: 6, width: 22, height: 22, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <X size={12} />
                          </button>
                        </>
                      ) : (
                        <div style={{ textAlign: 'center' as const, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                          <Camera size={22} color={t.tMut} />
                          <div style={{ fontSize: 10, color: t.tMut }}>Add Photo</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: t.tMut, marginTop: 10 }}>Up to 4 photos · tap to add</div>
              </div>

              {/* Submit section */}
              <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {/* Progress indicator */}
                <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                  {[!!issueType, !!issueDesc.trim(), !!urgency].map((done, i) => (
                    <div key={i} style={{ flex: 1, height: 4, borderRadius: 999, background: done ? br : t.border, transition: 'background 0.2s' }} />
                  ))}
                </div>
                <div style={{ fontSize: 11, color: t.tMut, marginBottom: 4 }}>
                  {[!!issueType, !!issueDesc.trim(), !!urgency].filter(Boolean).length} of 3 required fields complete
                </div>

                <button onClick={handleSubmit} disabled={!canSubmit || loading}
                  style={{ width: '100%', height: 52, borderRadius: 11, border: 'none', background: canSubmit ? `linear-gradient(135deg, #F54E02, #C93A00)` : t.bStr, color: canSubmit ? '#fff' : t.tMut, fontSize: 14, fontWeight: 700, cursor: canSubmit ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: canSubmit ? '0 4px 16px rgba(245,78,2,0.35)' : 'none', transition: 'all 0.2s' }}>
                  {loading
                    ? <><div className="drv-spin" style={{ width: 18, height: 18, border: '2.5px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} /> Sending…</>
                    : <><Send size={17} /> Send Report to Admin</>
                  }
                </button>

                <button style={{ width: '100%', height: 46, borderRadius: 11, border: `1px solid ${t.border}`, background: 'transparent', color: t.tSec, fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                  <Phone size={15} /> Call Transport Manager
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}