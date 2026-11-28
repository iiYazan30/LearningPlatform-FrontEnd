import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleHelp, Code2, FlaskConical, History, LayoutDashboard, Lightbulb, Lock, LogOut, Power, ScrollText, SkipForward, Sparkles } from 'lucide-react'
import { ExaminerStage } from '../components/defense/ExaminerStage'
import { VizPanel } from '../components/viz/VizPanel'
import { Button, ButtonLink } from '../components/ui/Button'
import { Bidi } from '../components/ui/Bidi'
import { ArchDiagram } from '../components/review/ArchDiagram'
import { CodeViewer } from '../components/review/CodeViewer'
import { QueueSim } from '../components/sim/QueueSim'
import { WriteFailureSim } from '../components/sim/WriteFailureSim'
import { CacheSim } from '../components/sim/CacheSim'
import { PerformanceSim } from '../components/sim/PerformanceSim'
import { TransferRateSim } from '../components/sim/TransferRateSim'
import { OutageSim } from '../components/sim/OutageSim'
import { ORDER, PATHS, QUESTIONS, defenseContent, type ExState, type Path } from '../lib/defenseContent'
import { ASSIGN_OF, reviewContent } from '../lib/reviewContent'
import { sampleAnalysis } from '../lib/sampleAnalysis'
import { buildSampleRecords } from '../lib/defenseSample'
import { appHref, go } from '../lib/router'
import type { Lang } from '../lib/content'
import type { DRecord, DefenseState } from '../lib/protoState'

type Flow = 'asking' | 'awaiting' | 'processing' | 'feedback'
type Phase = 'predict' | 'simulate' | 'explain' | 'answer'

function useTyped(text: string, key: string) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(text.length); return }
    setN(0)
    const words = text.split(' '); let i = 0
    const id = window.setInterval(() => { i++; setN(words.slice(0, i).join(' ').length); if (i >= words.length) window.clearInterval(id) }, 42)
    return () => window.clearInterval(id)
  }, [text, key])
  return text.slice(0, n)
}

/** Optional adaptations used by Direct Practice. Guided Defense passes nothing. */
export type RoomOpts = {
  order?: readonly string[]; endHref?: string; evidenceHref?: string | null; hideVersion?: boolean
  /** Typed answers are recorded but not assessed; only the scripted sample chips produce scripted feedback. */
  typedUnassessed?: { tag: string; body: string; hint: string }
}

