import { CONCEPT_IDS, learnContent } from './learnContent'
import { ORDER, QUESTIONS, defenseContent, type Path } from './defenseContent'
import { CONCEPT_OF, FINDING_IDS, REQ_STATUS, reviewContent, type Status, type Version } from './reviewContent'
import { buildSampleRecords } from './defenseSample'
import type { Lang } from './content'
import { emptyCoach, emptyDefense, emptyLearn, emptyPlan, emptyQuiz, emptyReview, type CoachState, type DRecord, type DefenseState, type LearnState, type PlanState, type QuizState, type ReviewState } from './protoState'
import type { UnderstandState } from '../pages/Understand'
import type { AnalysisState } from '../pages/Analysis'
import { emptyUnderstand } from '../pages/Understand'
import { emptyAnalysis } from '../pages/Analysis'

export type Snapshot = { understand: UnderstandState; analysis: AnalysisState; learn: LearnState; quiz: QuizState; coach: CoachState; plan: PlanState; review: ReviewState; defense: DefenseState }
export type CStatus = 'independent' | 'assisted' | 'needs' | 'insufficient' | 'notassessed'
export type Tone = 'good' | 'warn' | 'bad' | 'neutral' | 'none'
export type Cell = { tone: Tone; label: string }
export type ColKey = 'quiz' | 'coach' | 'review' | 'defInd' | 'defAss' | 'transfer'
export const COLS: ColKey[] = ['quiz', 'coach', 'review', 'defInd', 'defAss', 'transfer']
export type StageStatus = 'completed' | 'attempted' | 'skipped' | 'notstarted' | 'insufficient'

export type EvItem = {
  id: string; kind: 'lesson' | 'quiz' | 'coach' | 'review' | 'defense' | 'transfer'; concept: number; qid?: string; fid?: string; title: string
  question: string; response: string; req?: string; version: Version; assisted: boolean; hints: number; path: Path | null; correct?: boolean | null; skipped?: boolean; status?: Status
}
export type ConceptRow = { concept: number; status: CStatus; cells: Record<ColKey, Cell>; evidence: EvItem[] }
export type DefenseGroup = { qid: string; title: string; type: string; prediction?: DRecord; main?: DRecord; follow: DRecord[]; skipped: boolean; hints: number; attempted: boolean }
export type Rec = { id: string; concept: number; kind: 'concept' | 'transfer' | 'review'; status: CStatus; evidence: string[]; reason: string; qid?: string }

export type Report = {
  source: 'session' | 'sample'; empty: boolean; version: Version; order: readonly string[]; duration: 'short' | 'full'
  stages: { status: StageStatus; n?: number; total?: number; extra?: string }[]
  concepts: ConceptRow[]; counts: { independent: number; needs: number; notAssessed: number }
  groups: DefenseGroup[]; stats: { attempted: number; independent: number; assisted: number; skipped: number; followups: number }
  reviewViewed: boolean; fromSample: boolean; planSkipped: boolean; quizDone: boolean; transferAttempted: boolean
  recs: Rec[]
}

const MAIN = ['independent', 'postsim', 'transfer']
const QUIZ_CONCEPT = [1, 0, 3, 2] // quiz question index -> concept index
const GOOD_STATUS: Status[] = ['met']

export function emptySnapshot(): Snapshot {
  return { understand: emptyUnderstand, analysis: emptyAnalysis, learn: emptyLearn, quiz: emptyQuiz, coach: emptyCoach, plan: emptyPlan, review: emptyReview, defense: emptyDefense }
}

