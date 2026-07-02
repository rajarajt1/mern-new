import { useState } from 'react'
import { Icon } from '../lib/icons.jsx'
import { ProgressRing } from './ProgressRing.jsx'
import { useProgress } from '../hooks/useProgress.jsx'

const LETTERS = ['A', 'B', 'C', 'D']

export function Quiz({ module: mod }) {
  const { saveQuiz, quizStats } = useProgress()
  const questions = mod.quiz
  const [current, setCurrent] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[current]
  const best = quizStats[mod.id]

  function pick(idx) {
    if (picked !== null) return
    setPicked(idx)
    if (idx === question.answer) setCorrectCount((c) => c + 1)
  }

  function next() {
    if (current + 1 >= questions.length) {
      const score = correctCount
      saveQuiz(mod.id, score, questions.length)
      setFinished(true)
    } else {
      setCurrent((c) => c + 1)
      setPicked(null)
    }
  }

  function retry() {
    setCurrent(0)
    setPicked(null)
    setCorrectCount(0)
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100)
    const perfect = correctCount === questions.length
    return (
      <div className="quiz card" style={{ '--mc': `var(--${mod.color})` }}>
        <div className="quiz__result">
          <div className="quiz__score-ring">
            <ProgressRing
              pct={pct}
              size={104}
              stroke={9}
              colorVar={`--${mod.color}`}
              label={`${correctCount}/${questions.length}`}
              labelSize={22}
            />
          </div>
          <h3>{perfect ? 'Flawless! 🎉' : pct >= 60 ? 'Solid work!' : 'Worth a revisit'}</h3>
          <p>
            You scored {correctCount} of {questions.length} on the {mod.short} quiz.
            {!perfect && ' Review the explanations and take another run — best score is saved.'}
            {best && best.score > correctCount && ` Your best so far: ${best.score}/${best.total}.`}
          </p>
          <div className="quiz__result-actions">
            <button className="btn btn--ghost" onClick={retry} type="button">
              <Icon name="refresh" size={15} />
              Retake quiz
            </button>
            <a className="btn btn--primary" href={`#/module/${mod.id}`}>
              Back to module
              <Icon name="arrow-right" size={15} />
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz card" style={{ '--mc': `var(--${mod.color})` }}>
      <div className="quiz__head">
        <span className="quiz__count">
          Question {current + 1} of {questions.length}
        </span>
        <div className="quiz__bar">
          <i style={{ width: `${(current / questions.length) * 100}%` }} />
        </div>
      </div>

      <p className="quiz__q">{question.q}</p>

      <div className="quiz__opts">
        {question.choices.map((choice, i) => {
          let cls = 'quiz__opt'
          if (picked !== null) {
            if (i === question.answer) cls += ' is-correct'
            else if (i === picked) cls += ' is-wrong'
          }
          return (
            <button key={i} type="button" className={cls} onClick={() => pick(i)} disabled={picked !== null}>
              <b>{LETTERS[i]}</b>
              {choice}
            </button>
          )
        })}
      </div>

      {picked !== null && (
        <>
          <div className="quiz__explain">
            <b>{picked === question.answer ? 'Correct. ' : 'Not quite. '}</b>
            {question.explain}
          </div>
          <div className="quiz__foot">
            <button className="btn btn--primary" onClick={next} type="button">
              {current + 1 >= questions.length ? 'See results' : 'Next question'}
              <Icon name="arrow-right" size={15} />
            </button>
          </div>
        </>
      )}
    </div>
  )
}
