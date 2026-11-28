import { useState } from 'react'
import { Database } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import { reviewContent } from '../../lib/reviewContent'
import type { Lang } from '../../lib/content'
import { Button } from '../ui/Button'
import { ControlBar, Narration, useTicker } from './common'

/** Compares call counts for individual vs batched writes. Counts only; no timings are invented. */
export function BatchingSim({ lang }: { lang: Lang }) {
  const t = reviewContent[lang].sim.batch
  const c = learnContent[lang].sim.controls
  const [n, setN] = useState(6)
  const [sent, setSent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  const advance = () => setSent((s) => { if (s >= n) { setPlaying(false); return s } return s + 1 })
  useTicker(playing, 450, advance)
  const reset = () => { setSent(0); setPlaying(false) }
  const dots = Array.from({ length: n }, (_, i) => i)

  const Row = ({ label, calls, batch }: { label: string; calls: number; batch?: boolean }) => (
    <div className="rounded-2xl border border-line bg-surface p-3">
      <div className="flex items-baseline justify-between"><p className="text-sm font-bold">{label}</p>
        <p className="text-sm"><span className="text-2xl font-extrabold tabular-nums">{nf.format(calls)}</span> <span className="text-xs text-muted-strong">{t.calls}</span></p></div>
      <div dir="ltr" className="mt-2 flex items-center gap-2">
        <div className={`flex flex-1 flex-wrap gap-1 rounded-lg bg-canvas p-1.5 ${batch && sent >= n ? 'ring-2 ring-gold' : ''}`}>
          {dots.map((i) => <span key={i} className={`size-5 rounded-full text-center text-[0.55rem] font-bold leading-5 transition-colors ${sent > i ? 'bg-gold text-navy' : 'bg-navy text-white'}`}>{i + 1}</span>)}
        </div>
        <Database size={20} className="shrink-0 text-gold-deep" aria-hidden />
      </div>
      <p className="mt-2 text-xs text-muted-strong">{nf.format(calls * 20)} {t.perMin}</p>
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <label htmlFor="bn" className="flex items-baseline justify-between text-sm font-medium"><span>{t.readings}</span><span className="font-extrabold tabular-nums">{nf.format(n)}</span></label>
          <input id="bn" type="range" min={2} max={16} value={n} onChange={(e) => { setN(+e.target.value); setSent(0) }} className="mt-1 h-2 w-full cursor-pointer accent-[#1c2940]" />
        </div>
        <div className="flex gap-2"><Button variant="secondary" onClick={() => { setN(6); setSent(0) }}>{t.baseline}</Button><Button variant="secondary" onClick={() => { setN(12); setSent(0) }}>{t.transfer}</Button></div>
      </div>
      <div className="grid gap-3 md:grid-cols-2"><Row label={t.individual} calls={n} /><Row label={t.batch} calls={1} batch /></div>
      <Narration>{t.sent(Math.min(sent, n), n)} · {t.assume}</Narration>
      <ControlBar labels={c} playing={playing} onPlay={() => { if (sent >= n) setSent(0); setPlaying(true) }} onPause={() => setPlaying(false)} onStep={() => { setPlaying(false); setSent((s) => (s >= n ? 0 : s + 1)) }} onReset={reset} />
    </div>
  )
}
