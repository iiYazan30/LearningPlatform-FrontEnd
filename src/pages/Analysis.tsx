import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Database, FileCode, Gauge, Workflow, Cpu, CalendarClock, Check, CircleHelp, ClipboardCheck, FileText, Layers, Lightbulb, ListChecks, MessageCircleQuestion, Plus, Quote, ShieldCheck, Target, Table2, FileSpreadsheet, X, BookOpen, Clock, LayoutGrid } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { SourceDrawer } from '../components/ui/SourceDrawer'
import { Button, ButtonLink } from '../components/ui/Button'
import { sampleAnalysis } from '../lib/sampleAnalysis'
import { analysisContent } from '../lib/analysisContent'
import { appHref } from '../lib/router'
import type { Lang } from '../lib/content'
import type { StageStatus } from '../components/ui/StepProgress'

export type AnalysisState = { confirmed: boolean; corrections: string[] }
export const emptyAnalysis: AnalysisState = { confirmed: false, corrections: [] }

const TAB_ICONS = [LayoutGrid, ListChecks, Layers, MessageCircleQuestion]
const DELIV_ICONS = [FileCode, Workflow, FileText, ShieldCheck]

function H({ icon: Icon, children, hint }: { icon: typeof Target; children: ReactNode; hint?: string }) {
  return (
    <div className="mb-3">
      <h3 className="flex items-center gap-2 text-lg font-bold"><Icon size={18} className="text-gold-deep" aria-hidden />{children}</h3>
      {hint && <p className="mt-0.5 text-sm text-muted-strong">{hint}</p>}
    </div>
  )
}

