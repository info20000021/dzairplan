import { useState } from 'react'
import { ROUTES } from '../utils/constants'
import { useApp } from '../context/AppContext'
import { useRoute } from '../hooks/useRoute'
import { LanguageSelector } from './ui'

// Top navigation bar: app name, route links, language + currency toggles.
// Active link is styled via `aria-current`; clicking keeps the hash hash-based.
export default function Navbar({ currentPath }) {
  const { language, currency, setCurrency, t, dir } = useApp()
  const { navigate } = useRoute()
  const [open, setOpen] = useState(false)

  const toggleCurrency = () => {
    const codes = ['DZD', 'EUR', 'USD']
    setCurrency(codes[((codes.indexOf(currency) + 1) % codes.length)])
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar__inner">
        <a
          className="navbar__brand"
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            navigate('home', null)
          }}
        >
          Dzair<span className="navbar__brand-accent">Plan</span>
        </a>

        <div className="navbar__spacer" />

        <div className="navbar__links">
          {ROUTES.map((route) => (
            <a
              key={route.key}
              href={`#/${route.path}`}
              className="navbar__link"
              aria-current={route.path === currentPath ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                navigate(route.path, null)
              }}
            >
              {t(route.labelKey)}
            </a>
          ))}
        </div>

        <div className="navbar__controls">
          <LanguageSelector />
          <button className="navbar__btn navbar__btn--ghost" onClick={toggleCurrency} aria-label={t('settings.currency')}>
            {currency}
          </button>
          <button
            className="navbar__btn navbar__btn--menu"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-haspopup="true"
            aria-label={t('nav.menu')}
            dir={dir}
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className="navbar__mobile" role="menu" aria-label="Mobile menu">
          {ROUTES.map((route) => (
            <button
              key={route.key}
              className="navbar__mobile-item"
              aria-current={route.path === currentPath ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                navigate(route.path, null)
                setOpen(false)
              }}
            >
              {t(route.labelKey)}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
