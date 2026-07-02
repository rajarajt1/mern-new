import { useEffect, useState } from 'react'

// Tiny hash router: '#/module/express/lesson/express-routing' → segments.
// Hash-based so the built site deep-links correctly on any static host.

function parse() {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const segments = raw.split('/').filter(Boolean).map(decodeURIComponent)
  return { raw, segments }
}

export function navigate(path) {
  window.location.hash = path.startsWith('/') ? `#${path}` : `#/${path}`
}

export function useHashRoute() {
  const [route, setRoute] = useState(parse)

  useEffect(() => {
    const onChange = () => {
      setRoute(parse())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
