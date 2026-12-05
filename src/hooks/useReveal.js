import { useEffect, useRef, useState } from 'react'

/**
 * Observes when an element enters the viewport once and triggers reveal state.
 * Respects `prefers-reduced-motion` by revealing immediately.
 */
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (isVisible) return undefined
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(node)
        }
      },
      {
        threshold: options.threshold ?? 0.14,
        rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible, options.rootMargin, options.threshold])

  return [ref, isVisible]
}
