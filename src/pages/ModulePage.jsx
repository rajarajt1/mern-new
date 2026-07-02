import { getModule, modules } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress.jsx'
import { Icon } from '../lib/icons.jsx'
import { Quiz } from '../components/Quiz.jsx'
import { NotFound } from './NotFound.jsx'

export function ModulePage({ moduleId, showQuiz = false }) {
  const mod = getModule(moduleId)
  const { isDone, moduleStats, quizStats } = useProgress()

  if (!mod) return <NotFound />

  const stats = moduleStats(mod)
  const minutes = mod.lessons.reduce((s, l) => s + l.minutes, 0)
  const phase = modules.indexOf(mod) + 1
  const best = quizStats[mod.id]
  const mcVars = { '--mc': `var(--${mod.color})`, '--mc-vivid': `var(--${mod.color}-vivid)` }

  if (showQuiz) {
    return (
      <div className="content" style={mcVars}>
        <div className="modhero" style={{ marginBottom: 4 }}>
          <span className="modhero__phase">
            <Icon name="award" size={14} />
            Phase {phase} · knowledge check
          </span>
          <div className="modhero__row">
            <span className="modhero__icon">
              <Icon name={mod.icon} size={27} />
            </span>
            <div>
              <h1>{mod.short} quiz</h1>
              <p className="modhero__tagline">
                {mod.quiz.length} questions covering the whole module. Pick an answer to see the
                explanation — your best score is saved{best ? ` (currently ${best.score}/${best.total})` : ''}.
              </p>
            </div>
          </div>
        </div>
        <Quiz module={mod} />
      </div>
    )
  }

  return (
    <div className="content" style={mcVars}>
      <div className="modhero">
        <span className="modhero__phase">
          <Icon name="flag" size={14} />
          Phase {phase} of {modules.length}
        </span>
        <div className="modhero__row">
          <span className="modhero__icon">
            <Icon name={mod.icon} size={27} />
          </span>
          <div>
            <h1>{mod.title}</h1>
            <p className="modhero__tagline">{mod.tagline}</p>
          </div>
        </div>
        <div className="modhero__meta">
          <span className="chip">
            <Icon name="list" size={13} />
            {mod.lessons.length} lessons
          </span>
          <span className="chip">
            <Icon name="clock" size={13} />~{Math.round(minutes / 60) || 1}h {minutes % 60 ? `${minutes % 60}m` : ''}
          </span>
          <span className="chip">
            <Icon name="award" size={13} />
            {best ? `Quiz best ${best.score}/${best.total}` : `${mod.quiz.length}-question quiz`}
          </span>
          <span className="chip chip--mc">
            <span className="dot" />
            {stats.done}/{stats.total} completed
          </span>
        </div>
      </div>

      <div className="card outcomes">
        <h2>
          <Icon name="target" size={16} />
          After this module you can…
        </h2>
        <ul>
          {mod.outcomes.map((outcome, i) => (
            <li key={i}>
              <Icon name="check" size={15} />
              {outcome}
            </li>
          ))}
        </ul>
      </div>

      <div className="lessonlist">
        {mod.lessons.map((lesson, i) => {
          const done = isDone(mod.id, lesson.id)
          return (
            <a
              key={lesson.id}
              href={`#/module/${mod.id}/lesson/${lesson.id}`}
              className={done ? 'card lrow is-done' : 'card lrow'}
            >
              <span className="lrow__num">{done ? <Icon name="check" size={15} /> : i + 1}</span>
              <span className="lrow__body">
                <span className="lrow__title">{lesson.title}</span>
                <span className="lrow__goal">{lesson.goal}</span>
              </span>
              <span className="lrow__mins">
                <Icon name="clock" size={13} />
                {lesson.minutes >= 90 ? `${Math.round(lesson.minutes / 60)}h` : `${lesson.minutes}m`}
              </span>
              <Icon className="lrow__go" name="chevron-right" size={16} />
            </a>
          )
        })}
      </div>

      <div className="card quizcta">
        <span className="quizcta__icon">
          <Icon name="award" size={21} />
        </span>
        <div className="quizcta__body">
          <p className="quizcta__title">Ready to prove it?</p>
          <p className="quizcta__sub">
            {mod.quiz.length} questions · instant explanations · best score saved
            {best && ` · your best: ${best.score}/${best.total}`}
          </p>
        </div>
        <a className="btn btn--soft" href={`#/module/${mod.id}/quiz`}>
          Take the quiz
          <Icon name="arrow-right" size={15} />
        </a>
      </div>
    </div>
  )
}
