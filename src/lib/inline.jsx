// Renders the tiny inline-markdown subset used by lesson content:
// `code`, **bold**, *italic* and [label](url). Produces React nodes
// directly (no HTML strings), so content is XSS-safe by construction.

const INLINE_SRC =
  '(`[^`]+`)|(\\*\\*[^*]+\\*\\*)|(\\*[^*]+\\*)|(\\[[^\\]]+\\]\\((?:https?:\\/\\/|#\\/)[^\\s)]+\\))'

export function renderInline(text) {
  if (!text) return null
  const nodes = []
  let last = 0
  let key = 0
  // fresh regex per call — renderInline recurses (bold/italic can contain
  // code spans), and a shared /g regex would have its lastIndex clobbered
  // by the inner call, re-matching the outer text forever.
  const re = new RegExp(INLINE_SRC, 'g')
  let m
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    const [full, code, bold, italic, link] = m
    if (code) {
      nodes.push(
        <code key={key++} className="ci">
          {full.slice(1, -1)}
        </code>
      )
    } else if (bold) {
      nodes.push(<strong key={key++}>{renderInline(full.slice(2, -2))}</strong>)
    } else if (italic) {
      nodes.push(<em key={key++}>{renderInline(full.slice(1, -1))}</em>)
    } else if (link) {
      const label = full.slice(1, full.indexOf(']'))
      const url = full.slice(full.indexOf('(') + 1, -1)
      const external = url.startsWith('http')
      nodes.push(
        <a key={key++} href={url} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
          {label}
        </a>
      )
    }
    last = m.index + full.length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}
