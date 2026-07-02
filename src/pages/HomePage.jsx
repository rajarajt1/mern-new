import { modules, totalLessons, totalHours } from '../data/curriculum'
import { useProgress } from '../hooks/useProgress.jsx'
import { Icon } from '../lib/icons.jsx'
import { ProgressRing } from '../components/ProgressRing.jsx'

const STACK = [
  { letter: 'M', name: 'MongoDB', role: 'database', color: 'm4' },
  { letter: 'E', name: 'Express', role: 'API framework', color: 'm3' },
  { letter: 'R', name: 'React', role: 'user interface', color: 'm5' },
  { letter: 'N', name: 'Node.js', role: 'runtime', color: 'm2' },
]

function ContinueCard() {
  const { nextUp, completedCount, overallPct } = useProgress()

  if (overallPct === 100) {
    return (
      <div className="continue" style={{ '--mc': 'var(--m8)', '--mc-vivid': 'var(--m8-vivid)' }}>
        <span className="continue__icon">
          <Icon name="trophy" size={22} />
        </span>
        <div className="continue__body">
          <p className="continue__kicker">Curriculum complete</p>
          <p className="continue__title">Every lesson done — go ship the capstones into the world 🎉</p>
          <p className="continue__sub">Retake any module quiz to keep the knowledge fresh.</p>
        </div>
        <a className="btn btn--primary" href="#/module/capstone">
          Revisit capstones
        </a>
      </div>
    )
  }

  if (!nextUp) return null
  const { module: mod, lesson } = nextUp
  const starting = completedCount === 0

  return (
    <div
      className="continue"
      style={{ '--mc': `var(--${mod.color})`, '--mc-vivid': `var(--${mod.color}-vivid)` }}
    >
      <span className="continue__icon">
        <Icon name={mod.icon} size={22} />
      </span>
      <div className="continue__body">
        <p className="continue__kicker">{starting ? 'Start here' : 'Continue where you left off'}</p>
        <p className="continue__title">{lesson.title}</p>
        <p className="continue__sub">
          {mod.short} · {lesson.minutes} min · {lesson.goal}
        </p>
      </div>
      <a className="btn btn--primary" href={`#/module/${mod.id}/lesson/${lesson.id}`}>
        {starting ? 'Begin' : 'Resume'}
        <Icon name="arrow-right" size={15} />
      </a>
    </div>
  )
}

