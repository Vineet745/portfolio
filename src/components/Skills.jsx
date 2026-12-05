import { useState } from 'react'
import { Code2, Database, Server, Smartphone, Wrench } from 'lucide-react'
import { skillCategories } from '../data/portfolioData'
import { useReveal } from '../hooks/useReveal'
import { SectionHeading } from './SectionHeading'

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  mobile: Smartphone,
  database: Database,
  tools: Wrench,
}

export function Skills() {
  const [ref, isVisible] = useReveal()
  const [activeCategory, setActiveCategory] = useState('all')

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((category) => category.id === activeCategory)

  return (
    <section
      ref={ref}
      id="skills"
      className={`section skills-section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="section-heading-row skills-header-row">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title={
            <>
              Tools I use to <span className="accent-text">build &amp; ship.</span>
            </>
          }
          description="Core technologies across frontend, cross-platform mobile, backend services, databases, and cloud integrations."
        />

        <div className="skill-filter-bar" role="tablist" aria-label="Filter skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`skill-filter-tab${activeCategory === 'all' ? ' is-active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All
          </button>
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`skill-filter-tab${activeCategory === category.id ? ' is-active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className={`skills-grid${visibleCategories.length === 1 ? ' skills-grid-single' : ''}`}>
        {visibleCategories.map((category) => {
          const Icon = categoryIcons[category.id] || Code2
          return (
            <div key={category.id} className="skill-group">
              <div className="skill-group-header">
                <span className="skill-group-icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <div>
                  <h3>{category.title}</h3>
                  <p className="skill-subtitle">{category.subtitle}</p>
                </div>
              </div>

              <div className="skill-tags">
                {category.items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
