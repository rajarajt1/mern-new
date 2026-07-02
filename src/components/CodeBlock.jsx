import { useMemo, useState } from 'react'
import { tokenize } from '../lib/highlight.js'
import { Icon } from '../lib/icons.jsx'

const LANG_LABEL = {
  js: 'JS',
  jsx: 'JSX',
  javascript: 'JS',
  json: 'JSON',
  bash: 'BASH',
  sh: 'SH',
  shell: 'SH',
  html: 'HTML',
  css: 'CSS',
  http: 'HTTP',
  mongodb: 'MQL',
  text: 'TXT',
}

export function CodeBlock({ code, lang = 'js', file }) {
  const [copied, setCopied] = useState(false)
  const lines = useMemo(() => tokenize(code, lang), [code, lang])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      // clipboard API unavailable (http/file origin) — fall back to a range copy
      const ta = document.createElement('textarea')
      ta.value = code
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <figure className="codeblk">
      <div className="codeblk__bar">
        <span className="codeblk__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {file && <span className="codeblk__file">{file}</span>}
        <span className="codeblk__lang">{LANG_LABEL[lang] ?? lang.toUpperCase()}</span>
        <button className={copied ? 'codeblk__copy is-copied' : 'codeblk__copy'} onClick={copy} type="button">
          <Icon name={copied ? 'check' : 'copy'} size={13} />
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>
          {lines.map((line, i) => (
            <span className="cl" data-n={i + 1} key={i}>
              {line.length === 0
                ? ' '
                : line.map((tok, j) =>
                    tok.cls ? (
                      <span key={j} className={`tok-${tok.cls}`}>
                        {tok.text}
                      </span>
                    ) : (
                      tok.text
                    )
                  )}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
