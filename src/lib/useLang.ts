import { useEffect, useState } from 'react'
import type { Lang } from './content'

const EVT = 'tdlangchange'
/** Shared language state: persisted, applied to <html lang/dir>, and kept in sync across every component that uses it. */
export function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'en')
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('lang', lang)
  }, [lang])
  useEffect(() => {
    const on = (e: Event) => setLangState((e as CustomEvent<Lang>).detail)
    window.addEventListener(EVT, on)
    return () => window.removeEventListener(EVT, on)
  }, [])
  const setLang = (l: Lang) => { setLangState(l); window.dispatchEvent(new CustomEvent(EVT, { detail: l })) }
  return [lang, setLang]
}
