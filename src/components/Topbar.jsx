import { getModule, getLesson } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress.jsx'
import { useTheme } from '../hooks/useTheme.js'
import { Icon } from '../lib/icons.jsx'

function useCrumbs(route) {
  const [section, seg1, seg2, seg3] = route.segments
  if (route.segments.length === 0) return [{ label: 'Your learning path' }]
  if (section === 'resources') return [{ label: 'Resource library' }]
  if (section === 'module' && seg1) {
    const mod = getModule(seg1)
    if (!mod) return [{ label: 'Not found' }]
    if (seg2 === 'lesson' && seg3) {
      const found = getLesson(seg1, seg3)
      return [
        { label: mod.short, href: `#/module/${mod.id}` },
        { label: found ? found.lesson.title : 'Not found' },
      ]
    }
    if (seg2 === 'quiz') {
      return [{ label: mod.short, href: `#/module/${mod.id}` }, { label: 'Module quiz' }]
    }
    return [{ label: mod.title }]
  }
  return [{ label: 'Not found' }]
}

export function Topbar({ route, onOpenSidebar }) {
  const { overallPct } = useProgress()
  const { theme, toggle } = useTheme()
  const crumbs = useCrumbs(route)

  return (
    <header className="tb">
      <button className="tb__burger" type="button" onClick={onOpenSidebar} aria-label="Open navigation">
        <Icon name="menu" size={17} />
      </button>

      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        {crumbs.map((crumb, i) => (
          <span key={i} style={{ display: 'contents' }}>
            <Icon className="crumbs__sep" name="chevron-right" size={13} />
            {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : <span className="crumbs__here">{crumb.label}</span>}
          </span>
        ))}
      </nav>

      <div className="tb__progress" title={`${overallPct}% of the guide completed`}>
        <span className="tb__track">
          <i style={{ width: `${overallPct}%` }} />
        </span>
        {overallPct}%
      </div>

      <button
        className="theme-btn"
        type="button"
        onClick={toggle}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
      </button>
    </header>
  )
}
