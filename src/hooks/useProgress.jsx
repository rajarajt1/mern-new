import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { modules, totalLessons } from '../data/curriculum'

const KEY = 'mern-path-progress-v1'

const ProgressContext = createContext(null)

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const data = JSON.parse(raw)
      return { done: data.done || {}, quiz: data.quiz || {} }
    }
  } catch {
    /* corrupted or unavailable storage — start fresh */
  }
  return { done: {}, quiz: {} }
}

function persist(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage full/unavailable — progress lives in memory for the session */
  }
}

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load)

  const toggleLesson = useCallback((moduleId, lessonId) => {
    setState((prev) => {
      const key = `${moduleId}/${lessonId}`
      const done = { ...prev.done }
      if (done[key]) delete done[key]
      else done[key] = Date.now()
      const next = { ...prev, done }
      persist(next)
      return next
    })
  }, [])

  const saveQuiz = useCallback((moduleId, score, total) => {
    setState((prev) => {
      const best = prev.quiz[moduleId]
      if (best && best.score >= score) return prev
      const next = { ...prev, quiz: { ...prev.quiz, [moduleId]: { score, total } } }
      persist(next)
      return next
    })
  }, [])

  const resetAll = useCallback(() => {
    const next = { done: {}, quiz: {} }
    persist(next)
    setState(next)
  }, [])

  const value = useMemo(() => {
    const isDone = (moduleId, lessonId) => Boolean(state.done[`${moduleId}/${lessonId}`])

    const moduleStats = (mod) => {
      const done = mod.lessons.filter((l) => isDone(mod.id, l.id)).length
      const total = mod.lessons.length
      return { done, total, pct: total ? Math.round((done / total) * 100) : 0 }
    }

    const completedCount = Object.keys(state.done).length
    const overallPct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0

    // first not-yet-done lesson in curriculum order (for "continue" cards)
    let nextUp = null
    outer: for (const mod of modules) {
      for (const lesson of mod.lessons) {
        if (!isDone(mod.id, lesson.id)) {
          nextUp = { module: mod, lesson }
          break outer
        }
      }
    }

    const quizStats = state.quiz
    const quizzesTaken = Object.keys(quizStats).length
    const quizAvg = quizzesTaken
      ? Math.round(
          (Object.values(quizStats).reduce((sum, q) => sum + q.score / q.total, 0) / quizzesTaken) * 100
        )
      : null

    return {
      isDone,
      toggleLesson,
      saveQuiz,
      resetAll,
      moduleStats,
      completedCount,
      overallPct,
      nextUp,
      quizStats,
      quizAvg,
    }
  }, [state, toggleLesson, saveQuiz, resetAll])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}
