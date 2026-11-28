import { ChevronLeft, ChevronRight, Home, Languages, Menu } from 'lucide-react'
import { SessionMenu } from './SessionMenu'
import type { appContent } from '../../lib/appContent'

type Shell = (typeof appContent)['en']['shell']

export function AppHeader({ t, root, stage, sub, stageHref, rtl, badge, demo, onMenu, onLang, preview, onPreview, restartLabel, endLabel, onRestart, onEnd }: {
  t: Shell; root: string; stage: string; sub?: string; stageHref: string; rtl: boolean; badge: string; demo?: boolean; onMenu: () => void; onLang: () => void; preview: boolean; onPreview?: () => void; restartLabel: string; endLabel: string; onRestart: () => void; onEnd: () => void
}) {
  const Sep = rtl ? ChevronLeft : ChevronRight
  return (
    <header className="no-print sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-line bg-canvas px-4 md:px-6">
      <button onClick={onMenu} aria-label={t.openNav} className="grid size-9 cursor-pointer place-items-center rounded-lg text-navy hover:bg-navy/5 lg:hidden"><Menu size={20} aria-hidden /></button>
      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex items-center gap-1.5 text-sm text-muted-strong">
          <li className="hidden items-center gap-1.5 sm:flex"><a href="#" className="inline-flex items-center gap-1.5 hover:text-navy"><Home size={14} aria-hidden />{t.crumbHome}</a><Sep size={14} aria-hidden /></li>
          <li className="hidden items-center gap-1.5 md:flex">{root}<Sep size={14} aria-hidden /></li>
          {sub ? (
            <>
              <li className="hidden items-center gap-1.5 sm:flex"><a href={stageHref} className="hover:text-navy">{stage}</a><Sep size={14} aria-hidden /></li>
              <li className="truncate font-bold text-navy" aria-current="page">{sub}</li>
            </>
          ) : <li className="truncate font-bold text-navy" aria-current="page">{stage}</li>}
        </ol>
      </nav>
      <span className={`hidden rounded-full border px-3 py-1 text-xs font-medium xl:inline ${demo ? 'border-gold bg-navy text-gold' : 'border-gold bg-gold/10 text-gold-deep'}`}>{badge}</span>
      <SessionMenu t={t} preview={preview} onPreview={onPreview} restartLabel={restartLabel} endLabel={endLabel} onRestart={onRestart} onEnd={onEnd} />
      <button onClick={onLang} aria-label="Switch language" className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-navy transition-colors hover:bg-navy/5">
        <Languages size={16} aria-hidden /><span className="hidden sm:inline">{t.switch}</span>
      </button>
    </header>
  )
}
