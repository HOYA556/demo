import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import Logo from '../components/Logo.jsx'
import { useStore } from '../store.jsx'
import { fmt, foodBudget, today } from '../data.js'

const suggestions = [
  { id: 'cap', emoji: '🎯', title: 'Set a $6/day food cap', detail: 'We\'ll nudge you before you go over', toast: 'Daily food cap set to $6' },
  { id: 'cook', emoji: '🍳', title: 'Cook 3 more dinners this week', detail: 'Saves ~$45 vs. eating out', toast: 'Added to this week\'s goals' },
  { id: 'free', emoji: '🍕', title: 'Show free-food events on campus', detail: '4 club events with free food this week', toast: 'Free-food events turned on' },
]

const others = [
  { icon: '📺', title: 'Subscriptions are $2 over budget', when: 'Oct 15', tone: 'yellow' },
  { icon: '🏠', title: 'Rent ($750) due Nov 1 — you\'re covered', when: 'Upcoming', tone: 'green' },
  { icon: '🎓', title: 'Spring financial aid expected Jan 14', when: 'Upcoming', tone: 'blue' },
]

export default function Alerts() {
  const { state, update, showToast } = useStore()
  const pct = Math.round((foodBudget.spent / foodBudget.budget) * 100)
  const monthPct = Math.round((today.day / today.daysInMonth) * 100)
  const projected = Math.round((foodBudget.spent / today.day) * today.daysInMonth)
  const daysLeft = today.daysInMonth - today.day
  const leftPerDay = (foodBudget.budget - foodBudget.spent) / daysLeft

  const act = (s) => {
    const on = !state.alertActions[s.id]
    update((st) => ({ alertActions: { ...st.alertActions, [s.id]: on } }))
    if (on) showToast(s.toast)
  }

  return (
    <div className="page">
      <Header eyebrow="Smart Alerts" title="Heads up, Alex" showBell={false} />

      <div className="push">
        <div className="push__app">
          <Logo size={20} />
          <span>GOLDEN BEAR BUDGET</span>
          <span className="push__time">now</span>
        </div>
        <div className="push__title">Food budget check-in 🍜</div>
        <div className="push__body">You've used {pct}% of your food budget and it's only the {today.day}th.</div>
      </div>

      <section className="card alert-detail">
        <div className="alert-detail__head">
          <div>
            <div className="muted small">Food budget (groceries + dining out)</div>
            <div className="alert-detail__amount">
              {fmt(foodBudget.spent)} <span className="muted">of {fmt(foodBudget.budget)}</span>
            </div>
          </div>
          <span className="badge badge--red">{pct}% used</span>
        </div>

        <div className="dual-meter">
          <div className="dual-meter__row">
            <span>Budget used</span>
            <div className="meter"><div className="meter__fill meter__fill--red" style={{ width: `${pct}%` }} /></div>
            <strong>{pct}%</strong>
          </div>
          <div className="dual-meter__row">
            <span>Month gone</span>
            <div className="meter"><div className="meter__fill meter__fill--navy" style={{ width: `${monthPct}%` }} /></div>
            <strong>{monthPct}%</strong>
          </div>
        </div>

        <div className="callout callout--red">
          <Icon name="alert" size={18} />
          <span>
            At this pace you'll spend <strong>{fmt(projected)}</strong> on food by Oct 31 — <strong>{fmt(projected - foodBudget.budget)} over</strong>. To stay on track, keep food to <strong>~{fmt(leftPerDay, { cents: true })}/day</strong> for the next {daysLeft} days.
          </span>
        </div>
      </section>

      <h2 className="section-title section-title--out">Quick fixes</h2>
      <ul className="fix-list">
        {suggestions.map((s) => {
          const on = !!state.alertActions[s.id]
          return (
            <li key={s.id}>
              <button className={`fix ${on ? 'fix--on' : ''}`} onClick={() => act(s)}>
                <span className="fix__emoji">{s.emoji}</span>
                <span className="fix__text">
                  <span className="fix__title">{s.title}</span>
                  <span className="fix__detail">{s.detail}</span>
                </span>
                <span className={`fix__check ${on ? 'fix__check--on' : ''}`}>{on ? <Icon name="check" size={16} stroke={3} /> : <Icon name="plus" size={16} stroke={2.5} />}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <h2 className="section-title section-title--out">Other alerts</h2>
      <ul className="card other-alerts">
        {others.map((o) => (
          <li key={o.title} className="other-alert">
            <span className={`other-alert__icon other-alert__icon--${o.tone}`}>{o.icon}</span>
            <span className="other-alert__text">
              <span>{o.title}</span>
              <span className="muted small">{o.when}</span>
            </span>
          </li>
        ))}
      </ul>

      <Link to="/planner" className="btn btn--ghost btn--block">
        How does this affect my semester? <Icon name="arrowRight" size={18} />
      </Link>
    </div>
  )
}
