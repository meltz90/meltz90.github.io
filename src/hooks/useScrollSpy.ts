import { useEffect, useState } from 'react'

/**
 * Tracks which section ID is currently in view for active-section navigation
 * highlighting.
 */
export function useScrollSpy(
  ids: string[],
  options: IntersectionObserverInit = { threshold: 0.22 },
) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting)
      if (visible.length === 0) return
      visible.sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))
      setActiveId(visible[0].target.id)
    }, options)

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [ids, options])

  return activeId
}
