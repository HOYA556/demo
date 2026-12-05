import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import { useStore } from '../store.jsx'

const free = ['Spending dashboard', 'Campus Benchmark', 'Basic budget alerts']
const premium = ['Everything in Free', 'Semester Planner with aid & paycheck dates', 'Roommate Split & reminders', 'Advanced smart alerts & pace predictions']

export default function Plans() {
  const { state, update, showToast } = useStore()

  const choose = (plan) => {
    update({ plan })
    showToast(plan === 'premium' ? 'Premium trial started (demo — no payment)' : 'You\'re on Free')
  }

  return (
    <div className="page">
      <Header eyebrow="Golden Bear Budget" title="Plans" showBell={false} />

      <div className="partner">
        <div className="partner__seal">🐻</div>
        <div className="partner__text">
          <div className="partner__badge"><Icon name="school" size={14} /> Free through your university</div>
          <div className="partner__title">UC Berkeley students get Premium free</div>
          <div className="partner__body">Through a campus partnership, Premium is covered for every enrolled student. Verify with your school email.</div>
          {state.plan === 'premium' ? (
            <div className="partner__done"><Icon name="check" size={16} stroke={3} /> Premium unlocked via UC Berkeley</div>
          ) : (
            <button className="btn btn--gold partner__btn" onClick={() => { update({ plan: 'premium' }); showToast('Verified (demo) — Premium unlocked free') }}>
              Verify @berkeley.edu email
            </button>
          )}
        </div>
      </div>

      <section className={`plan ${state.plan === 'free' ? 'plan--current' : ''}`}>
        <div className="plan__head">
          <div>
            <div className="plan__name">Free</div>
            <div className="plan__price">$0<span>/forever</span></div>
          </div>
          {state.plan === 'free' && <span className="pill pill--muted">Current plan</span>}
        </div>
        <ul className="plan__features">
          {free.map((f) => (
            <li key={f}><Icon name="check" size={16} stroke={2.5} /> {f}</li>
          ))}
        </ul>
        {state.plan !== 'free' && (
          <button className="btn btn--ghost btn--block" onClick={() => choose('free')}>Switch to Free</button>
        )}
      </section>

      <section className={`plan plan--premium ${state.plan === 'premium' ? 'plan--current' : ''}`}>
        <div className="plan__ribbon">Most popular</div>
        <div className="plan__head">
          <div>
            <div className="plan__name">Premium</div>
            <div className="plan__price">$3.99<span>/month</span></div>
          </div>
          {state.plan === 'premium' && <span className="pill pill--gold">Current plan</span>}
        </div>
        <ul className="plan__features">
          {premium.map((f, i) => (
            <li key={f} className={i === 0 ? 'plan__inherit' : ''}><Icon name={i === 0 ? 'check' : 'star'} size={16} stroke={2.5} /> {f}</li>
          ))}
        </ul>
        {state.plan === 'premium' ? (
          <div className="plan__active"><Icon name="check" size={16} stroke={3} /> Premium active</div>
        ) : (
          <button className="btn btn--gold btn--block btn--lg" onClick={() => choose('premium')}>
            Start 7-day free trial
          </button>
        )}
        <div className="plan__fine">Cancel anytime · less than one boba a month 🧋</div>
      </section>

      <p className="fine-print center">Demo only · no payments are processed · partnership shown is illustrative</p>
    </div>
  )
}