/** Fictional completed session, clearly labelled in the UI. Variants cover partial states. */
export function sampleSnapshot(lang: Lang, variant: string): Snapshot {
  const s = emptySnapshot()
  if (variant === 'empty') return s
  const six = <T,>(v: T) => Array.from({ length: 6 }, () => v)
  const duration = variant === 'short' ? 'short' : 'full'
  const order = ORDER[duration]
  const d = buildSampleRecords(lang, 2, order)
  let records = d.records
  if (variant === 'noTransfer') records = records.filter((r) => !['tA', 'tB'].includes(r.qid))
  if (variant === 'partial') records = records.filter((r) => ['q1', 'q2'].includes(r.qid) && r.kind !== 'postsim')
  const chosen = [1, 1, 1, 0, 0, 0] // lesson check answers (flow check is answered incorrectly)
  s.understand = { ...emptyUnderstand, assignment: { id: 'sample', name: 'Smart Lab Sensor Data Pipeline', size: 0, sample: true } }
  s.analysis = { confirmed: true, corrections: [] }
  s.learn = { concept: 0, visited: variant === 'partial' ? [true, true, true, false, false, false] : six(true), checks: variant === 'noQuiz' || variant === 'partial' ? six(null) : chosen.map((x, i) => (i === 4 ? 0 : x)), coachUsed: variant === 'partial' ? six(false) : [false, false, false, true, true, false] }
  s.quiz = variant === 'noQuiz' || variant === 'partial' ? emptyQuiz : { index: 3, answers: [1, 0, 0, 1], checked: [true, true, true, true], done: true }
  s.coach = { ...emptyCoach, hints: emptyCoach.hints.map((r, i) => (i === 3 ? [true, true, false, false] : i === 4 ? [true, false, false, false] : r)), replies: [0, 0, 0, 1, 1, 0] }
  s.plan = variant === 'skippedPlan' ? { ...emptyPlan, skipped: true } : variant === 'partial' ? emptyPlan : { ...emptyPlan, saved: true, notes: 'I will keep the newest reading per sensor.', blocks: [{ id: 'sensors', note: '' }, { id: 'buffer', note: '' }, { id: 'writer', note: '' }, { id: 'db', note: '' }] }
  s.review = { ...emptyReview, viewed: variant !== 'noReview' && variant !== 'partial', version: 2, solution: [{ id: 's', name: 'SensorPipeline.java', size: 0, sample: true, kind: 'code', version: 2 }] }
  s.defense = { ...emptyDefense, version: 2, duration, started: true, records, hints: d.hints, transferIntro: true, index: order.length - 1, fromSample: true }
  return s
}

