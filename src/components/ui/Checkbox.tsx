import type { ReactNode } from 'react'
import { Check } from 'lucide-react'

export function Checkbox({ checked, onChange, children, id, dark = false }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; id: string; dark?: boolean }) {
  return (
    <label htmlFor={id} className="group flex cursor-pointer items-start gap-3">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 ${dark ? 'border-white/50 bg-transparent' : 'border-navy/40 bg-surface'} text-navy transition-colors group-hover:border-gold peer-checked:border-gold peer-checked:bg-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100`}>
        <Check size={14} strokeWidth={3} aria-hidden />
      </span>
      <span className={`text-sm leading-relaxed ${dark ? 'text-ivory-text' : 'text-navy'}`}>{children}</span>
    </label>
  )
}
