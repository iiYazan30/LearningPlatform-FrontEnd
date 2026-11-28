import { useState } from 'react'
import { Database, Gauge, Monitor } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'
import { Button } from '../ui/Button'
import { ControlBar, Narration, useTicker } from './common'

type Key = 'T' | 'H'
const DB: Record<Key, string> = { T: '22.4 °C', H: '46 %' }
type Trace = { key: Key; hit: boolean; step: number } | null

/** Request temperature or humidity; watch a cache hit or a miss that falls through to the database. */
export function CacheSim({ lang }: { lang: Lang }) {
  const t = learnContent[lang].sim.cache
  const c = learnContent[lang].sim.controls
  const [cache, setCache] = useState<Partial<Record<Key, string>>>({})
  const [trace, setTrace] = useState<Trace>(null)
  const len = (tr: NonNullable<Trace>) => (tr.hit ? 2 : 4)
  const request = (key: Key) => setTrace({ key, hit: !!cache[key], step: 0 })
  useTicker(!!trace && trace.step < len(trace), 650, () => {
    if (!trace) return
    const step = trace.step + 1
    setTrace({ ...trace, step })
    if (!trace.hit && step === 3) setCache((x) => ({ ...x, [trace.key]: DB[trace.key] }))
  })
  const reset = () => { setCache({}); setTrace(null) }

  const done = trace && trace.step >= len(trace)
  const s = trace?.step ?? -1
  // Which links glow: app↔cache and cache↔database.
  const appCache = trace ? (trace.hit ? s >= 0 : s >= 0 && s <= 4) : false
  const cacheDb = trace && !trace.hit ? s >= 2 && s <= 3 : false
  const status = !trace ? t.idle : done ? (trace.hit ? t.hitMsg : t.missMsg) : t.steps[trace.hit ? Math.min(trace.step, 1) : Math.min(trace.step, 3)]

  const box = 'flex flex-col items-center gap-1 rounded-2xl border-2 bg-surface p-3 text-center'
  return (
    <div className="space-y-4">
      <div dir="ltr" className="grid grid-cols-[1fr_auto_1.3fr_auto_1fr] items-center gap-1 sm:gap-3">
        <div className={`${box} ${appCache ? 'border-gold' : 'border-line'}`}><Monitor size={22} className="text-gold-deep" aria-hidden /><span className="text-xs font-bold sm:text-sm" dir="auto">{t.app}</span></div>
        <div className={`h-1 w-5 rounded-full transition-colors sm:w-10 ${appCache ? 'bg-gold' : 'bg-line'}`} />
        <div className={`${box} ${trace && done && trace.hit ? 'border-gold bg-gold/10' : appCache ? 'border-gold' : 'border-dashed border-navy/30'}`}>
          <Gauge size={22} className="text-gold-deep" aria-hidden /><span className="text-xs font-bold sm:text-sm" dir="auto">{t.cache}</span>
          <div className="mt-1 grid w-full gap-1">
            {(['T', 'H'] as Key[]).map((k) => (
              <div key={k} className={`rounded-md border px-1 py-1 text-[0.7rem] ${cache[k] ? 'border-gold bg-navy text-white' : 'border-dashed border-navy/25 text-muted-strong'} ${trace?.key === k && trace.hit && done ? 'ring-2 ring-gold' : ''}`}>
                <span dir="auto">{k === 'T' ? t.temperature : t.humidity}: </span>{cache[k] ?? <span dir="auto">{t.empty}</span>}
              </div>
            ))}
          </div>
        </div>
        <div className={`h-1 w-5 rounded-full transition-colors sm:w-10 ${cacheDb ? 'bg-gold' : 'bg-line'}`} />
        <div className={`${box} ${cacheDb ? 'border-gold' : 'border-line'}`}><Database size={22} className="text-gold-deep" aria-hidden /><span className="text-xs font-bold sm:text-sm" dir="auto">{t.db}</span><span className="text-[0.7rem] text-muted-strong">{DB.T} · {DB.H}</span></div>
      </div>

      <div className="flex min-h-9 items-center gap-2">
        {done && <span className={`rounded-full px-3 py-1 text-sm font-bold ${trace?.hit ? 'bg-gold text-navy' : 'bg-navy text-white'}`}>{trace?.hit ? t.hit : t.miss}</span>}
      </div>
      <Narration>{status}</Narration>
      <p className="text-sm text-muted-strong">{t.note}</p>
      <ControlBar labels={c} onReset={reset} extra={<>
        <Button onClick={() => request('T')}>{t.reqT}</Button>
        <Button variant="secondary" onClick={() => request('H')}>{t.reqH}</Button>
      </>} />
    </div>
  )
}
