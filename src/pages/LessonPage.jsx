import { getLesson, getAdjacent, modules } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress.jsx'
import { Icon } from '../lib/icons.jsx'
import { Blocks } from '../components/Blocks.jsx'
import { renderInline } from '../lib/inline.jsx'
import { NotFound } from './NotFound.jsx'

export function LessonPage({ moduleId, lessonId }) {
  const found = getLesson(moduleId, lessonId)
  const { isDone, toggleLesson } = useProgress()

  if (!found) return <NotFound />
  const { module: mod, lesson, index } = found
  const done = isDone(mod.id, lesson.id)
  const { prev, next } = getAdjacent(mod.id, lesson.id)
  const phase = modules.indexOf(mod) + 1

  return (
    <div
      className="content"
      style={{ '--mc': `var(--${mod.color})`, '--mc-vivid': `var(--${mod.color}-vivid)` }}
    >
      <article className="lsn">
        <header className="lsn__head">
          <a className="lsn__module" href={`#/module/${mod.id}`}>
            <Icon name={mod.icon} size={14} />
            Phase {phase} · {mod.short}
          </a>
          <h1>{lesson.title}</h1>
          <div className="lsn__meta">
            <span>
              Lesson {index + 1} of {mod.lessons.length}
            </span>
            <span className="sep" />
            <span>
              <Icon className="ic-inline" name="clock" size={13} />{' '}
              {lesson.minutes >= 90 ? `~${Math.round(lesson.minutes / 60)} hours` : `${lesson.minutes} min`}
            </span>
            {done && (
              <>
                <span className="sep" />
                <span style={{ color: 'var(--good)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Icon name="check-circle" size={14} /> Completed
                </span>
              </>
            )}
          </div>
          <p className="lsn__goal">
            <b>Goal:</b> {lesson.goal}
          </p>
        </header>

        <Blocks blocks={lesson.blocks} />

        {lesson.takeaways?.length > 0 && (
          <section className="takeaways">
            <h2>
              <Icon name="zap" size={16} />
              Key takeaways
            </h2>
            <ul>
              {lesson.takeaways.map((item, i) => (
                <li key={i}>
                  <Icon name="check" size={14} />
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {lesson.practice && (
          <section className="card practice">
            <h2>
              <Icon name="target" size={16} />
              Practice — do it, don’t just read it
            </h2>
            {lesson.practice.intro && <p className="practice__intro">{renderInline(lesson.practice.intro)}</p>}
            <ol>
              {lesson.practice.steps.map((step, i) => (
                <li key={i}>{renderInline(step)}</li>
              ))}
            </ol>
          </section>
        )}

        <div className="lsn__actions">
          <button
            type="button"
            className={done ? 'complete-btn is-done' : 'complete-btn'}
            onClick={() => toggleLesson(mod.id, lesson.id)}
          >
            <Icon name={done ? 'check-circle' : 'circle'} size={17} />
            {done ? 'Completed — nice work!' : 'Mark lesson complete'}
          </button>
          {done && next && (
            <a className="btn btn--ghost" href={`#/module/${next.module.id}/lesson/${next.lesson.id}`}>
              Next lesson
              <Icon name="arrow-right" size={15} />
            </a>
          )}
        </div>

        <nav className="pager">
          {prev ? (
            <a className="card pager__link" href={`#/module/${prev.module.id}/lesson/${prev.lesson.id}`}>
              <span className="pager__dir">
                <Icon name="arrow-left" size={13} />
                Previous
              </span>
              <span className="pager__title">{prev.lesson.title}</span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className="card pager__link pager__link--next" href={`#/module/${next.module.id}/lesson/${next.lesson.id}`}>
              <span className="pager__dir">
                Next
                <Icon name="arrow-right" size={13} />
              </span>
              <span className="pager__title">{next.lesson.title}</span>
            </a>
          ) : (
            <a className="card pager__link pager__link--next" href={`#/module/${mod.id}/quiz`}>
              <span className="pager__dir">
                Finish with the quiz
                <Icon name="award" size={13} />
              </span>
              <span className="pager__title">{mod.short} knowledge check</span>
            </a>
          )}
        </nav>
      </article>
    </div>
  )
}
