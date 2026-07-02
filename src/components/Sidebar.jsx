import { modules, totalLessons } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress.jsx'
import { Icon } from '../lib/icons.jsx'

function BrandMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 19V6.5L12 13l8-6.5V19"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Sidebar({ open, route, onClose, onOpenSearch }) {
  const { moduleStats, overallPct, completedCount } = useProgress()
  const [section, seg1] = route.segments

  const isHome = route.segments.length === 0
  const isResources = section === 'resources'
  const activeModule = section === 'module' ? seg1 : null

  const isMac = typeof navigator !== 'undefined' && /Mac|iP(hone|ad|od)/.test(navigator.platform)

  return (
    <>
      {open && <div className="sb-veil" onClick={onClose} />}
      <aside className={open ? 'sb is-open' : 'sb'}>
        <div className="sb__head">
          <a className="brand" href="#/" onClick={onClose}>
            <span className="brand__mark">
              <BrandMark />
            </span>
            <span>
              <span className="brand__name">MERN Path</span>
              <span className="brand__sub">Full-stack guide</span>
            </span>
          </a>
        </div>

        <button className="sb__search" type="button" onClick={onOpenSearch}>
          <Icon name="search" size={15} />
          Search lessons…
          <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
        </button>

        <nav className="sb__scroll">
          <p className="sb__label">Overview</p>
          <a className={isHome ? 'sb__item is-active' : 'sb__item'} href="#/" onClick={onClose}>
            <Icon name="home" size={16} />
            Home
          </a>
          <a
            className={isResources ? 'sb__item is-active' : 'sb__item'}
            href="#/resources"
            onClick={onClose}
          >
            <Icon name="book" size={16} />
            Resource library
          </a>

          <p className="sb__label">Curriculum</p>
          {modules.map((mod, i) => {
            const stats = moduleStats(mod)
            const active = activeModule === mod.id
            const done = stats.pct === 100
            return (
              <a
                key={mod.id}
                href={`#/module/${mod.id}`}
                onClick={onClose}
                className={`sb__mod${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                style={{ '--mc': `var(--${mod.color})` }}
              >
                <span className="sb__mod-num">{done ? <Icon name="check" size={13} /> : i + 1}</span>
                <span className="sb__mod-body">
                  <span className="sb__mod-title">{mod.short}</span>
                  <span className="sb__mod-meta">
                    <span className="sb__mod-bar">
                      <i style={{ width: `${stats.pct}%` }} />
                    </span>
                    <span className="sb__mod-pct">
                      {stats.done}/{stats.total}
                    </span>
                  </span>
                </span>
              </a>
            )
          })}
        </nav>

        <div className="sb__foot">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="16" fill="none" stroke="var(--accent-soft)" strokeWidth="5" />
            <circle
              cx="20"
              cy="20"
              r="16"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 16}
              strokeDashoffset={2 * Math.PI * 16 * (1 - overallPct / 100)}
              transform="rotate(-90 20 20)"
            />
          </svg>
          <div className="sb__foot-body">
            <p className="sb__foot-title">{overallPct}% complete</p>
            <p className="sb__foot-sub">
              {completedCount} of {totalLessons} lessons
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
