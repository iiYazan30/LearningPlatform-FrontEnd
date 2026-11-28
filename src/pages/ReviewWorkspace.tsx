import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Code2, GitCompare, LayoutGrid, Network, ShieldQuestion } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { Button, ButtonLink } from '../components/ui/Button'
import { Bidi } from '../components/ui/Bidi'
import { StatusBadge } from '../components/review/StatusBadge'
import { ArchDiagram } from '../components/review/ArchDiagram'
import { CodeViewer } from '../components/review/CodeViewer'
import { FindingDetail } from '../components/review/FindingDetail'
import { COMP_FINDINGS, COMP_KIND, FINDING_IDS, PRIORITY, REQ_IDS, REQ_STATUS, reviewContent, type CompId, type Status, type Version } from '../lib/reviewContent'
import { sampleAnalysis } from '../lib/sampleAnalysis'
import { appHref } from '../lib/router'
import type { Lang } from '../lib/content'
import type { ReviewState } from '../lib/protoState'
import type { StageStatus } from '../components/ui/StepProgress'

const TAB_ICONS = [LayoutGrid, Network, Code2, GitCompare]
const RANK: Record<Status, number> = { not: 0, insufficient: 1, static: 1, partial: 2, met: 3 }
const CODE_FINDINGS = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F8']

