import { Quote } from 'lucide-react'
import type { Evidence } from '../../lib/sampleAnalysis'

/** Compact source tag that expands to the original excerpt inline. */
export function EvidenceChip({ ev, open, onToggle, label, hideLabel }: { ev: Evidence; open: boolean; onToggle: () => void; label: string; hideLabel: string }) {
  return (
    <button type="button" onClick={onToggle} aria-expanded={open} title={open ? hideLabel : label}
      className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-xs font-medium transition-colors ${open ? 'border-gold bg-gold text-navy' : 'border-gold/60 bg-gold/10 text-gold-deep hover:border-gold'}`}>
      <Quote size={12} aria-hidden />{ev.id} · {ev.page}
    </button>
  )
}

export function Excerpt({ ev }: { ev: Evidence }) {
  return (
    <blockquote className="mt-2 rounded-lg border-s-4 border-gold bg-canvas px-4 py-3 text-sm leading-relaxed text-navy">
      “{ev.quote}”<footer className="mt-1 text-xs text-muted-strong">{ev.id} · {ev.page}</footer>
    </blockquote>
  )
}
