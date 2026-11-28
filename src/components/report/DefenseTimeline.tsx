import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '../ui/Button'
import { Bidi } from '../ui/Bidi'
import { reportContent } from '../../lib/reportContent'
import { defenseContent } from '../../lib/defenseContent'
import type { Lang } from '../../lib/content'
import type { EvItem, Report } from '../../lib/reportModel'

export function DefenseTimeline({ lang, report, onOpen }: { lang: Lang; report: Report; onOpen: (e: EvItem) => void }) {
  const T = reportContent[lang].defense; const Dr = reportContent[lang].drawer; const D = defenseContent[lang]; const rtl = lang === 'ar'
  const [open, setOpen] = useState<string | null>(report.groups.find((g) => g.attempted)?.qid ?? null)
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const items = new Map(report.concepts.flatMap((c) => c.evidence).map((e) => [e.id, e]))
  const s = report.stats
  if (report.groups.every((g) => !g.attempted)) return <p className="rounded-xl border border-dashed border-navy/30 bg-canvas p-5 text-sm text-muted-strong">{T.none}</p>
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-5 gap-2 text-center">{[s.attempted, s.independent, s.assisted, s.skipped, s.followups].map((n, i) => <div key={i} className="rounded-xl bg-canvas p-3"><dd className="text-2xl font-extrabold tabular-nums">{nf.format(n)}</dd><dt className="text-xs text-muted-strong">{T.stats[i]}</dt></div>)}</dl>
      <p className="text-xs text-muted-strong">{T.pathNote}</p>
      <ol className="relative space-y-2 border-s-2 border-gold/50 ps-6" aria-label={T.timeline}>
        {report.groups.map((g, i) => {
          const isOpen = open === g.qid
          const state = !g.attempted ? 'na' : g.main ? (g.main.assisted ? 'assisted' : 'independent') : g.skipped ? 'skipped' : 'pred'
          const label = state === 'na' ? T.notAnswered : state === 'assisted' ? D.room.assisted : state === 'independent' ? D.room.independent : state === 'skipped' ? D.room.skipped : D.room.prediction
          return (
            <li key={g.qid} className="relative">
              <span aria-hidden className={`absolute -start-[1.9rem] top-3 grid size-5 place-items-center rounded-full border-2 bg-surface text-[0.6rem] font-bold ${state === 'independent' ? 'border-navy bg-navy text-white' : state === 'assisted' ? 'border-gold bg-gold/30' : 'border-dashed border-[#9aa1ab] text-[#727b88]'}`}>{nf.format(i + 1)}</span>
              <div className="rounded-xl border border-line bg-surface">
                <button type="button" onClick={() => setOpen(isOpen ? null : g.qid)} aria-expanded={isOpen} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-start">
                  <span className="min-w-0 flex-1"><span className="block font-bold">{g.title}</span><span className="text-xs text-muted-strong">{D.room.types[g.type as 'code']}</span></span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${state === 'independent' ? 'border-navy bg-navy text-white' : state === 'assisted' ? 'border-gold bg-gold/20 text-[#5e430d]' : 'border-dashed border-[#727b88] text-[#4a5362]'}`}>{label}</span>
                  <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                {isOpen && (
                  <div className="slide-in space-y-2 px-4 pb-4">
                    {!g.attempted && <p className="text-sm text-muted-strong">{T.notAnswered}</p>}
                    {g.skipped && <p className="text-sm text-muted-strong">{D.room.skipped}</p>}
                    {g.prediction && <Rec lang={lang} kind={Dr.recordKind.prediction} text={g.prediction.text} tag={g.prediction.assisted ? D.room.assisted : D.room.independent} extra={Dr.original} onOpen={() => items.get(`p${g.qid}`) && onOpen(items.get(`p${g.qid}`)!)} openLabel={T.openEvidence} rtl={rtl} />}
                    {g.main && <Rec lang={lang} kind={Dr.recordKind[g.main.kind]} text={g.main.text} tag={g.main.assisted ? D.room.assisted : D.room.independent} extra={g.main.path ? `${D.room.paths[g.main.path]} · ${T.scripted}` : T.noPath} onOpen={() => items.get(`d${g.qid}`) && onOpen(items.get(`d${g.qid}`)!)} openLabel={T.openEvidence} rtl={rtl} />}
                    {g.follow.map((f, k) => <Rec key={k} lang={lang} kind={Dr.recordKind.followup} text={f.text} tag={f.assisted ? D.room.assisted : D.room.independent} extra={T.scripted} onOpen={() => items.get(`f${g.qid}${k}`) && onOpen(items.get(`f${g.qid}${k}`)!)} openLabel={T.openEvidence} rtl={rtl} />)}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Rec({ kind, text, tag, extra, onOpen, openLabel, rtl }: { lang: Lang; kind: string; text: string; tag: string; extra?: string; onOpen: () => void; openLabel: string; rtl: boolean }) {
  return (
    <div className="rounded-lg bg-canvas p-3 text-sm">
      <p className="mb-1 flex flex-wrap items-center gap-2 text-xs"><span className="font-bold text-gold-deep">{kind}</span><span className="rounded-full border border-navy/30 px-2 py-0.5 font-medium">{tag}</span>{extra && <span className="text-muted-strong">{extra}</span>}<Button variant="ghost" className="ms-auto !h-7 !px-2 text-xs" onClick={onOpen}>{openLabel}</Button></p>
      <p className="leading-relaxed"><Bidi text={text || '—'} rtl={rtl} /></p>
    </div>
  )
}
