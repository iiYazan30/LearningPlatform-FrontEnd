import { useState } from 'react'
import { learnContent } from '../../lib/learnContent'
import { reviewContent } from '../../lib/reviewContent'
import type { Lang } from '../../lib/content'
import { ControlBar, Narration, useTicker } from './common'
import { QueueView } from './QueueSim'

/** Version 1: an unbounded queue. Two readings arrive each second; a flush runs every third second. */
export function BufferGrowthSim({ lang }: { lang: Lang }) {
  const t = reviewContent[lang].sim.growth
  const c = learnContent[lang].sim.controls
  const q = learnContent[lang].sim.queue
  const [sec, setSec] = useState(0)
  const [ids, setIds] = useState<{ id: number }[]>([])
  const [saved, setSaved] = useState(0)
  const [lost, setLost] = useState(0)
  const [down, setDown] = useState(false)
  const [msg, setMsg] = useState<keyof typeof t.msg>('idle')
  const [playing, setPlaying] = useState(false)
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')

  const tick = () => {
    const s = sec + 1
    let list = [...ids, { id: sec * 2 + 1 }, { id: sec * 2 + 2 }]
    let m: keyof typeof t.msg = 'grow'
    if (s % 3 === 0) {
      if (down) { m = 'fail'; list = list.slice(1); setLost((l) => l + 1) }
      else { setSaved(saved + list.length); list = []; m = 'flush' }
    }
    if (list.length > 8 && m !== 'flush') m = m === 'fail' ? 'fail' : 'over'
    setSec(s); setIds(list); setMsg(m)
    if (s >= 30) setPlaying(false)
  }
  useTicker(playing, 700, tick)
  const reset = () => { setSec(0); setIds([]); setSaved(0); setLost(0); setMsg('idle'); setPlaying(false) }

  return (
    <div className="space-y-4">
      <div dir="ltr"><QueueView items={ids} capacity={null} marker={8} front={q.front} back={q.back} markerLabel={t.ref} /></div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        <span className="font-bold tabular-nums">{t.second}: {nf.format(sec)}</span>
        <span className={`font-bold tabular-nums ${ids.length > 8 ? 'text-[#a23b34]' : ''}`}>{t.inRam(ids.length)}</span>
        {lost > 0 && <span className="font-medium text-[#a23b34]">{t.lost}: <span className="tabular-nums">{nf.format(lost)}</span></span>}
        <span className="text-muted-strong">{t.persisted}: <span className="tabular-nums">{nf.format(saved)}</span></span>
      </div>
      <Narration>{t.msg[msg]}</Narration>
      <ControlBar labels={c} playing={playing} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onStep={tick} onReset={reset}
        extra={<label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium"><input type="checkbox" checked={down} onChange={(e) => setDown(e.target.checked)} className="size-4 accent-[#1c2940]" />{t.db}</label>} />
    </div>
  )
}
