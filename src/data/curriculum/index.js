import foundations from './m1-foundations.js'
import node from './m2-node.js'
import express from './m3-express.js'
import mongodb from './m4-mongodb.js'
import react from './m5-react.js'
import fullstack from './m6-fullstack.js'
import deployment from './m7-deployment.js'
import capstone from './m8-capstone.js'

export const modules = [foundations, node, express, mongodb, react, fullstack, deployment, capstone]

export const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0)

export const totalMinutes = modules.reduce(
  (sum, m) => sum + m.lessons.reduce((s, l) => s + l.minutes, 0),
  0
)

export const totalHours = Math.round(totalMinutes / 60)

export function getModule(id) {
  return modules.find((m) => m.id === id)
}

export function getLesson(moduleId, lessonId) {
  const mod = getModule(moduleId)
  if (!mod) return null
  const idx = mod.lessons.findIndex((l) => l.id === lessonId)
  if (idx === -1) return null
  return { module: mod, lesson: mod.lessons[idx], index: idx }
}

// flat, ordered list of every lesson — powers prev/next and search
export const flatLessons = modules.flatMap((mod, mi) =>
  mod.lessons.map((lesson, li) => ({
    module: mod,
    lesson,
    moduleIndex: mi,
    lessonIndex: li,
  }))
)

export function getAdjacent(moduleId, lessonId) {
  const i = flatLessons.findIndex((f) => f.module.id === moduleId && f.lesson.id === lessonId)
  return {
    prev: i > 0 ? flatLessons[i - 1] : null,
    next: i >= 0 && i < flatLessons.length - 1 ? flatLessons[i + 1] : null,
  }
}

function blockText(block) {
  switch (block.t) {
    case 'p':
      return block.md
    case 'h':
      return block.text
    case 'ul':
    case 'ol':
      return block.items.join(' ')
    case 'note':
      return `${block.title ?? ''} ${block.md}`
    case 'table':
      return [block.head.join(' '), ...block.rows.map((r) => r.join(' '))].join(' ')
    default:
      return ''
  }
}

// lightweight search index built once at module load
export const searchIndex = flatLessons.map(({ module: mod, lesson, moduleIndex }) => ({
  moduleId: mod.id,
  moduleTitle: mod.short,
  moduleNum: moduleIndex + 1,
  color: mod.color,
  lessonId: lesson.id,
  title: lesson.title,
  goal: lesson.goal,
  haystack: [lesson.title, lesson.goal, lesson.blocks.map(blockText).join(' ')]
    .join(' ')
    .toLowerCase(),
}))

export function searchLessons(query) {
  const q = query.trim().toLowerCase()
  if (q.length < 2) return []
  const terms = q.split(/\s+/)
  return searchIndex
    .map((entry) => {
      let score = 0
      for (const term of terms) {
        if (!entry.haystack.includes(term)) return null
        if (entry.title.toLowerCase().includes(term)) score += 3
        if (entry.goal.toLowerCase().includes(term)) score += 1
        score += 1
      }
      return { entry, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((r) => r.entry)
}
