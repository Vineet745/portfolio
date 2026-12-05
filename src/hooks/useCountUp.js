import { useEffect, useState } from 'react'

/**
 * Smoothly animates a numeric value from 0 to `target` once `active` becomes true.
 */
export function useCountUp(target, active, { duration = 1100, decimals = 0 } = {}) {
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [value, setValue] = useState(() => (prefersReducedMotion ? target : 0))

  useEffect(() => {
    if (!active || prefersReducedMotion) return undefined

    let rafId = 0
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased
      const factor = Math.pow(10, decimals)
      setValue(Math.round(current * factor) / factor)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active, decimals, duration, prefersReducedMotion, target])

  const shown = prefersReducedMotion ? target : value
  return decimals > 0 ? shown.toFixed(decimals) : Math.round(shown)
}
