import type { UploadedFile } from './files'
export type LearnState = { concept: number; visited: boolean[]; checks: (number | null)[]; coachUsed: boolean[] }
export type QuizState = { index: number; answers: (number | null)[]; checked: boolean[]; done: boolean }
export type CoachMsg = { from: 'coach' | 'you'; text: string; tag?: string }
export type CoachState = { msgs: Record<number, CoachMsg[]>; hints: boolean[][]; replies: number[] }
export type PlanState = { notes: string; choices: Record<string, { pick: number; why: string }>; blocks: { id: string; note: string }[]; hints: number; saved: boolean; skipped: boolean }

const six = <T,>(v: T) => Array.from({ length: 6 }, () => v)
export const emptyLearn: LearnState = { concept: 0, visited: six(false), checks: six(null), coachUsed: six(false) }
export const emptyQuiz: QuizState = { index: 0, answers: [null, null, null, null], checked: [false, false, false, false], done: false }
export const emptyCoach: CoachState = { msgs: {}, hints: Array.from({ length: 6 }, () => [false, false, false, false]), replies: six(0) }
export const emptyPlan: PlanState = { notes: '', choices: {}, blocks: [], hints: 0, saved: false, skipped: false }

export type ReviewState = { viewed: boolean; solution: UploadedFile[]; refs: UploadedFile[]; consent: boolean; version: 1 | 2; reasoning: Record<string, string>; checklist: Record<string, boolean> }
export const emptyReview: ReviewState = { viewed: false, solution: [], refs: [], consent: false, version: 1, reasoning: {}, checklist: {} }

import type { Path } from './defenseContent'
export type DRecord = { qid: string; kind: 'independent' | 'prediction' | 'postsim' | 'transfer' | 'followup' | 'skipped'; text: string; path: Path | null; assisted: boolean; hints: number }
export type DefenseState = { version: 1 | 2; duration: 'short' | 'full'; consent: boolean; started: boolean; index: number; records: DRecord[]; hints: Record<string, number>; transferIntro: boolean; fromSample?: boolean }
export const emptyDefense: DefenseState = { version: 1, duration: 'full', consent: false, started: false, index: 0, records: [], hints: {}, transferIntro: false }

export type ReflectState = { source: 'session' | 'sample'; variant: string; notes: { understand: string; difficult: string; next: string }; includeNotes: boolean }
export const emptyReflect: ReflectState = { source: 'session', variant: 'complete', notes: { understand: '', difficult: '', next: '' }, includeNotes: true }