export function HomePage() {
  const { moduleStats, overallPct, completedCount, quizAvg, nextUp } = useProgress()

  return (
    <div className="content content--wide">
      <section className="hero">
        <span className="hero__eyebrow">
          <span className="pulse" />
          The complete path · beginner to deployed full-stack
        </span>
        <h1>
          Master the <span className="grad">MERN stack</span>, one visual step at a time.
        </h1>
        <p className="hero__lede">
          Eight phases take you from “what is a server?” to shipping authenticated, deployed
          full-stack applications — with runnable code at every step, quizzes to lock it in, and
          progress that persists right here in your browser.
        </p>
        <div className="hero__actions">
          {nextUp && (
            <a className="btn btn--primary btn--lg" href={`#/module/${nextUp.module.id}/lesson/${nextUp.lesson.id}`}>
              <Icon name="play" size={16} />
              {completedCount === 0 ? 'Start learning — it’s free' : 'Continue learning'}
            </a>
          )}
          <a className="btn btn--ghost btn--lg" href="#/resources">
            <Icon name="book" size={16} />
            Resource library
          </a>
        </div>
        <div className="hero__stack">
          {STACK.map((tech, i) => (
            <span key={tech.letter} style={{ display: 'contents' }}>
              <span className="stack-badge" style={{ '--mc': `var(--${tech.color})` }}>
                <b>{tech.letter}</b>
                {tech.name}
                <span style={{ color: 'var(--ink-faint)', fontWeight: 500 }}>· {tech.role}</span>
              </span>
              {i < STACK.length - 1 && <Icon className="arrow" name="arrow-right" size={14} />}
            </span>
          ))}
        </div>
      </section>

      <section className="statband">
        <div className="card stat stat--ring">
          <ProgressRing pct={overallPct} size={74} stroke={7} labelSize={15} />
          <div className="stat__body">
            <span className="stat__label">Your progress</span>
            <span className="stat__value">
              {completedCount}
              <small>/ {totalLessons} lessons</small>
            </span>
            <span className="stat__sub">saved locally, always resumable</span>
          </div>
        </div>
        <div className="card stat">
          <span className="stat__label">Curriculum</span>
          <span className="stat__value">
            8<small>phases</small>
          </span>
          <span className="stat__sub">foundations → capstone projects</span>
        </div>
        <div className="card stat">
          <span className="stat__label">Guided content</span>
          <span className="stat__value">
            ~{totalHours}
            <small>hours</small>
          </span>
          <span className="stat__sub">plus practice on every lesson</span>
        </div>
        <div className="card stat">
          <span className="stat__label">Quiz average</span>
          <span className="stat__value">
            {quizAvg === null ? '—' : `${quizAvg}%`}
          </span>
          <span className="stat__sub">{quizAvg === null ? 'no quizzes taken yet' : 'best scores across modules'}</span>
        </div>
      </section>

      <ContinueCard />

      <section className="sect">
        <div className="sect__head">
          <h2 className="sect__title">How the pieces fit</h2>
          <span className="sect__sub">one request, four technologies</span>
        </div>
        <div className="card flowband">
          <div className="flow">
            <div className="flow__step" style={{ '--mc': 'var(--m5)' }}>
              <b>
                <span className="dot" />
                React
              </b>
              <span>Renders the UI in the browser and calls your API when the user acts.</span>
            </div>
            <Icon className="flow__arrow" name="arrow-right" size={17} />
            <div className="flow__step" style={{ '--mc': 'var(--m2)' }}>
              <b>
                <span className="dot" />
                Node.js
              </b>
              <span>Runs your JavaScript on the server — the engine under Express.</span>
            </div>
            <Icon className="flow__arrow" name="arrow-right" size={17} />
            <div className="flow__step" style={{ '--mc': 'var(--m3)' }}>
              <b>
                <span className="dot" />
                Express
              </b>
              <span>Routes each request, runs middleware and your business logic.</span>
            </div>
            <Icon className="flow__arrow" name="arrow-right" size={17} />
            <div className="flow__step" style={{ '--mc': 'var(--m4)' }}>
              <b>
                <span className="dot" />
                MongoDB
              </b>
              <span>Stores documents and answers queries — then JSON flows all the way back.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sect">
        <div className="sect__head">
          <h2 className="sect__title">The curriculum</h2>
          <span className="sect__sub">
            {totalLessons} lessons · 8 quizzes · 3 capstone projects
          </span>
        </div>
        <div className="modgrid">
          {modules.map((mod, i) => {
            const stats = moduleStats(mod)
            return (
              <a
                key={mod.id}
                href={`#/module/${mod.id}`}
                className="card modcard"
                style={{ '--mc': `var(--${mod.color})`, '--mc-vivid': `var(--${mod.color}-vivid)` }}
              >
                <div className="modcard__top">
                  <span className="modcard__icon">
                    <Icon name={mod.icon} size={21} />
                  </span>
                  <span>
                    <span className="modcard__phase">Phase {i + 1}</span>
                    <h3 className="modcard__title">{mod.title}</h3>
                  </span>
                </div>
                <p className="modcard__desc">{mod.description}</p>
                <div className="modcard__foot">
                  {stats.pct === 100 ? (
                    <span className="modcard__done">
                      <Icon name="check-circle" size={15} />
                      Completed
                    </span>
                  ) : (
                    <span>
                      {mod.lessons.length} lessons
                    </span>
                  )}
                  <span className="modcard__bar">
                    <i style={{ width: `${stats.pct}%` }} />
                  </span>
                  <span className="modcard__pct">{stats.pct}%</span>
                </div>
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}
