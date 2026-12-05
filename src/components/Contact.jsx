import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const [ref, isVisible] = useReveal()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  return (
    <section
      ref={ref}
      id="contact"
      className={`section contact-section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="contact-layout">
        <div className="contact-lead">
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Let&apos;s build something <span className="accent-text">great together.</span>
              </>
            }
            description="Open to full-stack, MERN, and React Native opportunities or product collaborations. Reach out directly via email, phone, or social links."
          />

          <div className="contact-cta-row">
            <a className="button button-primary" href={`mailto:${personalInfo.email}`}>
              <Mail size={16} /> Send an Email
            </a>
            <a
              className="button button-secondary"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="contact-details">
          <div className="contact-links-list">
            <div className="contact-row">
              <span className="contact-row-label">
                <Mail size={15} aria-hidden="true" /> Email
              </span>
              <div className="contact-row-value">
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                <button
                  type="button"
                  className="copy-button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <a
              className="contact-row contact-row-link"
              href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
            >
              <span className="contact-row-label">
                <Phone size={15} aria-hidden="true" /> Phone
              </span>
              <span className="contact-row-value">
                <span>{personalInfo.phone}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>

            <a
              className="contact-row contact-row-link"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-row-label">
                <LinkedInIcon size={15} /> LinkedIn
              </span>
              <span className="contact-row-value">
                <span>linkedin.com/in/vineet-agrawal1</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>

            <a
              className="contact-row contact-row-link"
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-row-label">
                <GitHubIcon size={15} /> GitHub
              </span>
              <span className="contact-row-value">
                <span>github.com/Vineet745</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="contact-location-note">
            <MapPin size={14} aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
