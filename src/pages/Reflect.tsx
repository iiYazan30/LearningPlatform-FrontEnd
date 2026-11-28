import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, FileDown, Printer, ShieldCheck, LifeBuoy, CircleDashed, X } from 'lucide-react'
import { ExaminerAvatar } from '../components/ExaminerAvatar'
import { Button } from '../components/ui/Button'
import { Alert } from '../components/ui/Alert'
import { JourneyTimeline } from '../components/report/JourneyTimeline'
import { ConceptMatrix } from '../components/report/ConceptMatrix'
import { EvidenceDrawer, type DrawerTarget } from '../components/report/EvidenceDrawer'
import { SolutionImprovement } from '../components/report/SolutionImprovement'
import { TransferEvidence } from '../components/report/TransferEvidence'
import { DefenseTimeline } from '../components/report/DefenseTimeline'
import { NextSteps } from '../components/report/NextSteps'
import { ReportPrint } from '../components/report/ReportPrint'
import { CStatusBadge } from '../components/report/parts'
import { reportContent } from '../lib/reportContent'
import { CONCEPT_IDS, learnContent } from '../lib/learnContent'
import { ORDER } from '../lib/defenseContent'
import { reviewContent } from '../lib/reviewContent'
import { sampleAnalysis } from '../lib/sampleAnalysis'
import { buildReport, sampleSnapshot, type Snapshot } from '../lib/reportModel'
import { appHref, go } from '../lib/router'
import type { Lang } from '../lib/content'
import type { DefenseState, ReflectState } from '../lib/protoState'

const VARIANTS = ['complete', 'full', 'short', 'partial', 'skippedPlan', 'noQuiz', 'noReview', 'noTransfer', 'empty']

