import { useState } from 'react'
import { BookOpen, ChevronDown, Info, Lightbulb, Play } from 'lucide-react'
import { Bidi } from '../ui/Bidi'
import { StatusBadge } from './StatusBadge'
import { Button } from '../ui/Button'
import { BufferGrowthSim } from '../sim/BufferGrowthSim'
import { WriteFailureSim } from '../sim/WriteFailureSim'
import { BatchingSim } from '../sim/BatchingSim'
import { ASSIGN_OF, CONCEPT_OF, REFS_OF, REQ_OF, SIM_OF, reviewContent, type Version } from '../../lib/reviewContent'
import { sampleAnalysis } from '../../lib/sampleAnalysis'
import { learnContent, CONCEPT_IDS } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'

/** Evidence-based finding: requirement, status, evidence, explanation, guiding question, uncertainty and own reasoning. */
export function FindingDetail({ lang, version, fid, reasoning, onReasoning, onStudy, autoSim = false }: {
  autoSim?: boolean; lang: Lang; version: Version; fid: string; reasoning: string; onReasoning: (v: string) => void; onStudy: (concept: number) => void
}) {
  const R = reviewContent[lang]
  const d = R.detail
  const f = R.findings[fid]
  const v = f.v[version]
  const [ev, setEv] = useState(false)
  const [sim, setSim] = useState(autoSim)
  const assign = sampleAnalysis[lang].evidence.find((e) => e.id === ASSIGN_OF[fid])
  const refs = (REFS_OF[fid] ?? []).map((id) => R.refs.find((r) => r.id === id)!)
  const simKind = SIM_OF[fid]
  const concept = CONCEPT_OF[fid]

  return (
    <article className="space-y-4" aria-label={f.title}>
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-navy/30 px-2.5 py-0.5 text-xs font-bold tabular-nums" title={d.requirement}>{REQ_OF[fid]}</span>
          <StatusBadge status={v.status} label={R.status[v.status]} />
        </div>
        <h3 className="mt-2 text-xl font-bold leading-snug">{f.title}</h3>
      </header>

      <div className="rounded-xl bg-canvas p-4">
        <p className="text-xs font-bold text-muted-strong">{d.yours}</p>
        <p className="mt-1 leading-relaxed"><Bidi text={v.evidence} rtl={lang === 'ar'} /></p>
      </div>

      <p className="leading-relaxed"><span className="font-bold">{d.explain}. </span><Bidi text={v.explain} rtl={lang === 'ar'} /></p>

      <div className="rounded-xl border-s-4 border-gold bg-gold/10 px-4 py-3">
        <p className="flex items-center gap-1.5 text-xs font-bold text-gold-deep"><Lightbulb size={13} aria-hidden />{d.guiding}</p>
        <p className="mt-0.5 font-medium leading-relaxed">{f.question}</p>
      </div>

      {v.uncertainty && (
        <p className="flex gap-2 rounded-xl border border-dashed border-navy/30 px-3 py-2 text-sm leading-relaxed text-muted-strong"><Info size={16} className="mt-0.5 shrink-0" aria-hidden /><span><span className="font-bold">{d.uncertainty}. </span><Bidi text={v.uncertainty} rtl={lang === 'ar'} /></span></p>
      )}

      <div>
        <button type="button" onClick={() => setEv(!ev)} aria-expanded={ev} className="flex cursor-pointer items-center gap-1.5 text-sm font-medium text-navy">
          <ChevronDown size={16} className={`transition-transform ${ev ? 'rotate-180' : ''}`} aria-hidden />{d.assignment}{refs.length ? ` · ${d.course}` : ''}
        </button>
        {ev && (
          <div className="slide-in mt-2 space-y-2">
            {assign && <blockquote className="rounded-lg border-s-4 border-gold bg-canvas px-4 py-2.5 text-sm leading-relaxed">“{assign.quote}”<footer className="mt-1 text-xs text-muted-strong">{assign.id} · {assign.page}</footer></blockquote>}
            {refs.map((r) => <blockquote key={r.id} className="rounded-lg border-s-4 border-navy/40 bg-canvas px-4 py-2.5 text-sm leading-relaxed">“{r.quote}”<footer className="mt-1 text-xs text-muted-strong">{r.id} · {r.title} · {r.page}</footer></blockquote>)}
          </div>
        )}
      </div>

      <div>
        <label htmlFor={`why-${fid}`} className="text-sm font-bold">{d.reasoning}</label>
        <textarea id={`why-${fid}`} value={reasoning} onChange={(e) => onReasoning(e.target.value)} rows={3} placeholder={d.reasoningPlaceholder}
          className="mt-1 w-full resize-none rounded-xl border border-line bg-surface p-3 text-sm leading-relaxed placeholder:text-muted focus:border-gold focus:outline-none" />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => onStudy(concept)}><BookOpen size={16} aria-hidden />{d.study}: {learnContent[lang].concepts[CONCEPT_IDS[concept]].name}</Button>
        {simKind && <Button variant={sim ? 'primary' : 'secondary'} aria-expanded={sim} onClick={() => setSim(!sim)}><Play size={16} aria-hidden />{sim ? d.hideSim : d.see}</Button>}
      </div>
      {sim && simKind && (
        <div className="slide-in rounded-2xl border border-line bg-surface p-4 shadow-soft">
          <p className="mb-3 text-xs text-muted-strong">{d.simNote}</p>
          {simKind === 'growth' && <BufferGrowthSim lang={lang} />}
          {simKind === 'failure' && <WriteFailureSim lang={lang} />}
          {simKind === 'batch' && <BatchingSim lang={lang} />}
        </div>
      )}
    </article>
  )
}
