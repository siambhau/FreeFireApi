import { useEffect, useMemo, useRef, useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { detectLang, tokenize } from '../data/highlight'
import type { CodeLang } from '../data/highlight'

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {}
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

export interface CodeBlockProps {
  children: string

  lang?: CodeLang

  flush?: boolean
}

export function CodeBlock({ children, lang, flush }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const [lit, setLit] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el || lit) return
    if (typeof IntersectionObserver === 'undefined') {
      setLit(true)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true)
          obs.disconnect()
        }
      },
      { rootMargin: '240px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [lit])

  const tokens = useMemo(
    () => (lit ? tokenize(children, lang ?? detectLang(children)) : null),
    [lit, children, lang],
  )

  const copy = () => {
    void copyText(children).then(ok => {
      if (!ok) return
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div ref={wrapRef} className={`code-wrap${flush ? ' flush' : ''}`}>
      <pre className="code-block">
        <code>
          {tokens
            ? tokens.map((t, i) =>
                t.type ? (
                  <span key={i} className={`tk-${t.type}`}>
                    {t.text}
                  </span>
                ) : (
                  t.text
                ),
              )
            : children}
        </code>
      </pre>
      <button
        type="button"
        className={`copy-btn${copied ? ' copied' : ''}`}
        onClick={copy}
        title="Copy"
        aria-label={copied ? 'Code copied to clipboard' : 'Copy code to clipboard'}
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
        {copied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  )
}
