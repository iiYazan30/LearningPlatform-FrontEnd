import { Scale } from 'lucide-react'
import { ArchDiagram } from '../review/ArchDiagram'
import { CodeViewer } from '../review/CodeViewer'
import { reportContent } from '../../lib/reportContent'
import { CONCEPT_IDS, learnContent } from '../../lib/learnContent'
import { QUESTIONS, defenseContent } from '../../lib/defenseContent'
import { REQ_IDS, REQ_STATUS, reviewContent } from '../../lib/reviewContent'
import { appContent } from '../../lib/appContent'
import { sampleAnalysis } from '../../lib/sampleAnalysis'
import { COLS, type Report } from '../../lib/reportModel'
import type { ReflectState } from '../../lib/protoState'
import type { Lang } from '../../lib/content'

/** Print-friendly report. No navigation, simulation controls or decorative backgrounds. */
export function ReportPrint({ lang, report, reflect }: { lang: Lang; report: Report; reflect: ReflectState }) {
  const T = reportContent[lang]; const P = T.print; const L = learnContent[lang]; const D = defenseContent[lang]; const RV = reviewContent[lang]
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en')
  const names = appContent[lang].shell.stages
  const h = 'mt-7 border-b-2 border-gold pb-1 text-lg font-extrabold'
  const notes = reflect.includeNotes && Object.values(reflect.notes).some((x) => x.trim())
  return (
    <article className="print-sheet mx-auto max-w-[210mm] bg-white p-10 text-[12.5px] leading-relaxed text-navy">
      <header className="flex items-center justify-between border-b-2 border-navy pb-4">
        <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-navy text-gold"><Scale size={20} aria-hidden /></span><div><p className="text-xl font-extrabold">{appContent[lang].shell.brand}</p><p className="text-xs text-muted-strong">{P.generated}</p></div></div>
        <div className="text-end"><p className="text-lg font-extrabold">{P.title}</p><p className="text-xs">{sampleAnalysis[lang].title} · Java · R1–R6</p></div>
      </header>
      <section className="print-avoid mt-4 rounded border border-navy/30 p-3">
        <p className="font-bold">{T.sources[report.source]}{report.source === 'sample' ? ` · ${T.sampleBadge}` : ''}</p>
        <p className="text-xs">{T.session}: {RV.ws.versions[report.version - 1]} · {T.summaryLine(nf.format(report.counts.independent) as unknown as number, nf.format(report.counts.needs) as unknown as number, nf.format(report.counts.notAssessed) as unknown as number)}</p>
        <p className="mt-1 text-xs"><span className="font-bold">{P.limits}. </span>{P.limitsBody}</p>
        {report.fromSample && report.source === 'session' && <p className="mt-1 text-xs font-bold">{T.fromSampleWarn}</p>}
      </section>

      <h2 className={h}>{names[0]} → {names[5]}</h2>
      <ol className="grid grid-cols-3 gap-2">{report.stages.map((s, i) => <li key={i} className="print-avoid rounded border border-navy/25 p-2"><b>{names[i]}</b><br />{T.stageStatus[s.status]}<br /><span className="text-xs text-muted-strong">{T.stageFacts[i](s.status, s.n, s.total)}</span></li>)}</ol>

      <h2 className={h}>{P.concepts}</h2>
      <table className="w-full border-collapse text-[11px]">
        <thead><tr className="bg-canvas text-start"><th className="border border-navy/25 p-1.5 text-start">{T.concept}</th>{COLS.map((c) => <th key={c} className="border border-navy/25 p-1.5 text-start">{T.cols[c]}</th>)}<th className="border border-navy/25 p-1.5 text-start">{T.status}</th></tr></thead>
        <tbody>{report.concepts.map((r) => <tr key={r.concept} className="print-avoid"><th scope="row" className="border border-navy/25 p-1.5 text-start">{L.concepts[CONCEPT_IDS[r.concept]].name}</th>{COLS.map((c) => <td key={c} className="border border-navy/25 p-1.5">{r.cells[c].tone === 'none' ? '—' : T.cell[r.cells[c].label]}</td>)}<td className="border border-navy/25 p-1.5 font-bold">{T.cStatus[r.status]}</td></tr>)}</tbody>
      </table>
      <ul className="mt-2 list-disc ps-5 text-[11px]">{T.matrixRules.map((r) => <li key={r}>{r}</li>)}</ul>

      <h2 className={`${h} print-break`}>{P.solution}</h2>
      {report.reviewViewed ? (
        <>
          <div className="grid grid-cols-2 gap-3">{([1, 2] as const).map((v) => <figure key={v} className="print-avoid rounded border border-navy/25 p-2"><figcaption className="text-xs font-bold">{RV.ws.versions[v - 1]}</figcaption><ArchDiagram lang={lang} version={v} compact /></figure>)}</div>
          <table className="mt-3 w-full border-collapse text-[11px]"><tbody>{REQ_IDS.map((r) => <tr key={r} className="print-avoid"><td className="border border-navy/25 p-1.5 font-bold">{r}</td><td className="border border-navy/25 p-1.5">{RV.status[REQ_STATUS[1][r]]}</td><td className="border border-navy/25 p-1.5">{RV.status[REQ_STATUS[2][r]]}</td></tr>)}</tbody></table>
          <div className="mt-3 grid grid-cols-2 gap-3">{([1, 2] as const).map((v) => <div key={v} className="print-avoid"><CodeViewer version={v} finding="F6" only="F6" /></div>)}</div>
          <p className="mt-2 font-bold">{T.improve.statement}</p>
        </>
      ) : <p>{T.improve.unavailable}</p>}

      <h2 className={h}>{P.defense}</h2>
      {report.groups.every((g) => !g.attempted) ? <p>{T.defense.none}</p> : (
        <table className="w-full border-collapse text-[11px]"><tbody>{report.groups.map((g) => (
          <tr key={g.qid} className="print-avoid align-top"><td className="w-1/4 border border-navy/25 p-1.5 font-bold">{g.title}<br /><span className="font-normal">{D.room.types[g.type as 'code']}</span></td>
            <td className="border border-navy/25 p-1.5">{!g.attempted ? T.defense.notAnswered : <>{g.prediction && <p><b>{T.drawer.recordKind.prediction}:</b> {g.prediction.text}</p>}{g.main && <p><b>{g.main.assisted ? D.room.assisted : D.room.independent}{g.main.path ? ` · ${D.room.paths[g.main.path]}` : ` · ${T.defense.noPath}`}:</b> {g.main.text}</p>}{g.follow.map((f, i) => <p key={i}><b>{T.drawer.recordKind.followup}:</b> {f.text}</p>)}{g.skipped && <p>{D.room.skipped}</p>}</>}</td></tr>))}</tbody></table>
      )}
      <p className="mt-1 text-[11px]">{T.defense.pathNote}</p>

      <h2 className={h}>{P.transfer}</h2>
      {(['tA', 'tB'] as const).map((qid) => { const g = report.groups.find((x) => x.qid === qid); const S = qid === 'tA' ? T.transfer.A : T.transfer.B; const out = qid === 'tA' ? T.transfer.A.outcome : (T.transfer.B.outcome as Record<number, string>)[report.version]
        return <div key={qid} className="print-avoid mb-2 rounded border border-navy/25 p-2"><p className="font-bold">{S.title}</p>{g?.main || g?.prediction ? <><p>{S.change}</p><p><b>{T.transfer.predict}:</b> {g.prediction?.text ?? '—'}</p><p><b>{T.transfer.simulate}:</b> {out}</p><p><b>{T.transfer.explain}:</b> {g.main?.text ?? '—'}</p></> : <p>{T.transfer.notAssessed}</p>}</div> })}

      <h2 className={`${h} print-break`}>{P.next}</h2>
      {report.recs.length === 0 ? <p>{T.steps.none}</p> : <ol className="list-decimal ps-5">{report.recs.map((r) => <li key={r.id} className="print-avoid mb-1.5"><b>{r.kind === 'transfer' ? T.steps.transferTitle : r.kind === 'review' ? T.steps.reviewTitle : T.steps.activity[r.concept]}</b> · {L.concepts[CONCEPT_IDS[r.concept]].name}{r.evidence.length > 0 && <span className="block text-[11px]">{r.evidence.join(' · ')}</span>}</li>)}</ol>}
      {notes && (<><h2 className={h}>{T.steps.reflect}</h2><p className="text-[11px] italic">{T.steps.reflectNote}</p>{(['understand', 'difficult', 'next'] as const).map((k, i) => reflect.notes[k].trim() && <p key={k} className="print-avoid mt-1"><b>{T.steps.prompts[i]}:</b> {reflect.notes[k]}</p>)}</>)}
      <footer className="mt-8 border-t border-navy/30 pt-2 text-[10px] text-muted-strong">{P.generated} · {nf.format(new Date().getFullYear())}</footer>
    </article>
  )
}
