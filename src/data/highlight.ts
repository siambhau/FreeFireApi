export type CodeLang = 'json' | 'http' | 'curl' | 'python' | 'javascript' | 'php'

export type TokenType = 'com' | 'str' | 'key' | 'num' | 'kw' | 'fn' | 'lit' | 'var' | 'flag' | 'meth' | 'ph' | 'punc'

export interface Token {
  text: string
  type?: TokenType
}

type Rule = [TokenType, string]

const STR_DQ = String.raw`"(?:[^"\\\n]|\\.)*"`
const STR_SQ = String.raw`'(?:[^'\\\n]|\\.)*'`
const NUM = String.raw`\b\d+(?:\.\d+)?\b`
const CALL = String.raw`\b[A-Za-z_][A-Za-z0-9_]*(?=\()`

const RULES: Record<CodeLang, Rule[]> = {
  json: [
    ['com', String.raw`//[^\n]*`],
    ['key', String.raw`"(?:[^"\\\n]|\\.)*"(?=\s*:)`],
    ['str', STR_DQ],
    ['num', String.raw`-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b`],
    ['lit', String.raw`\b(?:true|false|null)\b`],
  ],
  http: [
    ['com', String.raw`//[^\n]*`],
    ['meth', String.raw`^(?:GET|POST|PUT|PATCH|DELETE)\b`],
    ['punc', String.raw`[?&](?=[A-Za-z_][A-Za-z0-9_]*=)`],
    ['key', String.raw`[A-Za-z_][A-Za-z0-9_]*(?==)`],
  ],
  curl: [
    ['com', String.raw`#[^\n]*`],
    ['str', String.raw`'[^']*'`],
    ['str', STR_DQ],
    ['fn', String.raw`\bcurl\b`],
    ['flag', String.raw`\B-{1,2}[A-Za-z][\w-]*`],
  ],
  python: [
    ['com', String.raw`#[^\n]*`],
    ['str', STR_DQ],
    ['str', STR_SQ],
    ['kw', String.raw`\b(?:import|from|with|as|if|else|elif|for|in|return|def|True|False|None)\b`],
    ['fn', CALL],
    ['num', NUM],
  ],
  javascript: [
    ['com', String.raw`//[^\n]*`],
    ['str', STR_DQ],
    ['str', STR_SQ],
    ['str', '`(?:[^`\\\\]|\\\\.)*`'],
    ['kw', String.raw`\b(?:const|let|var|async|await|function|return|if|else|new|import|from|true|false|null|undefined|try|catch)\b`],
    ['fn', CALL],
    ['num', NUM],
  ],
  php: [
    ['com', String.raw`//[^\n]*|#[^\n]*`],
    ['str', STR_DQ],
    ['str', STR_SQ],
    ['kw', String.raw`<\?php|\b(?:true|false|null|if|else|die|echo)\b`],
    ['var', String.raw`\$[A-Za-z_][A-Za-z0-9_]*`],
    ['lit', String.raw`\b(?:CURL[A-Z_]+|PHP_EOL)\b`],
    ['fn', CALL],
    ['num', NUM],
  ],
}

const COMPILED = new Map<CodeLang, RegExp>()
function compiled(lang: CodeLang): RegExp {
  let re = COMPILED.get(lang)
  if (!re) {

    re = new RegExp(RULES[lang].map(([, src]) => `(${src})`).join('|'), 'gm')
    COMPILED.set(lang, re)
  }
  return re
}

const PLACEHOLDER = /\b(?:YOUR|TARGET|FROM)_[A-Z0-9_]+\b/g

function withPlaceholders(token: Token): Token[] {
  if (token.type && token.type !== 'str') return [token]
  const out: Token[] = []
  let last = 0
  for (const m of token.text.matchAll(PLACEHOLDER)) {
    const at = m.index ?? 0
    if (at > last) out.push({ text: token.text.slice(last, at), type: token.type })
    out.push({ text: m[0], type: 'ph' })
    last = at + m[0].length
  }
  if (last === 0) return [token]
  if (last < token.text.length) out.push({ text: token.text.slice(last), type: token.type })
  return out
}

export function tokenize(code: string, lang: CodeLang): Token[] {
  const rules = RULES[lang]
  const re = compiled(lang)
  re.lastIndex = 0

  const raw: Token[] = []
  let pos = 0
  for (let m = re.exec(code); m; m = re.exec(code)) {
    if (m[0] === '') {
      re.lastIndex++
      continue
    }
    if (m.index > pos) raw.push({ text: code.slice(pos, m.index) })
    const group = m.findIndex((g, i) => i > 0 && g !== undefined)
    raw.push({ text: m[0], type: rules[group - 1][0] })
    pos = m.index + m[0].length
  }
  if (pos < code.length) raw.push({ text: code.slice(pos) })

  return raw.flatMap(withPlaceholders)
}

export function detectLang(code: string): CodeLang {
  return /^\s*(?:GET|POST|PUT|PATCH|DELETE)\s+\//.test(code) ? 'http' : 'json'
}
