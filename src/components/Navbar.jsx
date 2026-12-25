import { useEffect, useState } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/content'

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
      <div className="container navbar-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label="Go to home">
          <span className="brand-mark" aria-hidden="true">VVR</span>
          <span className="brand-text">
            <strong>Vamshidar Reddy</strong>
            <small>Portfolio</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${activeSection === link.href.slice(1) ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="btn btn-sm btn-primary nav-cta" href="#contact">
            <Mail size={15} aria-hidden="true" />
            <span>Contact</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={menuOpen ? 0 : -1}
            className={`mobile-nav-link ${activeSection === link.href.slice(1) ? 'is-active' : ''}`}
            style={{ '--i': index }}
            onClick={() => setMenuOpen(false)}
          >
            <span className="mobile-nav-index">0{index + 1}</span>
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-primary mobile-nav-contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        >
          <Mail size={16} aria-hidden="true" />
          Contact Me
        </a>
      </nav>
    </header>
  )
}
