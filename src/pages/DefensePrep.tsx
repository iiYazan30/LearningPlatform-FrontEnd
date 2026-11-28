import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Lightbulb, MessageSquareText, Shield, Target } from 'lucide-react'
import { HeroArt } from '../components/HeroArt'
import { Button } from '../components/ui/Button'
import { Checkbox } from '../components/ui/Checkbox'
import { QUESTIONS, ORDER, defenseContent } from '../lib/defenseContent'
import { appHref, go } from '../lib/router'
import { content as C } from '../lib/content'
import type { Lang } from '../lib/content'
import { emptyDefense, type DefenseState } from '../lib/protoState'

const roomHref = () => `${appHref('defend')}/room`
export const orderOf = (d: DefenseState) => ORDER[d.duration]

export function DefensePrep({ lang, state, setState, onSampleComplete }: { lang: Lang; state: DefenseState; setState: (s: DefenseState) => void; onSampleComplete: () => void }) {
  const P = defenseContent[lang].prep
  const R = defenseContent[lang].room
  const rtl = lang === 'ar'
  const Arrow = rtl ? ArrowLeft : ArrowRight
  const [more, setMore] = useState(false)
  const start = (index = 0, patch: Partial<DefenseState> = {}) => { setState({ ...emptyDefense, version: state.version, duration: state.duration, consent: state.consent, ...patch, started: true, index }); go(roomHref()) }
  const icons = [MessageSquareText, Target, Lightbulb]

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl bg-night text-ivory-text shadow-lift ring-1 ring-gold/30">
        <div className="grid xl:grid-cols-[minmax(0,27rem)_1fr]">
          <div className="relative z-10 flex flex-col justify-center gap-6 p-8 xl:p-10">
            <div>
              <p className="mb-3 flex items-center gap-3 text-sm font-medium text-gold"><span className="h-0.5 w-10 bg-gold" aria-hidden />{P.eyebrow}</p>
              <h1 className="text-balance text-4xl font-extrabold leading-tight xl:text-5xl">{P.title}</h1>
              <p className="mt-3 text-lg leading-relaxed text-ivory-text/85">{P.intro}</p>
              <ul className="mt-4 space-y-2">{P.points.map((t, i) => { const I = icons[i]; return <li key={t} className="flex items-center gap-3 text-[0.95rem]"><I size={16} className="shrink-0 text-gold" aria-hidden />{t}</li> })}</ul>
            </div>
            <div>
              <div className="flex flex-wrap gap-3">
                <Button variant="gold" size="lg" onClick={() => start()}>{P.start}<Arrow size={18} aria-hidden /></Button>
                <Button variant="outline-light" size="lg" onClick={() => start(0, { consent: true })}>{P.sampleNow}</Button>
              </div>
              <p className="mt-3 text-xs text-ivory-text/65">{P.scripted}</p>
            </div>
          </div>
          <div className="relative min-h-[22rem] self-end">
            <div aria-hidden className="pointer-events-none absolute inset-y-0 start-0 z-10 hidden w-24 bg-gradient-to-r from-night to-transparent xl:block" />
            <HeroArt text={C[lang].art} rtl={rtl} alt={P.artAlt} crop />
          </div>
        </div>

        <div className="grid gap-6 border-t border-white/10 bg-white/[0.03] px-8 py-6 xl:grid-cols-[auto_1fr_minmax(0,20rem)] xl:px-10">
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium text-ivory-text/70">{P.submission}</p>
              <div role="radiogroup" aria-label={P.submission} className="inline-flex rounded-full border border-white/20 p-1">
                {([1, 2] as const).map((n) => <button key={n} role="radio" aria-checked={state.version === n} onClick={() => setState({ ...state, version: n })} className={`h-9 cursor-pointer whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors ${state.version === n ? 'bg-gold text-navy' : 'text-ivory-text hover:bg-white/10'}`}>{P.versions[n - 1]}</button>)}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-ivory-text/70">{P.duration}</p>
              <div role="radiogroup" aria-label={P.duration} className="inline-flex rounded-full border border-white/20 p-1">
                {P.durations.map(([k, l]) => <button key={k} role="radio" aria-checked={state.duration === k} onClick={() => setState({ ...state, duration: k as 'short' | 'full' })} className={`h-9 cursor-pointer whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors ${state.duration === k ? 'bg-gold text-navy' : 'text-ivory-text hover:bg-white/10'}`}>{l}</button>)}
              </div>
            </div>
          </div>
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm text-ivory-text/70"><Shield size={14} aria-hidden />{P.context}</p>
            <p className="mb-3 text-sm text-ivory-text/70">{P.difficulty}: {P.difficultyValue}</p>
            <p className="mb-2 text-sm font-medium text-ivory-text/70">{P.topics}</p>
            <ul className="flex flex-wrap gap-2">{P.topicList.map((t) => <li key={t} className="rounded-full border border-white/20 px-3 py-1 text-sm">{t}</li>)}</ul>
          </div>
          <div className="self-start rounded-xl border border-white/15 bg-white/5 p-4">
            <Checkbox id="dconsent" dark checked={state.consent} onChange={(v) => setState({ ...state, consent: v })}>{P.consent}</Checkbox>
            <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="mt-2 inline-flex cursor-pointer items-center gap-1 ps-8 text-sm font-medium text-gold hover:underline">{P.more}<ChevronDown size={14} className={`transition-transform ${more ? 'rotate-180' : ''}`} aria-hidden /></button>
            {more && <p className="mt-2 ps-8 text-sm leading-relaxed text-ivory-text/80">{P.detail}</p>}
            <p className="mt-2 ps-8 text-xs text-ivory-text/65">{P.proto}</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-navy/30 bg-surface px-5 py-4" aria-label={P.controls}>
        <p className="text-sm font-bold">{P.controls}</p><p className="mb-3 text-xs text-muted-strong">{P.controlsNote}</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-strong">{P.jumpTo}</span>
          {orderOf(state).map((id, i) => { const q = QUESTIONS.find((x) => x.id === id)!; const t = defenseContent[lang].q[id]; return (
            <button key={id} onClick={() => start(i, { consent: true })} className="h-9 cursor-pointer rounded-full border border-line px-3 text-sm font-medium hover:border-gold">{id.replace('q', 'Q').replace('tA', 'A').replace('tB', 'B')} · <span className="text-muted-strong">{R.types[q.type]}</span><span className="sr-only"> {t.title}</span></button>
          ) })}
          <Button variant="secondary" onClick={() => { onSampleComplete(); go(`${appHref('defend')}/complete`) }}>{P.complete}</Button>
        </div>
      </section>
    </div>
  )
}

