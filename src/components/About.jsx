import { ArrowUpRight } from 'lucide-react'
import { aboutHighlights, personalInfo } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      ref={ref}
      id="about"
      className={`section about-section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="about-layout">
        <div className="about-lead">
          <SectionHeading
            eyebrow="About Me"
            title={
              <>
                Thoughtful software, <span className="accent-text">built across the stack.</span>
              </>
            }
          />
          <p className="about-summary">
            I&apos;m <strong>{personalInfo.name}</strong>, a developer with{' '}
            <strong>{personalInfo.exactExperience}</strong> of experience building production web
            and mobile applications. I enjoy turning complex product ideas into clear, dependable
            systems across frontend interfaces, mobile experiences, and backend APIs.
          </p>
          <div className="about-actions">
            <a className="text-link" href="#work">
              View experience <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="about-list">
          {aboutHighlights.map((item) => (
            <div key={item.eyebrow} className="about-row">
              <span className="about-row-label">{item.eyebrow}</span>
              <div className="about-row-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
