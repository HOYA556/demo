import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'

const tabs = [
  { to: '/dashboard', label: 'Home', icon: 'home' },
  { to: '/benchmark', label: 'Compare', icon: 'compare' },
  { to: '/planner', label: 'Planner', icon: 'calendar' },
  { to: '/split', label: 'Split', icon: 'users' },
  { to: '/plans', label: 'Plans', icon: 'star' },
]

export default function TabBar() {
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} className={({ isActive }) => `tab ${isActive ? 'tab--active' : ''}`}>
          <span className="tab__icon">
            <Icon name={t.icon} size={22} />
          </span>
          <span className="tab__label">{t.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
