import { ArrowLeft, ArrowRight, Check, Database, MessageCircleQuestion, RotateCcw, X, Zap } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { Button, ButtonLink } from '../components/ui/Button'
import { learnContent } from '../lib/learnContent'
import { appHref } from '../lib/router'
import type { Lang } from '../lib/content'
import type { QuizState } from '../lib/protoState'
import type { StageStatus } from '../components/ui/StepProgress'

function Diagram({ kind, lang }: { kind: string; lang: Lang }) {
  const s = learnContent[lang].sim
  const box = 'rounded-lg border-2 px-3 py-2 text-center text-sm font-bold'
  return (
    <div dir="ltr" className="flex min-h-24 items-center justify-center rounded-xl bg-canvas p-4" aria-hidden>
      {kind === 'queue' && (
        <div>
          <div className="flex justify-between text-xs font-medium text-muted-strong"><span>{s.queue.front}</span><span>{s.queue.back}</span></div>
          <div className="mt-1 flex gap-2">{['A', 'B', 'C'].map((l, i) => <div key={l} className={`${box} w-16 ${i === 0 ? 'border-gold bg-gold/20' : 'border-navy/30 bg-surface'}`}>{l}</div>)}</div>
        </div>
      )}
      {kind === 'power' && (
        <div className="flex items-center gap-4">
          <div className={`${box} border-navy/40 bg-surface`}><p className="text-xs" dir="auto">{s.memory.layers[2].name}</p><p className="text-lg">▮▮▮</p></div>
          <Zap size={26} className="text-[#a23b34]" />
          <div className={`${box} border-navy/20 bg-surface`}><Database size={18} className="mx-auto text-gold-deep" /><p className="text-xs" dir="auto">{s.queue.db}</p></div>
        </div>
      )}
      {kind === 'cache' && (
        <div className="flex items-center gap-3">
          <div className={`${box} border-navy/30 bg-surface text-xs`} dir="auto">{s.cache.app}</div><ArrowRight size={18} className="text-gold-deep" />
          <div className={`${box} border-gold bg-gold/15 text-xs`}><span dir="auto">{s.cache.cache}</span><p className="mt-1 rounded bg-navy px-2 py-0.5 text-white">22.4 °C</p></div>
        </div>
      )}
      {kind === 'impl' && (
        <div className="space-y-2">
          <div className="flex">{[1, 2, 3, 4].map((n) => <span key={n} className="w-9 border border-navy/30 bg-navy py-1 text-center text-xs text-white">{n}</span>)}</div>
          <div className="flex items-center gap-1">{[1, 2, 3].map((n) => <span key={n} className="flex items-center gap-1"><span className="rounded border-2 border-gold bg-surface px-2 py-0.5 text-xs">{n}</span>{n < 3 && <ArrowRight size={12} className="text-gold-deep" />}</span>)}</div>
        </div>
      )}
    </div>
  )
}

export function Quiz({ lang, statuses, stepLabel, stageName, state, setState }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; state: QuizState; setState: (s: QuizState) => void
}) {
  const q = learnContent[lang].quiz
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const i = state.index
  const cur = q.questions[i]
  const ans = state.answers[i]
  const checked = state.checked[i]
  const score = q.questions.filter((x, k) => state.answers[k] === x.correct).length
  const set = (p: Partial<QuizState>) => setState({ ...state, ...p })

  const optional = <span className="ms-2 rounded-full border border-gold bg-gold/10 px-2.5 py-0.5 align-middle text-xs font-medium text-gold-deep">{learnContent[lang].ui.optional}</span>

  if (state.done) {
    return (
      <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={q.summary}>
        <div className="max-w-2xl space-y-5">
          <p className="text-4xl font-extrabold">{q.score(score, q.questions.length)}</p>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {q.questions.map((x, k) => {
              const ok = state.answers[k] === x.correct
              return (
                <li key={x.q} className="flex items-start gap-3 p-4">
                  <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${ok ? 'bg-gold text-navy' : 'bg-[#fbf1ef] text-[#a23b34]'}`}>{ok ? <Check size={14} strokeWidth={3} aria-hidden /> : <X size={14} aria-hidden />}</span>
                  <div className="text-sm leading-relaxed"><p className="font-bold">{x.q}</p><p className="text-muted-strong">{x.options[x.correct]}</p></div>
                </li>
              )
            })}
          </ul>
          <p className="rounded-xl border-s-4 border-gold bg-canvas px-4 py-3 text-sm leading-relaxed">{q.note}</p>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={appHref('plan')} size="lg">{q.toPlan}<Fwd size={18} aria-hidden /></ButtonLink>
            <ButtonLink href={`${appHref('learn')}/coach`} variant="secondary" size="lg"><MessageCircleQuestion size={18} aria-hidden />{q.toCoach}</ButtonLink>
            <Button variant="ghost" size="lg" onClick={() => setState({ index: 0, answers: [null, null, null, null], checked: [false, false, false, false], done: false })}><RotateCcw size={16} aria-hidden />{q.retry}</Button>
          </div>
        </div>
      </StagePage>
    )
  }

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={<>{q.title}{optional}</>} intro={q.intro}>
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="font-medium text-gold-deep">{q.progress(i + 1, q.questions.length)}</span>
          <ButtonLink href={appHref('plan')} variant="ghost">{q.skip}</ButtonLink>
        </div>
        <div className="mb-5 flex gap-1.5" aria-hidden>{q.questions.map((_, k) => <span key={k} className={`h-1.5 flex-1 rounded-full ${k < i || (k === i && checked) ? 'bg-gold' : k === i ? 'bg-navy' : 'bg-line'}`} />)}</div>
        <div className="space-y-4 rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-6">
          <Diagram kind={cur.diagram} lang={lang} />
          <h2 className="text-xl font-bold leading-snug">{cur.q}</h2>
          <div className="grid gap-2" role="radiogroup" aria-label={cur.q}>
            {cur.options.map((o, k) => {
              const sel = ans === k; const ok = k === cur.correct
              const style = checked ? (ok ? 'border-gold bg-gold/15' : sel ? 'border-[#a23b34]/60 bg-[#fbf1ef]' : 'border-line opacity-70') : sel ? 'border-navy bg-canvas' : 'border-line hover:border-gold'
              return (
                <button key={o} role="radio" aria-checked={sel} disabled={checked} onClick={() => { const a = [...state.answers]; a[i] = k; set({ answers: a }) }}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 text-start font-medium transition-colors ${style}`}>
                  <span className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${sel ? 'border-navy bg-navy' : 'border-navy/30'}`}>{sel && <span className="size-1.5 rounded-full bg-gold" />}</span>{o}
                </button>
              )
            })}
          </div>
          {checked && (
            <p role="status" className="slide-in rounded-xl bg-canvas px-4 py-3 text-sm leading-relaxed"><span className="font-bold">{ans === cur.correct ? q.correct : q.incorrect}.</span> {cur.why}</p>
          )}
          <div className="flex justify-end">
            {!checked ? (
              <Button size="lg" disabled={ans === null} className="disabled:opacity-40" onClick={() => { const c = [...state.checked]; c[i] = true; set({ checked: c }) }}>{q.check}</Button>
            ) : i < q.questions.length - 1 ? (
              <Button size="lg" onClick={() => set({ index: i + 1 })}>{q.next}<Fwd size={18} aria-hidden /></Button>
            ) : (
              <Button size="lg" onClick={() => set({ done: true })}>{q.finish}<Fwd size={18} aria-hidden /></Button>
            )}
          </div>
        </div>
      </div>
    </StagePage>
  )
}
