import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function Header({ eyebrow, title, showBell = true, right }) {
  return (
    <header className="header">
      <div>
        {eyebrow && <div className="header__eyebrow">{eyebrow}</div>}
        <h1 className="header__title">{title}</h1>
      </div>
      <div className="header__right">
        {right}
        {showBell && (
          <Link to="/alerts" className="icon-btn" aria-label="Alerts">
            <Icon name="bell" size={22} />
            <span className="icon-btn__dot" />
          </Link>
        )}
      </div>
    </header>
  )
}
