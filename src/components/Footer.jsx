import { ArrowUp, Mail } from 'lucide-react'
import { navigation, personalInfo } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './Icons'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a className="wordmark footer-wordmark" href="#home" aria-label={`${personalInfo.name}, back to home`}>
            <span className="wordmark-mark">{personalInfo.initials}</span>
            <span>
              vineet<span className="wordmark-muted">.dev</span>
            </span>
          </a>
          <p className="footer-tagline">
            {personalInfo.name} — {personalInfo.role}.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="footer-socials" aria-label="Footer social links">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon size={16} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon size={16} />
          </a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          &copy; {currentYear} {personalInfo.name}. Designed &amp; built with care.
        </span>
        <button type="button" className="back-top" onClick={scrollToTop}>
          Back to top <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  )
}
