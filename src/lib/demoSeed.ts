import { emptySession, type Session } from './session'
import { emptyAnalysis } from '../pages/Analysis'
import { emptyUnderstand } from '../pages/Understand'
import { emptyCoach, emptyDefense, emptyLearn, emptyPlan, emptyQuiz, emptyReview, type CoachMsg } from './protoState'
import { sampleSnapshot } from './reportModel'
import { learnContent } from './learnContent'
import type { Lang } from './content'

export const SCENE_COUNT = 7
export type SceneKey = number | 'free'

const MISCONCEPTION: Record<Lang, [string, string, string, string]> = {
  en: ['I think the newest reading should be saved first, because it is the freshest.', 'Scripted sample student message', 'Let’s test that idea. Which reading arrived first, and which one would a queue serve first? Open a hint if you would like a nudge.', 'Scripted coach reply'],
  ar: ['أظن أن أحدث قراءة يجب أن تُحفظ أولًا لأنها الأحدث.', 'رسالة طالب نموذجية مكتوبة مسبقًا', 'لنختبر هذه الفكرة. أي قراءة وصلت أولًا، وأيها يخدمها الطابور أولًا؟ افتح تلميحًا إن أردت دفعة بسيطة.', 'ردّ مدرّب نموذجي مكتوب مسبقًا'],
}

/** Deterministic starting state for each scene. Always built fresh, so Restart reproduces it exactly. */
export function demoSession(lang: Lang, scene: SceneKey): Session {
  const full = sampleSnapshot(lang, 'complete')
  const sampleFile = full.understand.assignment
  const s = emptySession()
  s.reflect = { ...s.reflect, source: 'sample', variant: 'complete' }
  const base = { understand: { ...emptyUnderstand, assignment: sampleFile }, analysis: emptyAnalysis }
  if (scene === 'free') {
    return { ...s, ...full, understand: { ...emptyUnderstand, assignment: sampleFile }, defense: { ...emptyDefense, version: 2 }, review: { ...full.review, viewed: false }, reflect: s.reflect }
  }
  s.understand = base.understand
  const confirmed = { confirmed: true, corrections: [] }
  const L = learnContent[lang]
  if (scene >= 2) { s.analysis = confirmed; s.learn = { ...emptyLearn, concept: 1 } }
  if (scene === 3) {
    const [you, youTag, coach, coachTag] = MISCONCEPTION[lang]
    const msgs: CoachMsg[] = [{ from: 'coach', text: L.concepts.fifo.opener }, { from: 'you', text: you, tag: youTag }, { from: 'coach', text: coach, tag: coachTag }]
    s.coach = { ...emptyCoach, msgs: { 1: msgs } }
    s.learn = { ...emptyLearn, concept: 1, visited: [false, true, false, false, false, false] }
  }
  if (scene >= 4) { s.quiz = emptyQuiz; s.plan = emptyPlan; s.review = { ...emptyReview, version: 1, solution: full.review.solution } }
  if (scene === 5 || scene === 6) s.defense = { ...emptyDefense, version: 1, duration: 'full', started: true, index: scene === 5 ? 1 : 5 }
  if (scene === 7) return { ...s, ...full, reflect: s.reflect }
  return s
}