export function Analysis({ lang, statuses, stepLabel, stageName, state, setState, ownFile }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; state: AnalysisState; setState: (s: AnalysisState) => void; ownFile: boolean
}) {
  const a = sampleAnalysis[lang]
  const t = analysisContent[lang]
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const Bwd = rtl ? ArrowRight : ArrowLeft
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const [tab, setTab] = useState(0)
  const [source, setSource] = useState<string | null>(null)
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [concept, setConcept] = useState(0)
  const [openAmb, setOpenAmb] = useState(0)
  const [draft, setDraft] = useState('')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const last = tab === t.tabs.length - 1

  const goTab = (i: number) => { setTab(i); tabRefs.current[i]?.focus() }
  const onKey = (e: KeyboardEvent) => {
    const step = (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0) * (rtl ? -1 : 1)
    if (step) { e.preventDefault(); goTab((tab + step + t.tabs.length) % t.tabs.length) }
  }
  const addCorrection = () => { const v = draft.trim(); if (v) { setState({ ...state, corrections: [...state.corrections, v], confirmed: false }); setDraft('') } }
  const Src = ({ id }: { id: string }) => (
    <button type="button" onClick={() => setSource(id)} aria-label={`${t.sourcesTitle}: ${id}`}
      className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 text-xs font-medium text-gold-deep transition-colors hover:bg-gold/15">
      <Quote size={12} aria-hidden />{id}
    </button>
  )

  const panels = [
    // Overview
    <div key="o" className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <p className="text-xl leading-relaxed">{a.overview}</p>
        <div className="mt-6 rounded-2xl border border-line bg-canvas p-4" dir="ltr" role="img" aria-label={`${a.flow.inputs} → ${a.flow.design} → ${a.flow.history}, ${a.flow.latest}`}>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:flex-nowrap">
            <div className="space-y-2"><p className="text-center text-xs font-medium text-muted-strong">{a.flow.inputs}</p>
              {a.flow.sensors.map((n) => <div key={n} className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium"><Cpu size={15} className="text-gold-deep" aria-hidden />{n}</div>)}
            </div>
            <ArrowRight size={18} className="shrink-0 text-gold-deep" aria-hidden />
            <div className="flex min-w-36 flex-col items-center rounded-xl border-2 border-dashed border-gold bg-surface px-4 py-5 text-center">
              <span className="text-lg font-extrabold text-gold-deep">?</span><span className="text-sm font-bold">{a.flow.design}</span><span className="text-xs text-muted-strong">{a.flow.designHint}</span>
            </div>
            <ArrowRight size={18} className="shrink-0 text-gold-deep" aria-hidden />
            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium"><Database size={15} className="text-gold-deep" aria-hidden />{a.flow.history}</div>
              <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium"><Gauge size={15} className="text-gold-deep" aria-hidden />{a.flow.latest}</div>
            </div>
          </div>
        </div>
        <dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {a.meta.map(([k, v], i) => {
            const Ic = [BookOpen, CalendarClock, Target, FileText][i]
            return (
              <div key={k} className="flex items-start gap-3"><Ic size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden />
                <div><dt className="text-sm text-muted-strong">{k}</dt><dd className="font-medium">{v}</dd></div></div>
            )
          })}
        </dl>
      </div>
      <div className="space-y-6">
        <div>
          <H icon={ClipboardCheck}>{t.submit}</H>
          <ul className="space-y-2">
            {a.deliverables.map((d, i) => { const Ic = DELIV_ICONS[i]; return <li key={d.title} className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-gold/15 text-gold-deep"><Ic size={18} aria-hidden /></span><span className="font-medium">{d.title}</span></li> })}
          </ul>
        </div>
        <div>
          <H icon={Lightbulb}>{t.explore}</H>
          <div className="grid gap-2">
            {[[1, a.requirements.length], [2, a.concepts.length], [3, a.ambiguities.length]].map(([i, n]) => {
              const Ic = TAB_ICONS[i]
              return (
                <button key={i} onClick={() => goTab(i)} className="group flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 text-start transition-colors hover:border-gold hover:bg-canvas">
                  <Ic size={18} className="text-gold-deep" aria-hidden /><span className="flex-1 font-medium">{t.tabs[i]}</span>
                  <span className="text-sm text-muted-strong">{nf.format(n)}</span><Fwd size={16} className="text-muted transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>,

    // Requirements
    <div key="r" className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <H icon={ListChecks} hint={t.checklistHint}>{t.sec.requirements}</H>
        <ul className="divide-y divide-line">
          {a.requirements.map((r) => {
            const on = !!done[r.text]
            return (
              <li key={r.text} className="flex items-start gap-3 py-3">
                <button type="button" role="checkbox" aria-checked={on} aria-label={r.text} onClick={() => setDone({ ...done, [r.text]: !on })}
                  className={`mt-0.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border-2 transition-colors ${on ? 'border-gold bg-gold text-navy' : 'border-navy/30 hover:border-gold'}`}>
                  {on ? <Check size={14} strokeWidth={3} aria-hidden /> : <span className="text-[0.7rem] font-bold tabular-nums text-muted-strong">{r.id}</span>}
                </button>
                <p className={`flex-1 leading-relaxed ${on ? 'text-muted-strong' : ''}`}>{r.text}</p>
                <Src id={r.ev} />
              </li>
            )
          })}
        </ul>
      </div>
      <div className="space-y-7">
        <div>
          <H icon={ClipboardCheck}>{t.sec.deliverables}</H>
          <ul className="space-y-3">
            {a.deliverables.map((d, i) => { const Ic = DELIV_ICONS[i]; return (
              <li key={d.title} className="flex items-start gap-3"><Ic size={18} className="mt-1 shrink-0 text-gold-deep" aria-hidden />
                <div className="flex-1"><p className="font-medium">{d.title}</p><p className="text-sm text-muted-strong">{d.detail}</p></div><Src id={d.ev} /></li>
            ) })}
          </ul>
        </div>
        <div>
          <H icon={ShieldCheck}>{t.sec.constraints}</H>
          <ul className="space-y-3">
            {a.constraints.map((c) => (
              <li key={c.label} className="flex items-start gap-3"><CalendarClock size={18} className="mt-1 shrink-0 text-gold-deep" aria-hidden />
                <p className="flex-1 text-[0.95rem] leading-relaxed"><span className="font-bold">{c.label}.</span> {c.detail}</p><Src id={c.ev} /></li>
            ))}
          </ul>
        </div>
      </div>
    </div>,

    // Concepts
    <div key="c" className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-7">
        <div>
          <H icon={Target} hint={t.secHint.objectives}>{t.sec.objectives}</H>
          <ul className="space-y-2">{a.objectives.map((o) => <li key={o} className="flex gap-3 leading-relaxed"><Check size={18} className="mt-1 shrink-0 text-gold-deep" aria-hidden />{o}</li>)}</ul>
        </div>
        <div>
          <H icon={Layers} hint={t.conceptHint}>{t.keyConcepts}</H>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.keyConcepts}>
            {a.concepts.map((c, i) => (
              <button key={c.name} role="tab" aria-selected={concept === i} onClick={() => setConcept(i)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${concept === i ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{c.name}</button>
            ))}
          </div>
          <p role="tabpanel" className="mt-3 rounded-xl border-s-4 border-gold bg-canvas px-4 py-3 leading-relaxed">{a.concepts[concept].note}</p>
        </div>
      </div>
      <div className="space-y-7">
        <div>
          <H icon={BookOpen}>{t.prerequisites}</H>
          <ul className="space-y-2">{a.prerequisites.map((p) => <li key={p} className="flex gap-3 leading-relaxed"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{p}</li>)}</ul>
        </div>
        <div>
          <H icon={Lightbulb} hint={t.optional}>{t.sec.study}</H>
          <ul className="space-y-2">
            {a.study.map((s) => (
              <li key={s.title} className="flex items-center gap-3 rounded-xl border border-dashed border-gold/70 px-4 py-2.5">
                <div className="flex-1"><p className="font-medium">{s.title}</p><p className="text-sm text-muted-strong">{s.why}</p></div>
                <span className="flex items-center gap-1 text-sm text-muted-strong"><Clock size={14} aria-hidden />{t.minutes(s.minutes)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>,

    // Clarifications
    <div key="q" className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-7">
        <div>
          <H icon={CircleHelp} hint={t.secHint.ambiguities}>{t.sec.ambiguities}</H>
          <ul className="divide-y divide-line rounded-xl border border-line">
            {a.ambiguities.map((x, i) => {
              const open = openAmb === i
              return (
                <li key={x.issue}>
                  <button type="button" aria-expanded={open} onClick={() => setOpenAmb(open ? -1 : i)} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-start hover:bg-canvas">
                    <span className="flex-1 font-medium leading-relaxed">{x.issue}</span>
                    <ArrowRight size={16} className={`shrink-0 transition-transform ${open ? 'rotate-90' : 'rtl:rotate-180'}`} aria-hidden />
                  </button>
                  {open && (
                    <dl className="grid gap-3 px-4 pb-4 text-sm leading-relaxed sm:grid-cols-2">
                      <div className="rounded-lg bg-canvas p-3"><dt className="font-bold text-gold-deep">{t.ask}</dt><dd className="mt-0.5">{x.ask}</dd></div>
                      <div className="rounded-lg bg-canvas p-3"><dt className="font-bold text-gold-deep">{t.assume}</dt><dd className="mt-0.5">{x.assume}</dd></div>
                    </dl>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        <div>
          <H icon={MessageCircleQuestion} hint={t.secHint.questions}>{t.sec.questions}</H>
          <ol className="space-y-2.5">
            {a.questions.map((q, i) => (
              <li key={q} className="flex gap-3 leading-relaxed"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold/15 text-xs font-bold tabular-nums text-gold-deep">{nf.format(i + 1)}</span>{q}</li>
            ))}
          </ol>
        </div>
      </div>
      <div className="rounded-2xl bg-canvas p-5 lg:self-start">
        <H icon={ClipboardCheck} hint={t.confirm.body}>{t.confirm.corrections}</H>
        <label htmlFor="corr" className="sr-only">{t.confirm.add}</label>
        <textarea id="corr" value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} placeholder={t.confirm.placeholder}
          className="w-full resize-none rounded-xl border border-line bg-surface p-3 text-sm leading-relaxed placeholder:text-muted focus:border-gold focus:outline-none" />
        <Button variant="secondary" className="mt-2 w-full" onClick={addCorrection}><Plus size={16} aria-hidden />{t.confirm.add}</Button>
        {state.corrections.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {state.corrections.map((c, i) => (
              <li key={`${c}-${i}`} className="flex items-start gap-2 rounded-lg border border-gold/50 bg-surface p-2.5 text-sm leading-relaxed">
                <span className="flex-1">{c}</span>
                <button type="button" aria-label={t.confirm.remove} onClick={() => setState({ ...state, corrections: state.corrections.filter((_, j) => j !== i) })} className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-navy/10"><X size={14} aria-hidden /></button>
              </li>
            ))}
          </ul>
        ) : <p className="mt-3 text-sm text-muted-strong">{t.noCorrections}</p>}
      </div>
    </div>,
  ]

  const confirmBtn = (primary: boolean) => (
    <Button variant={state.confirmed ? 'ghost' : primary ? 'primary' : 'secondary'} size="lg" onClick={() => setState({ ...state, confirmed: !state.confirmed })} aria-pressed={state.confirmed}
      className={state.confirmed ? 'text-gold-deep' : ''}>
      {state.confirmed ? <Check size={18} strokeWidth={3} aria-hidden /> : <ClipboardCheck size={18} aria-hidden />}
      <span className="hidden sm:inline">{state.confirmed ? t.confirm.confirmed : t.confirm.confirm}</span><span className="sm:hidden">{state.confirmed ? t.confirm.confirmed : t.confirmShort}</span>
    </Button>
  )

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={a.title}>
      <p className="-mt-5 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-strong">
        <span className="rounded-full border border-gold bg-gold/10 px-2.5 py-0.5 font-medium text-gold-deep">{t.sampleBadge}</span>
        {(ownFile ? t.bannerOwn : t.banner).replace(/^[^.]*\.\s*/, '')}
      </p>

      <div className="rounded-2xl border border-line bg-surface shadow-soft">
        <div className="flex items-center justify-between gap-2 border-b border-line px-2 sm:px-4">
          <div role="tablist" aria-label={a.title} onKeyDown={onKey} className="flex min-w-0 gap-1 overflow-x-auto">
            {t.tabs.map((name, i) => {
              const Ic = TAB_ICONS[i]; const on = tab === i
              return (
                <button key={name} ref={(el) => { tabRefs.current[i] = el }} role="tab" id={`tab-${i}`} aria-selected={on} aria-controls={`panel-${i}`} tabIndex={on ? 0 : -1} onClick={() => setTab(i)}
                  className={`relative flex shrink-0 cursor-pointer items-center gap-2 px-3 py-4 text-[0.95rem] transition-colors sm:px-4 ${on ? 'font-bold text-navy' : 'font-medium text-muted-strong hover:text-navy'}`}>
                  <Ic size={17} className={on ? 'text-gold-deep' : ''} aria-hidden />{name}
                  {on && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-gold" aria-hidden />}
                </button>
              )
            })}
          </div>
          <button type="button" onClick={() => setSource('E1')} className="hidden shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-gold-deep hover:bg-gold/10 sm:inline-flex"><Quote size={15} aria-hidden />{t.sources}</button>
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="min-h-[26rem] px-5 py-7 sm:px-8">{panels[tab]}</div>

        <div className="sticky bottom-[var(--dock,0px)] z-20 flex items-center justify-between gap-2 rounded-b-2xl border-t border-line bg-surface/95 px-3 py-3 sm:px-5">
          {tab === 0 ? (
            <ButtonLink href={appHref('understand')} variant="ghost" size="lg"><Bwd size={18} aria-hidden /><span className="hidden sm:inline">{t.back}</span></ButtonLink>
          ) : (
            <Button variant="ghost" size="lg" onClick={() => goTab(tab - 1)}><Bwd size={18} aria-hidden /><span className="hidden sm:inline">{t.back}</span></Button>
          )}
          <p className="hidden text-sm text-muted-strong md:block" aria-live="polite">{nf.format(tab + 1)} / {nf.format(t.tabs.length)} · {t.tabs[tab]}</p>
          <div className="flex items-center gap-2">
            {confirmBtn(last)}
            {last ? (
              <ButtonLink href={appHref('learn')} size="lg" variant={state.confirmed ? 'primary' : 'secondary'}>{t.confirm.next}<Fwd size={18} aria-hidden /></ButtonLink>
            ) : (
              <Button size="lg" onClick={() => goTab(tab + 1)}>{t.next}<Fwd size={18} aria-hidden /></Button>
            )}
          </div>
        </div>
      </div>

      {source && <SourceDrawer evidence={a.evidence} selected={source} onSelect={setSource} onClose={() => setSource(null)} title={t.sourcesTitle} from={t.sourceFrom} others={t.otherSources} close={t.close} />}
    </StagePage>
  )
}
