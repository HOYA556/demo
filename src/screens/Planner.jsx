import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import BalanceChart from '../components/BalanceChart.jsx'
import { useStore } from '../store.jsx'
import { FINALS, fixes, fmt, fmtDate, keyDates, simulateSemester } from '../data.js'

export default function Planner() {
  const { state, update } = useStore()
  const sim = simulateSemester(state.fixes)
  const low = sim.points.reduce((m, p) => (p.future && p.balance < m.balance ? p : m), { balance: Infinity })
  const weeksEarly = sim.runOut ? Math.round((FINALS - sim.runOut) / (7 * 864e5)) : 0
  const anyFix = Object.values(state.fixes).some(Boolean)

  const toggle = (id) => update((s) => ({ fixes: { ...s.fixes, [id]: !s.fixes[id] } }))

  return (
    <div className="page">
      <Header eyebrow="Fall 2026 · Aug 15 – Dec 20" title="Semester Planner" />

      {sim.runOut ? (
        <div className="warn-card">
          <div className="warn-card__icon"><Icon name="alert" size={22} /></div>
          <div>
            <div className="warn-card__title">You'll run out around {fmtDate(sim.runOut)}</div>
            <div className="warn-card__body">
              {weeksEarly > 0 ? `That's ~${weeksEarly} week${weeksEarly === 1 ? '' : 's'} before finals` : 'Right before finals'} — and your next financial aid doesn't land until Jan 14.
            </div>
          </div>
        </div>
      ) : (
        <div className="ok-card">
          <div className="ok-card__icon"><Icon name="check" size={22} stroke={2.5} /></div>
          <div>
            <div className="ok-card__title">You make it to spring aid 🎉</div>
            <div className="ok-card__body">Lowest point: {fmt(low.balance)} on {fmtDate(low.date)}. Ending balance ~{fmt(sim.endBalance)} on Dec 20.</div>
          </div>
        </div>
      )}

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Projected balance</h2>
          <span className="chart-key"><i className="chart-key__solid" /> actual <i className="chart-key__dash" /> projected</span>
        </div>
        <BalanceChart points={sim.points} events={sim.events} runOut={sim.runOut} />
      </section>

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Try a fix</h2>
          {anyFix && <button className="link-btn" onClick={() => update({ fixes: {} })}>Clear</button>}
        </div>
        <ul className="toggle-list">
          {fixes.map((f) => (
            <li key={f.id}>
              <label className="toggle-row">
                <span className="toggle-row__text">
                  <span className="toggle-row__title">{f.label}</span>
                  <span className="toggle-row__detail">{f.detail}</span>
                </span>
                <input type="checkbox" className="switch" checked={!!state.fixes[f.id]} onChange={() => toggle(f.id)} />
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Key dates</h2>
        </div>
        <ul className="dates">
          {keyDates.map((d) => (
            <li key={d.label} className="date-row">
              <span className={`date-row__chip date-row__chip--${d.type}`}>{d.date}</span>
              <span className="date-row__label">{d.label}</span>
              <span className={`date-row__amt ${d.amount.startsWith('+') ? 'text-green' : ''}`}>{d.amount}</span>
            </li>
          ))}
        </ul>
      </section>
      <p className="fine-print center">Sample projection · assumes your current spending pace</p>
    </div>
  )
}
