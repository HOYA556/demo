import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import Icon from '../components/Icon.jsx'
import { useStore } from '../store.jsx'
import { student } from '../data.js'

const schools = [
  { id: 'berkeley', name: 'UC Berkeley', city: 'Berkeley, CA', live: true },
  { id: 'ucla', name: 'UCLA', city: 'Los Angeles, CA' },
  { id: 'ucsd', name: 'UC San Diego', city: 'La Jolla, CA' },
  { id: 'ucdavis', name: 'UC Davis', city: 'Davis, CA' },
]

export default function Welcome() {
  const navigate = useNavigate()
  const { state, update } = useStore()
  const [query, setQuery] = useState('')
  const selected = state.school
  const list = schools.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="welcome">
      <div className="welcome__hero">
        <div className="welcome__brand">
          <Logo size={52} />
          <div>
            <div className="welcome__name">Golden Bear Budget</div>
            <div className="welcome__tag">Budgeting, benchmarked to your campus</div>
          </div>
        </div>
        <h1 className="welcome__headline">
          See how your spending stacks up against <span className="gold">students at your school.</span>
        </h1>
        <ul className="welcome__points">
          <li><Icon name="compare" size={18} /> Compare every category to your campus</li>
          <li><Icon name="calendar" size={18} /> Plan around aid & paychecks</li>
          <li><Icon name="users" size={18} /> Split bills with roommates</li>
        </ul>
      </div>

      <div className="welcome__panel">
        <h2 className="section-title">Pick your school</h2>
        <label className="search">
          <Icon name="search" size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search schools" aria-label="Search schools" />
        </label>
        <div className="school-list">
          {list.map((s) => (
            <button
              key={s.id}
              className={`school ${selected === s.id ? 'school--selected' : ''} ${s.live ? '' : 'school--soon'}`}
              disabled={!s.live}
              onClick={() => update({ school: s.id })}
            >
              <span className="school__icon"><Icon name="school" size={20} /></span>
              <span className="school__text">
                <span className="school__name">{s.name}</span>
                <span className="school__city">{s.city}</span>
              </span>
              {s.live ? (
                <span className={`radio ${selected === s.id ? 'radio--on' : ''}`}>{selected === s.id && <Icon name="check" size={14} stroke={3} />}</span>
              ) : (
                <span className="pill pill--muted">Coming soon</span>
              )}
            </button>
          ))}
          {list.length === 0 && <p className="muted small center">More campuses coming soon.</p>}
        </div>

        <div className={`sample-student ${selected ? 'sample-student--show' : ''}`}>
          <div className="avatar avatar--lg">A</div>
          <div className="sample-student__text">
            <div className="sample-student__label">Sample student</div>
            <div className="sample-student__name">{student.name}, Berkeley freshman</div>
            <div className="sample-student__meta">${student.monthlyBudget.toLocaleString()}/month budget · first year on their own</div>
          </div>
        </div>

        <button className="btn btn--gold btn--block btn--lg" disabled={!selected} onClick={() => navigate('/dashboard')}>
          {selected ? 'Continue as Alex' : 'Select UC Berkeley to continue'} <Icon name="arrowRight" size={18} />
        </button>
        <p className="fine-print center">Demo only · sample data · no login required</p>
      </div>
    </div>
  )
}
