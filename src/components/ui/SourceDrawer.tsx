import { useEffect, useRef } from 'react'
import { Quote, X } from 'lucide-react'
import type { Evidence } from '../../lib/sampleAnalysis'

/** Side drawer showing the original excerpt behind an analysis point, with the other sources one tap away. */
export function SourceDrawer({ evidence, selected, onSelect, onClose, title, from, others, close }: {
  evidence: Evidence[]; selected: string; onSelect: (id: string) => void; onClose: () => void; title: string; from: string; others: string; close: string
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [onClose])
  const cur = evidence.find((e) => e.id === selected) ?? evidence[0]
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label={close} onClick={onClose} className="absolute inset-0 cursor-default bg-navy/30" />
      <div className="absolute inset-y-0 end-0 flex w-[min(26rem,94vw)] flex-col border-s border-line bg-surface shadow-lift">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold"><Quote size={18} className="text-gold-deep" aria-hidden />{title}</h2>
          <button ref={closeRef} onClick={onClose} aria-label={close} className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-navy/5"><X size={18} aria-hidden /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <p className="text-sm font-medium text-gold-deep">{from} · {cur.id} · {cur.page}</p>
          <blockquote className="mt-3 border-s-4 border-gold bg-canvas px-4 py-4 text-lg leading-relaxed">“{cur.quote}”</blockquote>
          <p className="mb-2 mt-8 text-sm font-bold text-muted-strong">{others}</p>
          <ul className="space-y-1">
            {evidence.filter((e) => e.id !== cur.id).map((e) => (
              <li key={e.id}>
                <button onClick={() => onSelect(e.id)} className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-3 py-2 text-start text-sm leading-relaxed transition-colors hover:bg-canvas">
                  <span className="shrink-0 font-bold tabular-nums text-gold-deep">{e.id}</span><span className="line-clamp-2 text-muted-strong">{e.quote}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
