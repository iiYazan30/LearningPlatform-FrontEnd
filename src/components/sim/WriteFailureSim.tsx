import { useState } from 'react'
import { Database, Trash2 } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import { reviewContent } from '../../lib/reviewContent'
import type { Lang } from '../../lib/content'
import { ControlBar, Narration, readingOf, useTicker } from './common'

type S = { q: number[]; db: number[]; lost: number[]; flight?: number }
const V1: S[] = [
  { q: [1, 2, 3], db: [], lost: [] }, { q: [2, 3], db: [], lost: [], flight: 1 }, { q: [2, 3], db: [], lost: [1] },
  { q: [3], db: [2], lost: [1] }, { q: [], db: [2, 3], lost: [1] },
]
const V2: S[] = [
  { q: [1, 2, 3], db: [], lost: [] }, { q: [1, 2, 3], db: [], lost: [], flight: 0 }, { q: [1, 2, 3], db: [], lost: [] },
  { q: [1, 2, 3], db: [], lost: [] }, { q: [], db: [1, 2, 3], lost: [] },
]

function Chip({ id, tone }: { id: number; tone?: 'lost' }) {
  const r = readingOf(id)
  return <span className={`pop grid size-9 place-items-center rounded-md text-[0.65rem] font-bold leading-tight ${tone === 'lost' ? 'bg-[#a23b34] text-white' : 'bg-navy text-white'}`}><span className="text-center">{id}<br />{r.kind}</span></span>
}

function Panel({ title, state, step, text, lang, v }: { title: string; state: S; step: number; text: string; lang: Lang; v: 1 | 2 }) {
  const t = reviewContent[lang].sim.failure
  const failing = (v === 1 && step === 2) || (v === 2 && (step === 2 || step === 3))
  return (
    <div className={`rounded-2xl border-2 p-3 ${v === 1 ? 'border-[#a23b34]/30' : 'border-line'} bg-surface`}>
      <p className="mb-2 text-sm font-bold">{title}</p>
      <div dir="ltr" className="space-y-2">
        <div><p className="mb-1 text-[0.7rem] font-medium text-muted-strong">{t.queue}</p>
          <div className="flex min-h-10 flex-wrap gap-1 rounded-lg bg-canvas p-1">{state.q.map((id) => <Chip key={id} id={id} />)}</div></div>
        <div className="flex items-center gap-2 text-xs">
          <div className={`flex min-h-6 flex-1 items-center rounded-md px-2 ${state.flight || state.flight === 0 ? 'bg-gold/20' : ''}`}>
            {(state.flight || state.flight === 0) && <span className="font-medium text-gold-deep">{v === 1 ? `poll → ${state.flight}` : 'copy [1,2,3]'}</span>}
          </div>
          {failing && <span className="rounded-full bg-[#fbf1ef] px-2 py-0.5 font-bold text-[#a23b34]">✕ {t.writeFailed}</span>}
        </div>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <div><p className="mb-1 flex items-center gap-1 text-[0.7rem] font-medium text-muted-strong"><Database size={12} aria-hidden />{t.db}</p>
            <div className="flex min-h-10 flex-wrap gap-1 rounded-lg bg-canvas p-1">{state.db.map((id) => <Chip key={id} id={id} />)}</div></div>
          <div><p className="mb-1 flex items-center gap-1 text-[0.7rem] font-medium text-[#a23b34]"><Trash2 size={12} aria-hidden />{t.lost}</p>
            <div className="flex min-h-10 min-w-12 flex-wrap gap-1 rounded-lg border border-dashed border-[#a23b34]/40 p-1">{state.lost.map((id) => <Chip key={id} id={id} tone="lost" />)}</div></div>
        </div>
      </div>
      <p className="mt-3 min-h-12 text-sm leading-relaxed" aria-live="polite">{text}</p>
    </div>
  )
}

export function WriteFailureSim({ lang }: { lang: Lang }) {
  const t = reviewContent[lang].sim.failure
  const c = learnContent[lang].sim.controls
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const next = () => setStep((s) => { if (s >= 4) { setPlaying(false); return 4 } return s + 1 })
  useTicker(playing, 1700, next)
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-gold-deep">{t.stepOf(step + 1, 5)}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <Panel title={t.v1} state={V1[step]} step={step} text={t.steps1[step]} lang={lang} v={1} />
        <Panel title={t.v2} state={V2[step]} step={step} text={t.steps2[step]} lang={lang} v={2} />
      </div>
      <Narration>{reviewContent[lang].sim.note}</Narration>
      <ControlBar labels={c} playing={playing} onPlay={() => { if (step >= 4) setStep(0); setPlaying(true) }} onPause={() => setPlaying(false)} onStep={() => { setPlaying(false); setStep((s) => (s >= 4 ? 0 : s + 1)) }} onReset={() => { setPlaying(false); setStep(0) }} />
    </div>
  )
}
