import { useState } from 'react'
import { Database } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import { defenseContent } from '../../lib/defenseContent'
import { reviewContent, type Version } from '../../lib/reviewContent'
import type { Lang } from '../../lib/content'
import { Button } from '../ui/Button'
import { ControlBar, Narration, useTicker } from './common'
import { QueueView } from './QueueSim'

type S = { s: number; items: { id: number }[]; lost: number; rejected: number; failed: number; saved: number; msg: string; up: boolean; id: number }
const init: S = { s: 0, items: [], lost: 0, rejected: 0, failed: 0, saved: 0, msg: 'msgIdle', up: false, id: 1 }

/** Scenario B: the database is unavailable. Behaves differently for Version 1 (unbounded, poll before save) and Version 2 (bounded, commit before remove). */
export function OutageSim({ lang, version }: { lang: Lang; version: Version }) {
  const O = defenseContent[lang].room.transfer.outage
  const c = learnContent[lang].sim.controls
  const q = learnContent[lang].sim.queue
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  const [st, setSt] = useState<S>(init)
  const [playing, setPlaying] = useState(false)

  const tick = () => setSt((p) => {
    const s = p.s + 1
    let items = [...p.items], lost = p.lost, rejected = p.rejected, failed = p.failed, saved = p.saved, id = p.id
    let msg = 'msgGrow'
    for (let k = 0; k < 2; k++) {
      if (version === 2 && items.length >= 8) { rejected++; msg = 'msgReject' } else items.push({ id: id }); id++
    }
    if (s % 3 === 0) {
      if (p.up) { saved += items.length; items = []; msg = version === 1 ? 'msgRecover1' : 'msgRecover2' }
      else { failed++; msg = version === 1 ? 'msgFail1' : 'msgFail2'; if (version === 1 && items.length) { items = items.slice(1); lost++ } }
    }
    if (s >= 24) setPlaying(false)
    return { ...p, s, items, lost, rejected, failed, saved, id, msg }
  })
  useTicker(playing, 700, tick)
  const reset = () => { setSt(init); setPlaying(false) }

  return (
    <div className="space-y-4">
      <div dir="ltr"><QueueView items={st.items} capacity={version === 2 ? 8 : null} marker={8} front={q.front} back={q.back} markerLabel={reviewContent[lang].sim.growth.ref} /></div>
      <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-5">
        {([[O.second, nf.format(st.s)], [O.inQueue, nf.format(st.items.length)], [O.fail, nf.format(st.failed)], [version === 1 ? O.lost : O.rejected, nf.format(version === 1 ? st.lost : st.rejected)], [O.saved, nf.format(st.saved)]] as const).map(([k, v], i) => (
          <div key={k} className={`rounded-xl p-2 ${i === 3 && (version === 1 ? st.lost : st.rejected) > 0 ? 'bg-[#fbf1ef] text-[#a23b34]' : 'bg-canvas'}`}><p className="text-[0.7rem] text-muted-strong">{k}</p><p className="text-xl font-extrabold tabular-nums">{v}</p></div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-bold ${st.up ? 'border-navy bg-navy text-white' : 'border-[#a23b34]/50 bg-[#fbf1ef] text-[#8f2f29]'}`}><Database size={15} aria-hidden />{O.db}: {st.up ? O.up : O.down}</span>
        {!st.up && <Button variant="secondary" onClick={() => setSt({ ...st, up: true })}>{O.restore}</Button>}
      </div>
      <Narration>{O[st.msg as keyof typeof O] as string}</Narration>
      <ControlBar labels={c} playing={playing} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onStep={() => { setPlaying(false); tick() }} onReset={reset} />
    </div>
  )
}
