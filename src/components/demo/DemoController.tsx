import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, ListOrdered, LogOut, MonitorPlay, RotateCcw } from 'lucide-react'
import { demoContent } from '../../lib/demoContent'
import { SCENE_COUNT } from '../../lib/demoSeed'
import type { Lang } from '../../lib/content'

/** Presenter-controlled walkthrough bar. Shown only in Offline Demo; never advances on its own. */
export function DemoController({ lang, scene, onPrev, onNext, onJump, onRestart, onExit }: {
  lang: Lang; scene: number | null; onPrev: () => void; onNext: () => void; onJump: (n: number) => void; onRestart: () => void; onExit: () => void
}) {
  const C = demoContent[lang]; const B = C.bar
  const rtl = lang === 'ar'
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const Prev = rtl ? ArrowRight : ArrowLeft
  const Next = rtl ? ArrowLeft : ArrowRight

  useEffect(() => {
    const el = document.documentElement
    el.style.setProperty('--dock', hidden ? '0px' : '7.5rem')
    document.body.style.paddingBottom = hidden ? '' : '7.5rem'
    return () => { el.style.removeProperty('--dock'); document.body.style.paddingBottom = '' }
  }, [hidden])
  useEffect(() => {
    if (!menu) return
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setMenu(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }
    document.addEventListener('mousedown', down); document.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key) }
  }, [menu])

  if (hidden) return (
    <button onClick={() => setHidden(false)} aria-label={B.show} className="no-print fixed bottom-4 end-4 z-40 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-gold bg-navy px-4 text-sm font-medium text-gold shadow-lift">
      <MonitorPlay size={15} aria-hidden />{B.label}<ChevronUp size={14} aria-hidden />
    </button>
  )
  const s = scene ?? 0
  const btn = 'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/25 px-3 text-sm font-medium text-ivory-text transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-40'
  return (
    <div ref={ref} role="region" aria-label={B.controls} className="no-print fixed inset-x-0 bottom-3 z-40 mx-auto w-[min(60rem,calc(100vw-2rem))] rounded-2xl border border-gold/50 bg-night/95 px-4 py-3 text-ivory-text shadow-lift backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="hidden shrink-0 rounded-full border border-gold/60 bg-gold/10 px-2.5 py-0.5 text-[0.7rem] font-medium text-gold lg:inline">{B.label}</span>
        <p className="min-w-0 flex-1 truncate text-sm text-ivory-text/85" aria-live="polite">{scene ? C.scenes[s - 1].note : C.intro.statement}</p>
        <button onClick={() => setHidden(true)} aria-label={B.hide} title={B.hide} className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-ivory-text/80 hover:text-gold"><ChevronDown size={17} aria-hidden /></button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">{scene ? <>{B.scene} {nf.format(s)} {B.of} {nf.format(SCENE_COUNT)} · <span className="text-gold">{C.scenes[s - 1].name}</span></> : <span className="text-gold">{B.free}</span>}</p>
          <ol className="mt-1.5 flex gap-1" aria-label={B.progress}>
            {C.scenes.map((sc, i) => <li key={sc.name} className="flex-1"><button onClick={() => onJump(i + 1)} aria-label={`${B.jump}: ${sc.name}`} aria-current={scene === i + 1 ? 'step' : undefined} title={sc.name} className={`h-1.5 w-full cursor-pointer rounded-full ${scene === i + 1 ? 'bg-gold' : scene && i + 1 < scene ? 'bg-ivory-text/80' : 'bg-white/25'}`} /></li>)}
          </ol>
        </div>
        <div className="relative">
          <button onClick={() => setMenu(!menu)} aria-haspopup="menu" aria-expanded={menu} className={btn}><ListOrdered size={15} aria-hidden />{B.jump}</button>
          {menu && (
            <ul role="menu" className="absolute bottom-11 end-0 w-64 rounded-xl border border-gold/40 bg-night p-1.5 shadow-lift">
              {C.scenes.map((sc, i) => <li key={sc.name}><button role="menuitem" onClick={() => { setMenu(false); onJump(i + 1) }} className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-start text-sm hover:bg-white/10 ${scene === i + 1 ? 'font-bold text-gold' : ''}`}><span className="grid size-5 place-items-center rounded-full bg-white/10 text-xs tabular-nums">{nf.format(i + 1)}</span>{sc.name}</button></li>)}
            </ul>
          )}
        </div>
        <button onClick={onPrev} disabled={scene === 1} aria-label={B.prev} className={btn}><Prev size={15} aria-hidden />{B.prevShort}</button>
        <button onClick={onNext} className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-gold px-4 text-sm font-bold text-navy hover:bg-[#d8b672]" aria-label={scene === SCENE_COUNT ? B.finish : B.next}>{scene === SCENE_COUNT ? B.finish : B.nextShort}<Next size={15} aria-hidden /></button>
        <button onClick={onRestart} aria-label={B.restart} title={B.restart} className={btn}><RotateCcw size={15} aria-hidden /></button>
        <button onClick={onExit} aria-label={B.exit} title={B.exit} className={btn}><LogOut size={15} className="rtl:-scale-x-100" aria-hidden /></button>
      </div>
    </div>
  )
}