export function buildReport(snap: Snapshot, lang: Lang, source: 'session' | 'sample', orderOverride?: readonly string[]): Report {
  const L = learnContent[lang]; const D = defenseContent[lang]; const RV = reviewContent[lang]
  const { learn, quiz, coach, plan, review, defense } = snap
  const version: Version = defense.records.length ? defense.version : review.version
  const order = orderOverride ?? ORDER[defense.duration]
  const recs = defense.records

  // ---- defense groups
  const groups: DefenseGroup[] = order.map((qid) => {
    const m = QUESTIONS.find((q) => q.id === qid)!
    const mine = recs.filter((r) => r.qid === qid)
    const main = mine.find((r) => MAIN.includes(r.kind))
    const skipped = mine.some((r) => r.kind === 'skipped')
    return { qid, title: D.q[qid].title, type: m.type, prediction: mine.find((r) => r.kind === 'prediction'), main, follow: mine.filter((r) => r.kind === 'followup'), skipped, hints: defense.hints[qid] ?? 0, attempted: mine.length > 0 }
  })
  const mains = groups.filter((g) => g.main)
  const stats = { attempted: groups.filter((g) => g.attempted).length, independent: mains.filter((g) => !g.main!.assisted).length, assisted: mains.filter((g) => g.main!.assisted).length, skipped: groups.filter((g) => g.skipped).length, followups: groups.reduce((n, g) => n + g.follow.length, 0) }

  // ---- concept evidence
  const concepts: ConceptRow[] = CONCEPT_IDS.map((cid, i) => {
    const C = L.concepts[cid]
    const ev: EvItem[] = []
    const none: Cell = { tone: 'none', label: '—' }
    const cells: Record<ColKey, Cell> = { quiz: none, coach: none, review: none, defInd: none, defAss: none, transfer: none }
    // lesson check + quiz (recognition practice)
    const pick = learn.checks[i]
    if (pick !== null) { const ok = pick === C.check.correct; ev.push({ id: `l${i}`, kind: 'lesson', concept: i, title: C.name, question: C.check.q, response: C.check.options[pick], version, assisted: false, hints: 0, path: null, correct: ok }); cells.quiz = ok ? { tone: 'neutral', label: 'quizCorrect' } : { tone: 'bad', label: 'quizWrong' } }
    QUIZ_CONCEPT.forEach((c, qi) => {
      if (c === i && quiz.checked[qi] && quiz.answers[qi] !== null) {
        const q = L.quiz.questions[qi]; const a = quiz.answers[qi]!; const ok = a === q.correct
        ev.push({ id: `z${qi}`, kind: 'quiz', concept: i, title: L.quiz.title, question: q.q, response: q.options[a], version, assisted: false, hints: 0, path: null, correct: ok })
        cells.quiz = ok ? { tone: 'neutral', label: 'quizCorrect' } : { tone: 'bad', label: 'quizWrong' }
      }
    })
    // assisted coaching
    const hintN = coach.hints[i].filter(Boolean).length
    if (learn.coachUsed[i] || hintN > 0) { ev.push({ id: `c${i}`, kind: 'coach', concept: i, title: L.coach.title, question: C.opener, response: C.hints.slice(0, hintN).join(' · '), version, assisted: true, hints: hintN, path: null }); cells.coach = { tone: 'warn', label: 'coachUsed' } }
    // solution review findings
    if (review.viewed) {
      const fs = FINDING_IDS.filter((f) => CONCEPT_OF[f] === i)
      fs.forEach((f) => { const v = RV.findings[f].v[version]; ev.push({ id: `r${f}`, kind: 'review', concept: i, fid: f, title: RV.findings[f].title, question: RV.findings[f].question, response: v.evidence, version, assisted: false, hints: 0, path: null, status: v.status }) })
      if (fs.length) { const sts = fs.map((f) => RV.findings[f].v[version].status); const worst: Status = (['not', 'insufficient', 'partial', 'static', 'met'] as Status[]).find((x) => sts.includes(x))!; cells.review = { tone: GOOD_STATUS.includes(worst) ? 'neutral' : worst === 'not' ? 'bad' : 'warn', label: `rv_${worst}` } }
    }
    // defense + transfer
    let indOK = false, indBad = false, assAny = false, assBad = false, otherEvidence = ev.length > 0, skipped = false
    groups.forEach((g) => {
      const m = QUESTIONS.find((q) => q.id === g.qid)!
      if (m.concept !== i) return
      const isT = m.type === 'transfer'
      if (g.skipped) { skipped = true; otherEvidence = true; cells[isT ? 'transfer' : 'defInd'] = { tone: 'warn', label: 'skipped' } }
      if (g.prediction) ev.push({ id: `p${g.qid}`, kind: isT ? 'transfer' : 'defense', concept: i, qid: g.qid, title: g.title, question: D.q[g.qid].predict![version], response: g.prediction.text, req: m.req, version, assisted: g.prediction.assisted, hints: g.prediction.hints, path: null })
      if (g.main) {
        const r = g.main; const ok = r.path === 'supported'
        ev.push({ id: `d${g.qid}`, kind: isT ? 'transfer' : 'defense', concept: i, qid: g.qid, fid: m.finding, title: g.title, question: D.q[g.qid].prompt[version], response: r.text, req: m.req, version, assisted: r.assisted, hints: r.hints, path: r.path })
        const lbl = r.assisted ? (ok ? 'assistedOk' : 'assistedNeeds') : ok ? 'supported' : r.path === 'partial' ? 'partial' : r.path === 'unsupported' ? 'unsupported' : 'recorded'
        const tone: Tone = r.path === null ? 'neutral' : ok ? (r.assisted ? 'warn' : 'good') : 'bad'
        const col: ColKey = isT ? 'transfer' : r.assisted ? 'defAss' : 'defInd'
        cells[col] = { tone, label: lbl }
        if (r.path === null) { otherEvidence = true } else if (r.assisted) { assAny = true; if (!ok) assBad = true } else if (ok) indOK = true; else indBad = true
      }
      g.follow.forEach((f, k) => ev.push({ id: `f${g.qid}${k}`, kind: isT ? 'transfer' : 'defense', concept: i, qid: g.qid, title: g.title, question: D.room.followUp, response: f.text, req: m.req, version, assisted: f.assisted, hints: f.hints, path: null }))
    })
    let status: CStatus
    if (indBad) status = 'needs'
    else if (indOK) status = 'independent'
    else if (assAny) status = assBad ? 'needs' : 'assisted'
    else if (otherEvidence || skipped) status = 'insufficient'
    else status = 'notassessed'
    return { concept: i, status, cells, evidence: ev }
  })
  const counts = { independent: concepts.filter((c) => c.status === 'independent').length, needs: concepts.filter((c) => c.status === 'needs' || c.status === 'assisted').length, notAssessed: concepts.filter((c) => c.status === 'insufficient' || c.status === 'notassessed').length }

  // ---- stages
  const lessons = learn.visited.filter(Boolean).length
  const checks = learn.checks.filter((c) => c !== null).length
  const learnAny = lessons > 0 || checks > 0 || quiz.checked.some(Boolean) || learn.coachUsed.some(Boolean)
  const planAny = plan.saved || plan.skipped || plan.blocks.length > 0 || plan.notes.trim().length > 0
  const mainN = mains.length
  const stages: Report['stages'] = [
    { status: snap.analysis.confirmed ? 'completed' : snap.understand.assignment ? 'attempted' : 'notstarted' },
    { status: lessons === 6 && (checks > 0 || quiz.done) ? 'completed' : learnAny ? 'attempted' : 'notstarted', n: lessons, total: 6 },
    { status: plan.skipped ? 'skipped' : plan.saved ? 'completed' : planAny ? 'attempted' : 'notstarted' },
    { status: review.viewed ? 'completed' : review.solution.length ? 'attempted' : 'notstarted' },
    { status: recs.length === 0 ? 'notstarted' : mainN === 0 ? 'insufficient' : stats.attempted === order.length ? 'completed' : 'attempted', n: stats.attempted, total: order.length },
    { status: recs.length || learnAny || review.viewed ? 'attempted' : 'notstarted' },
  ]
  const empty = stages.every((s) => s.status === 'notstarted')

  // ---- recommendations
  const rank: Record<CStatus, number> = { needs: 0, assisted: 1, insufficient: 2, notassessed: 3, independent: 9 }
  const out: Rec[] = []
  ;[...concepts].filter((c) => c.status !== 'independent').sort((a, b) => rank[a.status] - rank[b.status]).forEach((c) => {
    const ev: string[] = []
    const dm = c.evidence.find((e) => e.kind === 'defense' && e.path)
    if (dm) ev.push(`${dm.title}: ${defenseContent[lang].room.paths[dm.path!]}${dm.assisted ? ` · ${defenseContent[lang].room.assisted}` : ''}`)
    c.evidence.filter((e) => e.kind === 'quiz' || e.kind === 'lesson').slice(0, 1).forEach((e) => ev.push(`${e.title}: ${e.correct ? 'correct' : 'incorrect'}`))
    const sk = groups.find((g) => g.skipped && QUESTIONS.find((q) => q.id === g.qid)!.concept === c.concept)
    if (sk) ev.push(`${sk.title}: ${defenseContent[lang].room.skipped}`)
    out.push({ id: `c${c.concept}`, concept: c.concept, kind: 'concept', status: c.status, evidence: ev, reason: c.status, qid: groups.find((g) => QUESTIONS.find((q) => q.id === g.qid)!.concept === c.concept)?.qid })
  })
  const tNeeds = groups.filter((g) => QUESTIONS.find((q) => q.id === g.qid)!.type === 'transfer' && g.main && (g.main.path !== 'supported' || g.main.assisted))
  tNeeds.slice(0, 1).forEach((g) => out.splice(Math.min(2, out.length), 0, { id: `t${g.qid}`, concept: QUESTIONS.find((q) => q.id === g.qid)!.concept, kind: 'transfer', status: 'needs', evidence: [`${g.title}: ${g.main!.assisted ? defenseContent[lang].room.assisted : defenseContent[lang].room.paths[g.main!.path!]}`], reason: 'transfer', qid: g.qid }))
  if (review.viewed) {
    const open = FINDING_IDS.filter((f) => ['not', 'partial', 'insufficient'].includes(RV.findings[f].v[version].status))
    if (open.length) out.splice(Math.min(3, out.length), 0, { id: 'rv', concept: CONCEPT_OF[open[0]], kind: 'review', status: 'needs', evidence: open.slice(0, 3).map((f) => `${RV.findings[f].title}: ${RV.status[RV.findings[f].v[version].status]}`), reason: 'review' })
  }
  return { source, empty, version, order, duration: defense.duration, stages, concepts, counts, groups, stats, reviewViewed: review.viewed, fromSample: !!defense.fromSample, planSkipped: plan.skipped, quizDone: quiz.done, transferAttempted: groups.some((g) => QUESTIONS.find((q) => q.id === g.qid)!.type === 'transfer' && !!g.main), recs: out.slice(0, 5) }
}

export const requirementStatuses = (v: Version) => REQ_STATUS[v]
