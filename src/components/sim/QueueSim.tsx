import { useState } from 'react'
import { ArrowDownToLine, Database, Eraser, Minus, Plus } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'
import { Button } from '../ui/Button'
import { ControlBar, Narration, readingOf, useTicker } from './common'

type Item = { id: number }
type Msg = 'idle' | 'added' | 'full' | 'dequeued' | 'none' | 'flushed' | 'flushNone'

/** Presentational FIFO track: fixed slots when bounded; grows into extra rows when capacity is null. */
export function QueueView({ items, capacity, front, back, marker, markerLabel }: { items: { id: number }[]; capacity: number | null; front: string; back: string; marker?: number; markerLabel?: string }) {
  const slots = capacity ?? marker ?? 8
  const full = capacity !== null && items.length >= capacity
  const cell = (it: { id: number } | undefined, i: number, over = false) => {
    const r = it ? readingOf(it.id) : null
    return (
      <div key={it ? `i${it.id}` : `s${i}`} className={`relative aspect-square rounded-lg border bg-surface ${over ? 'border-[#a23b34]/50' : 'border-dashed border-navy/20'}`}>
        <span className="absolute start-1 top-0.5 text-[0.6rem] text-muted">{i}</span>
        {it && r && (
          <div className={`pop absolute inset-0.5 flex flex-col items-center justify-center rounded-md text-[0.7rem] font-bold leading-tight ${i === 0 ? 'bg-gold text-navy ring-2 ring-navy' : over ? 'bg-[#a23b34] text-white' : 'bg-navy text-white'} ${r.kind === 'T' ? '' : 'opacity-90'}`}>
            <span>{r.kind}</span><span>{r.v}</span>
          </div>
        )}
      </div>
    )
  }
  const cols = { gridTemplateColumns: `repeat(${slots}, minmax(0, 1fr))` }
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-medium text-muted-strong"><span>← {front}</span><span>{back} ←</span></div>
      <div className={`rounded-2xl border-2 p-2 transition-colors ${full ? 'border-[#a23b34]/60 bg-[#fbf1ef]' : 'border-line bg-canvas'}`}>
        <div className="grid gap-1.5" style={cols}>{Array.from({ length: slots }, (_, i) => cell(items[i], i))}</div>
        {capacity === null && items.length > slots && (
          <>
            {markerLabel && <p className="my-2 border-t-2 border-dashed border-[#a23b34]/50 pt-1 text-[0.7rem] font-medium text-[#a23b34]">{markerLabel}</p>}
            <div className="grid gap-1.5" style={cols}>{items.slice(slots).map((it, k) => cell(it, slots + k, true))}</div>
          </>
        )}
      </div>
    </div>
  )
}

/** Eight-slot bounded FIFO buffer with enqueue, dequeue, flush and reset. */
export function QueueSim({ lang, capacity = 8 }: { lang: Lang; capacity?: number }) {
  const t = learnContent[lang].sim.queue
  const c = learnContent[lang].sim.controls
  const [items, setItems] = useState<Item[]>([{ id: 1 }, { id: 2 }, { id: 3 }])
  const [next, setNext] = useState(4)
  const [rejected, setRejected] = useState(0)
  const [saved, setSaved] = useState(0)
  const [msg, setMsg] = useState<Msg>('idle')
  const [playing, setPlaying] = useState(false)

  const enqueue = () => {
    if (items.length >= capacity) { setRejected((r) => r + 1); setMsg('full'); setNext((n) => n + 1); return }
    setItems([...items, { id: next }]); setNext(next + 1); setMsg('added')
  }
  const dequeue = () => { if (!items.length) return setMsg('none'); setItems(items.slice(1)); setMsg('dequeued') }
  const flush = () => { if (!items.length) return setMsg('flushNone'); setSaved(saved + items.length); setItems([]); setMsg('flushed') }
  const reset = () => { setItems([{ id: 1 }, { id: 2 }, { id: 3 }]); setNext(4); setRejected(0); setSaved(0); setMsg('idle'); setPlaying(false) }
  useTicker(playing, 800, enqueue)

  const full = items.length >= capacity
  return (
    <div className="space-y-4">
      <div dir="ltr" className="overflow-x-auto pb-1">
        <div className="flex min-w-[26rem] items-end gap-3">
          <div className="flex-1"><QueueView items={items} capacity={capacity} front={t.front} back={t.back} /></div>
          <ArrowDownToLine size={18} className="mb-6 -rotate-90 text-gold-deep" aria-hidden />
          <div className="mb-0 flex w-20 shrink-0 flex-col items-center gap-1 rounded-2xl border border-line bg-surface p-2 text-center">
            <Database size={22} className="text-gold-deep" aria-hidden /><span className="text-xs font-medium">{t.db}</span><span className="text-lg font-extrabold tabular-nums">{saved}</span><span className="text-[0.65rem] text-muted-strong">{t.saved}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        <span className="font-bold tabular-nums">{t.capacity(items.length, capacity)}</span>
        <span className="font-medium text-[#a23b34]">{t.rejected}: <span className="tabular-nums">{rejected}</span></span>
        <span className="text-xs text-muted-strong" dir="ltr">T = {t.sensorT} · H = {t.sensorH}</span>
      </div>

      <Narration>{t.msg[msg]}</Narration>
      <ControlBar labels={c} playing={playing} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onStep={enqueue} onReset={reset}
        extra={<>
          <Button variant="secondary" onClick={enqueue}><Plus size={16} aria-hidden />{t.enqueue}</Button>
          <Button variant="secondary" onClick={dequeue}><Minus size={16} aria-hidden />{t.dequeue}</Button>
          <Button variant="secondary" onClick={flush}><Eraser size={16} aria-hidden />{t.flush}</Button>
        </>} />
    </div>
  )
}
