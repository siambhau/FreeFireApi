import { useId, useMemo, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { LANGS, generateSnippet, getExamples } from '../data/examples'
import type { RequestSpec } from '../data/examples'
import { useLang } from '../data/langPref'
import { CodeBlock } from './CodeBlock'

function TerminalIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  )
}

function ExamplePanel({ specs }: { specs: RequestSpec[] }) {
  const uid = useId()
  const [lang, setLang] = useLang()
  const [variant, setVariant] = useState(0)

  const spec = specs[Math.min(variant, specs.length - 1)]
  const code = useMemo(() => generateSnippet(lang, spec), [lang, spec])

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = LANGS.findIndex(l => l.id === lang)
    const next =
      e.key === 'ArrowRight' ? (i + 1) % LANGS.length
      : e.key === 'ArrowLeft' ? (i - 1 + LANGS.length) % LANGS.length
      : e.key === 'Home' ? 0
      : e.key === 'End' ? LANGS.length - 1
      : -1
    if (next < 0) return
    e.preventDefault()
    setLang(LANGS[next].id)
    document.getElementById(`${uid}-tab-${LANGS[next].id}`)?.focus()
  }

  return (
    <details className="coll req-coll">
      <summary>
        <TerminalIcon />
        Example Request
      </summary>
      <div className="coll-body">
    <section className="req-example" aria-label="Example request">
      <div className="req-example-head">
        {specs.length > 1 && (
          <div className="req-variants" role="group" aria-label="Request variant">
            {specs.map((s, i) => (
              <button
                key={s.label ?? i}
                type="button"
                className={`req-variant${i === variant ? ' active' : ''}`}
                aria-pressed={i === variant}
                onClick={() => setVariant(i)}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="req-box">
        <div className="req-tabs" role="tablist" aria-label="Programming language">
          {LANGS.map(l => (
            <button
              key={l.id}
              id={`${uid}-tab-${l.id}`}
              type="button"
              role="tab"
              aria-selected={l.id === lang}
              aria-controls={`${uid}-panel`}
              tabIndex={l.id === lang ? 0 : -1}
              className={`req-tab${l.id === lang ? ' active' : ''}`}
              onClick={() => setLang(l.id)}
              onKeyDown={onTabKey}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${lang}`}>
          <CodeBlock lang={lang} flush>
            {code}
          </CodeBlock>
        </div>
      </div>

      {spec.saveAs && (
        <p className="req-hint">
          This endpoint returns an image, so the example saves it as <code>{spec.saveAs}</code>.
        </p>
      )}
    </section>
      </div>
    </details>
  )
}

export function RequestExample({ path }: { path: string }) {
  const specs = getExamples(path)
  return specs && specs.length > 0 ? <ExamplePanel specs={specs} /> : null
}
