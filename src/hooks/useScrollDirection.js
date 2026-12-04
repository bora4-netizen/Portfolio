import { useEffect, useRef, useState } from 'react'

/**
 * Returns 'up' | 'down' based on scroll direction.
 * - Starts open/up on page load (returns 'up')
 * - Ignores scroll movements under threshold (default 5px)
 * - Keeps last state when scrolling stops
 */
export default function useScrollDirection({ threshold = 5 } = {}) {
  const [direction, setDirection] = useState('up')
  const lastYRef = useRef(0)
  const lastDirRef = useRef('up')
  const rafRef = useRef(0)

  useEffect(() => {
    lastYRef.current = window.scrollY || 0

    const onScroll = () => {
      if (rafRef.current) return
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0
        const y = window.scrollY || 0
        const delta = y - lastYRef.current
        if (Math.abs(delta) < threshold) return
        const next = delta > 0 ? 'down' : 'up'
        lastYRef.current = y
        if (next !== lastDirRef.current) {
          lastDirRef.current = next
          setDirection(next)
        }
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [threshold])

  return direction
}
