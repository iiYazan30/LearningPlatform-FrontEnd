import { useRef, useState } from 'react'
import Landing from './pages/Landing'
import { AppShell } from './components/shell/AppShell'
import { GuidedScreens } from './pages/GuidedScreens'
import { PracticeSelect, PracticeSetup, PracticeSummary } from './pages/Practice'
import { DefenseRoom } from './pages/DefenseRoom'
import { DemoIntro } from './pages/DemoIntro'
import { DemoController } from './components/demo/DemoController'
import { demoSession, SCENE_COUNT } from './lib/demoSeed'
import { emptyPractice, emptySession, stageInfo, useSession, practiceOrder, type Practice } from './lib/session'
import { practiceContent } from './lib/practiceContent'
import { useHash, go, setAppBase, APP_ROOT, DEMO_APP, DEMO_ROOT, PRACTICE_ROOT } from './lib/router'
import { useLang } from './lib/useLang'
import type { DefenseState } from './lib/protoState'

const SCENE_ROUTE: [string, string | undefined][] = [['understand', 'analysis'], ['learn', undefined], ['learn', 'coach'], ['review', 'results'], ['defend', 'room'], ['defend', 'room'], ['reflect', undefined]]

export default function App() {
  const hash = useHash()
  const [lang, setLang] = useLang()
  const guided = useSession(emptySession)
  const [practice, setPractice] = useState<Practice>(emptyPractice)
  const lastOutside = useRef('')
  const inDemo = hash.startsWith(DEMO_ROOT)
  if (!inDemo) lastOutside.current = hash
  // Stage screens are shared with the demo, so links inside them must stay inside their own experience.
  setAppBase(inDemo ? DEMO_APP : APP_ROOT)

  if (hash.startsWith(PRACTICE_ROOT)) return <PracticeRoutes sub={hash.slice(PRACTICE_ROOT.length + 1).split('?')[0].split('/')[0]} lang={lang} setLang={setLang} practice={practice} setPractice={setPractice} guided={guided.s} />
  if (inDemo) return <DemoRoutes parts={hash.slice(DEMO_ROOT.length + 1).split('?')[0].split('/').filter(Boolean)} lang={lang} setLang={setLang} onExit={() => go(lastOutside.current && !lastOutside.current.startsWith('#top') ? lastOutside.current : '')} canReturn={lastOutside.current.startsWith('#/')} />
  if (hash.startsWith(APP_ROOT)) {
    const [slug = 'understand', sub] = hash.slice(APP_ROOT.length + 1).split('?')[0].split('/')
    return <GuidedScreens lang={lang} setLang={setLang} slug={slug || 'understand'} sub={sub} s={guided.s} set={guided.set} onRestart={() => { guided.replace(emptySession()); go(`${APP_ROOT}/understand`) }} />
  }
  return <Landing />
}

// ------------------------------------------------------------------ Direct Practice (own records, never guided ones)
function PracticeRoutes({ sub, lang, setLang, practice, setPractice, guided }: { sub: string; lang: 'en' | 'ar'; setLang: (l: 'en' | 'ar') => void; practice: Practice; setPractice: (p: Practice) => void; guided: ReturnType<typeof emptySession> }) {
  const idx = sub === 'setup' ? 1 : sub === 'room' ? 2 : sub === 'summary' ? 3 : 0
  const info = stageInfo(guided, lang, -1)
  const P = practiceContent[lang]
  const order = practiceOrder(practice.setup.focus, practice.setup.length)
  const setDefense = (d: DefenseState) => setPractice({ ...practice, defense: d })
  const common = { lang, practice, setPractice }
  return (
    <AppShell lang={lang} setLang={setLang} mode="practice" practiceSub={idx} statuses={info.statuses} done={info.done} wide={idx >= 2}
      onRestart={() => { setPractice(emptyPractice()); go(PRACTICE_ROOT) }}>
      {idx === 0 && <PracticeSelect {...common} />}
      {idx === 1 && <PracticeSetup {...common} setLang={setLang} />}
      {idx === 2 && (
        <div className="space-y-3">
          <p className="rounded-xl border border-gold/50 bg-gold/10 px-4 py-2 text-sm font-medium text-gold-deep">{P.room.banner}</p>
          <DefenseRoom lang={lang} state={practice.defense} setState={setDefense} opts={{ order, endHref: `${PRACTICE_ROOT}/summary`, evidenceHref: null, hideVersion: true, typedUnassessed: P.room.unassessed }} />
        </div>
      )}
      {idx === 3 && <PracticeSummary {...common} />}
    </AppShell>
  )
}

// ------------------------------------------------------------------ Offline Demo (isolated fictional session)
function DemoRoutes({ parts, lang, setLang, onExit, canReturn }: { parts: string[]; lang: 'en' | 'ar'; setLang: (l: 'en' | 'ar') => void; onExit: () => void; canReturn: boolean }) {
  const view = parts[0] === 'scene' ? 'scene' : parts[0] === 'app' ? 'free' : 'intro'
  const scene = view === 'scene' ? Math.min(SCENE_COUNT, Math.max(1, Number(parts[1]) || 1)) : null
  const [epoch, setEpoch] = useState(0)
  const seedKey = `${view === 'scene' ? `s${scene}` : view}|${lang}|${epoch}`
  const { s, set, replace } = useSession(() => demoSession(lang, scene ?? 'free'))
  const [seeded, setSeeded] = useState(seedKey)
  // Entering a scene, restarting or switching language always rebuilds the same deterministic starting state.
  if (seeded !== seedKey) { setSeeded(seedKey); replace(demoSession(lang, scene ?? 'free')) }

  const [slug, sub] = view === 'scene' ? SCENE_ROUTE[(scene ?? 1) - 1] : view === 'free' ? [parts[1] ?? 'understand', parts[2]] : ['understand', undefined]
  const goScene = (n: number) => go(`${DEMO_ROOT}/scene/${n}`)
  const restart = () => { setEpoch(epoch + 1); if (view === 'scene') goScene(1) }
  const info = stageInfo(view === 'intro' ? emptySession() : s, lang, -1)
  const controller = (
    <DemoController lang={lang} scene={scene} onPrev={() => scene && scene > 1 && goScene(scene - 1)} onNext={() => (scene ? (scene < SCENE_COUNT ? goScene(scene + 1) : go(DEMO_ROOT)) : goScene(1))}
      onJump={goScene} onRestart={restart} onExit={onExit} />
  )
  if (view === 'intro') {
    return (
      <AppShell lang={lang} setLang={setLang} mode="demo" demoView="intro" statuses={info.statuses} done={info.done} onRestart={restart} onEnd={onExit}>
        <DemoIntro lang={lang} onStart={() => goScene(1)} onFree={() => go(`${DEMO_APP}/understand`)} onBack={onExit} canReturn={canReturn} />
      </AppShell>
    )
  }
  return (
    <>
      <GuidedScreens key={seedKey} lang={lang} setLang={setLang} mode="demo" demoView={view} slug={slug} sub={sub} s={s} set={set} onRestart={restart} onEnd={onExit} reviewTab={scene === 4 ? 2 : undefined} />
      {controller}
    </>
  )
}
