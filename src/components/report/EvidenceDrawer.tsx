import { useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, FileSearch, Lock, Play, X } from 'lucide-react'
import { CStatusBadge } from './parts'
import { StatusBadge } from '../review/StatusBadge'
import { Button } from '../ui/Button'
import { Bidi } from '../ui/Bidi'
import { CodeViewer } from '../review/CodeViewer'
import { ArchDiagram } from '../review/ArchDiagram'
import { QueueSim } from '../sim/QueueSim'
import { WriteFailureSim } from '../sim/WriteFailureSim'
import { CacheSim } from '../sim/CacheSim'
import { PerformanceSim } from '../sim/PerformanceSim'
import { TransferRateSim } from '../sim/TransferRateSim'
import { OutageSim } from '../sim/OutageSim'
import { reportContent } from '../../lib/reportContent'
import { CONCEPT_IDS, learnContent } from '../../lib/learnContent'
import { defenseContent, QUESTIONS } from '../../lib/defenseContent'
import { reviewContent, REQ_OF } from '../../lib/reviewContent'
import type { Lang } from '../../lib/content'
import type { EvItem, Report } from '../../lib/reportModel'

export type DrawerTarget = { concept: number } | { item: EvItem } | null
type Nav = { lesson: (c: number) => void; review?: () => void; question?: (qid: string) => void }

function Replay({ qid, lang, version }: { qid: string; lang: Lang; version: 1 | 2 }) {
  switch (qid) {
    case 'q1': return <QueueSim lang={lang} />
    case 'q2': return <WriteFailureSim lang={lang} />
    case 'q3': return <ArchDiagram lang={lang} version={version} selected="buffer" />
    case 'q4': return <CacheSim lang={lang} />
    case 'q5': return <PerformanceSim lang={lang} initial={{ rate: 2, cap: 8, interval: 3 }} />
    case 'tA': return <TransferRateSim lang={lang} />
    case 'tB': return <OutageSim lang={lang} version={version} />
    default: return null
  }
}

