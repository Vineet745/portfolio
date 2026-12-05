import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation, personalInfo } from '../data/portfolioData'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)

      const offsets = navigation
        .map(({ href }) => {
          const el = document.querySelector(href)
          if (!el) return null
          return { href, top: el.getBoundingClientRect().top }
        })
        .filter(Boolean)

      const current = offsets.filter((item) => item.top <= 160).pop()
      setActiveSection(current ? current.href : '#home')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' site-header-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="wordmark" href="#home" aria-label={`${personalInfo.name}, home`} onClick={closeMenu}>
          <span className="wordmark-mark">{personalInfo.initials}</span>
          <span>
            vineet<span className="wordmark-muted">.dev</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? ' nav-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={activeSection === href ? 'nav-link-active' : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s Connect <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  )
}
