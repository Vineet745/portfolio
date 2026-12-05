import { ArrowUpRight, ExternalLink, Globe2, Smartphone, Tv } from 'lucide-react'
import { applications, personalInfo, projects } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { GitHubIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

const appKindIcons = {
  web: Globe2,
  android: Smartphone,
  tv: Tv,
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card${project.image ? '' : ' project-card-compact'}`}>
      {project.image && (
        <a
          href={project.demo || project.app}
          target="_blank"
          rel="noreferrer"
          className="project-preview"
          aria-label={`Open ${project.title}`}
        >
          <img
            className="project-thumbnail"
            src={project.image}
            alt={`${project.title} preview screenshot`}
            loading="lazy"
            decoding="async"
          />
        </a>
      )}

      <div className="project-content">
        <div className="project-meta-top">
          <span className="project-category">{project.category}</span>
          <span className="project-number">{project.number}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <ul className="project-features" aria-label={`${project.title} key features`}>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div className="project-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-footer">
          <div className="project-links">
            {project.demo && (
              <a
                className="project-action-link"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={14} />
                {project.demo.includes('play.google.com') ? 'Play Store' : 'Live Demo'}
              </a>
            )}
            {project.app && project.app !== project.demo && (
              <a
                className="project-action-link"
                href={project.app}
                target="_blank"
                rel="noreferrer"
              >
                <Smartphone size={14} />
                Android App
              </a>
            )}
            {!project.demo && !project.app && (
              <span className="project-status-note">iOS &amp; Android Mobile App</span>
            )}
          </div>
          {project.github && (
            <a
              className="project-repo-link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub profile`}
              title="GitHub"
            >
              <GitHubIcon size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const [ref, isVisible] = useReveal()
  const visualProjects = projects.filter((project) => Boolean(project.image))
  const mobileProjects = projects.filter((project) => !project.image)

  return (
    <section
      ref={ref}
      id="projects"
      className={`section projects-section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="section-heading-row">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <>
              Selected work <span className="accent-text">in production.</span>
            </>
          }
          description="Real-world web, Android, iOS, and Android TV applications designed, engineered, and launched."
        />
        <a className="text-link" href={personalInfo.github} target="_blank" rel="noreferrer">
          View GitHub <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="projects-grid">
        {visualProjects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>

      {mobileProjects.length > 0 && (
        <div className="projects-secondary-grid">
          {mobileProjects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      )}

      <div className="apps-strip" id="apps">
        <div className="apps-strip-header">
          <span className="eyebrow">Published Storefronts</span>
          <span className="apps-strip-count">{applications.length} live releases</span>
        </div>
        <div className="apps-row">
          {applications.map((app) => {
            const Icon = appKindIcons[app.kind] || Smartphone
            return (
              <a
                className="app-link-item"
                href={app.url}
                target="_blank"
                rel="noreferrer"
                key={app.url}
              >
                <Icon size={16} className="app-link-glyph" aria-hidden="true" />
                <span className="app-link-text">
                  <strong>{app.name}</strong>
                  <small>{app.type}</small>
                </span>
                <ArrowUpRight size={14} className="app-link-arrow" aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
