// Lightweight syntax tokenizer for the guide's code samples.
// Returns an array of lines; each line is an array of { cls, text } tokens.
// Token classes: c comment · k keyword · s string · n number · f function
//                t tag · a attr · p punctuation · b builtin

const JS_KEYWORDS =
  'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|super|import|from|export|default|async|await|try|catch|finally|throw|typeof|instanceof|of|delete|void|yield|static|this|null|undefined|true|false'

const JS_BUILTINS =
  'console|process|require|module|exports|JSON|Math|Promise|Object|Array|String|Number|Boolean|Date|Error|Map|Set|fetch|document|window|localStorage|setTimeout|setInterval|clearInterval|clearTimeout|__dirname|Buffer|RegExp|Response|Request|URL|FormData|AbortController'

const RULES = {
  js: [
    ['c', '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/'],
    ['s', '`(?:\\\\[\\s\\S]|[^\\\\`])*`|\'(?:\\\\.|[^\\\\\'\\n])*\'|"(?:\\\\.|[^\\\\"\\n])*"'],
    ['k', `\\b(?:${JS_KEYWORDS})\\b`],
    ['b', `\\b(?:${JS_BUILTINS})\\b`],
    ['t', '<\\/?[A-Za-z][\\w.]*(?=[\\s/>])|\\/>'],
    ['n', '\\b0x[\\da-fA-F]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?\\b'],
    ['f', '[A-Za-z_$][\\w$]*(?=\\s*\\()'],
    ['p', '[{}()\\[\\].,;:=+\\-*/<>!&|?%^~]+'],
  ],
  json: [
    ['a', '"(?:\\\\.|[^\\\\"])*"(?=\\s*:)'],
    ['s', '"(?:\\\\.|[^\\\\"])*"'],
    ['k', '\\b(?:true|false|null)\\b'],
    ['n', '-?\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b'],
    ['p', '[{}\\[\\],:]+'],
  ],
  bash: [
    ['c', '#[^\\n]*'],
    ['s', '\'[^\']*\'|"(?:\\\\.|[^\\\\"])*"'],
    ['b', '(?:^|(?<=[;&|]\\s?))\\s*(?:npm|npx|node|nodemon|git|cd|mkdir|touch|mv|cp|rm|ls|cat|echo|curl|export|source|nvm|mongod|mongosh|docker|ssh|brew|sudo|apt|winget|choco|code)\\b'],
    ['a', '(?<=\\s)--?[\\w-]+'],
    ['k', '\\$\\{?[\\w]+\\}?'],
    ['n', '\\b\\d+(?:\\.\\d+)?\\b'],
  ],
  html: [
    ['c', '<!--[\\s\\S]*?-->'],
    ['k', '<!DOCTYPE[^>]*>'],
    ['s', '"[^"]*"|\'[^\']*\''],
    ['t', '<\\/?[a-zA-Z][\\w-]*|\\/?>'],
    ['a', '[\\w-]+(?==)'],
    ['p', '[=]+'],
  ],
  css: [
    ['c', '\\/\\*[\\s\\S]*?\\*\\/'],
    ['s', '"[^"]*"|\'[^\']*\''],
    ['k', '@[\\w-]+'],
    ['a', '[\\w-]+(?=\\s*:)'],
    ['n', '#[\\da-fA-F]{3,8}\\b|\\b\\d[\\d.]*(?:px|rem|em|vh|vw|%|s|ms|fr|deg)?\\b'],
    ['f', '[\\w-]+(?=\\()'],
    ['p', '[{}();:,>~*]+'],
  ],
  http: [
    ['k', '^(?:GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\\b|\\bHTTP\\/[\\d.]+'],
    ['n', '\\b[1-5]\\d{2}\\b'],
    ['a', '^[A-Za-z-]+(?=:)'],
    ['s', '"(?:\\\\.|[^\\\\"])*"'],
    ['p', '[{}\\[\\],:]+'],
  ],
}

RULES.jsx = RULES.js
RULES.javascript = RULES.js
RULES.shell = RULES.bash
RULES.sh = RULES.bash
RULES.mongodb = RULES.js

const cache = new Map()

function compile(lang) {
  if (cache.has(lang)) return cache.get(lang)
  const rules = RULES[lang]
  if (!rules) return null
  // Each alternative becomes one capturing group; inner groups are non-capturing.
  const source = rules.map(([, src]) => `(${src})`).join('|')
  const compiled = { re: new RegExp(source, 'gm'), classes: rules.map(([cls]) => cls) }
  cache.set(lang, compiled)
  return compiled
}

export function tokenize(code, lang = 'text') {
  const compiled = compile(lang)
  const tokens = []
  if (!compiled) {
    tokens.push({ cls: null, text: code })
  } else {
    const { re, classes } = compiled
    re.lastIndex = 0
    let last = 0
    let m
    while ((m = re.exec(code)) !== null) {
      if (m.index > last) tokens.push({ cls: null, text: code.slice(last, m.index) })
      const gi = m.slice(1).findIndex((g) => g !== undefined)
      tokens.push({ cls: classes[gi], text: m[0] })
      last = re.lastIndex
      if (m[0].length === 0) re.lastIndex++
    }
    if (last < code.length) tokens.push({ cls: null, text: code.slice(last) })
  }

  // split tokens into lines so the renderer can add line numbers
  const lines = [[]]
  for (const tok of tokens) {
    const parts = tok.text.split('\n')
    parts.forEach((part, i) => {
      if (i > 0) lines.push([])
      if (part) lines[lines.length - 1].push({ cls: tok.cls, text: part })
    })
  }
  // drop a single trailing empty line caused by a final newline
  if (lines.length > 1 && lines[lines.length - 1].length === 0) lines.pop()
  return lines
}
