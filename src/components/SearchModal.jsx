import { useEffect, useMemo, useRef, useState } from 'react'
import { searchLessons, flatLessons } from '../data/curriculum'
import { Icon } from '../lib/icons.jsx'
import { navigate } from '../hooks/useHashRoute.js'

export function SearchModal({ onClose }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const results = useMemo(() => {
    if (query.trim().length >= 2) return searchLessons(query)
    // empty query → show the first few lessons as a browse starter
    return flatLessons.slice(0, 6).map(({ module: mod, lesson, moduleIndex }) => ({
      moduleId: mod.id,
      moduleTitle: mod.short,
      moduleNum: moduleIndex + 1,
      color: mod.color,
      lessonId: lesson.id,
      title: lesson.title,
      goal: lesson.goal,
    }))
  }, [query])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setSelected(0)
  }, [query])

  function go(entry) {
    navigate(`/module/${entry.moduleId}/lesson/${entry.lessonId}`)
    onClose()
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') return onClose()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected((s) => Math.min(s + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected((s) => Math.max(s - 1, 0))
    } else if (e.key === 'Enter' && results[selected]) {
      go(results[selected])
    }
  }

  useEffect(() => {
    const el = listRef.current?.children[selected + 1] // +1 skips the group label
    el?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  return (
    <div className="srch-veil" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="srch" role="dialog" aria-modal="true" aria-label="Search lessons">
        <div className="srch__bar">
          <Icon name="search" size={17} />
          <input
            ref={inputRef}
            className="srch__input"
            placeholder="Search all lessons… try “middleware”, “hooks”, “jwt”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <span className="srch__esc">esc</span>
        </div>
        <div className="srch__list" ref={listRef}>
          <p className="srch__group">
            {query.trim().length >= 2 ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Start here'}
          </p>
          {results.map((entry, i) => (
            <button
              key={`${entry.moduleId}/${entry.lessonId}`}
              type="button"
              className={i === selected ? 'srch__item is-sel' : 'srch__item'}
              onMouseEnter={() => setSelected(i)}
              onClick={() => go(entry)}
              style={{ '--mc': `var(--${entry.color})` }}
            >
              <span className="srch__item-num">{entry.moduleNum}</span>
              <span>
                <span className="srch__item-title">{entry.title}</span>
                <span className="srch__item-sub">
                  {entry.moduleTitle} · {entry.goal}
                </span>
              </span>
            </button>
          ))}
          {results.length === 0 && (
            <p className="srch__empty">Nothing matches “{query}” — try a broader term like “state” or “schema”.</p>
          )}
        </div>
      </div>
    </div>
  )
}
