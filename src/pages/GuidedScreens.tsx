import { AppShell, type Mode } from '../components/shell/AppShell'
import { STAGE_SLUGS } from '../components/shell/StageNav'
import { Understand } from './Understand'
import { Analysis } from './Analysis'
import { Learn } from './Learn'
import { Quiz } from './Quiz'
import { Coach } from './Coach'
import { Plan } from './Plan'
import { ReviewUpload } from './ReviewUpload'
import { ReviewWorkspace } from './ReviewWorkspace'
import { DefensePrep } from './DefensePrep'
import { DefenseRoom } from './DefenseRoom'
import { DefenseComplete } from './DefenseComplete'
import { Reflect } from './Reflect'
import { buildSampleRecords } from '../lib/defenseSample'
import { ORDER } from '../lib/defenseContent'
import { go, appHref } from '../lib/router'
import type { Lang } from '../lib/content'
import { stageInfo, type Session, type Setters } from '../lib/session'

/**
 * The six stage screens. The guided journey and the Offline Demo both render this component, each with its
 * own Session bundle, so the two experiences can never write into each other's records.
 */
export function GuidedScreens({ lang, setLang, mode = 'guided', slug: rawSlug, sub, s, set, onRestart, onEnd, demoView, reviewTab }: {
  lang: Lang; setLang: (l: Lang) => void; mode?: Mode; slug?: string; sub?: string; s: Session; set: Setters; onRestart: () => void; onEnd?: () => void
  demoView?: 'intro' | 'scene' | 'free'; reviewTab?: number
}) {
  const known = (STAGE_SLUGS as readonly string[]).includes(rawSlug ?? '') ? (rawSlug as string) : 'understand'
  const viewing = STAGE_SLUGS.indexOf(known as (typeof STAGE_SLUGS)[number])
  const { done, statuses } = stageInfo(s, lang, viewing)

  const study = (c: number) => { set.learn({ ...s.learn, concept: c }); go(appHref('learn')) }
  const sampleDone = () => { const o = ORDER[s.defense.duration]; const x = buildSampleRecords(lang, s.defense.version, o); set.defense({ ...s.defense, records: x.records, hints: x.hints, transferIntro: true, index: o.length - 1, started: true, fromSample: true }) }

  return (
    <AppShell lang={lang} setLang={setLang} mode={mode} slug={known} sub={sub} statuses={statuses} done={done} demoView={demoView} onRestart={onRestart} onEnd={onEnd}>
      {({ statuses: st, stageIndex, t }) => {
        const common = { lang, statuses: st, stepLabel: t.stepOf(stageIndex + 1, 6), stageName: t.stages[stageIndex] }
        if (known === 'understand' && sub === 'analysis') return <Analysis {...common} state={s.analysis} setState={set.analysis} ownFile={!!s.understand.assignment && !s.understand.assignment.sample} />
        if (known === 'understand') return <Understand {...common} state={s.understand} setState={set.understand} />
        if (known === 'learn' && sub === 'quiz') return <Quiz {...common} state={s.quiz} setState={set.quiz} />
        if (known === 'learn' && sub === 'coach') return <Coach {...common} learn={s.learn} setLearn={set.learn} coach={s.coach} setCoach={set.coach} />
        if (known === 'learn') return <Learn {...common} state={s.learn} setState={set.learn} />
        if (known === 'plan') return <Plan {...common} state={s.plan} setState={set.plan} />
        if (known === 'review' && sub === 'results') return <ReviewWorkspace {...common} state={s.review} setState={set.review} onStudy={study} initialTab={reviewTab} />
        if (known === 'review') return <ReviewUpload {...common} state={s.review} setState={set.review} />
        if (known === 'defend' && sub === 'room') return <DefenseRoom lang={lang} state={s.defense} setState={set.defense} />
        if (known === 'defend' && sub === 'complete') return <DefenseComplete lang={lang} state={s.defense} setState={set.defense} onLearn={study} onSampleComplete={sampleDone} />
        if (known === 'defend') return <DefensePrep lang={lang} state={s.defense} setState={set.defense} onSampleComplete={sampleDone} />
        return <Reflect lang={lang} snap={{ understand: s.understand, analysis: s.analysis, learn: s.learn, quiz: s.quiz, coach: s.coach, plan: s.plan, review: s.review, defense: s.defense }} reflect={s.reflect} setReflect={set.reflect} onStudy={study} setDefense={set.defense} />
      }}
    </AppShell>
  )
}
