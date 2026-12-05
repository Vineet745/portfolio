import { GraduationCap, MapPin } from 'lucide-react'
import { education, experiences } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      ref={ref}
      id="work"
      className={`section experience-section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="experience-intro">
        <SectionHeading
          eyebrow="Experience & Education"
          title={
            <>
              Growing with <span className="accent-text">every build.</span>
            </>
          }
        />
        <p>
          3.5+ years of building and releasing full-stack web and React Native applications, backed
          by a Bachelor&apos;s degree in Computer Science.
        </p>
      </div>

      <div className="timeline">
        {experiences.map((exp) => (
          <article className="timeline-item" key={`${exp.company}-${exp.role}`}>
            <span className="timeline-dot" aria-hidden="true" />

            <div className="timeline-content">
              <span className="timeline-date">{exp.period}</span>
              <h3>{exp.role}</h3>
              <div className="timeline-company">
                <strong>{exp.company}</strong>
                <span>·</span>
                <span className="timeline-loc">
                  <MapPin size={13} aria-hidden="true" /> {exp.location}
                </span>
              </div>

              <p className="timeline-summary">{exp.summary}</p>

              <div className="timeline-details">
                <div className="timeline-block">
                  <h4>Responsibilities</h4>
                  <ul>
                    {exp.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="timeline-block">
                  <h4>Key Achievements</h4>
                  <ul>
                    {exp.achievements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="timeline-tags" aria-label="Technologies used">
                {exp.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </article>
        ))}

        {education.map((edu) => (
          <article className="timeline-item timeline-education" key={edu.institution}>
            <span className="timeline-dot timeline-dot-muted" aria-hidden="true" />

            <div className="timeline-content">
              <span className="timeline-date timeline-date-muted">{edu.period}</span>
              <h3>{edu.degree}</h3>
              <div className="timeline-company">
                <GraduationCap size={15} aria-hidden="true" />
                <strong>{edu.institution}</strong>
                <span>·</span>
                <span className="timeline-loc">{edu.location}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
