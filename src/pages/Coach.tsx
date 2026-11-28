import { useEffect, useRef, useState } from 'react'
import { Lightbulb, Send, ShieldCheck, Sparkles, Target } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { Simulation } from '../components/sim'
import { ExaminerAvatar } from '../components/ExaminerAvatar'
import { Button, ButtonLink } from '../components/ui/Button'
import { CONCEPT_IDS, learnContent } from '../lib/learnContent'
import { appHref } from '../lib/router'
import type { Lang } from '../lib/content'
import type { CoachMsg, CoachState, LearnState } from '../lib/protoState'
import type { StageStatus } from '../components/ui/StepProgress'

export function Coach({ lang, statuses, stepLabel, stageName, learn, setLearn, coach, setCoach }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; learn: LearnState; setLearn: (s: LearnState) => void; coach: CoachState; setCoach: (s: CoachState) => void
}) {
  const L = learnContent[lang]
  const t = L.coach
  const i = learn.concept
  const id = CONCEPT_IDS[i]
  const c = L.concepts[id]
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  const [draft, setDraft] = useState('')
  const endRef = useRef<HTMLDivElement>(null)
  const msgs: CoachMsg[] = coach.msgs[i] ?? [{ from: 'coach', text: c.opener }]
  const shown = coach.hints[i]
  const nextHint = shown.findIndex((x) => !x)

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }) }, [msgs.length, i])
  const markUsed = (s: LearnState) => ({ ...s, coachUsed: s.coachUsed.map((v, k) => (k === i ? true : v)) })
  const select = (k: number) => setLearn({ ...learn, concept: k })
  const push = (add: CoachMsg[], extra?: Partial<CoachState>) => {
    setCoach({ ...coach, ...extra, msgs: { ...coach.msgs, [i]: [...msgs, ...add] } })
    setLearn(markUsed(learn))
  }
  const hint = (lvl: number) => {
    if (shown[lvl]) return
    const hints = coach.hints.map((row, k) => (k === i ? row.map((v, j) => (j === lvl ? true : v)) : row))
    push([{ from: 'coach', text: c.hints[lvl], tag: `${t.hintTag(lvl + 1)} · ${t.hintLevels[lvl]}` }], { hints })
  }
  const send = (text: string) => {
    const v = text.trim(); if (!v) return
    const n = coach.replies[i]
    push([{ from: 'you', text: v }, { from: 'coach', text: n === 0 ? c.reply : t.generic }], { replies: coach.replies.map((r, k) => (k === i ? r + 1 : r)) })
    setDraft('')
  }
  const level = (k: number) => (learn.coachUsed[k] || (learn.checks[k] !== null) ? 2 : learn.visited[k] ? 1 : 0)

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={t.title}>
      <div className="-mt-5 mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-strong">
        <span className="rounded-full border border-gold bg-gold/10 px-2.5 py-0.5 font-medium text-gold-deep">{t.assisted}</span><span>{t.assistedNote}</span>
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-[13rem_minmax(0,1fr)_27rem]">
        {/* Concepts + knowledge profile */}
        <aside className="space-y-5 xl:sticky xl:top-20">
          <nav aria-label={t.concepts}>
            <p className="mb-2 text-sm font-bold text-muted-strong">{t.concepts}</p>
            <ol className="flex gap-2 overflow-x-auto pb-1 xl:flex-col xl:gap-1 xl:overflow-visible">
              {CONCEPT_IDS.map((cid, k) => (
                <li key={cid} className="shrink-0">
                  <button type="button" onClick={() => select(k)} aria-current={k === i ? 'true' : undefined}
                    className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-medium transition-colors ${k === i ? 'bg-navy text-white' : 'hover:bg-navy/5'}`}>
                    <span className="flex gap-0.5" aria-hidden>{[0, 1].map((d) => <span key={d} className={`h-1.5 w-3 rounded-full ${level(k) > d ? 'bg-gold' : k === i ? 'bg-white/25' : 'bg-line'}`} />)}</span>
                    <span className="whitespace-nowrap xl:whitespace-normal xl:leading-snug">{L.concepts[cid].name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <div className="hidden rounded-xl border border-line bg-surface p-3 xl:block">
            <p className="mb-2 text-sm font-bold">{t.profile}</p>
            <ul className="space-y-1.5 text-xs text-muted-strong">
              {CONCEPT_IDS.map((cid, k) => <li key={cid} className="flex items-center justify-between gap-2"><span className="truncate">{nf.format(k + 1)}. {L.concepts[cid].name}</span><span className={level(k) === 2 ? 'font-medium text-gold-deep' : ''}>{t.levels[level(k)]}</span></li>)}
            </ul>
            <p className="mt-3 flex gap-2 rounded-lg border border-dashed border-navy/25 p-2 text-xs leading-relaxed"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden /><span><span className="font-bold">{t.independent}.</span> {t.independentNote}</span></p>
          </div>
        </aside>

        {/* Conversation */}
        <section aria-label={t.title} className="flex min-h-[32rem] flex-col rounded-2xl border border-line bg-surface shadow-soft">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <ExaminerAvatar size={44} label={t.coach} />
            <div className="min-w-0 flex-1"><p className="font-bold">{t.title}</p><p className="truncate text-xs text-muted-strong">{t.sub}</p></div>
          </div>
          <div className="flex items-start gap-3 border-b border-line bg-canvas px-4 py-3 text-sm">
            <Target size={17} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden />
            <p><span className="font-bold">{t.objective}: </span>{c.objective}</p>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" style={{ maxHeight: '26rem' }} aria-live="polite">
            {msgs.map((m, k) => (
              <div key={k} className={`slide-in flex gap-2 ${m.from === 'you' ? 'justify-end' : ''}`}>
                {m.from === 'coach' && <ExaminerAvatar size={28} label="" className="mt-1" />}
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed ${m.from === 'you' ? 'rounded-ee-sm bg-navy text-white' : 'rounded-es-sm bg-canvas'}`}>
                  {m.tag && <p className="mb-0.5 flex items-center gap-1 text-xs font-bold text-gold-deep"><Lightbulb size={12} aria-hidden />{m.tag}</p>}
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="space-y-3 border-t border-line p-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.hints}>
              <span className="text-sm font-bold text-muted-strong">{t.hints}</span>
              {t.hintLevels.map((l, k) => (
                <button key={l} type="button" disabled={shown[k]} onClick={() => hint(k)} aria-label={`${t.hintTag(k + 1)}: ${l}`}
                  className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors disabled:cursor-default ${shown[k] ? 'border-gold bg-gold/20 text-gold-deep' : k === nextHint ? 'border-navy bg-surface hover:bg-navy hover:text-white' : 'border-line hover:border-gold'}`}>
                  <span className="grid size-4 place-items-center rounded-full bg-navy text-[0.6rem] text-white">{nf.format(k + 1)}</span>{l}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(draft) }} className="flex items-center gap-2">
              <label htmlFor="coach-in" className="sr-only">{t.placeholder}</label>
              <input id="coach-in" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t.placeholder} className="h-11 min-w-0 flex-1 rounded-full border border-line bg-canvas px-4 text-sm placeholder:text-muted focus:border-gold focus:outline-none" />
              <Button type="submit" size="md" aria-label={t.send} className="size-11 shrink-0 !px-0"><Send size={16} className="rtl:-scale-x-100" aria-hidden /></Button>
            </form>
            <div className="flex flex-wrap gap-2">{t.suggest.map((s) => <button key={s} type="button" onClick={() => send(s)} className="cursor-pointer rounded-full bg-canvas px-3 py-1 text-xs text-muted-strong hover:text-navy">{s}</button>)}</div>
          </div>
        </section>

        {/* Contextual visual + assignment context */}
        <aside className="space-y-4 xl:sticky xl:top-20">
          <div className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
            <p className="mb-3 flex items-center gap-2 text-sm font-bold text-gold-deep"><Sparkles size={14} aria-hidden />{t.visual} · {c.name}</p>
            <Simulation key={id} id={id} lang={lang} />
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <p className="mb-2 text-sm font-bold">{t.context}</p>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
              {t.ctx.map(([k, v]) => <div key={k} className="contents"><dt className="text-muted-strong">{k}</dt><dd className="font-medium">{v}</dd></div>)}
              <dt className="text-muted-strong">{t.related}</dt><dd className="font-medium">{c.relates}</dd>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-muted-strong">{t.noSolution}</p>
          </div>
          <ButtonLink href={appHref('learn')} variant="ghost" className="w-full">{t.backToLessons}</ButtonLink>
        </aside>
      </div>
    </StagePage>
  )
}
