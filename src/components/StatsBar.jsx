import { achievements } from '../data/portfolioData'
import { useCountUp } from '../hooks/useCountUp'
import { useReveal } from '../hooks/useReveal'

function StatItem({ item, active, index }) {
  const displayValue = useCountUp(item.value, active, {
    decimals: item.decimals,
    duration: 950 + index * 120,
  })

  return (
    <div className="stat-item">
      <div className="stat-value">
        <span>{displayValue}</span>
        {item.suffix && <span className="stat-suffix">{item.suffix}</span>}
      </div>
      <div className="stat-label">{item.label}</div>
      <p className="stat-detail">{item.detail}</p>
    </div>
  )
}

export function StatsBar() {
  const [ref, isVisible] = useReveal({ threshold: 0.25 })

  return (
    <section
      ref={ref}
      id="achievements"
      aria-label="Key achievements and statistics"
      className={`stats-section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="stats-grid">
        {achievements.map((item, index) => (
          <StatItem key={item.label} item={item} active={isVisible} index={index} />
        ))}
      </div>
    </section>
  )
}
