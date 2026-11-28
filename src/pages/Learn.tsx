import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Check, MessageCircleQuestion, Play } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { Simulation } from '../components/sim'
import { Button, ButtonLink } from '../components/ui/Button'
import { CONCEPT_IDS, learnContent } from '../lib/learnContent'
import { appHref } from '../lib/router'
import type { Lang } from '../lib/content'
import type { LearnState } from '../lib/protoState'
import type { StageStatus } from '../components/ui/StepProgress'

export function Learn({ lang, statuses, stepLabel, stageName, state, setState }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; state: LearnState; setState: (s: LearnState) => void
}) {
  const L = learnContent[lang]
  const u = L.ui
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const Bwd = rtl ? ArrowRight : ArrowLeft
  const i = state.concept
  const id = CONCEPT_IDS[i]
  const c = L.concepts[id]
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const last = i === CONCEPT_IDS.length - 1
  const picked = state.checks[i]

  useEffect(() => {
    if (!state.visited[i]) setState({ ...state, visited: state.visited.map((v, k) => (k === i ? true : v)) })
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps
  const go = (n: number) => { setState({ ...state, concept: n }); window.scrollTo({ top: 0 }) }
  const choose = (k: number) => setState({ ...state, checks: state.checks.map((v, j) => (j === i ? k : v)) })

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={u.learnTitle} intro={u.learnIntro}>
      <div className="grid items-start gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label={u.navigator} className="lg:sticky lg:top-20">
          <ol className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
            {CONCEPT_IDS.map((cid, k) => {
              const on = k === i
              const checked = state.checks[k] !== null && state.checks[k] === L.concepts[cid].check.correct
              return (
                <li key={cid} className="shrink-0">
                  <button type="button" onClick={() => go(k)} aria-current={on ? 'step' : undefined}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors ${on ? 'bg-navy text-white shadow-soft' : 'hover:bg-navy/5'}`}>
                    <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold tabular-nums ${checked ? 'bg-gold text-navy' : on ? 'bg-white/15 text-gold' : state.visited[k] ? 'border-2 border-gold text-gold-deep' : 'border-2 border-line text-muted-strong'}`}>
                      {checked ? <Check size={14} strokeWidth={3} aria-hidden /> : nf.format(k + 1)}
                    </span>
                    <span className="whitespace-nowrap text-sm font-medium lg:whitespace-normal lg:leading-snug">{L.concepts[cid].name}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        <section className="space-y-6" aria-labelledby="lesson-h">
          <div>
            <p className="text-sm font-medium text-gold-deep">{u.conceptOf(i + 1, CONCEPT_IDS.length)} · {c.tagline}</p>
            <h2 id="lesson-h" className="mt-1 text-2xl font-extrabold md:text-3xl">{c.name}</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-strong">{c.explain}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-4 shadow-soft sm:p-6">
            <p className="mb-4 flex items-center gap-2 text-sm font-bold text-gold-deep"><Play size={14} aria-hidden />{u.tryIt}</p>
            <Simulation key={id} id={id} lang={lang} />
          </div>

          <div className="rounded-2xl bg-canvas p-5">
            <p className="font-bold">{u.check}</p>
            <p className="mt-1 leading-relaxed">{c.check.q}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label={c.check.q}>
              {c.check.options.map((o, k) => {
                const sel = picked === k; const ok = k === c.check.correct
                return (
                  <button key={o} role="radio" aria-checked={sel} onClick={() => choose(k)}
                    className={`cursor-pointer rounded-xl border-2 px-4 py-3 text-start text-sm font-medium transition-colors ${sel ? (ok ? 'border-gold bg-gold/15' : 'border-[#a23b34]/60 bg-[#fbf1ef]') : 'border-line bg-surface hover:border-gold'}`}>{o}</button>
                )
              })}
            </div>
            {picked !== null && (
              <p role="status" className="slide-in mt-3 text-sm leading-relaxed"><span className="font-bold">{picked === c.check.correct ? u.right : u.wrong}</span> {c.check.why}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="ghost" size="lg" disabled={i === 0} onClick={() => go(i - 1)} className="disabled:opacity-40"><Bwd size={18} aria-hidden />{u.prev}</Button>
            <div className="flex flex-wrap items-center gap-2">
              <ButtonLink href={`${appHref('learn')}/coach`} variant="secondary" size="lg"><MessageCircleQuestion size={18} aria-hidden />{u.askCoach}</ButtonLink>
              {last ? <ButtonLink href={`${appHref('learn')}/quiz`} size="lg">{u.toQuiz}<Fwd size={18} aria-hidden /></ButtonLink>
                : <Button size="lg" onClick={() => go(i + 1)}>{u.next}<Fwd size={18} aria-hidden /></Button>}
            </div>
          </div>
        </section>
      </div>
    </StagePage>
  )
}