export function DefenseRoom({ lang, state, setState, opts }: { lang: Lang; state: DefenseState; setState: (s: DefenseState) => void; opts?: RoomOpts }) {
  const D = defenseContent[lang]
  const R = D.room
  const rtl = lang === 'ar'
  const v = state.version
  const order = opts?.order ?? ORDER[state.duration]
  const endHref = opts?.endHref ?? `${appHref('defend')}/complete`
  const idx = Math.min(state.index, order.length - 1)
  const qid = order[idx]
  const meta = QUESTIONS.find((q) => q.id === qid)!
  const text = D.q[qid]
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const used = state.hints[qid] ?? 0
  const isTransfer = meta.type === 'transfer'
  const introOpen = isTransfer && !state.transferIntro

  const [phase, setPhase] = useState<Phase>(meta.pse ? 'predict' : 'answer')
  const [flow, setFlow] = useState<Flow>('asking')
  const [mainPath, setMainPath] = useState<Path | null>(null)
  const [follow, setFollow] = useState<'none' | 'open' | 'done'>('none')
  const [draft, setDraft] = useState('')
  const [samplePath, setSamplePath] = useState<Path | null>(null)
  const [pending, setPending] = useState<string | null>(null)
  const [nums, setNums] = useState(['', '', ''])
  const [tab, setTab] = useState(0)
  const [clarify, setClarify] = useState(false)
  const [override, setOverride] = useState<ExState | null>(null)
  const [expTab, setExpTab] = useState(0)
  const [power, setPower] = useState(false)
  const [typedDone, setTypedDone] = useState(false)
  const timers = useRef<number[]>([])
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)) }

  const prompt = meta.pse ? (phase === 'predict' ? text.predict![v] : phase === 'explain' ? text.explain! : text.prompt[v]) : text.prompt[v]
  const typed = useTyped(prompt, `${qid}-${phase}-${introOpen}`)

  // Reset for each new question.
  useEffect(() => {
    timers.current.forEach(window.clearTimeout); timers.current = []
    setPhase(meta.pse ? 'predict' : 'answer'); setMainPath(null); setFollow('none'); setDraft(''); setSamplePath(null); setPending(null); setNums(['', '', '']); setTab(0); setClarify(false); setPower(false); setExpTab(0); setTypedDone(false); setFlow('asking')
    later(() => setFlow('awaiting'), 1700)
    return () => { timers.current.forEach(window.clearTimeout) }
  }, [qid, state.version]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setFlow('asking'); later(() => setFlow('awaiting'), 1400) }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  const exState: ExState = override ?? (introOpen ? 'ready' : flow)
  const records = state.records
  const predRec = records.find((r) => r.qid === qid && r.kind === 'prediction')
  const locked = meta.pse && phase === 'predict'

  const commit = (add: DRecord[], extra: Partial<DefenseState> = {}) => setState({ ...state, ...extra, records: [...records, ...add] })
  const advance = (add: DRecord[] = []) => {
    if (idx >= order.length - 1) { setState({ ...state, records: [...records, ...add] }); go(endHref); return }
    setState({ ...state, records: [...records, ...add], index: idx + 1 })
  }
  const rec = (kind: DRecord['kind'], t: string, path: Path | null): DRecord => ({ qid, kind, text: t, path, assisted: used > 0, hints: used })

  const submitPrediction = () => {
    const nTxt = qid === 'tA' && nums.some(Boolean) ? `${R.transfer.predictLabels[0]} ${nums[0] || '?'} · ${R.transfer.predictLabels[1]} ${nums[1] || '?'} · ${R.transfer.predictLabels[2]} ${nums[2] || '?'}` : ''
    commit([rec('prediction', [nTxt, draft.trim()].filter(Boolean).join(' — ') || '—', null)])
    setFlow('processing'); later(() => { setPhase('simulate'); setFlow('awaiting'); setDraft(''); setSamplePath(null); setTab(0) }, 800)
  }
  const finishMain = (t: string, path: Path | null) => {
    const kind = !meta.pse ? 'independent' : isTransfer ? 'transfer' : 'postsim'
    commit([rec(kind, t, path)])
    setPending(null); setFlow('processing'); later(() => { if (path) setMainPath(path); else setTypedDone(true); setFlow('feedback') }, 900)
  }
  const submitMain = () => {
    const t = draft.trim(); if (!t) return
    if (samplePath) finishMain(t, samplePath); else if (opts?.typedUnassessed) finishMain(t, null); else setPending(t)
  }
  const submitFollow = () => {
    const t = draft.trim(); if (!t) return
    commit([rec('followup', t, null)]); setDraft(''); setFlow('processing'); later(() => { setFollow('done'); setFlow('feedback') }, 700)
  }
  const useHint = () => { if (used < text.hints.length) setState({ ...state, hints: { ...state.hints, [qid]: used + 1 } }) }
  const fillSample = (p: Path) => { setDraft(follow === 'open' ? text.followSample : text.resp[v][p].sample); setSamplePath(follow === 'open' ? null : p) }

  const goQ = (i: number) => { setState({ ...state, index: i }); }
  const loadSample = () => { const s = buildSampleRecords(lang, v, order); setState({ ...state, records: s.records, hints: s.hints, transferIntro: true, index: order.length - 1, fromSample: true }); go(endHref) }

  const resp = mainPath ? text.resp[v][mainPath] : null
  const pseSteps = ['predict', 'simulate', 'explain']
  const stepIdx = phase === 'predict' ? 0 : phase === 'simulate' ? 1 : 2
  const ctxMeta = reviewContent[lang]
  const assignQuote = sampleAnalysis[lang].evidence.find((e) => e.id === ASSIGN_OF[meta.finding])

  // ---- Visualization per question ----
  const cond = <div className="mb-3 flex flex-wrap gap-2">{R.viz.cond.map(([k, val]) => <span key={k} className="rounded-full border border-line bg-canvas px-3 py-1 text-sm"><span className="text-muted-strong">{k}: </span><span className="font-bold">{val}</span></span>)}</div>
  const lockCard = (
    <div className="rounded-2xl border-2 border-dashed border-navy/25 bg-canvas p-8 text-center">
      <Lock className="mx-auto text-gold-deep" size={28} aria-hidden />
      <p className="mx-auto mt-3 max-w-md font-medium">{R.locked}</p>
      {(qid === 'tA' || qid === 'tB') && <ul className="mx-auto mt-4 max-w-md space-y-1 text-start text-sm text-muted-strong">{(qid === 'tA' ? R.transfer.assumeA : R.transfer.assumeB).slice(0, 4).map((a) => <li key={a} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{a}</li>)}</ul>}
      {qid === 'q2' && <div className="mx-auto mt-4 max-w-md text-start"><CodeViewer version={v} finding="F6" only="F6" /></div>}
    </div>
  )
  const viz = () => {
    switch (meta.viz) {
      case 'queue': return <VizPanel title={D.q.q1.title} caption={R.viz.queueNote}><QueueSim lang={lang} /></VizPanel>
      case 'failure': return locked ? lockCard : <VizPanel title={ctxMeta.sim.failure.title} caption={ctxMeta.sim.note}><WriteFailureSim lang={lang} /></VizPanel>
      case 'arch': return (
        <VizPanel title={ctxMeta.arch.diagram} caption={R.viz.archNote}>
          <ArchDiagram lang={lang} version={v} selected="buffer" power={power} />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button variant={power ? 'primary' : 'secondary'} disabled={!mainPath} onClick={() => setPower(!power)} className="disabled:opacity-50"><Power size={16} aria-hidden />{power ? R.viz.powerOn : R.viz.powerOff}</Button>
            {!mainPath ? <span className="flex items-center gap-1.5 text-sm text-muted-strong"><Lock size={14} aria-hidden />{R.lockedPower}</span> : power && <p className="text-sm font-medium text-[#8f2f29]" aria-live="polite">{R.viz.powerLost(5)} {R.viz.powerNone}</p>}
          </div>
        </VizPanel>
      )
      case 'cache': return <VizPanel title={D.q.q4.title} caption={ctxMeta.upload.sampleBadge}><CacheSim lang={lang} /></VizPanel>
      case 'perf': return <VizPanel title={D.q.q5.title} caption={R.viz.conditions} assumptions={[learnContentPerfModel(lang)]} assumptionsLabel={R.transfer.assumptions}>{cond}<PerformanceSim lang={lang} initial={{ rate: 2, cap: 8, interval: 3 }} /></VizPanel>
      case 'transferA': return locked ? lockCard : (
        <VizPanel title={D.q.tA.title} caption={R.hypothetical} tag={R.hypothetical} assumptions={R.transfer.assumeA} assumptionsLabel={R.transfer.assumptions}>
          <div role="tablist" className="mb-4 inline-flex rounded-full border border-line bg-canvas p-1">{[R.transfer.run, R.transfer.experiment].map((l, i) => <button key={l} role="tab" aria-selected={expTab === i} onClick={() => setExpTab(i)} className={`h-9 cursor-pointer rounded-full px-4 text-sm font-medium ${expTab === i ? 'bg-navy text-white' : 'hover:bg-navy/5'}`}>{l}</button>)}</div>
          {expTab === 0 ? <TransferRateSim lang={lang} /> : <PerformanceSim lang={lang} initial={{ rate: 4, cap: 8, interval: 3 }} />}
        </VizPanel>
      )
      case 'transferB': return locked ? lockCard : (
        <VizPanel title={D.q.tB.title} caption={R.hypothetical} tag={R.hypothetical} assumptions={R.transfer.assumeB} assumptionsLabel={R.transfer.assumptions}><OutageSim lang={lang} version={v} /></VizPanel>
      )
    }
  }
  const tabs = [
    { Icon: LayoutDashboard, label: R.tabs[0], body: viz() },
    { Icon: Code2, label: R.tabs[1], body: (
      <div>{meta.finding && qid !== 'q5' ? <><p className="mb-2 text-sm text-muted-strong">{R.code.highlighted}</p><CodeViewer version={v} finding={meta.finding} /></> : <p className="text-sm text-muted-strong">{R.code.none}</p>}</div>) },
    { Icon: ScrollText, label: R.tabs[2], body: (
      <div className="space-y-3 text-sm leading-relaxed">
        <p><span className="rounded-full border border-navy/30 px-2.5 py-0.5 text-xs font-bold">{meta.req}</span></p>
        {assignQuote && <blockquote className="rounded-lg border-s-4 border-gold bg-canvas px-4 py-3"><span className="text-xs font-bold text-muted-strong">{R.evidence.assignment} · {assignQuote.id}</span><br />“{assignQuote.quote}”</blockquote>}
        <div className="rounded-lg bg-canvas px-4 py-3"><span className="text-xs font-bold text-muted-strong">{R.evidence.yours} · {meta.finding}</span><br /><Bidi text={ctxMeta.findings[meta.finding].v[v].evidence} rtl={rtl} /></div>
        {meta.refs.map((id) => { const r = ctxMeta.refs.find((x) => x.id === id)!; return <blockquote key={id} className="rounded-lg border-s-4 border-navy/40 bg-canvas px-4 py-3"><span className="text-xs font-bold text-muted-strong">{R.evidence.course} · {r.title} · {r.page}</span><br />“{r.quote}”</blockquote> })}
        {opts?.evidenceHref !== null && <ButtonLink href={opts?.evidenceHref ?? `${appHref('review')}/results`} variant="ghost">{R.evidence.openReview}</ButtonLink>}
      </div>) },
    { Icon: History, label: R.tabs[3], body: (
      records.length === 0 ? <p className="text-sm text-muted-strong">{R.noHistory}</p> : (
        <ol className="space-y-2.5">{records.map((r, i) => (
          <li key={i} className="rounded-xl border border-line bg-canvas p-3 text-sm">
            <p className="mb-1 flex flex-wrap items-center gap-2 text-xs"><span className="font-bold text-navy">{D.q[r.qid].title}</span><KindBadge r={r} R={R} />{r.kind === 'prediction' && <span className="inline-flex items-center gap-1 text-muted-strong"><Lock size={11} aria-hidden />{R.prediction1Note}</span>}</p>
            <p className="leading-relaxed">{r.text || '—'}</p>
          </li>))}</ol>)) },
  ]

  // ---- Banner ----
  const dots = order.map((id, i) => { const done = records.some((r) => r.qid === id && ['independent', 'postsim', 'transfer', 'skipped'].includes(r.kind)); return { id, i, done } })

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-lift">
        {/* Examiner banner */}
        <header className={`relative grid items-center gap-6 px-6 py-5 text-ivory-text xl:grid-cols-[auto_minmax(0,1fr)_16rem] ${isTransfer ? 'bg-[radial-gradient(60%_120%_at_20%_0%,#3a3320,#0b1838_65%)]' : 'bg-[radial-gradient(60%_120%_at_20%_0%,#14275a,#0b1838_65%)]'}`}>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <ExaminerStage state={exState} label={R.examiner} stateLabel={R.states[exState]} size={11.5} />
          <div className="min-w-0 self-center">
            {introOpen ? (
              <div className="rounded-2xl bg-surface p-5 text-navy"><p className="text-sm font-bold text-gold-deep">{R.types.transfer}</p><p className="mt-1 text-xl font-bold leading-snug">{R.transfer.intro}</p></div>
            ) : (
              <div className="rounded-2xl bg-surface p-5 text-navy shadow-lift">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-navy px-2.5 py-0.5 text-white">{R.types[meta.type]}</span>
                  <span className="rounded-full border border-navy/30 px-2.5 py-0.5">{R.req} {meta.req}</span>
                  {isTransfer && <span className="rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 text-gold-deep">{R.hypothetical}</span>}
                  <span className="ms-auto font-medium text-muted-strong">{R.scripted}</span>
                </div>
                <p className="min-h-[3.5rem] text-xl font-bold leading-snug xl:text-2xl" aria-label={prompt}><Bidi text={typed} rtl={rtl} /></p>
                {isTransfer && <p className="mt-1 text-sm text-gold-deep">{R.hypoNote}</p>}
              </div>
            )}
          </div>
          <div className="space-y-3 text-sm">
            <p className="font-bold">{R.questionOf(idx + 1, order.length)} <span className="font-normal text-ivory-text/70">· {R.sampleSeq}</span></p>
            <ol className="flex gap-1.5" aria-label={R.sampleSeq}>{dots.map((d) => <li key={d.id} className="flex-1"><button onClick={() => goQ(d.i)} aria-label={D.q[d.id].title} aria-current={d.i === idx ? 'step' : undefined} className={`h-2 w-full cursor-pointer rounded-full ${d.i === idx ? 'bg-gold' : d.done ? 'bg-ivory-text/80' : 'bg-white/20'} ${d.id.startsWith('t') ? 'outline outline-1 outline-gold/60' : ''}`} /></li>)}</ol>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => { setTab(3) }} className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/30 px-3 text-xs font-medium hover:border-gold"><History size={13} aria-hidden />{R.review}</button>
              <button onClick={() => go(endHref)} className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/30 px-3 text-xs font-medium hover:border-gold"><LogOut size={13} className="rtl:-scale-x-100" aria-hidden />{R.end}</button>
            </div>
          </div>
        </header>

        {introOpen ? (
          <div className="grid place-items-center bg-[radial-gradient(70%_100%_at_50%_0%,#fbf5e6,#faf8f3)] px-8 py-16 text-center">
            <Sparkles className="text-gold-deep" size={34} aria-hidden />
            <h2 className="mt-4 text-3xl font-extrabold">{R.transfer.title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-muted-strong">{R.hypoNote}</p>
            <ul className="mx-auto mt-5 max-w-xl space-y-1.5 text-start text-sm text-muted-strong">{R.pse.map((p, i) => <li key={p} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-xs font-bold text-navy">{nf.format(i + 1)}</span><span><span className="font-bold text-navy">{p}.</span> {R.pseHint[i]}</span></li>)}</ul>
            <Button variant="primary" size="lg" className="mt-8" onClick={() => setState({ ...state, transferIntro: true })}>{R.transfer.cta}<Fwd size={18} aria-hidden /></Button>
          </div>
        ) : (
          <div className="grid xl:grid-cols-[minmax(0,1fr)_27rem]">
            {/* Visual workspace */}
            <section className="min-w-0 space-y-4 p-5 xl:p-6" aria-label={R.tabs[0]}>
              <div role="tablist" className="flex gap-1 border-b border-line">
                {tabs.map(({ Icon, label }, i) => (
                  <button key={label} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`relative flex cursor-pointer items-center gap-2 px-4 py-3 text-[0.95rem] ${tab === i ? 'font-bold text-navy' : 'font-medium text-muted-strong hover:text-navy'}`}>
                    <Icon size={16} className={tab === i ? 'text-gold-deep' : ''} aria-hidden />{label}{tab === i && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-gold" aria-hidden />}
                  </button>
                ))}
              </div>
              <div role="tabpanel" className="min-h-[24rem]">{tabs[tab].body}</div>
            </section>

            {/* Answer column */}
            <aside className="space-y-4 border-s border-line bg-canvas/60 p-5 xl:p-6" aria-label={R.answer}>
              {meta.pse && (
                <ol className="flex items-center" aria-label="Predict, Simulate, Explain">
                  {R.pse.map((p, i) => (
                    <li key={p} className="flex flex-1 items-center last:flex-none">
                      <span className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${i === stepIdx ? 'bg-navy text-white' : i < stepIdx ? 'bg-gold text-navy' : 'border border-line text-muted-strong'}`} aria-current={i === stepIdx ? 'step' : undefined}>
                        {i < stepIdx ? <Check size={14} strokeWidth={3} aria-hidden /> : <span className="tabular-nums">{nf.format(i + 1)}</span>}{p}
                      </span>
                      {i < 2 && <span className={`mx-1 h-0.5 flex-1 rounded-full ${i < stepIdx ? 'bg-gold' : 'bg-line'}`} aria-hidden />}
                    </li>
                  ))}
                </ol>
              )}
              {meta.pse && <p className="text-sm text-muted-strong">{R.pseHint[stepIdx]}</p>}

              {predRec && (phase === 'simulate' || phase === 'explain' || mainPath) && (
                <div className="rounded-xl border border-dashed border-navy/30 bg-surface p-3 text-sm"><p className="mb-0.5 flex items-center gap-1.5 text-xs font-bold text-muted-strong"><Lock size={12} aria-hidden />{R.prediction1}</p><p className="leading-relaxed">{predRec.text}</p></div>
              )}

              {/* Composer states */}
              {phase === 'simulate' && flow !== 'processing' ? (
                <div className="rounded-2xl border border-line bg-surface p-4"><p className="mb-3 flex items-center gap-2 font-bold"><FlaskConical size={17} className="text-gold-deep" aria-hidden />{R.pse[1]}</p><p className="mb-4 text-sm text-muted-strong">{R.pseHint[1]}</p><Button size="lg" className="w-full" onClick={() => setPhase('explain')}>{R.continueExplain}<Fwd size={18} aria-hidden /></Button></div>
              ) : flow === 'feedback' && typedDone && opts?.typedUnassessed ? (
                <div className="slide-in space-y-3 rounded-2xl border border-line bg-surface p-4">
                  <p className="flex flex-wrap items-center gap-2 text-xs font-bold"><span className="rounded-full border border-dashed border-navy/40 px-2.5 py-0.5 text-muted-strong">{opts.typedUnassessed.tag}</span>{used > 0 && <span className="rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 text-gold-deep">{R.assisted}</span>}</p>
                  <p className="leading-relaxed">{opts.typedUnassessed.body}</p>
                  <p className="text-sm text-muted-strong">{opts.typedUnassessed.hint}</p>
                  <Button onClick={() => advance()}>{idx >= order.length - 1 ? R.finish : R.next}<Fwd size={16} aria-hidden /></Button>
                </div>
              ) : flow === 'feedback' && resp ? (
                <div className="slide-in space-y-3 rounded-2xl border border-gold/60 bg-surface p-4">
                  <p className="flex flex-wrap items-center gap-2 text-xs font-bold"><span className="rounded-full bg-navy px-2.5 py-0.5 text-white">{R.paths[mainPath!]}</span><span className="rounded-full border border-dashed border-navy/40 px-2.5 py-0.5 text-muted-strong">{R.scripted}</span>{used > 0 && <span className="rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 text-gold-deep">{R.assisted}</span>}</p>
                  <p className="leading-relaxed"><span className="font-bold">{R.feedback}. </span>{resp.reply}</p>
                  {follow !== 'done' && <div className="rounded-xl border-s-4 border-gold bg-gold/10 px-3 py-2"><p className="text-xs font-bold text-gold-deep">{R.followUp}</p><p className="font-medium leading-relaxed">{resp.follow}</p></div>}
                  <div className="flex flex-wrap gap-2">
                    {follow === 'none' && <Button variant="secondary" onClick={() => { setFollow('open'); setDraft(''); setSamplePath(null); setFlow('awaiting') }}>{R.answerFollow}</Button>}
                    <Button onClick={() => advance()}>{idx >= order.length - 1 ? R.finish : R.next}<Fwd size={16} aria-hidden /></Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {flow === 'processing' ? <p className="rounded-xl bg-surface p-4 text-sm font-medium" role="status">{R.states.processing}…</p> : (
                    <>
                      <label htmlFor="ans" className="text-sm font-bold">{follow === 'open' ? R.followUp : phase === 'predict' ? R.pse[0] : R.answer}</label>
                      {follow === 'open' && resp && <p className="rounded-lg bg-gold/10 px-3 py-2 text-sm">{resp.follow}</p>}
                      {phase === 'predict' && qid === 'tA' && (
                        <div className="grid grid-cols-3 gap-2">{R.transfer.predictLabels.map((l, i) => (
                          <label key={l} className="text-xs font-medium text-muted-strong">{l}<input inputMode="numeric" value={nums[i]} onChange={(e) => setNums(nums.map((x, j) => (j === i ? e.target.value.replace(/\D/g, '').slice(0, 3) : x)))} className="mt-1 h-10 w-full rounded-lg border border-line bg-surface px-3 text-center text-lg font-bold tabular-nums text-navy focus:border-gold focus:outline-none" /></label>))}</div>
                      )}
                      {phase === 'explain' && qid === 'tB' && <ul className="space-y-1 text-sm text-muted-strong">{R.transfer.explainB.map((t) => <li key={t} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{t}</li>)}</ul>}
                      <textarea id="ans" rows={5} value={draft} onChange={(e) => { setDraft(e.target.value); if (samplePath && e.target.value !== text.resp[v][samplePath].sample) setSamplePath(null) }} placeholder={follow === 'open' ? R.followPlaceholder : R.placeholder}
                        className="w-full resize-none rounded-xl border border-line bg-surface p-3 leading-relaxed placeholder:text-muted focus:border-gold focus:outline-none" />
                      {pending && (
                        <div className="rounded-xl border border-gold bg-gold/10 p-3"><p className="mb-2 text-sm">{R.pickPath}</p><div className="flex flex-wrap gap-2">{PATHS.map((p) => <Button key={p} variant="secondary" onClick={() => finishMain(pending, p)}>{R.sampleNames[p]}</Button>)}</div></div>
                      )}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-medium text-muted-strong">{R.samples}</span>
                        {follow === 'open' ? <button onClick={() => fillSample('supported')} className="h-7 cursor-pointer rounded-full border border-dashed border-navy/40 px-3 text-xs font-medium hover:border-gold">{R.sampleNames.supported}</button>
                          : phase === 'predict' ? <button onClick={() => { if (qid === 'tA') { setNums(['12', '8', '4']); setDraft('') } else setDraft(text.samplePred?.[v] ?? '') }} className="h-7 cursor-pointer rounded-full border border-dashed border-navy/40 px-3 text-xs font-medium hover:border-gold">{R.pse[0]}</button>
                          : PATHS.map((p) => <button key={p} onClick={() => fillSample(p)} className={`h-7 cursor-pointer rounded-full border border-dashed px-3 text-xs font-medium hover:border-gold ${samplePath === p ? 'border-navy bg-navy text-white' : 'border-navy/40'}`}>{R.sampleNames[p]}</button>)}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Button variant="secondary" disabled={used >= text.hints.length} onClick={useHint} className="disabled:opacity-40"><Lightbulb size={15} aria-hidden />{R.hint}{used > 0 ? ` ${nf.format(used)}/${nf.format(text.hints.length)}` : ''}</Button>
                        <Button variant="ghost" onClick={() => setClarify(!clarify)} aria-pressed={clarify}><CircleHelp size={15} aria-hidden />{R.clarify}</Button>
                        <Button variant="ghost" onClick={() => advance([rec('skipped', '', null)])}><SkipForward size={15} className="rtl:-scale-x-100" aria-hidden />{R.skip}</Button>
                      </div>
                      <Button size="lg" className="w-full" disabled={phase === 'predict' ? !(draft.trim() || nums.some(Boolean)) : !draft.trim()} onClick={phase === 'predict' ? submitPrediction : follow === 'open' ? submitFollow : submitMain}>
                        {phase === 'predict' ? R.submitPrediction : R.submit}<Fwd size={18} aria-hidden />
                      </Button>
                    </>
                  )}
                </div>
              )}

              {clarify && <div className="slide-in rounded-xl border border-line bg-surface p-3 text-sm leading-relaxed"><p className="font-bold">{R.clarification}</p><p className="text-muted-strong">{R.clarifyBody}</p>{assignQuote && <p className="mt-2 border-s-4 border-gold ps-3">“{assignQuote.quote}”</p>}</div>}
              {used > 0 && (
                <div className="space-y-2" aria-live="polite">
                  <p className="text-xs text-gold-deep">{R.hintNote}</p>
                  {text.hints.slice(0, used).map((h, i) => <p key={h} className="slide-in rounded-xl border-s-4 border-gold bg-gold/10 px-3 py-2 text-sm leading-relaxed"><span className="font-bold text-gold-deep">{R.hintTag(i + 1)} · </span>{h}</p>)}
                </div>
              )}
            </aside>
          </div>
        )}
      </div>

      <ProtoControls lang={lang} state={state} setState={setState} order={order} idx={idx} override={override} setOverride={setOverride} goQ={goQ} loadSample={loadSample} hideVersion={opts?.hideVersion} />
    </div>
  )
}

function learnContentPerfModel(lang: Lang) { return defenseContentPerf[lang] }
const defenseContentPerf: Record<Lang, string> = { en: 'Simplified model: readings arrive evenly, the buffer starts empty, and only a successful flush empties it.', ar: 'نموذج مبسّط: تصل القراءات بانتظام، ويبدأ المخزن فارغًا، ولا يُفرَّغ إلا بتفريغ ناجح.' }

function KindBadge({ r, R }: { r: DRecord; R: (typeof defenseContent)['en']['room'] }) {
  const label = r.kind === 'independent' ? (r.assisted ? R.assisted : R.independent) : r.kind === 'prediction' ? R.prediction : r.kind === 'postsim' ? R.postsim : r.kind === 'transfer' ? R.transferKind : r.kind === 'followup' ? R.followup : R.skipped
  return <span className={`rounded-full border px-2 py-0.5 font-bold ${r.assisted ? 'border-gold bg-gold/15 text-gold-deep' : 'border-navy/30'}`}>{label}{r.assisted && r.kind !== 'independent' ? ` · ${R.assisted}` : ''}</span>
}

function ProtoControls({ lang, state, setState, order, idx, override, setOverride, goQ, loadSample, hideVersion }: {
  lang: Lang; state: DefenseState; setState: (s: DefenseState) => void; order: readonly string[]; idx: number; override: ExState | null; setOverride: (s: ExState | null) => void; goQ: (i: number) => void; loadSample: () => void; hideVersion?: boolean
}) {
  const D = defenseContent[lang]; const P = D.prep; const R = D.room
  const states: ExState[] = ['ready', 'asking', 'awaiting', 'processing', 'feedback', 'completed']
  return (
    <section className="rounded-2xl border border-dashed border-navy/30 bg-surface px-5 py-4" aria-label={P.controls}>
      <p className="text-sm font-bold">{P.controls}</p><p className="mb-3 text-xs text-muted-strong">{P.controlsNote}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex flex-wrap items-center gap-1.5"><span className="text-sm text-muted-strong">{P.jumpTo}</span>
          {order.map((id, i) => <button key={id} onClick={() => goQ(i)} className={`h-8 cursor-pointer rounded-full border px-3 text-xs font-medium ${i === idx ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{id.replace('q', 'Q').replace('tA', 'A').replace('tB', 'B')}</button>)}</div>
        <div className="flex flex-wrap items-center gap-1.5"><span className="text-sm text-muted-strong">{R.examiner}</span>
          <button onClick={() => setOverride(null)} className={`h-8 cursor-pointer rounded-full border px-3 text-xs font-medium ${override === null ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>Auto</button>
          {states.map((s) => <button key={s} onClick={() => setOverride(s)} className={`h-8 cursor-pointer rounded-full border px-3 text-xs font-medium ${override === s ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{R.states[s]}</button>)}</div>
        {!hideVersion && <div className="flex items-center gap-1.5"><span className="text-sm text-muted-strong">{P.submission}</span>
          {([1, 2] as const).map((n) => <button key={n} onClick={() => setState({ ...state, version: n })} className={`h-8 cursor-pointer rounded-full border px-3 text-xs font-medium ${state.version === n ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{P.versions[n - 1]}</button>)}</div>}
        <Button variant="secondary" onClick={loadSample}>{R.sampleLoaded}</Button>
      </div>
    </section>
  )
}
