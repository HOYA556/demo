import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import { useStore } from '../store.jsx'
import { computeBalances, fmt, roommates, sharedExpenses } from '../data.js'

const byId = Object.fromEntries(roommates.map((r) => [r.id, r]))

function Avatar({ id, size }) {
  const r = byId[id]
  return (
    <span className={`avatar ${size ? `avatar--${size}` : ''}`} style={{ background: r.color }}>
      {r.initials}
    </span>
  )
}

export default function Split() {
  const { state, update, showToast } = useStore()
  const { net, transfers } = computeBalances(sharedExpenses, roommates)
  const total = sharedExpenses.reduce((s, e) => s + e.amount, 0)
  const share = total / roommates.length
  const key = (t) => `${t.from}-${t.to}`
  const open = transfers.filter((t) => !state.settled[key(t)])
  const allSettled = open.length === 0

  const settle = (t) => {
    update((s) => ({ settled: { ...s.settled, [key(t)]: true } }))
    showToast(`${byId[t.from].you ? 'You' : byId[t.from].name} paid ${byId[t.to].name} ${fmt(t.amount, { cents: true })}`)
  }
  const remind = (t) => {
    update((s) => ({ reminded: { ...s.reminded, [key(t)]: true } }))
    showToast(`Reminder sent to ${byId[t.from].name}`)
  }

  return (
    <div className="page">
      <Header eyebrow="Southside apartment · October" title="Roommate Split" />

      <section className="card split-summary">
        <div className="split-summary__people">
          {roommates.map((r) => (
            <div key={r.id} className="person">
              <Avatar id={r.id} size="lg" />
              <div className="person__name">{r.you ? 'You' : r.name}</div>
              <div className={`person__net ${net[r.id] > 0.5 ? 'text-green' : net[r.id] < -0.5 ? 'text-red' : 'muted'}`}>
                {allSettled ? 'settled' : net[r.id] > 0.5 ? `gets ${fmt(net[r.id])}` : net[r.id] < -0.5 ? `owes ${fmt(-net[r.id])}` : 'even'}
              </div>
            </div>
          ))}
        </div>
        <div className="split-summary__total">
          Shared this month <strong>{fmt(total)}</strong> · {fmt(share)} each
        </div>
      </section>

      <h2 className="section-title section-title--out">Who owes what</h2>
      {allSettled ? (
        <div className="ok-card">
          <div className="ok-card__icon"><Icon name="check" size={22} stroke={2.5} /></div>
          <div>
            <div className="ok-card__title">All settled up 🎉</div>
            <div className="ok-card__body">Everyone's square for October.</div>
          </div>
        </div>
      ) : (
        <ul className="owe-list">
          {transfers.map((t) => {
            const done = !!state.settled[key(t)]
            const youPay = byId[t.from].you
            return (
              <li key={key(t)} className={`owe ${done ? 'owe--done' : ''}`}>
                <div className="owe__flow">
                  <Avatar id={t.from} />
                  <span className="owe__arrow"><Icon name="arrowRight" size={16} /></span>
                  <Avatar id={t.to} />
                  <div className="owe__text">
                    <div>
                      <strong>{youPay ? 'You' : byId[t.from].name}</strong> {youPay ? 'owe' : 'owes'} <strong>{byId[t.to].name}</strong>
                    </div>
                    <div className="owe__amt">{fmt(t.amount, { cents: true })}</div>
                  </div>
                </div>
                {done ? (
                  <span className="pill pill--green"><Icon name="check" size={14} stroke={3} /> Paid</span>
                ) : youPay ? (
                  <button className="btn btn--gold btn--sm" onClick={() => settle(t)}>Settle up</button>
                ) : (
                  <button className="btn btn--ghost btn--sm" onClick={() => remind(t)} disabled={state.reminded[key(t)]}>
                    {state.reminded[key(t)] ? 'Reminded' : 'Remind'}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Shared expenses</h2>
          <span className="muted small">split 3 ways</span>
        </div>
        <ul className="tx-list">
          {sharedExpenses.map((e) => (
            <li key={e.id} className="tx">
              <span className="tx__emoji">{e.emoji}</span>
              <span className="tx__text">
                <span className="tx__name">{e.name}</span>
                <span className="tx__meta">
                  Paid by {byId[e.paidBy].you ? 'you' : byId[e.paidBy].name} · {e.date}
                </span>
              </span>
              <span className="tx__right">
                <span className="tx__amt">{fmt(e.amount)}</span>
                <span className="tx__meta">{fmt(e.amount / roommates.length)} each</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <button className="btn btn--ghost btn--block" onClick={() => showToast('Demo only — adding expenses is disabled')}>
        <Icon name="plus" size={18} /> Add shared expense
      </button>
      <p className="fine-print center">Sample roommates & amounts · no real payments</p>
    </div>
  )
}
