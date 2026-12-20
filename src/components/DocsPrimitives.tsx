import { useState, useEffect, useRef, Children, isValidElement } from 'react'
import type { ReactNode } from 'react'
import { Hash, Layers, Server } from 'lucide-react'
import { getExamples } from '../data/examples'
import { RequestExample } from './RequestExample'

export { CodeBlock } from './CodeBlock'

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true)
      },
      { threshold: 0.04 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])
  return visible
}

export function AnimSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  return (
    <div ref={ref} className={`in-view${visible ? ' visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function InlineCode({ c }: { c: ReactNode }) {
  return <code className="inline-code">{c}</code>
}

export function SecH({ id, num, icon, title }: { id: string; num: number; icon: ReactNode; title: string }) {
  return (
    <h2 className="sec-heading" id={`${id}-h`}>
      <span className="sec-heading-icon">{icon}</span>
      <span>{num}. {title}</span>
      <a className="anchor" href={`#${id}`} aria-label={`Link to ${title}`}>
        <Hash size={14} />
      </a>
    </h2>
  )
}

export function SecBadges({ group, count, color, free }: { group: string; count: number; color: string; free?: boolean }) {
  return (
    <div className="sec-badges">
      <span className="sec-badge route">
        <Server size={11} />
        {group}
      </span>
      <span className="sec-badge count" style={{ borderColor: color + '40', background: color + '0d', color }}>
        <Layers size={11} />
        {count} endpoint{count > 1 ? 's' : ''}
      </span>
      {free && <span className="sec-badge free-badge">FREE TIER</span>}
    </div>
  )
}

export function EpCard({
  id, method, path, title, example = true, children,
}: {
  id?: string
  method: 'GET' | 'POST'
  path: string
  title?: string

  example?: boolean
  children: ReactNode
}) {

  let body: ReactNode = children
  if (example && getExamples(path)) {
    const nodes = Children.toArray(children)
    const firstColl = nodes.findIndex(n => isValidElement(n) && n.type === Coll)
    const at = firstColl === -1 ? nodes.length : firstColl
    body = [...nodes.slice(0, at), <RequestExample key="request-example" path={path} />, ...nodes.slice(at)]
  }

  return (
    <div className={`ep-card ep-card-${method.toLowerCase()}`} id={id}>
      <div className="ep-card-header">
        <span className={method === 'GET' ? 'method-get' : 'method-post'}>{method}</span>
        <span className="ep-path">{path}</span>
        {title && (
          <>
            <span className="ep-sep">—</span>
            <span className="ep-title">{title}</span>
          </>
        )}
      </div>
      <div className="ep-card-body">{body}</div>
    </div>
  )
}

export function EpLabel({ children }: { children: ReactNode }) {
  return <div className="ep-label">{children}</div>
}

export interface Param {
  name: string
  type: string
  required: 'yes' | 'no' | 'alt'
  description: string
  values?: string
  default?: string
}

export function ParamTable({ params, ext, showValuesOnly, colLabel = 'Parameter' }: { params: Param[]; ext?: boolean; showValuesOnly?: boolean; colLabel?: string }) {
  return (
    <div className="table-wrap">
      <table className="param-table">
        <thead>
          <tr>
            <th>{colLabel}</th>
            <th>Type</th>
            <th style={{ textAlign: 'center' }}>Required</th>
            {(ext || showValuesOnly) && <th>Values</th>}
            {ext && <th>Default</th>}
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {params.map((p, i) => (
            <tr key={i}>
              <td><span className="p-name">{p.name}</span></td>
              <td><span className="p-type">{p.type}</span></td>
              <td style={{ textAlign: 'center' }}>
                <span className={p.required === 'yes' ? 'req-yes' : p.required === 'alt' ? 'req-alt' : 'req-no'}>
                  {p.required === 'yes' ? 'Required' : p.required === 'alt' ? 'Alt' : 'Optional'}
                </span>
              </td>
              {(ext || showValuesOnly) && (
                <td style={{ color: 'var(--text-muted)', fontSize: 11, fontFamily: 'var(--mono)' }}>{p.values ?? '—'}</td>
              )}
              {ext && (
                <td style={{ color: 'var(--text-muted)', fontSize: 11, fontFamily: 'var(--mono)' }}>{p.default ?? '—'}</td>
              )}
              <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Coll({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="coll">
      <summary>{title}</summary>
      <div className="coll-body">{children}</div>
    </details>
  )
}
