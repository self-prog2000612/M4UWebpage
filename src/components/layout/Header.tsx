import { Link } from 'react-router'
import { NAV_LINKS, WHATSAPP_URL } from '../../data/site'
import type { Theme } from '../../hooks/useTheme'
import { MoonIcon, SunIcon, WhatsAppIcon } from '../common/icons'
import './Header.css'

interface HeaderProps {
  theme: Theme
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const isDark = theme === 'dark'
  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/#top" className="logo" aria-label="MENTOR4U home">
          <span className="logo__mark">
            M4<span className="logo__orb" aria-hidden="true" />
          </span>
          <span className="logo__word">
            MENTOR<span className="logo__glow">4U</span>
            <span className="logo__cursor" aria-hidden="true">
              _
            </span>
          </span>
        </Link>

        <nav className="header__nav" aria-label="Primary">
          <div className="header__links">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} to={`/${link.href}`}>
                {link.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="header__theme"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="header__cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>
              <span className="header__cta-extra">Message on </span>WhatsApp
            </span>
          </a>
        </nav>
      </div>
    </header>
  )
}
