import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleAlert, FileSearch } from 'lucide-react'
import { ArchDiagram } from '../review/ArchDiagram'
import { CodeViewer } from '../review/CodeViewer'
import { StatusBadge } from '../review/StatusBadge'
import { Button, ButtonLink } from '../ui/Button'
import { reportContent } from '../../lib/reportContent'
import { REQ_IDS, REQ_STATUS, reviewContent } from '../../lib/reviewContent'
import { appHref } from '../../lib/router'
import type { Lang } from '../../lib/content'
import type { Report } from '../../lib/reportModel'

export function SolutionImprovement({ lang, report }: { lang: Lang; report: Report }) {
  const T = reportContent[lang].improve; const RV = reviewContent[lang]; const rtl = lang === 'ar'
  const [open, setOpen] = useState<string | null>(null)
  const Fwd = rtl ? ArrowLeft : ArrowRight
  if (!report.reviewViewed) return <p className="rounded-xl border border-dashed border-navy/30 bg-canvas p-5 text-sm text-muted-strong">{T.unavailable}</p>
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        {([1, 2] as const).map((v) => <div key={v} className="rounded-2xl border border-line bg-canvas p-3"><p className="mb-1 text-sm font-bold">{RV.ws.versions[v - 1]}</p><ArchDiagram lang={lang} version={v} compact /></div>)}
      </div>
      <ul className="divide-y divide-line rounded-xl border border-line">
        {T.rows.map(([label, a, b, fid]) => {
          const isOpen = open === fid; const hasCode = fid !== 'F7'
          return (
            <li key={fid}>
              <div className="grid items-center gap-2 px-4 py-3 md:grid-cols-[9rem_1fr_auto_1fr_auto]">
                <span className="text-sm font-bold">{label}</span>
                <span className="flex items-center gap-2 text-sm"><CircleAlert size={15} className="shrink-0 text-[#a23b34]" aria-hidden />{a}</span>
                <Fwd size={15} className="hidden text-muted md:block" aria-hidden />
                <span className="flex items-center gap-2 text-sm font-medium"><Check size={15} className={`shrink-0 ${fid === 'F7' ? 'text-[#8a6420]' : 'text-navy'}`} aria-hidden />{b}</span>
                {hasCode ? <Button variant="ghost" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : fid)}>{isOpen ? T.hide : T.show}</Button> : <span />}
              </div>
              {isOpen && <div className="slide-in grid gap-3 px-4 pb-4 md:grid-cols-2">{([1, 2] as const).map((v) => <div key={v}><p className="mb-1 text-xs font-bold text-muted-strong">{RV.ws.versions[v - 1]}</p><CodeViewer version={v} finding={fid} only={fid} /></div>)}</div>}
            </li>
          )
        })}
      </ul>
      <div>
        <p className="mb-2 text-sm font-bold">{T.reqStatus}</p>
        <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{REQ_IDS.map((r) => <li key={r} className="flex items-center gap-2 rounded-lg bg-canvas px-3 py-2 text-xs"><span className="w-6 font-bold text-gold-deep">{r}</span><StatusBadge status={REQ_STATUS[1][r]} label={RV.status[REQ_STATUS[1][r]]} compact /><Fwd size={12} className="text-muted" aria-hidden /><StatusBadge status={REQ_STATUS[2][r]} label={RV.status[REQ_STATUS[2][r]]} compact /></li>)}</ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-s-4 border-gold bg-gold/10 px-4 py-3"><p className="font-bold leading-relaxed">{T.statement}</p><ButtonLink href={`${appHref('review')}/results`} variant="secondary"><FileSearch size={15} aria-hidden />{T.openReview}</ButtonLink></div>
    </div>
  )
}
