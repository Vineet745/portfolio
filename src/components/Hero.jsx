import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Download, FileText, Mail, MapPin } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { ResumeModal } from './ResumeModal'

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <section className="hero-section" id="home">
      <div className="hero-inner">
        <div className="availability" role="status">
          <span className="availability-dot" aria-hidden="true" />
          <span>{personalInfo.availabilityText}</span>
        </div>

        <p className="hero-identity">
          <span>{personalInfo.name}</span>
          <span className="dot-sep" aria-hidden="true">·</span>
          <span>{personalInfo.role}</span>
        </p>

        <h1>
          Building clean, scalable <span className="accent-text">web &amp; mobile</span> products.
        </h1>

        <p className="hero-description">
          Software developer with <strong>{personalInfo.exactExperience}</strong> of experience
          designing and shipping React, Next.js, React Native, and Node.js applications — from
          initial concept to production launch.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View My Work <ArrowRight size={16} />
          </a>
          <a className="button button-secondary" href="#contact">
            Let&apos;s Connect <ArrowUpRight size={16} />
          </a>
          <div className="resume-action-group">
            <button
              type="button"
              className="button button-text"
              onClick={() => setResumeOpen(true)}
            >
              <FileText size={15} /> View Resume
            </button>
            <a
              className="resume-download-icon"
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              aria-label="Download Resume PDF"
              title="Download Resume PDF"
            >
              <Download size={15} />
            </a>
          </div>
        </div>

        <div className="hero-footer-bar">
          <div className="hero-socials" aria-label="Social profiles">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Send email">
              <Mail size={16} />
              <span>Email</span>
            </a>
          </div>

          <span className="hero-location">
            <MapPin size={14} aria-hidden="true" />
            {personalInfo.shortLocation}
          </span>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  )
}
