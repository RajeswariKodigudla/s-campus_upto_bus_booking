import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface ChartData {
  date: string;
  students: number;
  capacity: number;
}
interface RouteUtil {
  route: string;
  pct: number;
  color: string;
}
interface ChartsProps {
  chartData: ChartData[];
  routeUtil: RouteUtil[];
}

// ─── SVG bar chart ─────────────────────────────────────────────────────────────
function SvgBarChart({
  data,
  isDark,
  textSecondary,
}: {
  data: ChartData[];
  isDark: boolean;
  textSecondary: string;
}) {
  const W = 520, H = 180;
  const PL = 38, PR = 6, PT = 6, PB = 30;

  const chartW = W - PL - PR;
  const chartH = H - PT - PB;

  const maxVal    = Math.max(...data.map(d => d.students), 1);
  const today     = data[data.length - 1]?.date;
  const scaleY    = (v: number) => chartH - (v / maxVal) * chartH;
  const slotW     = chartW / data.length;
  const barW      = Math.max(5, slotW * 0.52);
  const xInterval = data.length > 10 ? 2 : 1;
  const gridStroke = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
  const yTicks    = [0, 0.5, 1].map(t => Math.round(maxVal * t));

  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" overflow="visible">
      <defs>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#F54E02" stopOpacity="1" />
          <stop offset="100%" stopColor="#F54E02" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="barGradMuted" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#F54E02" stopOpacity={isDark ? '0.45' : '0.55'} />
          <stop offset="100%" stopColor="#F54E02" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <g transform={`translate(${PL},${PT})`}>
        {/* Grid lines */}
        {yTicks.map((val, i) => {
          const y = scaleY(val);
          return (
            <g key={`ygrid-${i}`}>
              <line x1={0} y1={y} x2={chartW} y2={y} stroke={gridStroke} strokeWidth={1} />
              <text
                x={-8} y={y + 4}
                textAnchor="end"
                fontSize={11}            /* ↑ was 9 */
                fill={textSecondary}
                fontFamily="'Inter', sans-serif"
              >
                {val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const barH    = Math.max(0, chartH - scaleY(d.students));
          const x       = i * slotW + (slotW - barW) / 2;
          const y       = scaleY(d.students);
          const isToday = d.date === today;
          const r       = Math.min(4, barW / 2);
          return (
            <g key={`bar-${i}`}>
              <rect
                x={x} y={y} width={barW} height={barH} rx={r} ry={r}
                fill={isToday ? 'url(#barGrad)' : 'url(#barGradMuted)'}
                opacity={d.students === 0 ? 0.2 : 1}
              />
              {isToday && (
                <rect
                  x={x - 1} y={y - 1} width={barW + 2} height={barH + 1}
                  rx={r + 1} ry={r + 1} fill="none"
                  stroke="#F54E02" strokeWidth={1} strokeOpacity={0.45}
                />
              )}
            </g>
          );
        })}

        {/* X-axis labels */}
        {data.map((d, i) => {
          if (i % xInterval !== 0) return null;
          const x = i * slotW + slotW / 2;
          return (
            <text
              key={`xlabel-${i}`}
              x={x} y={chartH + 20}
              textAnchor="middle"
              fontSize={11}            /* ↑ was 9 */
              fill={textSecondary}
              fontFamily="'Inter', sans-serif"
              fontWeight={d.date === today ? '600' : '400'}
              fillOpacity={d.date === today ? 1 : 0.8}
            >
              {d.date}
            </text>
          );
        })}
      </g>
    </svg>
  );
}

// ─── Main export ───────────────────────────────────────────────────────────────
export function DashboardCharts({ chartData, routeUtil }: ChartsProps) {
  const { isDark } = useApp();
  const [period, setPeriod] = useState<'7D' | '14D' | '30D'>('14D');

  // ── Lifted dark-mode palette ──────────────────────────────────────────────
  const bg          = isDark ? '#1E1D1C' : '#FFFFFF';
  const border      = isDark ? '#2A2826' : '#E8E4DE';
  const textPrimary = isDark ? '#F0EDE8' : '#141210';
  const textSec     = isDark ? '#C8C2BA' : '#4A4540';   // ← lifted from #9E988E
  const textMuted   = isDark ? '#A09890' : '#7A7068';   // ← lifted from #5E5A56
  const pillBg      = isDark ? '#2A2826' : '#EDEBE8';

  const todayCount  = chartData[chartData.length - 1]?.students ?? 0;
  const capacity    = chartData[0]?.capacity ?? 900;
  const fillPct     = capacity > 0 ? Math.round((todayCount / capacity) * 100) : 0;
  const days        = period === '7D' ? 7 : period === '14D' ? 14 : 30;
  const filtered    = chartData.slice(-Math.min(days, chartData.length));

  return (
    <div style={{ display: 'flex', gap: 14 }}>

      {/* ── Left: Ridership Chart ─────────────────────────────────────────── */}
      <div style={{
        flex: '1 1 58%',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 14,
        padding: '20px 22px 16px',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div style={{
              fontSize: 12,           /* ↑ was 11 */
              color: textMuted,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              marginBottom: 6,
            }}>
              Daily Ridership
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
              <span style={{
                fontSize: 30,         /* ↑ was 28 */
                fontWeight: 700,
                color: textPrimary,
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}>
                {todayCount.toLocaleString('en-IN')}
              </span>
              <span style={{
                fontSize: 13,         /* ↑ was 12 */
                color: textSec,
                fontFamily: "'Inter', sans-serif",
              }}>
                students today
              </span>
              <span style={{
                fontSize: 12,         /* ↑ was 10.5 */
                fontWeight: 700,
                color: fillPct >= 90 ? '#F87171' : '#4ADE80',
                background: fillPct >= 90 ? 'rgba(248,113,113,0.14)' : 'rgba(74,222,128,0.14)',
                padding: '3px 9px',
                borderRadius: 999,
                fontFamily: "'Inter', sans-serif",
              }}>
                {fillPct}% full
              </span>
            </div>
          </div>

          {/* Period pills */}
          <div style={{
            display: 'flex', background: pillBg,
            borderRadius: 9, padding: 3, gap: 2,
          }}>
            {(['7D', '14D', '30D'] as const).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                style={{
                  padding: '5px 12px',  /* ↑ was 4px 10px */
                  borderRadius: 7,
                  border: 'none',
                  background: period === p ? '#F54E02' : 'transparent',
                  color: period === p ? '#fff' : textSec,
                  fontSize: 12,         /* ↑ was 11 */
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  transition: 'all 0.15s',
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <SvgBarChart data={filtered} isDark={isDark} textSecondary={textSec} />

        {/* Legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 8 }}>
          {[
            { dot: '#F54E02', label: 'Today' },
            { dot: 'rgba(245,78,2,0.38)', label: 'Previous days' },
            { dot: null, dash: true, label: 'Weekend / holiday' },
          ].map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {l.dash
                ? <div style={{ width: 14, height: 3, background: 'rgba(245,78,2,0.5)', borderRadius: 999 }} />
                : <div style={{ width: 10, height: 10, borderRadius: 3, background: l.dot! }} />
              }
              <span style={{ fontSize: 12, color: textMuted, fontFamily: "'Inter', sans-serif" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right: Route Utilisation ──────────────────────────────────────── */}
      <div style={{
        flex: '1 1 40%',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 14,
        padding: '20px 22px 16px',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <div style={{
            fontSize: 12,           /* ↑ was 11 */
            color: textMuted,
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            marginBottom: 6,
          }}>
            Route Utilisation
          </div>
          <div style={{
            fontSize: 28,           /* ↑ was 24 */
            fontWeight: 700,
            color: textPrimary,
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '-0.02em', lineHeight: 1,
          }}>
            {routeUtil.filter(r => r.pct > 0).length}
            <span style={{ fontSize: 15, fontWeight: 500, color: textSec, marginLeft: 8 }}>
              routes active
            </span>
          </div>
        </div>

        {/* Route bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13, flex: 1 }}>
          {routeUtil.map((r, i) => (
            <div key={`route-${i}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{
                  fontSize: 13,       /* ↑ was 11.5 */
                  color: r.pct === 0 ? textMuted : textSec,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {r.route}
                </span>
                <span style={{
                  fontSize: 13,       /* ↑ was 12 */
                  fontWeight: 700,
                  color: r.pct === 0 ? textMuted : r.pct >= 95 ? '#F87171' : textPrimary,
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  {r.pct === 0 ? 'OFF' : `${r.pct}%`}
                </span>
              </div>
              <div style={{
                height: 6,            /* ↑ was 5 */
                borderRadius: 999,
                background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)',
                overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: `${r.pct}%`,
                  background: r.pct >= 95 ? '#DC2626' : r.pct === 0 ? 'transparent' : '#F54E02',
                  borderRadius: 999,
                  transition: 'width 0.3s ease',
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Footer summary */}
        <div style={{
          marginTop: 18,
          paddingTop: 16,
          borderTop: `1px solid ${border}`,
          display: 'flex', gap: 20,
        }}>
          {[
            { label: 'Full (≥95%)', count: routeUtil.filter(r => r.pct >= 95).length,              color: '#F87171' },
            { label: 'Active',      count: routeUtil.filter(r => r.pct > 0 && r.pct < 95).length,  color: '#F54E02' },
            { label: 'Off today',   count: routeUtil.filter(r => r.pct === 0).length,               color: textMuted },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 18, fontWeight: 700, color: s.color, fontFamily: "'DM Sans', sans-serif", lineHeight: 1 }}>
                {s.count}
              </div>
              <div style={{ fontSize: 12, color: textMuted, fontFamily: "'Inter', sans-serif", marginTop: 3 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
