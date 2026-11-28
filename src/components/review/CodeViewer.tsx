import { CODE, highlight } from '../../lib/reviewCode'
import type { Version } from '../../lib/reviewContent'

/** Read-only Java viewer with line numbers and finding highlights. Code is fictional and never executed. */
export function CodeViewer({ version, finding, onPick, max, only }: { version: Version; finding?: string; onPick?: (f: string) => void; max?: number; only?: string }) {
  const { file, lines } = CODE[version]
  const rows = lines.map((l, i) => ({ l, n: i + 1 })).filter(({ l }) => !only || l.f?.includes(only)).slice(0, max)
  return (
    <figure dir="ltr" className="overflow-hidden rounded-xl border border-navy/20 bg-[#fdfcf9] text-start">
      <figcaption className="flex items-center justify-between border-b border-line bg-canvas px-3 py-1.5 text-xs font-medium text-muted-strong"><span>{file}</span><span>Java · v{version}</span></figcaption>
      <pre className="overflow-x-auto py-2 text-[0.8rem] leading-6" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}>
        {rows.map(({ l, n }) => {
          const hit = !!finding && !!l.f?.includes(finding)
          const other = !hit && !!l.f
          return (
            <div key={n} onClick={() => l.f && onPick?.(l.f[0])} className={`flex border-s-4 pe-4 ${hit ? 'border-gold bg-gold/20' : 'border-transparent'} ${l.f && onPick ? 'cursor-pointer hover:bg-gold/10' : ''}`}>
              <span className="w-10 shrink-0 select-none pe-3 text-end text-[#9aa1ab]">{n}</span>
              <span className={`w-3 shrink-0 select-none ${other ? 'text-gold' : 'text-transparent'}`} aria-hidden>•</span>
              <code className="whitespace-pre">{highlight(l.t).map(([t, c], i) => <span key={i} className={c}>{t}</span>)}{l.t === '' && ' '}</code>
            </div>
          )
        })}
      </pre>
    </figure>
  )
}
