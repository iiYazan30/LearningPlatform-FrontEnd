import { useEffect, useMemo, useState } from 'react'
import { learnContent } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'
import { Button } from '../ui/Button'
import { ControlBar, Narration } from './common'

function simulate(rate: number, cap: number, interval: number, firstFails: boolean) {
  // Arrivals are spread evenly; a successful flush empties the buffer. Two intervals are modelled.
  const events: { t: number; kind: 'a' | 'f'; n: number }[] = []
  for (let j = 0; j < 2; j++) {
    for (let k = 1; k <= rate * interval; k++) events.push({ t: j * interval + (k - 0.5) / rate, kind: 'a', n: j })
    events.push({ t: (j + 1) * interval, kind: 'f', n: j })
  }
  events.sort((x, y) => x.t - y.t || (x.kind === 'a' ? -1 : 1))
  let level = 0
  const acc = [0, 0], rej = [0, 0]
  const pts: [number, number][] = [[0, 0]]
  for (const e of events) {
    if (e.kind === 'a') { if (level < cap) { level++; acc[e.n]++ } else rej[e.n]++; pts.push([e.t, level]) }
    else { pts.push([e.t, level]); if (!(e.n === 0 && firstFails)) level = 0; pts.push([e.t, level]) }
  }
  return { acc, rej, pts, arrivals: rate * interval }
}

export function PerformanceSim({ lang, initial, onChange }: { lang: Lang; initial?: { rate: number; cap: number; interval: number }; onChange?: (v: { rate: number; cap: number; interval: number }) => void }) {
  const t = learnContent[lang].sim.perf
  const c = learnContent[lang].sim.controls
  const [rate, setRate] = useState(initial?.rate ?? 2)
  const [cap, setCap] = useState(initial?.cap ?? 8)
  const [interval, setIntervalS] = useState(initial?.interval ?? 3)
  const [fail, setFail] = useState(false)
  const r = useMemo(() => simulate(rate, cap, interval, fail), [rate, cap, interval, fail])
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  useEffect(() => { onChange?.({ rate, cap, interval }) }, [rate, cap, interval]) // eslint-disable-line react-hooks/exhaustive-deps
  const peak = Math.max(0, ...r.pts.slice(0, r.pts.findIndex(([x]) => x > interval) < 0 ? undefined : r.pts.findIndex(([x]) => x > interval)).map(([, y]) => y))
  const util = Math.min(100, Math.round((peak / cap) * 100))
  const reset = () => { setRate(initial?.rate ?? 2); setCap(initial?.cap ?? 8); setIntervalS(initial?.interval ?? 3); setFail(false) }

  const Slider = ({ id, label, unit, min, max, value, set }: { id: string; label: string; unit: string; min: number; max: number; value: number; set: (n: number) => void }) => (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium"><span>{label}</span><span className="font-extrabold tabular-nums text-navy">{nf.format(value)} <span className="text-xs font-normal text-muted-strong">{unit}</span></span></label>
      <input id={id} type="range" min={min} max={max} value={value} onChange={(e) => set(+e.target.value)} className="mt-1 h-2 w-full cursor-pointer accent-[#1c2940]" />
    </div>
  )
  const total = interval * 2, maxY = Math.max(cap, 4) + 1
  const X = (x: number) => 30 + (x / total) * 360, Y = (y: number) => 130 - (y / maxY) * 110
  const rows = [0, 1].map((i) => ({ label: i ? t.interval2 : t.interval1, acc: r.acc[i], rej: r.rej[i] }))
  const lost = r.rej[0]

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
      <div className="space-y-4">
        <Slider id="rate" label={t.rate} unit={t.perSec} min={1} max={8} value={rate} set={setRate} />
        <Slider id="cap" label={t.cap} unit={t.readings} min={2} max={20} value={cap} set={setCap} />
        <Slider id="int" label={t.interval} unit={t.secs} min={1} max={6} value={interval} set={setIntervalS} />
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium"><input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} className="size-4 accent-[#1c2940]" />{t.failToggle}</label>
        <ControlBar labels={c} onReset={reset} extra={<>
          <Button variant="secondary" onClick={() => { setRate(2); setCap(8); setIntervalS(3) }}>{t.baseline}</Button>
          <Button variant="secondary" onClick={() => { setRate(4); setCap(8); setIntervalS(3) }}>{t.transfer}</Button>
        </>} />
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-canvas p-3"><p className="text-2xl font-extrabold tabular-nums">{nf.format(r.arrivals)}</p><p className="text-xs text-muted-strong">{t.arrivals} / {t.interval1}</p></div>
          <div className="rounded-xl bg-navy p-3 text-white"><p className="text-2xl font-extrabold tabular-nums">{nf.format(r.acc[0])}</p><p className="text-xs text-white/80">{t.accepted}</p></div>
          <div className={`rounded-xl p-3 ${lost ? 'bg-[#fbf1ef] text-[#a23b34]' : 'bg-canvas'}`}><p className="text-2xl font-extrabold tabular-nums">{nf.format(lost)}</p><p className="text-xs">{t.rejected}</p></div>
        </div>
        <div><div className="mb-1 flex justify-between text-xs font-medium text-muted-strong"><span>{t.utilization}</span><span className="tabular-nums">{nf.format(util)}%</span></div><div className="h-2 overflow-hidden rounded-full bg-line"><div className={`h-full rounded-full transition-all ${util >= 100 ? 'bg-[#a23b34]' : 'bg-gold'}`} style={{ width: `${util}%` }} /></div></div>
        <div dir="ltr">
          <p className="mb-1 text-xs font-medium text-muted-strong">{t.level}</p>
          <svg viewBox="0 0 410 150" className="w-full rounded-xl bg-canvas" role="img" aria-label={t.level}>
            <line x1={30} y1={Y(cap)} x2={400} y2={Y(cap)} className="stroke-[#a23b34]" strokeDasharray="5 4" strokeWidth={1.5} />
            <text x={34} y={Y(cap) - 4} className="fill-[#a23b34] text-[10px] font-bold">{nf.format(cap)}</text>
            <line x1={30} y1={130} x2={400} y2={130} className="stroke-navy/30" />
            {[1].map((j) => <line key={j} x1={X(interval * j)} y1={14} x2={X(interval * j)} y2={130} className="stroke-gold" strokeDasharray="3 3" />)}
            <polyline fill="none" className="stroke-navy" strokeWidth={2.5} strokeLinejoin="round" points={r.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')} />
            <text x={400} y={144} textAnchor="end" className="fill-muted-strong text-[10px]">{t.time} →</text>
          </svg>
        </div>
        <ul className="space-y-1 text-sm">
          {rows.map((x) => <li key={x.label} className="flex justify-between rounded-lg bg-canvas px-3 py-1.5"><span className="font-medium">{x.label}</span><span className="tabular-nums">{t.accepted} {nf.format(x.acc)} · <span className={x.rej ? 'font-bold text-[#a23b34]' : ''}>{t.rejected} {nf.format(x.rej)}</span></span></li>)}
        </ul>
        <Narration>{lost ? t.loss(lost) : t.fine}{fail ? ` ${t.failNote}` : ''}</Narration>
        <p className="text-xs leading-relaxed text-muted-strong">{t.model}</p>
      </div>
    </div>
  )
}
