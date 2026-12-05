import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import { useStore } from '../store.jsx'
import { alexLastMonth, categories, fmt, peerGroups, statusFor } from '../data.js'

export default function Benchmark() {
  const { state, update } = useStore()
  const group = peerGroups[state.peer] || peerGroups.all
  const rows = categories.map((c) => {
    const you = alexLastMonth[c.id]
    const avg = group.avg[c.id]
    const pct = Math.round(((you - avg) / avg) * 100)
    return { ...c, you, avg, pct, status: statusFor(pct) }
  })
  const counts = rows.reduce((acc, r) => ({ ...acc, [r.status.level]: (acc[r.status.level] || 0) + 1 }), {})
  const dining = rows.find((r) => r.id === 'dining')
  const diningSave = Math.max(0, dining.you - dining.avg)

  return (
    <div className="page">
      <Header eyebrow="Campus Benchmark" title="You vs. Berkeley" />

      <div className="sample-banner">
        <Icon name="info" size={16} />
        <span><strong>Sample data</strong> · {group.sample} anonymized Berkeley students · your September spending</span>
      </div>

      <div className="segmented" role="tablist" aria-label="Compare with">
        {Object.entries(peerGroups).map(([id, g]) => (
          <button key={id} role="tab" aria-selected={state.peer === id} className={`segmented__btn ${state.peer === id ? 'segmented__btn--on' : ''}`} onClick={() => update({ peer: id })}>
            {g.label}
          </button>
        ))}
      </div>

      <section className="summary-row">
        <div className="summary summary--green"><span className="summary__n">{counts.green || 0}</span><span>Below / on par</span></div>
        <div className="summary summary--yellow"><span className="summary__n">{counts.yellow || 0}</span><span>A bit high</span></div>
        <div className="summary summary--red"><span className="summary__n">{counts.red || 0}</span><span>Well above</span></div>
      </section>

      <section className="card highlight-card">
        <div className="highlight-card__top">
          <span className="highlight-card__emoji">🍜</span>
          <div>
            <div className="highlight-card__title">Dining out: {fmt(dining.you)} vs. Berkeley avg ~{fmt(dining.avg)}</div>
            <div className="highlight-card__sub">
              You spend more on dining out than <strong>{group.diningPercentile}%</strong> of {state.peer === 'freshmen' ? 'Berkeley freshmen' : 'Berkeley students'}.
            </div>
          </div>
          <span className={`badge badge--${dining.status.level}`}>{dining.pct > 0 ? '+' : ''}{dining.pct}%</span>
        </div>
        {diningSave > 0 && (
          <div className="highlight-card__tip">
            💡 Eating out like a typical Berkeley student saves <strong>{fmt(diningSave)}/month</strong> — that's <strong>{fmt(diningSave * 4)}</strong> this semester.
          </div>
        )}
      </section>

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Every category</h2>
          <span className="bench-key"><i className="bench-key__you" /> You <i className="bench-key__avg" /> Avg</span>
        </div>
        <ul className="bench-list">
          {rows.map((r) => {
            const max = Math.max(r.you, r.avg) * 1.15
            return (
              <li key={r.id} className="bench">
                <div className="bench__top">
                  <span className="bench__name">{r.emoji} {r.name}</span>
                  <span className={`status status--${r.status.level}`}>
                    <span className="status__dot" />
                    {r.status.label}
                  </span>
                </div>
                <div className="bench__line">
                  <strong>{fmt(r.you)}</strong> vs. avg ~{fmt(r.avg)}{' '}
                  <span className={`text-${r.status.level}`}>({r.pct > 0 ? '+' : ''}{r.pct}%)</span>
                </div>
                <div className="bench__track">
                  <div className={`bench__bar bench__bar--${r.status.level}`} style={{ width: `${(r.you / max) * 100}%` }} />
                  <div className="bench__avg" style={{ left: `${(r.avg / max) * 100}%` }}>
                    <span>avg</span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <Link to="/alerts" className="btn btn--primary btn--block">
        Set a smart alert for dining <Icon name="arrowRight" size={18} />
      </Link>
      <p className="fine-print center">
        Benchmarks are illustrative sample data. Real averages would come from opted-in, anonymized students at your school.
      </p>
    </div>
  )
}