export function Reflect({ lang, snap, reflect, setReflect, onStudy, setDefense }: {
  lang: Lang; snap: Snapshot; reflect: ReflectState; setReflect: (r: ReflectState) => void; onStudy: (c: number) => void; setDefense: (d: DefenseState) => void
}) {
  const T = reportContent[lang]; const L = learnContent[lang]
  const [tab, setTab] = useState(0)
  const [drawer, setDrawer] = useState<DrawerTarget>(null)
  const [dview, setDview] = useState(0)
  const [preview, setPreview] = useState(false)
  const [msg, setMsg] = useState<'' | 'opened' | 'closed'>('')
  const [improve, setImprove] = useState(false)
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')

  const data = reflect.source === 'sample' ? sampleSnapshot(lang, reflect.variant) : snap
  const report = useMemo(() => buildReport(data, lang, reflect.source), [data, lang, reflect.source]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { const a = () => setMsg('closed'); window.addEventListener('afterprint', a); return () => window.removeEventListener('afterprint', a) }, [])
  const doPrint = () => { setMsg('opened'); try { window.print() } catch { setMsg('closed') } }
  const nav = {
    lesson: (c: number) => { setDrawer(null); onStudy(c) },
    review: () => { setDrawer(null); go(`${appHref('review')}/results`) },
    question: (qid: string) => { setDrawer(null); const o = ORDER[report.duration]; setDefense({ ...snap.defense, started: true, index: Math.max(0, o.indexOf(qid as never)), transferIntro: true }); go(`${appHref('defend')}/room`) },
  }
  const setSource = (source: 'session' | 'sample', variant = reflect.variant) => setReflect({ ...reflect, source, variant })

  const missing = [!report.quizDone && !report.concepts.some((c) => c.cells.quiz.tone !== 'none') && T.states.missing.quiz, !report.reviewViewed && T.states.missing.review, report.planSkipped && T.states.missing.plan, report.groups.every((g) => !g.attempted) ? T.states.missing.defense : !report.transferAttempted && T.states.missing.transfer].filter(Boolean) as string[]
  const icons = [ShieldCheck, LifeBuoy, CircleDashed]
  const counts = [report.counts.independent, report.counts.needs, report.counts.notAssessed]

  if (report.empty && reflect.source === 'session') {
    return (
      <div className="space-y-5">
        <section className="grid place-items-center rounded-3xl bg-[radial-gradient(60%_140%_at_50%_0%,#14275a,#0b1838_70%)] px-8 py-16 text-center text-ivory-text ring-1 ring-gold/30">
          <ExaminerAvatar size={72} label="" />
          <h1 className="mt-5 text-3xl font-extrabold">{T.states.emptyTitle}</h1>
          <p className="mx-auto mt-3 max-w-lg text-lg text-ivory-text/85">{T.states.emptyBody}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><Button variant="gold" size="lg" onClick={() => setSource('sample', 'complete')}>{T.states.load}</Button><a href={appHref('understand')} className="inline-flex h-12 items-center rounded-full border border-white/40 px-7 font-medium text-ivory-text hover:border-gold hover:text-gold">{T.states.start}</a></div>
        </section>
        <Controls />
      </div>
    )
  }

  function Controls() {
    const C = T.controls
    return (
      <section className="no-print rounded-2xl border border-dashed border-navy/30 bg-surface px-5 py-4" aria-label={C.title}>
        <p className="text-sm font-bold">{C.title}</p><p className="mb-3 text-xs text-muted-strong">{C.note}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-1.5"><span className="text-sm text-muted-strong">{C.source}</span>
            {(['session', 'sample'] as const).map((s) => <button key={s} onClick={() => setSource(s)} aria-pressed={reflect.source === s} className={`h-8 cursor-pointer rounded-full border px-3 text-xs font-medium ${reflect.source === s ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{T.sources[s]}</button>)}</div>
          <div className="flex flex-wrap items-center gap-1.5"><span className="text-sm text-muted-strong">{C.variant}</span>
            {VARIANTS.map((v) => <button key={v} onClick={() => setSource('sample', v)} aria-pressed={reflect.source === 'sample' && reflect.variant === v} className={`h-8 cursor-pointer rounded-full border px-3 text-xs font-medium ${reflect.source === 'sample' && reflect.variant === v ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{C.variants[v]}</button>)}</div>
        </div>
      </section>
    )
  }

  return (
    <>
      <div className="no-print space-y-5">
        <header className="overflow-hidden rounded-3xl bg-[radial-gradient(60%_160%_at_12%_0%,#14275a,#0b1838_70%)] px-8 py-7 text-ivory-text ring-1 ring-gold/30">
          <div className="flex flex-wrap items-center gap-6">
            <ExaminerAvatar size={76} label="" />
            <div className="min-w-0 flex-1">
              <p className="mb-1 flex items-center gap-3 text-sm font-medium text-gold"><span className="h-0.5 w-10 bg-gold" aria-hidden />{T.eyebrow}</p>
              <h1 className="text-4xl font-extrabold leading-tight xl:text-5xl">{T.headline}</h1>
              <p className="mt-2 text-ivory-text/85">{sampleAnalysis[lang].title} · Java · {reviewContent[lang].ws.versions[report.version - 1]}</p>
              <p className="text-sm text-ivory-text/75">{T.session}: {T.summaryLine(nf.format(report.counts.independent) as unknown as number, nf.format(report.counts.needs) as unknown as number, nf.format(report.counts.notAssessed) as unknown as number)}</p>
            </div>
            <div className="space-y-2 text-end">
              <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${reflect.source === 'sample' ? 'border-gold bg-gold/15 text-gold' : 'border-white/40'}`}>{T.source}: {T.sources[reflect.source]}</span>
              <div className="flex flex-wrap justify-end gap-2"><Button variant="gold" onClick={doPrint}><FileDown size={16} aria-hidden />{T.exportPdf}</Button><Button variant="outline-light" onClick={() => setPreview(true)}><Printer size={16} aria-hidden />{T.previewPrint}</Button></div>
              <p className="max-w-xs text-xs text-ivory-text/70" role="status">{msg === 'opened' ? T.exportOpened : msg === 'closed' ? T.exportClosed : T.exportHelp}</p>
            </div>
          </div>
        </header>

        {reflect.source === 'sample' ? <Alert kind="info">{T.sampleBanner}</Alert> : <Alert kind="info">{T.sessionBanner}</Alert>}
        {reflect.source === 'session' && report.fromSample && <Alert kind="error" title={T.sampleBadge}>{T.fromSampleWarn}</Alert>}

        <div className="rounded-2xl border border-line bg-surface shadow-soft">
          <div role="tablist" aria-label={T.eyebrow} className="flex gap-1 border-b border-line px-4">
            {T.tabs.map((n, i) => <button key={n} role="tab" id={`rf-tab-${i}`} aria-selected={tab === i} aria-controls={`rf-panel-${i}`} onClick={() => setTab(i)} className={`relative cursor-pointer px-4 py-4 text-[0.95rem] ${tab === i ? 'font-bold text-navy' : 'font-medium text-muted-strong hover:text-navy'}`}>{n}{tab === i && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-gold" aria-hidden />}</button>)}
          </div>
          <div role="tabpanel" id={`rf-panel-${tab}`} aria-labelledby={`rf-tab-${tab}`} className="min-h-[24rem] px-6 py-7">
            {tab === 0 && (
              <div className="space-y-8">
                <div className="grid gap-3 md:grid-cols-3">
                  {T.counts.map((l, i) => { const I = icons[i]; return (
                    <div key={l} className={`rounded-2xl border p-5 ${i === 0 ? 'border-navy bg-navy text-white' : i === 1 ? 'border-gold bg-gold/15' : 'border-dashed border-[#727b88] bg-canvas'}`}>
                      <I size={20} className={i === 0 ? 'text-gold' : 'text-gold-deep'} aria-hidden /><p className="mt-2 text-5xl font-extrabold tabular-nums">{nf.format(counts[i])}<span className="ms-2 text-lg font-medium opacity-70">/ {nf.format(6)}</span></p><p className="font-bold">{l}</p></div>) })}
                </div>
                <div><p className="mb-2 text-xs text-muted-strong">{T.countsNote}</p>
                  <ul className="flex flex-wrap gap-2">{report.concepts.map((c) => <li key={c.concept}><button type="button" onClick={() => setDrawer({ concept: c.concept })} className="flex cursor-pointer items-center gap-2 rounded-full border border-line py-1 ps-3 pe-1 text-sm hover:border-gold"><span className="font-medium">{L.concepts[CONCEPT_IDS[c.concept]].name}</span><CStatusBadge status={c.status} label={T.cStatus[c.status]} small /></button></li>)}</ul></div>
                <div><h2 className="mb-3 text-lg font-bold">{T.recorded}</h2><JourneyTimeline lang={lang} report={report} /></div>
                {missing.length > 0 && <ul className="space-y-1 rounded-xl border border-dashed border-navy/30 bg-canvas p-4 text-sm">{missing.map((m) => <li key={m} className="flex gap-2"><CircleDashed size={15} className="mt-0.5 shrink-0 text-[#727b88]" aria-hidden />{m}</li>)}</ul>}
                <section>
                  <button type="button" onClick={() => setImprove(!improve)} aria-expanded={improve} className="mb-3 flex w-full cursor-pointer items-center justify-between text-start"><h2 className="text-lg font-bold">{T.improve.title}<span className="ms-3 text-sm font-normal text-muted-strong">{T.improve.intro}</span></h2><ChevronDown size={18} className={`transition-transform ${improve ? 'rotate-180' : ''}`} aria-hidden /></button>
                  {improve && <SolutionImprovement lang={lang} report={report} />}
                </section>
              </div>
            )}
            {tab === 1 && <ConceptMatrix lang={lang} report={report} onPick={(c) => setDrawer({ concept: c })} />}
            {tab === 2 && (
              <div className="space-y-5">
                <div role="tablist" className="inline-flex rounded-full border border-line bg-canvas p-1">{T.defense.view.map((v, i) => <button key={v} role="tab" aria-selected={dview === i} onClick={() => setDview(i)} className={`h-9 cursor-pointer rounded-full px-4 text-sm font-medium ${dview === i ? 'bg-navy text-white' : 'hover:bg-navy/5'}`}>{v}</button>)}</div>
                {dview === 0 ? <DefenseTimeline lang={lang} report={report} onOpen={(e) => setDrawer({ item: e })} /> : <TransferEvidence lang={lang} report={report} />}
              </div>
            )}
            {tab === 3 && <NextSteps lang={lang} report={report} reflect={reflect} setReflect={setReflect} onLesson={nav.lesson} onQuestion={nav.question} />}
          </div>
        </div>
        <Controls />
        <EvidenceDrawer target={drawer} report={report} lang={lang} onClose={() => setDrawer(null)} onOpen={setDrawer} nav={nav} />
      </div>

      {preview ? (
        <div className="fixed inset-0 z-[60] overflow-auto bg-canvas print:static print:overflow-visible print:bg-white" role="dialog" aria-modal="true" aria-label={T.previewPrint}>
          <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface px-6 py-3"><p className="font-bold">{T.previewPrint}</p><div className="flex gap-2"><Button variant="gold" onClick={doPrint}><Printer size={16} aria-hidden />{T.printNow}</Button><Button variant="secondary" onClick={() => setPreview(false)}><X size={16} aria-hidden />{T.closePreview}</Button></div></div>
          <div className="py-6 print:py-0"><ReportPrint lang={lang} report={report} reflect={reflect} /></div>
        </div>
      ) : <div className="print-only"><ReportPrint lang={lang} report={report} reflect={reflect} /></div>}
    </>
  )
}
