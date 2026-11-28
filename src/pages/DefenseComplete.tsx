import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, FileSearch, FlaskConical, Minus, RotateCcw, Sparkles } from 'lucide-react'
import { Button, ButtonLink } from '../components/ui/Button'
import { ORDER, QUESTIONS, defenseContent } from '../lib/defenseContent'
import { learnContent, CONCEPT_IDS } from '../lib/learnContent'
import { appHref, go } from '../lib/router'
import type { Lang } from '../lib/content'
import type { DRecord, DefenseState } from '../lib/protoState'

type Status = 'demonstrated' | 'needs' | 'unassessed'
const CONCEPT_LABEL: Record<string, number> = { q1: 1, q2: 4, q3: 0, q4: 3, q5: 5, tA: 5, tB: 4 }

export function DefenseComplete({ lang, state, setState, onLearn, onSampleComplete }: { lang: Lang; state: DefenseState; setState: (s: DefenseState) => void; onLearn: (concept: number) => void; onSampleComplete: () => void }) {
  const D = defenseContent[lang]; const S = D.done; const R = D.room
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const order = ORDER[state.duration]
  const [open, setOpen] = useState<string | null>(null)
  const recs = state.records

  const main = (id: string): DRecord | undefined => recs.find((r) => r.qid === id && ['independent', 'postsim', 'transfer'].includes(r.kind))
  const status = (id: string): { s: Status; why?: 'assisted' | 'partial' } => {
    const m = main(id)
    if (!m) return { s: 'unassessed' }
    if (m.assisted) return { s: 'needs', why: 'assisted' }
    return m.path === 'supported' ? { s: 'demonstrated' } : { s: 'needs', why: 'partial' }
  }
  const rows = order.map((id) => ({ id, ...status(id), q: QUESTIONS.find((q) => q.id === id)!, title: D.q[id].title, concept: S.concepts[CONCEPT_LABEL[id]] }))
  const by = (s: Status) => rows.filter((r) => r.s === s)
  const attempted = rows.filter((r) => r.s !== 'unassessed').length
  const indep = recs.filter((r) => ['independent', 'postsim', 'transfer'].includes(r.kind) && !r.assisted).length
  const assisted = recs.filter((r) => ['independent', 'postsim', 'transfer'].includes(r.kind) && r.assisted).length
  const skipped = recs.filter((r) => r.kind === 'skipped').length
  const transfer = ['tA', 'tB'].filter((id) => order.includes(id as never))
  const first = by('needs')[0] ?? by('unassessed')[0]
  const total = Math.max(1, indep + assisted + skipped)

  const col = (s: Status, title: string, Icon: typeof Check, tone: string) => (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <p className={`mb-3 flex items-center gap-2 font-bold ${tone}`}><Icon size={17} aria-hidden />{title}<span className="ms-auto rounded-full bg-canvas px-2 py-0.5 text-sm tabular-nums text-muted-strong">{nf.format(by(s).length)}</span></p>
      {by(s).length === 0 ? <p className="text-sm text-muted-strong">{S.none}</p> : <ul className="space-y-2">{by(s).map((r) => (
        <li key={r.id} className="rounded-xl bg-canvas px-3 py-2"><p className="text-sm font-bold">{r.q.type === 'transfer' ? `${R.types.transfer}: ` : ''}{r.concept}</p>
          <p className="text-xs text-muted-strong">{r.title}{r.why === 'assisted' ? ` · ${S.needsAssisted}` : r.why === 'partial' ? ` · ${S.needsPartial}` : ''}</p></li>))}</ul>}
    </div>
  )

  return (
    <div className="space-y-6">
      <header className="overflow-hidden rounded-3xl bg-[radial-gradient(60%_140%_at_15%_0%,#14275a,#0b1838_70%)] px-8 py-8 text-ivory-text ring-1 ring-gold/30">
        <p className="mb-2 flex items-center gap-3 text-sm font-medium text-gold"><span className="h-0.5 w-10 bg-gold" aria-hidden />{R.complete}</p>
        <h1 className="text-4xl font-extrabold">{S.title}</h1>
        <p className="mt-2 max-w-2xl text-lg text-ivory-text/85">{S.intro}</p>
        <p className="mt-3 inline-flex rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-sm font-medium text-gold">{S.badge}</p>
      </header>

      {/* Evidence path: one node per question */}
      <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft" aria-label={S.attempted}>
        <div dir="ltr" className="overflow-x-auto"><ol className="flex min-w-[40rem] items-start justify-between gap-1">
          {rows.map((r, i) => {
            const st = r.s
            return (
              <li key={r.id} className="relative flex flex-1 flex-col items-center text-center">
                {i < rows.length - 1 && <span aria-hidden className={`absolute start-1/2 top-5 h-0.5 w-full ${r.q.type === 'transfer' ? 'bg-gold' : 'bg-line'}`} />}
                <span className={`relative z-10 grid size-10 place-items-center rounded-full border-2 ${st === 'demonstrated' ? 'border-navy bg-navy text-white' : st === 'needs' ? 'border-gold bg-gold/25 text-[#5e430d]' : 'border-dashed border-[#727b88] bg-canvas text-[#4a5362]'}`} title={r.title}>{st === 'demonstrated' ? <Check size={18} strokeWidth={3} aria-hidden /> : st === 'needs' ? <span className="text-sm font-extrabold">!</span> : <Minus size={16} aria-hidden />}</span>
                <span className="mt-2 text-xs font-bold" dir="auto">{r.title}</span>
                <span className="text-[0.65rem] text-muted-strong" dir="auto">{R.types[r.q.type]}</span>
              </li>
            )
          })}
        </ol></div>
        <div className="mt-5 grid gap-4 border-t border-line pt-4 md:grid-cols-[auto_1fr] md:items-center">
          <p className="text-sm text-muted-strong">{S.attempted}: <span className="text-2xl font-extrabold tabular-nums text-navy">{nf.format(attempted)}</span> / {nf.format(order.length)}</p>
          <div>
            <div className="flex h-3 overflow-hidden rounded-full bg-line" role="img" aria-label={`${S.independent} ${indep}, ${S.assisted} ${assisted}, ${S.skipped} ${skipped}`}>
              <span style={{ flex: indep }} className="bg-navy" /><span style={{ flex: assisted }} className="bg-gold" /><span style={{ flex: skipped }} className="bg-[#c4cad3]" />
              {indep + assisted + skipped === 0 && <span style={{ flex: total }} />}
            </div>
            <ul className="mt-1.5 flex flex-wrap gap-x-5 text-sm"><li><span className="mr-1 inline-block size-2.5 rounded-full bg-navy" /> {S.independent} <b className="tabular-nums">{nf.format(indep)}</b></li><li><span className="mr-1 inline-block size-2.5 rounded-full bg-gold" /> {S.assisted} <b className="tabular-nums">{nf.format(assisted)}</b></li><li><span className="mr-1 inline-block size-2.5 rounded-full bg-[#c4cad3]" /> {S.skipped} <b className="tabular-nums">{nf.format(skipped)}</b></li></ul>
          </div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        {col('demonstrated', S.demonstrated, Check, 'text-navy')}
        {col('needs', S.needs, FlaskConical, 'text-gold-deep')}
        {col('unassessed', S.unassessed, Minus, 'text-muted-strong')}
      </div>

      <section className="rounded-2xl border border-line bg-surface p-5" aria-labelledby="tr-h">
        <h2 id="tr-h" className="mb-3 flex items-center gap-2 text-lg font-bold"><Sparkles size={18} className="text-gold-deep" aria-hidden />{S.evidenceTitle}</h2>
        {transfer.map((id) => {
          const pred = recs.find((r) => r.qid === id && r.kind === 'prediction'); const m = main(id); const isOpen = open === id
          return (
            <div key={id} className="mb-2 rounded-xl border border-line bg-canvas">
              <button type="button" onClick={() => setOpen(isOpen ? null : id)} aria-expanded={isOpen} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-start">
                <span className="flex-1 font-bold">{D.q[id].title}</span>
                <span className="text-sm text-muted-strong">{m ? (m.path ? R.paths[m.path] : '') : S.noTransfer}</span>
                <span className="text-sm font-medium text-gold-deep">{isOpen ? S.collapse : S.expand}</span><ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
              </button>
              {isOpen && (
                <dl className="slide-in grid gap-3 px-4 pb-4 text-sm leading-relaxed md:grid-cols-3">
                  <div className="rounded-lg bg-surface p-3"><dt className="font-bold text-gold-deep">{S.prediction}</dt><dd>{pred?.text ?? '—'}</dd></div>
                  <div className="rounded-lg bg-surface p-3"><dt className="font-bold text-gold-deep">{S.outcome}</dt><dd>{S.outcomes[id]}</dd></div>
                  <div className="rounded-lg bg-surface p-3"><dt className="font-bold text-gold-deep">{S.explanation}{m?.assisted ? ` · ${R.assisted}` : ''}</dt><dd>{m?.text ?? '—'}</dd></div>
                </dl>
              )}
            </div>
          )
        })}
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="mb-3 text-lg font-bold">{S.activities}</h2>
          <ul className="space-y-2">
            {[...by('needs'), ...by('unassessed')].filter((r, i, a) => a.findIndex((x) => x.q.concept === r.q.concept) === i).slice(0, 4).map((r) => (
              <li key={r.id}><button onClick={() => onLearn(r.q.concept)} className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-2.5 text-start hover:border-gold"><BookOpen size={16} className="shrink-0 text-gold-deep" aria-hidden /><span className="flex-1 text-sm font-medium">{S.activityText(learnContent[lang].concepts[CONCEPT_IDS[r.q.concept]].name)}</span><Fwd size={15} className="text-muted" aria-hidden /></button></li>
            ))}
            {by('needs').length + by('unassessed').length === 0 && <li className="text-sm text-muted-strong">{S.none}</li>}
          </ul>
        </section>
        <section className="rounded-2xl bg-canvas p-5 text-sm leading-relaxed"><h2 className="mb-1 font-bold">{S.how}</h2><p className="text-muted-strong">{S.howBody}</p></section>
      </div>

      <div className="sticky bottom-[var(--dock,0px)] z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-soft">
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => first && onLearn(first.q.concept)}><BookOpen size={16} aria-hidden />{S.actions.concept}</Button>
          <ButtonLink href={`${appHref('review')}/results`} variant="secondary"><FileSearch size={16} aria-hidden />{S.actions.review}</ButtonLink>
          <Button variant="secondary" onClick={() => { setState({ ...state, index: order.indexOf('tA'), records: recs.filter((r) => !['tA', 'tB'].includes(r.qid)), transferIntro: true }); go(`${appHref('defend')}/room`) }}><RotateCcw size={16} aria-hidden />{S.actions.transfer}</Button>
          {recs.length === 0 && <Button variant="ghost" onClick={onSampleComplete}>{R.sampleLoaded}</Button>}
        </div>
        <div className="text-end"><ButtonLink href={appHref('reflect')} variant="gold" size="lg">{S.actions.report}<Fwd size={18} aria-hidden /></ButtonLink><p className="mt-1 text-xs text-muted-strong">{S.reportNote}</p></div>
      </div>
    </div>
  )
}
