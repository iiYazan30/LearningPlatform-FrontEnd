import { useEffect, useState } from 'react'

/** Minimal hash router: landing lives at "#" and "#section" anchors; guided app at "#/app", Direct Practice at "#/practice", Offline Demo at "#/demo". */
export function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}
export const go = (to: string) => { window.location.hash = to }
export const APP_ROOT = '#/app'
export const PRACTICE_ROOT = '#/practice'
export const DEMO_ROOT = '#/demo'
export const DEMO_APP = '#/demo/app'

/**
 * The stage screens are shared between the guided journey and the Offline Demo. The active container
 * sets the base once per render, so every in-screen link stays inside its own experience.
 */
let base = APP_ROOT
export const setAppBase = (b: string) => { base = b }
export const appHref = (stage: string) => `${base}/${stage}`
export const analysisPath = () => `${base}/understand/analysis`