export function EvidenceDrawer({ target, report, lang, onClose, onOpen, nav }: { target: DrawerTarget; report: Report; lang: Lang; onClose: () => void; onOpen: (t: DrawerTarget) => void; nav: Nav }) {
  const T = reportContent[lang]; const Dr = T.drawer; const L = learnContent[lang]; const D = defenseContent[lang]; const RV = reviewContent[lang]
  const rtl = lang === 'ar'; const Back = rtl ? ChevronRight : ChevronLeft
  const ref = useRef<HTMLButtonElement>(null)
  const [replay, setReplay] = useState(false)
  useEffect(() => {
    if (!target) return
    ref.current?.focus(); setReplay(false)
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k)
  }, [target]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!target) return null

  const body = 'concept' in target ? (() => {
    const row = report.concepts[target.concept]; const name = L.concepts[CONCEPT_IDS[target.concept]].name
    return (
      <div className="space-y-4">
        <div><h3 className="text-xl font-bold">{name}</h3><div className="mt-2"><CStatusBadge status={row.status} label={T.cStatus[row.status]} /></div><p className="mt-2 text-sm text-muted-strong">{T.cDesc[row.status]}</p></div>
        {row.evidence.length === 0 ? <p className="rounded-xl bg-canvas p-4 text-sm text-muted-strong">{T.noEvidence}</p> : (
          <ul className="space-y-2">{row.evidence.map((e) => (
            <li key={e.id}><button type="button" onClick={() => onOpen({ item: e })} className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-line px-4 py-3 text-start hover:border-gold">
              <span className="min-w-0 flex-1"><span className="block text-xs font-bold text-gold-deep">{Dr.kind[e.kind]}{e.kind === 'defense' || e.kind === 'transfer' ? ` · ${e.title}` : ''}</span><span className="line-clamp-2 text-sm"><Bidi text={e.response || '—'} rtl={rtl} /></span></span>
              <span className="shrink-0 text-xs text-muted-strong">{e.assisted ? Dr.assisted : e.kind === 'defense' || e.kind === 'transfer' ? Dr.independent : ''}</span></button></li>))}</ul>
        )}
        <Button variant="secondary" onClick={() => nav.lesson(target.concept)}><BookOpen size={16} aria-hidden />{Dr.openLesson}</Button>
      </div>
    )
  })() : (() => {
    const e = target.item; const m = e.qid ? QUESTIONS.find((q) => q.id === e.qid) : undefined
    const rec = e.qid ? report.groups.find((g) => g.qid === e.qid) : undefined
    const sib = e.qid ? report.concepts.flatMap((c) => c.evidence).filter((x) => x.qid === e.qid && x.id !== e.id) : []
    const isPred = e.id.startsWith('p'); const isFollow = e.id.startsWith('f')
    const rkind = isPred ? 'prediction' : isFollow ? 'followup' : rec?.main ? rec.main.kind : ''
    const reply = e.qid && e.path && !isPred && !isFollow ? D.q[e.qid].resp[e.version][e.path].reply : null
    const hasCode = !!(m && m.finding && ['q1', 'q2', 'q4', 'q5', 'tA', 'tB'].includes(m.id) && m.id !== 'q5')
    const fid = e.fid ?? m?.finding
    return (
      <div className="space-y-4">
        <button type="button" onClick={() => onOpen({ concept: e.concept })} className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-gold-deep"><Back size={15} aria-hidden />{L.concepts[CONCEPT_IDS[e.concept]].name}</button>
        <div>
          <p className="text-xs font-bold text-gold-deep">{Dr.kind[e.kind]}{rkind && Dr.recordKind[rkind] ? ` · ${Dr.recordKind[rkind]}` : ''}</p>
          <h3 className="mt-0.5 text-xl font-bold leading-snug">{e.title}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-bold">
            {(e.kind === 'defense' || e.kind === 'transfer') && <span className={`rounded-full border px-2.5 py-0.5 ${e.assisted ? 'border-gold bg-gold/15 text-gold-deep' : 'border-navy bg-navy text-white'}`}>{e.assisted ? Dr.assisted : Dr.independent}</span>}
            {e.req && <span className="rounded-full border border-navy/30 px-2.5 py-0.5">{Dr.requirement} {e.req}</span>}
            <span className="rounded-full border border-line px-2.5 py-0.5">{Dr.version}: {e.version}</span>
            <span className="rounded-full border border-line px-2.5 py-0.5">{e.hints > 0 ? Dr.hints(e.hints) : Dr.noHints}</span>
            {e.status && <StatusBadge status={e.status} label={RV.status[e.status]} compact />}
          </div>
        </div>
        <div className="rounded-xl bg-canvas p-4"><p className="mb-1 text-xs font-bold text-muted-strong">{Dr.question}</p><p className="leading-relaxed"><Bidi text={e.question} rtl={rtl} /></p></div>
        <div className="rounded-xl border-s-4 border-gold bg-gold/10 p-4"><p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-gold-deep">{isPred && <Lock size={12} aria-hidden />}{isPred ? Dr.original : e.kind === 'defense' && rec?.prediction && !isFollow ? Dr.later : Dr.response}</p><p className="leading-relaxed"><Bidi text={e.response || '—'} rtl={rtl} /></p>
          {e.correct !== undefined && e.correct !== null && <p className="mt-2 text-sm font-bold">{e.correct ? Dr.correct : Dr.incorrect}</p>}
          {(e.kind === 'defense' || e.kind === 'transfer') && !isPred && !e.path && !isFollow && <p className="mt-2 text-xs text-muted-strong">{Dr.unassessed}</p>}</div>
        {reply && <div className="rounded-xl border border-dashed border-navy/30 p-4"><p className="mb-1 text-xs font-bold text-muted-strong">{Dr.feedback}</p><p className="text-sm leading-relaxed">{reply}</p></div>}
        {sib.length > 0 && <div><p className="mb-1 text-xs font-bold text-muted-strong">{T.defense.title}</p><div className="flex flex-wrap gap-2">{sib.map((s) => <button key={s.id} type="button" onClick={() => onOpen({ item: s })} className="cursor-pointer rounded-full border border-line px-3 py-1 text-sm hover:border-gold">{s.id.startsWith('p') ? Dr.recordKind.prediction : s.id.startsWith('f') ? Dr.recordKind.followup : Dr.recordKind.postsim}</button>)}</div></div>}
        {hasCode && fid && ['F2', 'F3', 'F4', 'F5', 'F6'].includes(fid) && <div><p className="mb-1 text-xs font-bold text-muted-strong">{Dr.code}</p><CodeViewer version={e.version} finding={fid} only={fid} /></div>}
        {m?.comp && <div><p className="mb-1 text-xs font-bold text-muted-strong">{Dr.component}</p><div className="rounded-xl border border-line bg-canvas p-2"><ArchDiagram lang={lang} version={e.version} selected={m.comp as 'buffer'} compact /></div></div>}
        {e.qid && (
          <div>
            <Button variant={replay ? 'primary' : 'secondary'} aria-expanded={replay} onClick={() => setReplay(!replay)}><Play size={15} aria-hidden />{Dr.replay}</Button>
            {replay && <div className="slide-in mt-3 rounded-2xl border border-line bg-surface p-4"><p className="mb-3 text-xs text-muted-strong">{Dr.replayNote}</p><Replay qid={e.qid} lang={lang} version={e.version} /></div>}
          </div>
        )}
        <p className="rounded-xl border border-dashed border-navy/25 p-3 text-xs leading-relaxed text-muted-strong"><span className="font-bold">{Dr.limits}. </span>{Dr.limit[e.kind]}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => nav.lesson(e.concept)}><BookOpen size={15} aria-hidden />{Dr.openLesson}</Button>
          {fid && nav.review && <Button variant="secondary" onClick={nav.review}><FileSearch size={15} aria-hidden />{Dr.openFinding}{REQ_OF[fid] ? ` · ${REQ_OF[fid]}` : ''}</Button>}
          {e.qid && nav.question && <Button variant="ghost" onClick={() => nav.question!(e.qid!)}>{Dr.openDefense}</Button>}
        </div>
      </div>
    )
  })()

  return (
    <div className="no-print fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={Dr.title}>
      <button aria-label={Dr.close} onClick={onClose} className="absolute inset-0 cursor-default bg-navy/35" />
      <div className="absolute inset-y-0 end-0 flex w-[min(34rem,94vw)] flex-col border-s border-line bg-surface shadow-lift">
        <div className="flex items-center justify-between border-b border-line px-5 py-4"><h2 className="text-lg font-bold">{Dr.title}</h2><button ref={ref} onClick={onClose} aria-label={Dr.close} className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-navy/5"><X size={18} aria-hidden /></button></div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{body}</div>
      </div>
    </div>
  )
}
