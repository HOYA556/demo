import { FINALS, TODAY } from '../data.js'

const W = 340
const H = 190
const PAD = { l: 38, r: 10, t: 14, b: 26 }

export default function BalanceChart({ points, events, runOut }) {
  const n = points.length
  const vals = points.map((p) => p.balance)
  const max = Math.max(...vals, 500)
  const min = Math.min(...vals, 0)
  const top = Math.ceil(max / 1000) * 1000
  const bottom = min < 0 ? -Math.ceil(-min / 500) * 500 : 0
  const x = (i) => PAD.l + (i / (n - 1)) * (W - PAD.l - PAD.r)
  const y = (v) => PAD.t + ((top - v) / (top - bottom)) * (H - PAD.t - PAD.b)
  const idxOf = (date) => points.findIndex((p) => p.date.toDateString() === date.toDateString())
  const todayI = idxOf(TODAY)
  const finalsI = idxOf(FINALS)

  const line = (from, to) =>
    points
      .slice(from, to + 1)
      .map((p, k) => `${k === 0 ? 'M' : 'L'}${x(from + k).toFixed(1)},${y(p.balance).toFixed(1)}`)
      .join(' ')

  const area = `${line(0, n - 1)} L${x(n - 1)},${y(0)} L${x(0)},${y(0)} Z`
  const ticks = []
  for (let v = bottom; v <= top; v += top - bottom > 3000 ? 1000 : 500) ticks.push(v)
  const months = points
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => p.date.getDate() === 1 || (p === points[0]))
    .map(({ p, i }) => ({ i, label: p.date.toLocaleDateString('en-US', { month: 'short' }) }))
  const aid = events.find((e) => e.type === 'aid')
  const aidI = aid ? idxOf(aid.date) : -1
  const runI = runOut ? idxOf(runOut) : -1

  return (
    <svg className="balance-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Projected balance over the semester">
      <defs>
        <linearGradient id="pos" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FDB515" stopOpacity=".45" />
          <stop offset="1" stopColor="#FDB515" stopOpacity=".04" />
        </linearGradient>
        <clipPath id="above"><rect x="0" y="0" width={W} height={y(0)} /></clipPath>
        <clipPath id="below"><rect x="0" y={y(0)} width={W} height={H} /></clipPath>
      </defs>

      {ticks.map((v) => (
        <g key={v}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className={v === 0 ? 'bc-zero' : 'bc-grid'} />
          <text x={PAD.l - 6} y={y(v) + 3.5} className="bc-tick" textAnchor="end">
            {v === 0 ? '$0' : `${v < 0 ? '−' : ''}$${Math.abs(v) % 1000 ? Math.abs(v) : Math.abs(v) / 1000 + 'k'}`}
          </text>
        </g>
      ))}
      {months.map((m) => (
        <text key={m.i} x={x(m.i) + 2} y={H - 8} className="bc-tick">{m.label}</text>
      ))}

      {/* finals band */}
      <rect x={x(finalsI)} y={PAD.t} width={x(n - 1) - x(finalsI)} height={H - PAD.t - PAD.b} className="bc-finals" />
      <text x={x(finalsI) + 3} y={PAD.t + 10} className="bc-note">Finals</text>

      <path d={area} fill="url(#pos)" clipPath="url(#above)" />
      <path d={area} fill="rgba(220,38,38,.18)" clipPath="url(#below)" />

      <path d={line(0, todayI)} className="bc-line" />
      <g clipPath="url(#above)"><path d={line(todayI, n - 1)} className="bc-line bc-line--proj" /></g>
      <g clipPath="url(#below)"><path d={line(todayI, n - 1)} className="bc-line bc-line--proj bc-line--neg" /></g>

      {/* today */}
      <line x1={x(todayI)} x2={x(todayI)} y1={PAD.t} y2={H - PAD.b} className="bc-today" />
      <text x={x(todayI)} y={PAD.t - 3} className="bc-note" textAnchor="middle">Today</text>
      <circle cx={x(todayI)} cy={y(points[todayI].balance)} r="4" className="bc-dot" />

      {aidI >= 0 && (
        <g>
          <circle cx={x(aidI)} cy={y(points[aidI].balance)} r="4.5" fill="#FDB515" stroke="#003262" strokeWidth="1.5" />
          <text x={x(aidI) + 7} y={y(points[aidI].balance) + 4} className="bc-note">Aid</text>
        </g>
      )}
      {runI >= 0 && (
        <g>
          <circle cx={x(runI)} cy={y(0)} r="5" fill="#DC2626" stroke="#fff" strokeWidth="2" />
          <text x={x(runI)} y={y(0) - 9} className="bc-note bc-note--red" textAnchor="middle">$0</text>
        </g>
      )}
    </svg>
  )
}
