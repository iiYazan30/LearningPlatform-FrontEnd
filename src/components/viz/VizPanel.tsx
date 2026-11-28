import { useState, type ReactNode } from 'react'
import { ChevronDown, Info } from 'lucide-react'

/** Reusable container for any interactive diagram: title, one-line caption, optional assumptions, and the live visualization. */
export function VizPanel({ title, caption, assumptions, assumptionsLabel, tag, children }: {
  title: string; caption?: string; assumptions?: string[]; assumptionsLabel?: string; tag?: string; children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft" aria-label={title}>
      <header className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div><h3 className="text-lg font-bold leading-tight">{title}</h3>{caption && <p className="mt-0.5 text-sm text-muted-strong">{caption}</p>}</div>
        {tag && <span className="rounded-full border border-gold bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold-deep">{tag}</span>}
      </header>
      {children}
      {assumptions && (
        <div className="mt-4 border-t border-line pt-3">
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex cursor-pointer items-center gap-1.5 text-sm font-medium text-navy"><Info size={15} className="text-gold-deep" aria-hidden />{assumptionsLabel}<ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden /></button>
          {open && <ul className="slide-in mt-2 space-y-1 text-sm leading-relaxed text-muted-strong">{assumptions.map((a) => <li key={a} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{a}</li>)}</ul>}
        </div>
      )}
    </section>
  )
}
