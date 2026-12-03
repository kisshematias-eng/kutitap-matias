import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to the top on page change, or to the #hash target when one is given. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait a frame so the new page has rendered before looking up the target.
      const id = decodeURIComponent(hash.slice(1))
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
