import { useState } from 'react'
import { Cpu, HardDrive, MemoryStick, Layers } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'
import { Button } from '../ui/Button'

const ICONS = [Cpu, Layers, MemoryStick, HardDrive]
const WIDTHS = ['46%', '64%', '82%', '100%']

export function MemoryHierarchy({ lang }: { lang: Lang }) {
  const t = learnContent[lang].sim.memory
  const [sel, setSel] = useState(2)
  const [compare, setCompare] = useState(false)
  const L = t.layers[sel]
  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <div dir="ltr" className="relative">
        <div className="flex gap-3">
          <div className="flex w-14 shrink-0 flex-col items-center justify-between py-1 text-xs font-medium text-muted-strong" aria-hidden>
            <span>{t.faster}</span><span className="h-full w-px bg-gradient-to-b from-gold to-navy/20" /><span className="text-center">{t.larger}</span>
          </div>
          <ul className="flex flex-1 flex-col items-center gap-2" aria-label={t.select}>
            {t.layers.map((l, i) => {
              const Ic = ICONS[i]; const on = sel === i
              return (
                <li key={l.name} style={{ width: WIDTHS[i] }} className="relative min-w-[11rem]">
                  <button onClick={() => setSel(i)} aria-pressed={on}
                    className={`flex w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-start text-sm font-bold transition-all ${on ? 'border-gold bg-navy text-white shadow-lift' : 'border-line bg-surface hover:border-gold'}`}>
                    <Ic size={18} className={on ? 'text-gold' : 'text-gold-deep'} aria-hidden />
                    <span className="min-w-0 flex-1" dir="auto">{l.name}
                      {(i === 1 || i === 2) && <span className={`mt-0.5 block w-fit rounded-full border px-2 py-px text-[0.65rem] font-medium ${i === 1 ? (on ? 'border-white/40 text-white/90' : 'border-navy/30 text-navy') : (on ? 'border-gold text-gold' : 'border-dashed border-gold bg-gold/10 text-gold-deep')} ${compare ? 'ring-2 ring-gold' : ''}`}>{i === 1 ? t.hw : t.app}</span>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl border border-line bg-canvas p-4" aria-live="polite">
          <p className="text-lg font-bold">{L.name}</p>
          <p className="mt-1 leading-relaxed text-muted-strong">{L.desc}</p>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {([[t.speed, L.speed], [t.size, L.size], [t.power, L.power], [t.managed, L.managed]] as const).map(([k, v]) => (
              <div key={k}><dt className="text-muted-strong">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
        </div>
        <Button variant="secondary" aria-pressed={compare} onClick={() => setCompare(!compare)}>{compare ? t.hide : t.compare}</Button>
        {compare && (
          <div className="slide-in grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-navy/25 p-3 text-sm"><p className="font-bold">{t.hw}</p><p className="mt-1 text-muted-strong">{t.hwNote}</p></div>
            <div className="rounded-xl border border-dashed border-gold bg-gold/10 p-3 text-sm"><p className="font-bold text-gold-deep">{t.app}</p><p className="mt-1 text-muted-strong">{t.appNote}</p></div>
          </div>
        )}
      </div>
    </div>
  )
}
