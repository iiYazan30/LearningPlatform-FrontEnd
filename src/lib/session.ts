import { useMemo, useState } from 'react'
import { emptyUnderstand, type UnderstandState } from '../pages/Understand'
import { emptyAnalysis, type AnalysisState } from '../pages/Analysis'
import { emptyCoach, emptyDefense, emptyLearn, emptyPlan, emptyQuiz, emptyReflect, emptyReview, type CoachState, type DefenseState, type LearnState, type PlanState, type QuizState, type ReflectState, type ReviewState } from './protoState'
import type { UploadedFile } from './files'
import type { Version } from './reviewContent'

/** Everything the guided journey (or the isolated Offline Demo) remembers. One bundle per experience. */
export type Session = {
  understand: UnderstandState; analysis: AnalysisState; learn: LearnState; quiz: QuizState; coach: CoachState
  plan: PlanState; review: ReviewState; defense: DefenseState; reflect: ReflectState
}
export type Setters = { [K in keyof Session]: (v: Session[K]) => void }
export const emptySession = (): Session => ({
  understand: emptyUnderstand, analysis: emptyAnalysis, learn: emptyLearn, quiz: emptyQuiz, coach: emptyCoach,
  plan: emptyPlan, review: emptyReview, defense: emptyDefense, reflect: emptyReflect,
})

export function useSession(init: () => Session) {
  const [s, setS] = useState<Session>(init)
  const set = useMemo(() => {
    const o = {} as Record<string, (v: unknown) => void>
    for (const k of Object.keys(emptySession())) o[k] = (v) => setS((p) => ({ ...p, [k]: v }))
    return o as unknown as Setters
  }, [])
  return { s, set, replace: setS }
}

// ---------------------------------------------------------------- Direct Practice
export type FocusId = 'overall' | 'code' | 'architecture' | 'dsa' | 'performance' | 'transfer'
export const FOCUS_IDS: FocusId[] = ['overall', 'code', 'architecture', 'dsa', 'performance', 'transfer']
export type PracticeProject = { source: 'none' | 'sample' | 'local'; version: Version; files: UploadedFile[]; description: string; refs: UploadedFile[] }
export type PracticeSetup = { focus: FocusId; difficulty: 'foundation' | 'intermediate' | 'advanced'; length: 'short' | 'standard'; consent: boolean }
export type Practice = { project: PracticeProject; setup: PracticeSetup; defense: DefenseState }
export const emptyPractice = (): Practice => ({
  project: { source: 'none', version: 1, files: [], description: '', refs: [] },
  setup: { focus: 'overall', difficulty: 'intermediate', length: 'standard', consent: false },
  defense: emptyDefense,
})

const FOCUS_ORDER: Record<FocusId, string[]> = {
  overall: ['q1', 'q2', 'q3', 'q4', 'q5', 'tA'],
  code: ['q2', 'q1', 'q3', 'q4'],
  architecture: ['q3', 'q4', 'q2', 'q5'],
  dsa: ['q1', 'q4', 'q5', 'q3'],
  performance: ['q5', 'q2', 'tB', 'q1'],
  transfer: ['tA', 'tB'],
}
export const practiceOrder = (focus: FocusId, length: PracticeSetup['length']) => {
  const o = FOCUS_ORDER[focus]
  return length === 'short' ? o.slice(0, Math.min(3, o.length)) : o
}

// ---------------------------------------------------------------- Stage completion (shared by sidebar and screens)
import { buildReport } from './reportModel'
import type { Lang } from './content'
import type { StageStatus } from '../components/ui/StepProgress'

/** Completion is read from recorded evidence, never from having visited a page. Reflect is never "completed". */
export function stageInfo(s: Session, lang: Lang, viewing: number) {
  const stages = buildReport({ understand: s.understand, analysis: s.analysis, learn: s.learn, quiz: s.quiz, coach: s.coach, plan: s.plan, review: s.review, defense: s.defense }, lang, 'session').stages
  const done = stages.map((x, i) => x.status === 'completed' && i !== 5)
  const statuses: StageStatus[] = stages.map((x, i) => (i === viewing ? 'current' : done[i] ? 'completed' : x.status === 'skipped' ? 'skipped' : 'available'))
  return { done, statuses }
}