export function ReviewWorkspace({ lang, statuses, stepLabel, stageName, state, setState, onStudy, initialTab = 0 }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; state: ReviewState; setState: (s: ReviewState) => void; onStudy: (concept: number) => void; initialTab?: number
}) {
  const R = reviewContent[lang]
  const w = R.ws
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const Bwd = rtl ? ArrowRight : ArrowLeft
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const A = sampleAnalysis[lang]
  const v = state.version
  const [tab, setTab] = useState(initialTab)
  const [fid, setFid] = useState<string>('F6')
  const [comp, setComp] = useState<CompId | null>(null)
  const [revFid, setRevFid] = useState('F6')
  const [prepOpen, setPrepOpen] = useState(true)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const last = tab === w.tabs.length - 1
  const patch = (p: Partial<ReviewState>) => setState({ ...state, ...p })
  useEffect(() => { if (!state.viewed) setState({ ...state, viewed: true }) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const goTab = (i: number) => { setTab(i); tabRefs.current[i]?.focus() }
  const onKey = (e: React.KeyboardEvent) => {
    const s = (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0) * (rtl ? -1 : 1)
    if (s) { e.preventDefault(); goTab((tab + s + w.tabs.length) % w.tabs.length) }
  }
  const openEvidence = (f: string) => { setFid(f); setTab(2) }
  const reasonKey = (f: string) => `${v}-${f}`
  const detail = (f: string) => <FindingDetail key={`${v}-${f}`} lang={lang} version={v} fid={f} reasoning={state.reasoning[reasonKey(f)] ?? ''} onReasoning={(t) => patch({ reasoning: { ...state.reasoning, [reasonKey(f)]: t } })} onStudy={onStudy} autoSim={initialTab > 0} />

  const counts = (['met', 'partial', 'not', 'insufficient'] as Status[]).map((s) => [s, REQ_IDS.filter((r) => REQ_STATUS[v][r] === s).length] as const)
  const staticCount = FINDING_IDS.filter((f) => R.findings[f].v[v].status === 'static').length
  const selComp: CompId = comp ?? (['sensors', 'app', 'buffer', 'writer', 'cache', 'db'] as CompId[]).find((c) => COMP_KIND[v][c] !== 'ok') ?? 'buffer'

  const versionSwitch = (
    <div role="radiogroup" aria-label={w.versionLabel} className="inline-flex rounded-full border border-line bg-canvas p-1">
      {([1, 2] as Version[]).map((n) => (
        <button key={n} role="radio" aria-checked={v === n} onClick={() => patch({ version: n })}
          className={`h-9 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors ${v === n ? 'bg-navy text-white shadow-soft' : 'hover:bg-navy/5'}`}>{w.versions[n - 1]}</button>
      ))}
    </div>
  )

  const panels = [
    // Overview
    <div key="o" className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-7">
          <div>
            <p className="text-sm text-muted-strong">{w.context}: <span className="font-bold text-navy">{A.title}</span> · Java · R1–R6</p>
            <h3 className="mb-3 mt-3 text-lg font-bold">{w.coverage}</h3>
            <div className="flex h-3 overflow-hidden rounded-full bg-line" role="img" aria-label={counts.map(([s, n]) => `${R.status[s]} ${n}`).join(', ')}>
              {counts.map(([s, n]) => n > 0 && <span key={s} style={{ flex: n }} className={s === 'met' ? 'bg-navy' : s === 'partial' ? 'bg-gold' : s === 'not' ? 'bg-[#a23b34]' : 'bg-[#727b88]'} />)}
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {counts.filter(([, n]) => n > 0).map(([s, n]) => <li key={s}><span className="font-bold tabular-nums">{nf.format(n)}</span> <span className="text-muted-strong">{R.status[s]}</span></li>)}
              {staticCount > 0 && <li><span className="font-bold tabular-nums">{nf.format(staticCount)}</span> <span className="text-muted-strong">{R.status.static}</span></li>}
            </ul>
          </div>
          <ul className="divide-y divide-line rounded-xl border border-line">
            {REQ_IDS.map((r, i) => (
              <li key={r} className="flex items-center gap-3 px-4 py-2.5">
                <span className="w-7 shrink-0 text-sm font-bold tabular-nums text-gold-deep">{r}</span>
                <span className="min-w-0 flex-1 text-sm leading-snug">{A.requirements[i].text}</span>
                <StatusBadge status={REQ_STATUS[v][r]} label={R.status[REQ_STATUS[v][r]]} compact />
              </li>
            ))}
          </ul>
          <div>
            <h3 className="mb-2 text-lg font-bold">{w.priorities}</h3>
            <ol className="space-y-2">
              {PRIORITY[v].slice(0, 3).map((f, i) => (
                <li key={f} className="flex items-start gap-3 rounded-xl bg-canvas p-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-xs font-bold">{nf.format(i + 1)}</span>
                  <div className="min-w-0 flex-1"><p className="font-medium leading-snug">{R.findings[f].title}</p><p className="text-sm text-muted-strong">{R.findings[f].step}</p></div>
                  <Button variant="ghost" onClick={() => openEvidence(f)} className="shrink-0 !px-3">{w.open}<ArrowUpRight size={14} className="rtl:-scale-x-100" aria-hidden /></Button>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold">{w.checklist}</h3>
            <p className="mb-2 text-sm text-muted-strong">{w.checklistNote}</p>
            <ul className="space-y-1.5">
              {R.checklist[v].map((c, i) => {
                const k = `${v}-${i}`; const on = !!state.checklist[k]
                return (
                  <li key={c}><button type="button" role="checkbox" aria-checked={on} onClick={() => patch({ checklist: { ...state.checklist, [k]: !on } })} className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-2 py-2 text-start hover:bg-canvas">
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 ${on ? 'border-gold bg-gold' : 'border-navy/40'}`}>{on && <span className="text-xs font-extrabold leading-none">✓</span>}</span>
                    <span className={`text-sm leading-snug ${on ? 'text-muted-strong line-through' : ''}`}>{c}</span></button></li>
                )
              })}
            </ul>
          </div>
          <p className="flex gap-2 rounded-xl border border-dashed border-navy/30 p-3 text-xs leading-relaxed text-muted-strong"><ShieldQuestion size={16} className="mt-0.5 shrink-0" aria-hidden /><span><span className="font-bold">{w.limits}. </span>{w.limitsBody}</span></p>
        </div>
      </div>

      <section className="rounded-2xl bg-canvas p-5" aria-labelledby="prep-h">
        <button type="button" onClick={() => setPrepOpen(!prepOpen)} aria-expanded={prepOpen} className="flex w-full cursor-pointer items-center justify-between text-start">
          <h3 id="prep-h" className="text-lg font-bold">{w.defense}</h3><ChevronDown size={18} className={`transition-transform ${prepOpen ? 'rotate-180' : ''}`} aria-hidden />
        </button>
        {prepOpen && (
          <div className="mt-3 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {w.defenseBlocks.map((b, i) => (
              <div key={b}><p className="mb-1.5 text-sm font-bold text-gold-deep">{b}</p>
                <ul className="space-y-1.5 text-sm leading-snug">{R.prep[v][i].map((x) => <li key={x} className="flex gap-2"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{x}</li>)}</ul></div>
            ))}
          </div>
        )}
      </section>
    </div>,

    // Architecture
    <div key="a" className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <h3 className="mb-1 text-lg font-bold">{R.arch.diagram}</h3>
        <p className="mb-3 text-sm text-muted-strong">{R.arch.select}</p>
        <div className="rounded-2xl border border-line bg-canvas p-3"><ArchDiagram lang={lang} version={v} selected={selComp} onSelect={(c) => { setComp(c); setFid(COMP_FINDINGS[c][0]) }} /></div>
      </div>
      <div className="lg:border-s lg:border-line lg:ps-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold">{R.arch.names[selComp]}</h3>
          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${COMP_KIND[v][selComp] === 'issue' ? 'border-[#a23b34]/50 bg-[#fbf1ef] text-[#8f2f29]' : COMP_KIND[v][selComp] === 'missing' ? 'border-dashed border-[#727b88] bg-canvas text-[#4a5362]' : COMP_KIND[v][selComp] === 'attention' ? 'border-gold bg-gold/20 text-[#5e430d]' : 'border-navy bg-navy text-white'}`}>{R.arch.legend[COMP_KIND[v][selComp]]}</span>
        </div>
        {COMP_FINDINGS[selComp].length > 1 && (
          <div className="mb-3 flex gap-2" role="tablist">{COMP_FINDINGS[selComp].map((f) => <button key={f} role="tab" aria-selected={fid === f} onClick={() => setFid(f)} className={`cursor-pointer rounded-full border px-3 py-1 text-sm font-medium ${fid === f ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{R.findings[f].title}</button>)}</div>
        )}
        {detail(COMP_FINDINGS[selComp].includes(fid) ? fid : COMP_FINDINGS[selComp][0])}
      </div>
    </div>,

    // Code evidence
    <div key="c" className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-2 text-sm text-muted-strong">{R.code.hint}</p>
        {fid === 'F7' ? (
          <div className="rounded-xl border border-line bg-surface p-5"><p className="mb-3 text-sm text-muted-strong">{R.detail.noCode}</p>
            {R.report[v].map((l, i) => i % 2 === 0 ? <p key={i} className="mt-2 text-sm font-bold">{l}</p> : <p key={i} className="text-sm text-muted-strong">{l}</p>)}</div>
        ) : <CodeViewer version={v} finding={fid} onPick={(f) => setFid(f)} />}
        <p className="mt-2 text-xs text-muted-strong">{R.detail.line}: <span className="inline-block h-2.5 w-5 rounded-sm bg-gold/40 align-middle" /> · {R.code.otherLines}: <span className="text-gold">•</span></p>
      </div>
      <div>
        <div className="mb-4 flex flex-wrap gap-1.5" role="tablist" aria-label={R.code.findings}>
          {FINDING_IDS.map((f) => (
            <button key={f} role="tab" aria-selected={fid === f} onClick={() => setFid(f)} title={R.findings[f].title}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors ${fid === f ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>
              {f}<StatusBadge status={R.findings[f].v[v].status} label="" compact />
            </button>
          ))}
        </div>
        {detail(fid)}
      </div>
    </div>,

    // Revisions
    <div key="r" className="space-y-8">
      <div className="rounded-xl border-s-4 border-gold bg-gold/10 px-4 py-3"><p className="font-bold">{R.rev.qualityTitle}</p><p className="mt-0.5 text-sm leading-relaxed">{R.rev.qualityBody}</p></div>
      <section>
        <h3 className="mb-2 text-lg font-bold">{R.rev.reqChanges}</h3>
        <ul className="divide-y divide-line rounded-xl border border-line">
          {REQ_IDS.map((r) => {
            const a = REQ_STATUS[1][r], b = REQ_STATUS[2][r]
            const tag = a === b ? R.rev.same : RANK[b] > RANK[a] ? R.rev.improved : R.rev.changed
            return (
              <li key={r} className="grid items-center gap-2 px-4 py-2.5 sm:grid-cols-[2rem_1fr_auto_auto_auto_6rem]">
                <span className="text-sm font-bold text-gold-deep">{r}</span>
                <span className="hidden text-sm sm:block">{A.requirements[REQ_IDS.indexOf(r)].text}</span>
                <StatusBadge status={a} label={R.status[a]} compact /><Fwd size={14} className="hidden text-muted sm:block" aria-hidden /><StatusBadge status={b} label={R.status[b]} compact />
                <span className={`text-xs font-bold ${tag === R.rev.improved ? 'text-gold-deep' : 'text-muted-strong'}`}>{tag}</span>
              </li>
            )
          })}
        </ul>
      </section>
      <section>
        <h3 className="mb-2 text-lg font-bold">{R.rev.architecture}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {([1, 2] as Version[]).map((n) => (
            <div key={n} className={`rounded-2xl border-2 p-3 ${v === n ? 'border-gold bg-surface' : 'border-line bg-canvas'}`}>
              <p className="mb-1 text-sm font-bold">{w.versions[n - 1]}</p><ArchDiagram lang={lang} version={n} compact />
            </div>
          ))}
        </div>
      </section>
      <section>
        <h3 className="mb-2 text-lg font-bold">{R.rev.codeChange}</h3>
        <div className="mb-3 flex flex-wrap gap-1.5" role="tablist">{CODE_FINDINGS.map((f) => <button key={f} role="tab" aria-selected={revFid === f} onClick={() => setRevFid(f)} className={`h-9 cursor-pointer rounded-full border px-3 text-sm font-medium ${revFid === f ? 'border-navy bg-navy text-white' : 'border-line hover:border-gold'}`}>{f} · {R.findings[f].title}</button>)}</div>
        <div className="grid gap-4 md:grid-cols-2">
          {([1, 2] as Version[]).map((n) => (
            <div key={n}><div className="mb-1 flex items-center gap-2"><p className="text-sm font-bold">{w.versions[n - 1]}</p><StatusBadge status={R.findings[revFid].v[n].status} label={R.status[R.findings[revFid].v[n].status]} compact /></div>
              <CodeViewer version={n} only={revFid} finding={revFid} /><p className="mt-1 text-xs leading-relaxed text-muted-strong"><Bidi text={R.findings[revFid].v[n].evidence} rtl={rtl} /></p></div>
          ))}
        </div>
      </section>
    </div>,
  ]

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={w.title}>
      <div className="-mt-5 mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-strong"><span className="rounded-full border border-gold bg-gold/10 px-2.5 py-0.5 font-medium text-gold-deep">{reviewContent[lang].upload.sampleBadge}</span>{R.banner.replace(/^[^.]*\.\s*/, '')}</p>
        <div className="flex items-center gap-2"><span className="text-sm text-muted-strong">{w.reviewing}</span>{versionSwitch}</div>
      </div>

      <div className="rounded-2xl border border-line bg-surface shadow-soft">
        <div role="tablist" aria-label={w.title} onKeyDown={onKey} className="flex gap-1 overflow-x-auto border-b border-line px-2 sm:px-4">
          {w.tabs.map((name, i) => {
            const Ic = TAB_ICONS[i]; const on = tab === i
            return (
              <button key={name} ref={(el) => { tabRefs.current[i] = el }} role="tab" id={`rtab-${i}`} aria-selected={on} aria-controls={`rpanel-${i}`} tabIndex={on ? 0 : -1} onClick={() => setTab(i)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2 px-3 py-4 text-[0.95rem] transition-colors sm:px-4 ${on ? 'font-bold text-navy' : 'font-medium text-muted-strong hover:text-navy'}`}>
                <Ic size={17} className={on ? 'text-gold-deep' : ''} aria-hidden />{name}{on && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-gold" aria-hidden />}
              </button>
            )
          })}
        </div>
        <div role="tabpanel" id={`rpanel-${tab}`} aria-labelledby={`rtab-${tab}`} className="min-h-[26rem] px-5 py-7 sm:px-8">{panels[tab]}</div>
        <div className="sticky bottom-[var(--dock,0px)] z-20 flex items-center justify-between gap-2 rounded-b-2xl border-t border-line bg-surface/95 px-3 py-3 sm:px-5">
          {tab === 0 ? <ButtonLink href={appHref('review')} variant="ghost" size="lg"><Bwd size={18} aria-hidden /><span className="hidden sm:inline">{w.back}</span></ButtonLink>
            : <Button variant="ghost" size="lg" onClick={() => goTab(tab - 1)}><Bwd size={18} aria-hidden /><span className="hidden sm:inline">{w.back}</span></Button>}
          <p className="hidden text-sm text-muted-strong md:block" aria-live="polite">{nf.format(tab + 1)} / {nf.format(w.tabs.length)} · {w.tabs[tab]}</p>
          <div className="flex items-center gap-2">
            {!last && <Button variant="secondary" size="lg" onClick={() => goTab(tab + 1)}>{w.next}<Fwd size={18} aria-hidden /></Button>}
            <ButtonLink href={appHref('defend')} variant="gold" size="lg">{w.toDefend}<Fwd size={18} aria-hidden /></ButtonLink>
          </div>
        </div>
      </div>
    </StagePage>
  )
}
