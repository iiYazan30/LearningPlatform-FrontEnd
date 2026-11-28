import { ArrowLeft, ArrowRight, BookOpen, FileSearch, Home, MessagesSquare, RotateCcw } from 'lucide-react'
import { Button, ButtonLink } from '../ui/Button'
import { Checkbox } from '../ui/Checkbox'
import { CStatusBadge } from './parts'
import { reportContent } from '../../lib/reportContent'
import { CONCEPT_IDS, learnContent } from '../../lib/learnContent'
import { QUESTIONS, defenseContent } from '../../lib/defenseContent'
import { appHref } from '../../lib/router'
import type { Lang } from '../../lib/content'
import type { Report } from '../../lib/reportModel'
import type { ReflectState } from '../../lib/protoState'

export function NextSteps({ lang, report, reflect, setReflect, onLesson, onQuestion }: { lang: Lang; report: Report; reflect: ReflectState; setReflect: (r: ReflectState) => void; onLesson: (c: number) => void; onQuestion: (qid: string) => void }) {
  const T = reportContent[lang].steps; const R = reportContent[lang]; const L = learnContent[lang]; const D = defenseContent[lang]
  const Fwd = lang === 'ar' ? ArrowLeft : ArrowRight
  const keys = ['understand', 'difficult', 'next'] as const
  const titleFor = (qid?: string, c?: number) => (qid ? D.q[qid].title : L.concepts[CONCEPT_IDS[c ?? 0]].name)
  return (
    <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
      <section aria-labelledby="ns-h">
        <h3 id="ns-h" className="text-lg font-bold">{T.title}</h3><p className="mb-3 text-sm text-muted-strong">{T.intro}</p>
        {report.recs.length === 0 ? <p className="rounded-xl bg-canvas p-5 text-sm text-muted-strong">{T.none}</p> : (
          <ol className="space-y-3">
            {report.recs.map((r, i) => {
              const title = r.kind === 'transfer' ? T.transferTitle : r.kind === 'review' ? T.reviewTitle : T.activity[r.concept]
              const reason = r.kind === 'transfer' ? T.reason.transfer(titleFor(r.qid)) : r.kind === 'review' ? T.reason.review() : r.status === 'needs' ? T.reason.needs(titleFor(r.qid, r.concept)) : r.status === 'assisted' ? T.reason.assisted(titleFor(r.qid, r.concept)) : r.status === 'insufficient' ? T.reason.insufficient() : T.reason.notassessed()
              return (
                <li key={r.id} className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
                  <div className="flex items-start gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-sm font-bold">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-bold leading-snug">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed"><span className="font-bold">{T.why}: </span>{reason}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2"><span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium">{L.concepts[CONCEPT_IDS[r.concept]].name}</span>{r.kind === 'concept' && <CStatusBadge status={r.status} label={R.cStatus[r.status]} small />}</div>
                      {r.evidence.length > 0 && <ul className="mt-2 text-xs text-muted-strong">{r.evidence.map((e) => <li key={e}>· {e}</li>)}</ul>}
                    </div>
                    <div className="flex shrink-0 flex-col gap-2">
                      {r.kind === 'review' ? <ButtonLink href={`${appHref('review')}/results`} variant="secondary"><FileSearch size={15} aria-hidden />{T.open}</ButtonLink>
                        : r.kind === 'transfer' ? <Button variant="secondary" onClick={() => r.qid && onQuestion(r.qid)}><RotateCcw size={15} aria-hidden />{T.open}</Button>
                        : <Button variant="secondary" onClick={() => onLesson(r.concept)}><BookOpen size={15} aria-hidden />{T.open}</Button>}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </section>
      <section aria-labelledby="rf-h" className="space-y-3 rounded-2xl bg-canvas p-5 xl:self-start">
        <div><h3 id="rf-h" className="text-lg font-bold">{T.reflect}</h3><p className="text-sm text-muted-strong">{T.reflectNote}</p></div>
        {keys.map((k, i) => (
          <div key={k}><label htmlFor={`rf-${k}`} className="text-sm font-bold">{T.prompts[i]}</label>
            <textarea id={`rf-${k}`} rows={3} value={reflect.notes[k]} onChange={(e) => setReflect({ ...reflect, notes: { ...reflect.notes, [k]: e.target.value } })} className="mt-1 w-full resize-none rounded-xl border border-line bg-surface p-3 text-sm leading-relaxed focus:border-gold focus:outline-none" /></div>
        ))}
        <Checkbox id="inc-notes" checked={reflect.includeNotes} onChange={(v) => setReflect({ ...reflect, includeNotes: v })}>{T.include}</Checkbox>
      </section>
      <div className="flex flex-wrap gap-2 xl:col-span-2">
        <ButtonLink href={appHref('learn')} size="lg"><BookOpen size={17} aria-hidden />{T.actions.learn}<Fwd size={17} aria-hidden /></ButtonLink>
        <ButtonLink href={`${appHref('review')}/results`} variant="secondary" size="lg"><FileSearch size={17} aria-hidden />{T.actions.solution}</ButtonLink>
        <ButtonLink href={appHref('defend')} variant="secondary" size="lg"><MessagesSquare size={17} aria-hidden />{T.actions.defense}</ButtonLink>
        <ButtonLink href="#" variant="ghost" size="lg"><Home size={17} aria-hidden />{T.actions.home}</ButtonLink>
      </div>
    </div>
  )
}
