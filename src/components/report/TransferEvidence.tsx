import { useState } from 'react'
import { Check, FlaskConical, Lock, PenLine, Play } from 'lucide-react'
import { Button } from '../ui/Button'
import { Bidi } from '../ui/Bidi'
import { TransferRateSim } from '../sim/TransferRateSim'
import { OutageSim } from '../sim/OutageSim'
import { reportContent } from '../../lib/reportContent'
import { defenseContent } from '../../lib/defenseContent'
import type { Lang } from '../../lib/content'
import type { Report } from '../../lib/reportModel'

const latin = (s: string) => s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))

export function TransferEvidence({ lang, report }: { lang: Lang; report: Report }) {
  const T = reportContent[lang].transfer; const Dr = reportContent[lang].drawer; const D = defenseContent[lang]; const rtl = lang === 'ar'
  const [replay, setReplay] = useState<string | null>(null)
  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-strong">{T.intro}</p>
      {(['tA', 'tB'] as const).map((qid) => {
        const g = report.groups.find((x) => x.qid === qid); const S = qid === 'tA' ? T.A : T.B; const v = report.version
        const m = g?.main
        const attempted = !!g?.attempted && (g.prediction || m)
        const predNums = g?.prediction ? latin(g.prediction.text).match(/\d+/g)?.slice(0, 3).join(',') : ''
        const matched = qid === 'tA' && g?.prediction ? predNums === '12,8,4' : null
        const resp = m?.path ? D.q[qid].resp[v][m.path] : null
        const outcome = qid === 'tA' ? T.A.outcome : (T.B.outcome as Record<number, string>)[v]
        return (
          <section key={qid} className="overflow-hidden rounded-2xl border border-line bg-surface" aria-label={S.title}>
            <header className="flex flex-wrap items-center justify-between gap-2 bg-[radial-gradient(60%_160%_at_10%_0%,#3a3320,#0b1838_70%)] px-5 py-3 text-ivory-text"><h3 className="text-lg font-bold">{S.title}</h3><span className="rounded-full border border-gold/60 bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold">{D.room.hypothetical}</span></header>
            {!attempted ? (
              <div className="p-5"><p className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#727b88] bg-canvas px-3 py-1 text-sm font-medium text-[#4a5362]">{T.notAssessed}</p><p className="mt-2 text-sm text-muted-strong">{g?.skipped ? D.room.skipped : T.notAssessedBody}</p></div>
            ) : (
              <div className="space-y-4 p-5">
                <div className="grid gap-3 md:grid-cols-2">
                  <div><p className="text-xs font-bold text-muted-strong">{T.hypo}</p><p className="text-sm leading-relaxed">{S.change}</p></div>
                  <div><p className="text-xs font-bold text-muted-strong">{T.assumptions}</p><ul className="text-sm leading-relaxed text-muted-strong">{S.assume.map((a) => <li key={a}>· {a}</li>)}</ul></div>
                </div>
                <ol className="grid gap-3 md:grid-cols-3">
                  <li className="rounded-xl border border-line bg-canvas p-4"><p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-gold-deep"><Lock size={12} aria-hidden /><span className="grid size-5 place-items-center rounded-full bg-gold text-[0.65rem] text-navy">1</span>{T.predict}</p>
                    {g?.prediction ? <><p className="text-sm leading-relaxed"><Bidi text={g.prediction.text} rtl={rtl} /></p><p className="mt-2 text-xs font-medium text-muted-strong">{g.prediction.assisted ? T.assistedPred : T.independentPred}</p>
                      <p className="mt-1 text-xs font-bold">{matched === null ? T.predRecordedOnly : matched ? T.matched : T.differed}</p></> : <p className="text-sm text-muted-strong">—</p>}</li>
                  <li className="rounded-xl border border-line bg-canvas p-4"><p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-gold-deep"><FlaskConical size={12} aria-hidden /><span className="grid size-5 place-items-center rounded-full bg-gold text-[0.65rem] text-navy">2</span>{T.simulate}</p><p className="text-sm leading-relaxed">{outcome}</p>
                    <Button variant="secondary" className="mt-3" aria-expanded={replay === qid} onClick={() => setReplay(replay === qid ? null : qid)}><Play size={14} aria-hidden />{T.replay}</Button></li>
                  <li className="rounded-xl border border-line bg-canvas p-4"><p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-gold-deep"><PenLine size={12} aria-hidden /><span className="grid size-5 place-items-center rounded-full bg-gold text-[0.65rem] text-navy">3</span>{T.explain}</p>
                    {m ? <><p className="text-sm leading-relaxed"><Bidi text={m.text} rtl={rtl} /></p><p className="mt-2 text-xs font-medium text-muted-strong">{T.afterSim}{m.path ? ` · ${D.room.paths[m.path]}` : ''}</p></> : <p className="text-sm text-muted-strong">{T.notAssessedBody}</p>}</li>
                </ol>
                {replay === qid && <div className="slide-in rounded-2xl border border-line p-4"><p className="mb-3 text-xs text-muted-strong">{Dr.replayNote}</p>{qid === 'tA' ? <TransferRateSim lang={lang} /> : <OutageSim lang={lang} version={v} />}</div>}
                <div className="grid gap-3 md:grid-cols-2">
                  <p className="min-w-0 break-words text-sm"><span className="font-bold">{T.assist}: </span>{g && g.hints > 0 ? Dr.hints(g.hints) : T.noAssist}</p>
                  <p className="min-w-0 break-words text-sm"><span className="font-bold">{T.gaps}: </span>{m && (m.path !== 'supported' || m.assisted) && resp ? resp.follow : m ? T.noGaps : '—'}</p>
                </div>
                {qid === 'tA' && <p className="flex gap-2 rounded-lg bg-canvas px-3 py-2 text-xs leading-relaxed text-muted-strong"><Check size={14} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden />{T.A.note}</p>}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
