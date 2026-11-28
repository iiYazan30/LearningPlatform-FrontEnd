import { Fragment } from 'react'

const CODE = /([A-Za-z_][\w.]*(?:<[^>\s]*>)?(?:\([^)]*\))?(?:\s*=\s*[\w.]+)?)/g

/** Keeps code-like fragments (identifiers, calls) left-to-right inside right-to-left sentences. */
export function Bidi({ text, rtl }: { text: string; rtl: boolean }) {
  if (!rtl) return <>{text}</>
  return <>{text.split(CODE).map((p, i) => (i % 2 ? <bdi key={i} dir="ltr">{p}</bdi> : <Fragment key={i}>{p}</Fragment>))}</>
}
