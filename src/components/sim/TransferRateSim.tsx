import { useMemo, useState } from 'react'
import { Database } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import { defenseContent } from '../../lib/defenseContent'
import type { Lang } from '../../lib/content'
import { ControlBar, Narration, readingOf, useTicker } from './common'
import { QueueView } from './QueueSim'

const RATE = 4, CAP = 8, INTERVAL = 3, TICKS = 8 // half-second ticks

/** Scenario A: 4 readings per second, capacity 8, flush every 3 s. A pure function of the tick, so Step and Reset are deterministic. */
export function TransferRateSim({ lang }: { lang: Lang }) {
  const T = defenseContent[lang].room.transfer
  const c = learnContent[lang].sim.controls
  const q = learnContent[lang].sim.queue
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  const [tick, setTick] = useState(0)
  const [playing, setPlaying] = useState(false)
  const s = useMemo(() => {
    let items: { id: number }[] = [], rejected: { id: number }[] = [], saved = 0, id = 1, arrived = 0, flushed = false
    for (let k = 1; k <= tick; k++) {
      for (let j = 0; j < RATE / 2; j++) { arrived++; if (items.length < CAP) items.push({ id }); else rejected.push({ id }); id++ }
      if (k * 0.5 === INTERVAL) { saved += items.length; items = []; flushed = true }
    }
    return { items, rejected, saved, arrived, flushed }
  }, [tick])
  const advance = () => setTick((k) => { if (k >= TICKS) { setPlaying(false); return k } return k + 1 })
  useTicker(playing, 650, advance)
  const used = s.items.length
  const msg = tick === 0 ? T.arrivals(0) : s.flushed && tick * 0.5 === INTERVAL ? T.flushOk : s.rejected.length && tick * 0.5 < INTERVAL ? learnContent[lang].sim.queue.msg.full : T.arrivals(s.arrived)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3" dir="ltr">
        <div className="min-w-0 flex-1"><QueueView items={s.items} capacity={CAP} front={q.front} back={q.back} /></div>
        <div className="flex w-24 shrink-0 flex-col items-center gap-0.5 rounded-2xl border border-line bg-surface p-2 text-center"><Database size={20} className="text-gold-deep" aria-hidden /><span className="text-[0.7rem] font-medium">{q.db}</span><span className="text-xl font-extrabold tabular-nums">{s.saved}</span><span className="text-[0.62rem] text-muted-strong">{T.dbSaved}</span></div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-canvas p-2.5"><p className="text-xs text-muted-strong">{T.capacityLeft}</p><p className="text-xl font-extrabold tabular-nums">{nf.format(CAP - used)}</p></div>
        <div className="rounded-xl bg-canvas p-2.5"><p className="text-xs text-muted-strong">{T.utilization}</p><div className="mx-auto mt-2 h-2 w-4/5 overflow-hidden rounded-full bg-line"><div className={`h-full transition-all ${used >= CAP ? 'bg-[#a23b34]' : 'bg-gold'}`} style={{ width: `${(used / CAP) * 100}%` }} /></div></div>
        <div className={`rounded-xl p-2.5 ${s.rejected.length ? 'bg-[#fbf1ef] text-[#a23b34]' : 'bg-canvas'}`}><p className="text-xs">{T.rejectedBin}</p><div dir="ltr" className="mt-1 flex min-h-6 flex-wrap justify-center gap-0.5">{s.rejected.length === 0 ? <span className="text-xl font-extrabold">0</span> : s.rejected.map((r) => <span key={r.id} className="pop grid size-6 place-items-center rounded bg-[#a23b34] text-[0.55rem] font-bold text-white">{readingOf(r.id).kind}</span>)}</div></div>
      </div>
      <p className="text-sm font-medium text-gold-deep" dir="auto">{nf.format(tick * 0.5)} s</p>
      <Narration>{msg}</Narration>
      <ControlBar labels={c} playing={playing} onPlay={() => { if (tick >= TICKS) setTick(0); setPlaying(true) }} onPause={() => setPlaying(false)} onStep={() => { setPlaying(false); advance() }} onReset={() => { setPlaying(false); setTick(0) }} />
    </div>
  )
}
