import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Donut from '../components/Donut.jsx'
import Icon from '../components/Icon.jsx'
import { categories, fmt, foodBudget, moneyLeft, recentTransactions, student, today, totalSpent } from '../data.js'

export default function Dashboard() {
  const daysLeft = today.daysInMonth - today.day
  const perDay = moneyLeft / daysLeft
  const usedPct = Math.round((totalSpent / student.monthlyBudget) * 100)
  const monthPct = Math.round((today.day / today.daysInMonth) * 100)
  const foodPct = Math.round((foodBudget.spent / foodBudget.budget) * 100)
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]))

  return (
    <div className="page">
      <Header eyebrow={`Hi ${student.name} 👋 · ${today.month} ${today.day}`} title="Your money" />

      <section className="hero-card">
        <div className="hero-card__label">Money left this month</div>
        <div className="hero-card__amount">{fmt(moneyLeft)}</div>
        <div className="hero-card__sub">
          of {fmt(student.monthlyBudget)} · {daysLeft} days to go · <strong>~{fmt(perDay, { cents: true })}/day</strong>
        </div>
        <div className="meter meter--hero" aria-label={`${usedPct}% of budget used`}>
          <div className="meter__fill" style={{ width: `${usedPct}%` }} />
          <div className="meter__marker" style={{ left: `${monthPct}%` }} title="Today" />
        </div>
        <div className="hero-card__legend">
          <span>{usedPct}% spent</span>
          <span>Today ▲ {monthPct}% through {today.month}</span>
        </div>
      </section>

      <Link to="/alerts" className="alert-banner">
        <span className="alert-banner__icon"><Icon name="alert" size={18} /></span>
        <span className="alert-banner__text">
          <strong>{foodPct}% of your food budget used</strong>
          <span>and it's only the {today.day}th</span>
        </span>
        <Icon name="chevronRight" size={18} />
      </Link>

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Spending by category</h2>
          <span className="muted small">{today.month}</span>
        </div>
        <div className="donut-row">
          <Donut data={categories.map((c) => ({ label: c.name, value: c.spent, color: c.color }))}>
            <div className="donut__value">{fmt(totalSpent)}</div>
            <div className="donut__label">spent</div>
          </Donut>
          <ul className="legend">
            {categories.map((c) => (
              <li key={c.id}>
                <span className="legend__dot" style={{ background: c.color }} />
                <span className="legend__name">{c.name}</span>
                <span className="legend__val">{fmt(c.spent)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Budgets</h2>
          <span className="muted small">spent / budget</span>
        </div>
        <ul className="budget-list">
          {categories.map((c) => {
            const pct = Math.min(100, Math.round((c.spent / c.budget) * 100))
            const over = c.spent > c.budget
            const warn = !over && c.spent / c.budget >= 0.8 && c.id !== 'rent'
            return (
              <li key={c.id} className="budget">
                <span className="budget__emoji" style={{ background: c.color + '1A' }}>{c.emoji}</span>
                <div className="budget__body">
                  <div className="budget__row">
                    <span className="budget__name">{c.name}</span>
                    <span className={`budget__nums ${over ? 'text-red' : ''}`}>
                      {fmt(c.spent)} <span className="muted">/ {fmt(c.budget)}</span>
                    </span>
                  </div>
                  <div className="meter">
                    <div className={`meter__fill ${over ? 'meter__fill--red' : warn ? 'meter__fill--yellow' : ''}`} style={{ width: `${pct}%`, background: over || warn ? undefined : c.color }} />
                  </div>
                  {c.id === 'rent' && <div className="budget__note">Paid Oct 1 ✓</div>}
                  {over && <div className="budget__note text-red">{fmt(c.spent - c.budget)} over</div>}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <Link to="/benchmark" className="teaser">
        <div className="teaser__icon">🐻</div>
        <div className="teaser__text">
          <div className="teaser__title">You spend 40% more on dining out than the typical Berkeley student</div>
          <div className="teaser__cta">See your Campus Benchmark <Icon name="arrowRight" size={16} /></div>
        </div>
      </Link>

      <section className="card">
        <div className="card__head">
          <h2 className="section-title">Recent</h2>
        </div>
        <ul className="tx-list">
          {recentTransactions.map((t) => (
            <li key={t.id} className="tx">
              <span className="tx__emoji" style={{ background: catById[t.cat].color + '1A' }}>{catById[t.cat].emoji}</span>
              <span className="tx__text">
                <span className="tx__name">{t.name}</span>
                <span className="tx__meta">{catById[t.cat].name} · {t.when}</span>
              </span>
              <span className="tx__amt">−{fmt(t.amount, { cents: true })}</span>
            </li>
          ))}
        </ul>
      </section>
      <p className="fine-print center">Sample data for demo purposes</p>
    </div>
  )
}
