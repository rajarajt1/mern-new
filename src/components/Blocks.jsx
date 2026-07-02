import { renderInline } from '../lib/inline.jsx'
import { Icon } from '../lib/icons.jsx'
import { CodeBlock } from './CodeBlock.jsx'

const NOTE_META = {
  tip: { icon: 'bulb', cls: 'note--tip', fallback: 'Pro tip' },
  warn: { icon: 'alert', cls: 'note--warn', fallback: 'Watch out' },
  info: { icon: 'info', cls: 'note--info', fallback: 'Good to know' },
}

function FlowDiagram({ steps }) {
  return (
    <div className="flow" role="list">
      {steps.map((step, i) => (
        <FlowStep key={i} step={step} last={i === steps.length - 1} />
      ))}
    </div>
  )
}

function FlowStep({ step, last }) {
  return (
    <>
      <div className="flow__step" role="listitem" style={step.mc ? { '--mc': `var(--${step.mc})` } : undefined}>
        <b>
          <span className="dot" />
          {step.t}
        </b>
        <span>{step.d}</span>
      </div>
      {!last && <Icon className="flow__arrow" name="arrow-right" size={17} />}
    </>
  )
}

export function Blocks({ blocks }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => {
        switch (block.t) {
          case 'p':
            return <p key={i}>{renderInline(block.md)}</p>
          case 'h':
            return (
              <h2 key={i}>
                <span className="hash">#</span>
                {block.text}
              </h2>
            )
          case 'code':
            return <CodeBlock key={i} code={block.code} lang={block.lang} file={block.file} />
          case 'ul':
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ol>
            )
          case 'note': {
            const meta = NOTE_META[block.kind] ?? NOTE_META.info
            return (
              <aside key={i} className={`note ${meta.cls}`}>
                <span className="note__icon">
                  <Icon name={meta.icon} size={18} />
                </span>
                <div>
                  <p className="note__title">{block.title ?? meta.fallback}</p>
                  <p className="note__body">{renderInline(block.md)}</p>
                </div>
              </aside>
            )
          }
          case 'table':
            return (
              <div key={i} className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      {block.head.map((h, j) => (
                        <th key={j}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr key={j}>
                        {row.map((cell, k) => (
                          <td key={k}>{renderInline(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'flow':
            return <FlowDiagram key={i} steps={block.steps} />
          default:
            return null
        }
      })}
    </div>
  )
}
