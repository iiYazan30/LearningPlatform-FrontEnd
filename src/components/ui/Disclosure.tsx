import type { ReactNode } from 'react'
import { ChevronDown, type LucideIcon } from 'lucide-react'

/** Collapsible section card used across stage screens. */
export function Disclosure({ id, icon: Icon, title, hint, count, open, onToggle, children, accent = false }: {
  id: string; icon: LucideIcon; title: string; hint?: string; count?: number; open: boolean; onToggle: () => void; children: ReactNode; accent?: boolean
}) {
  return (
    <section id={id} className={`scroll-mt-20 overflow-hidden rounded-2xl border bg-surface shadow-soft transition-colors ${accent ? 'border-gold/60' : 'border-line'}`}>
      <h2>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={`${id}-body`}
          className="flex w-full cursor-pointer items-center gap-3 px-5 py-4 text-start transition-colors hover:bg-canvas">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-gold/70 bg-gold/10 text-gold-deep"><Icon size={19} aria-hidden /></span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2 text-lg font-bold">{title}
              {count !== undefined && <span className="rounded-full bg-canvas px-2 py-px text-sm font-medium tabular-nums text-muted-strong ring-1 ring-line">{new Intl.NumberFormat(document.documentElement.lang === 'ar' ? 'ar-EG' : 'en').format(count)}</span>}
            </span>
            {hint && <span className="block text-sm font-normal text-muted-strong">{hint}</span>}
          </span>
          <ChevronDown size={20} className={`shrink-0 text-navy transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h2>
      {open && <div id={`${id}-body`} className="border-t border-line px-5 py-5">{children}</div>}
    </section>
  )
}
