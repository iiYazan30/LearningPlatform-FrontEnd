import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { BookOpen, ChartNoAxesCombined, ClipboardCheck, FileSearch, ListChecks, MessagesSquare, MonitorPlay, Target } from 'lucide-react'
import { Sidebar, type NavGroup, type NavModel } from './Sidebar'
import { AppHeader } from './AppHeader'
import { STAGE_SLUGS } from './StageNav'
import type { StageStatus } from '../ui/StepProgress'
import type { Lang } from '../../lib/content'
import { appContent } from '../../lib/appContent'
import { navContent } from '../../lib/navContent'
import { go, appHref, analysisPath, DEMO_ROOT, PRACTICE_ROOT } from '../../lib/router'

const ICONS = [FileSearch, BookOpen, ListChecks, ClipboardCheck, MessagesSquare, ChartNoAxesCombined]
const PREVIEW: StageStatus[] = ['completed', 'completed', 'skipped', 'current', 'available', 'available']

export type Mode = 'guided' | 'practice' | 'demo'
export type ShellApi = { statuses: StageStatus[]; stageIndex: number; t: (typeof appContent)['en']['shell']; lang: Lang }

export function AppShell({ lang, setLang, mode = 'guided', slug = 'understand', sub, statuses, done, practiceSub = 0, demoView = 'free', pageTitle, wide: wideProp, onRestart, onEnd, children }: {
  lang: Lang; setLang: (l: Lang) => void; mode?: Mode; slug?: string; sub?: string; statuses: StageStatus[]; done: boolean[]
  practiceSub?: number; demoView?: 'intro' | 'scene' | 'free'; pageTitle?: string; wide?: boolean; onRestart: () => void; onEnd?: () => void
  children: ReactNode | ((api: ShellApi) => ReactNode)
}) {
  const t = appContent[lang].shell
  const N = navContent[lang]
  const rtl = lang === 'ar'
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('sidebar') === 'collapsed')
  const [drawer, setDrawer] = useState(false)
  const inRoom = (mode === 'guided' || mode === 'demo') && slug === 'defend' && sub === 'room'
  const wide = wideProp ?? (slug === 'defend' && (sub === 'room' || sub === 'complete') && mode !== 'practice')
  const collapsedEff = collapsed || inRoom || (mode === 'practice' && practiceSub === 2)
  const [preview, setPreview] = useState(false)
  const stageIdx = mode === 'practice' || (mode === 'demo' && demoView === 'intro') ? -1 : Math.max(0, STAGE_SLUGS.indexOf(slug as (typeof STAGE_SLUGS)[number]))
  const stageIndex = Math.max(0, stageIdx)
  const eff = preview ? PREVIEW : statuses
  const doneEff = preview ? PREVIEW.map((s) => s === 'completed') : done

  const nav: NavModel = useMemo(() => {
    const subs: Record<number, { label: string; href: string; active: boolean }[]> = {
      0: [{ label: t.sub[0], href: appHref('understand'), active: slug === 'understand' && sub !== 'analysis' }, { label: t.sub[1], href: analysisPath(), active: slug === 'understand' && sub === 'analysis' }],
      1: [{ label: t.learnSub[0], href: appHref('learn'), active: slug === 'learn' && !sub }, { label: t.learnSub[1], href: `${appHref('learn')}/quiz`, active: slug === 'learn' && sub === 'quiz' }, { label: t.learnSub[2], href: `${appHref('learn')}/coach`, active: slug === 'learn' && sub === 'coach' }],
      3: [{ label: t.reviewSub[0], href: appHref('review'), active: slug === 'review' && sub !== 'results' }, { label: t.reviewSub[1], href: `${appHref('review')}/results`, active: slug === 'review' && sub === 'results' }],
      4: [{ label: t.defendSub[0], href: appHref('defend'), active: slug === 'defend' && !sub }, { label: t.defendSub[1], href: `${appHref('defend')}/room`, active: slug === 'defend' && sub === 'room' }, { label: t.defendSub[2], href: `${appHref('defend')}/complete`, active: slug === 'defend' && sub === 'complete' }],
    }
    const showStageSubs = stageIdx >= 0
    const stages: NavGroup[] = t.stages.map((label, i) => ({
      key: STAGE_SLUGS[i], label, icon: ICONS[i], href: appHref(STAGE_SLUGS[i]), current: stageIdx === i, done: doneEff[i],
      optional: i === 2 ? N.optional : undefined, subs: subs[i]?.map((x) => ({ ...x, active: showStageSubs && x.active })),
    }))
    const ps = PRACTICE_ROOT
    const extras: NavGroup[] = [
      { key: 'practice', label: N.practice, icon: Target, href: ps, current: mode === 'practice', subs: [ps, `${ps}/setup`, `${ps}/room`, `${ps}/summary`].map((href, i) => ({ label: N.practiceSub[i], href, active: mode === 'practice' && practiceSub === i })) },
      { key: 'demo', label: N.demo, icon: MonitorPlay, href: DEMO_ROOT, current: mode === 'demo' && demoView === 'intro', context: mode === 'demo' && demoView !== 'intro',
        subs: [DEMO_ROOT, `${DEMO_ROOT}/scene/1`, `${DEMO_ROOT}/app/understand`].map((href, i) => ({ label: N.demoSub[i], href, active: mode === 'demo' && (i === 0 ? demoView === 'intro' : i === 1 ? demoView === 'scene' : demoView === 'free') })) },
    ]
    return { stages, extras, extrasLabel: N.more, doneLabel: t.status.completed, showLabel: N.expandGroup, hideLabel: N.collapseGroup }
  }, [t, N, slug, sub, mode, practiceSub, demoView, stageIdx, doneEff.join()]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { localStorage.setItem('sidebar', collapsed ? 'collapsed' : 'open') }, [collapsed])
  useEffect(() => { document.title = `${pageTitle ?? t.stages[stageIndex]} · ${t.brand}` }, [t, stageIndex, pageTitle])
  useEffect(() => { window.scrollTo(0, 0) }, [slug, sub, mode, practiceSub, demoView])
  useEffect(() => {
    if (!drawer) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false) }
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [drawer])

  const guidedSub = slug === 'understand' ? (sub === 'analysis' ? t.sub[1] : t.sub[0]) : slug === 'defend' ? (sub === 'room' ? t.defendSub[1] : sub === 'complete' ? t.defendSub[2] : t.defendSub[0]) : slug === 'review' ? (sub === 'results' ? t.reviewSub[1] : t.reviewSub[0]) : slug === 'learn' ? (sub === 'quiz' ? t.learnSub[1] : sub === 'coach' ? t.learnSub[2] : t.learnSub[0]) : undefined
  const crumb = mode === 'practice'
    ? { root: N.crumbPractice, stage: N.practiceSub[practiceSub], sub: undefined as string | undefined, href: PRACTICE_ROOT, badge: N.badgePractice }
    : mode === 'demo'
      ? { root: N.crumbDemo, stage: demoView === 'intro' ? N.demoSub[0] : t.stages[stageIndex], sub: demoView === 'intro' ? undefined : guidedSub, href: appHref(slug), badge: N.badgeDemo }
      : { root: t.crumbSession, stage: t.stages[stageIndex], sub: guidedSub, href: appHref(slug), badge: t.prototype }
  const restartMsg = mode === 'practice' ? N.restartPracticeConfirm : mode === 'demo' ? N.restartDemoConfirm : t.restartConfirm

  return (
    <div className="flex min-h-screen bg-canvas font-sans text-navy">
      <aside className={`no-print sticky top-0 hidden h-screen shrink-0 border-e border-line transition-[width] duration-300 lg:block ${collapsedEff ? 'w-[4.5rem]' : 'w-72'}`}>
        <Sidebar t={t} nav={nav} collapsed={collapsedEff} onToggle={() => setCollapsed(!collapsed)} />
      </aside>

      {drawer && (
        <div className="no-print fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t.stagesLabel}>
          <button aria-label={t.closeNav} onClick={() => setDrawer(false)} className="absolute inset-0 cursor-default bg-navy/40" />
          <div className="absolute inset-y-0 start-0 w-[min(20rem,86vw)] shadow-lift"><Sidebar mobile t={t} nav={nav} collapsed={false} onClose={() => setDrawer(false)} /></div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader t={t} rtl={rtl} root={crumb.root} stage={crumb.stage} sub={crumb.sub} stageHref={crumb.href} badge={crumb.badge} demo={mode === 'demo'} onMenu={() => setDrawer(true)} onLang={() => setLang(lang === 'en' ? 'ar' : 'en')}
          preview={preview} onPreview={mode === 'guided' ? () => setPreview(!preview) : undefined}
          restartLabel={mode === 'practice' ? N.restartPractice : mode === 'demo' ? N.restartDemo : t.restart} endLabel={mode === 'demo' ? N.exitDemo : mode === 'practice' ? N.endPractice : t.end}
          onRestart={() => { if (window.confirm(restartMsg)) { onRestart() } }}
          onEnd={() => (onEnd ? onEnd() : go(''))} />
        <main className={`mx-auto w-full flex-1 px-4 py-8 md:py-10 ${wide ? 'max-w-[110rem] md:px-6' : 'max-w-6xl md:px-8'}`}>
          {typeof children === 'function' ? children({ statuses: eff, stageIndex, t, lang }) : children}
        </main>
      </div>
    </div>
  )
}
