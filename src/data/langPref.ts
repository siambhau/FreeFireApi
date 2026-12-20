import { useSyncExternalStore } from 'react'
import { LANGS } from './examples'
import type { Lang } from './examples'

const STORAGE_KEY = 'ffapi-docs-lang'
const DEFAULT_LANG: Lang = 'curl'

const isLang = (v: unknown): v is Lang => LANGS.some(l => l.id === v)

function readStored(): Lang {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(v)) return v
  } catch {}
  return DEFAULT_LANG
}

let current: Lang = readStored()
const listeners = new Set<() => void>()

function subscribe(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function setLang(next: Lang): void {
  if (next === current) return
  current = next
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {}
  listeners.forEach(fn => fn())
}

export function useLang(): [Lang, (next: Lang) => void] {
  const lang = useSyncExternalStore(subscribe, () => current, () => DEFAULT_LANG)
  return [lang, setLang]
}
