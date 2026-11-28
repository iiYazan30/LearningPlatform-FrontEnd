import { CheckCircle2, ListChecks, LifeBuoy, SearchCheck, ShieldCheck, Shuffle, MessagesSquare } from 'lucide-react'
import { CStatusBadge, CellView } from './parts'
import { CONCEPT_IDS, learnContent } from '../../lib/learnContent'
import { reportContent } from '../../lib/reportContent'
import { COLS, type ColKey, type Report } from '../../lib/reportModel'
import type { Lang } from '../../lib/content'

const COL_ICON: Record<ColKey, typeof CheckCircle2> = { quiz: ListChecks, coach: LifeBuoy, review: SearchCheck, defInd: ShieldCheck, defAss: MessagesSquare, transfer: Shuffle }

export function ConceptMatrix({ lang, report, onPick }: { lang: Lang; report: Report; onPick: (concept: number) => void }) {
  const T = reportContent[lang]; const L = learnContent[lang]
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[56rem] border-separate border-spacing-0 text-start text-sm">
          <caption className="sr-only">{T.tabs[1]}</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky start-0 z-10 bg-surface px-3 py-2 text-start text-xs font-bold text-muted-strong">{T.concept}</th>
              {COLS.map((c) => { const I = COL_ICON[c]; return <th key={c} scope="col" className="px-2 py-2 text-start text-xs font-bold text-muted-strong"><span className="flex items-center gap-1.5"><I size={14} className="text-gold-deep" aria-hidden />{T.cols[c]}</span></th> })}
              <th scope="col" className="px-3 py-2 text-start text-xs font-bold text-muted-strong">{T.status}</th>
            </tr>
          </thead>
          <tbody>
            {report.concepts.map((r) => (
              <tr key={r.concept} className="group">
                <th scope="row" className="sticky start-0 z-10 border-t border-line bg-surface px-3 py-3 text-start font-bold group-hover:bg-canvas"><button type="button" onClick={() => onPick(r.concept)} className="cursor-pointer text-start underline decoration-gold decoration-2 underline-offset-4" title={T.inspect}>{L.concepts[CONCEPT_IDS[r.concept]].name}</button></th>
                {COLS.map((c) => <td key={c} className="border-t border-line px-2 py-3 group-hover:bg-canvas"><CellView cell={r.cells[c]} text={T.cell[r.cells[c].label] ?? ''} /></td>)}
                <td className="border-t border-line px-3 py-3 group-hover:bg-canvas"><button type="button" onClick={() => onPick(r.concept)} className="cursor-pointer" aria-label={`${T.inspect}: ${L.concepts[CONCEPT_IDS[r.concept]].name}`}><CStatusBadge status={r.status} label={T.cStatus[r.status]} small /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid gap-2 rounded-xl bg-canvas p-4 text-sm leading-relaxed text-muted-strong md:grid-cols-2">{T.matrixRules.map((r) => <li key={r} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{r}</li>)}</ul>
      <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label={T.status}>{(['independent', 'assisted', 'needs', 'insufficient', 'notassessed'] as const).map((s) => <li key={s} className="flex items-center gap-2 text-xs text-muted-strong"><CStatusBadge status={s} label={T.cStatus[s]} small />{T.cDesc[s]}</li>)}</ul>
    </div>
  )
}
