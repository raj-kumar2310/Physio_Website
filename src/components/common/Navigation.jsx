import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../../utils/constants'

/**
 * Desktop navigation bar (used inside Header)
 */
const Navigation = () => {
  const location = useLocation()

  return (
    <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`nav-link py-1 ${
            location.pathname === link.path ? 'nav-link-active text-primary-500' : ''
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

export default Navigation
