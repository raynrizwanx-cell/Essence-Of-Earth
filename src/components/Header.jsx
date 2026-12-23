import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { photoUrl } from '../assets'

const links = [
  ['Home', '/'],
  ['Shop', '/shop'],
  ['About', '/about'],
  ['Contact', '/contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('eo-theme') || 'earth')
  const [dark, setDark] = useState(() => localStorage.getItem('eo-mode') === 'dark')
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('eo-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.mode = dark ? 'dark' : 'light'
    localStorage.setItem('eo-mode', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 18)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="container header-inner">
        <NavLink className="brand" to="/" aria-label="Essence of Earth home" onClick={() => setOpen(false)}>
          <img src={photoUrl('Essence Of Earth/Company Logo/company_logo.png')} alt="" />
          <span className="brand-name">Essence of Earth</span>
        </NavLink>
        <nav id="primary-navigation" className={open ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <span className="header-location">Udupi · India</span>
          <div className="theme-picker" aria-label="Choose color theme">
            {['earth', 'sage', 'rose'].map((palette) => (
              <button
                key={palette}
                type="button"
                className={theme === palette ? `theme-dot ${palette} active` : `theme-dot ${palette}`}
                aria-label={`${palette} theme`}
                title={`${palette} theme`}
                onClick={() => setTheme(palette)}
              />
            ))}
          </div>
          <button className="mode-toggle" type="button" onClick={() => setDark((value) => !value)} aria-label={dark ? 'Use light mode' : 'Use dark mode'} title={dark ? 'Use light mode' : 'Use dark mode'}>
            <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
          </button>
        </div>
        <button
          className={open ? 'menu-button is-open' : 'menu-button'}
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          <span className="sr-only">Toggle navigation</span>
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
