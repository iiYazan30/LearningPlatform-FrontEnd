import { defenseContent, QUESTIONS, type Path } from './defenseContent'
import type { DRecord } from './protoState'
import type { Lang } from './content'
import type { Version } from './reviewContent'

/** A fictional completed session used to explore the summary screen. Not derived from real answers. */
export function buildSampleRecords(lang: Lang, version: Version, order: readonly string[]): { records: DRecord[]; hints: Record<string, number> } {
  const q = defenseContent[lang].q
  const plan: Record<string, { path: Path | 'skip'; assisted?: boolean }> = {
    q1: { path: 'supported' }, q2: { path: 'partial' }, q3: { path: 'supported', assisted: true }, q4: { path: 'skip' }, q5: { path: 'supported' }, tA: { path: 'supported' }, tB: { path: 'partial' },
  }
  const records: DRecord[] = []; const hints: Record<string, number> = {}
  for (const id of order) {
    const m = QUESTIONS.find((x) => x.id === id)!; const p = plan[id]
    if (p.path === 'skip') { records.push({ qid: id, kind: 'skipped', text: '', path: null, assisted: false, hints: 0 }); continue }
    const h = p.assisted ? 1 : 0; if (h) hints[id] = h
    if (m.pse) records.push({ qid: id, kind: 'prediction', text: q[id].samplePred?.[version] ?? '', path: null, assisted: false, hints: 0 })
    const kind = !m.pse ? 'independent' : m.type === 'transfer' ? 'transfer' : 'postsim'
    records.push({ qid: id, kind, text: q[id].resp[version][p.path].sample, path: p.path, assisted: !!p.assisted, hints: h })
  }
  return { records, hints }
}
