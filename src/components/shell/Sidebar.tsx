import { useEffect, useState } from 'react'
import { Check, ChevronDown, Home, PanelLeftClose, PanelLeftOpen, Scale, X, type LucideIcon } from 'lucide-react'
import type { appContent } from '../../lib/appContent'

type Shell = (typeof appContent)['en']['shell']
export type NavSub = { label: string; href: string; active: boolean }
export type NavGroup = { key: string; label: string; icon: LucideIcon; href: string; current: boolean; done?: boolean; optional?: string; context?: boolean; subs?: NavSub[] }
export type NavModel = { stages: NavGroup[]; extras: NavGroup[]; extrasLabel: string; doneLabel: string; showLabel: string; hideLabel: string }

/** One accordion row. The current group opens automatically; every other group stays collapsed until opened by hand. */
function Group({ g, rail, open, onToggle, onNavigate, model, secondary }: { g: NavGroup; rail: boolean; open: boolean; onToggle: () => void; onNavigate?: () => void; model: NavModel; secondary?: boolean }) {
  const Icon = g.icon
  const hasSubs = !!g.subs?.length
  return (
    <li>
      <div className={`group flex items-center rounded-xl transition-colors ${g.current ? 'bg-navy text-white shadow-soft' : g.context ? 'bg-gold/15 hover:bg-gold/25' : 'hover:bg-navy/5'}`}>
        <a href={g.href} onClick={onNavigate} title={rail ? g.label : undefined} aria-current={g.current && !g.subs?.some((s) => s.active) ? 'page' : undefined}
          className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl py-2 outline-offset-[-2px] ${rail ? 'justify-center px-0' : 'ps-2.5 pe-1'}`}>
          <span className={`relative grid size-8 shrink-0 place-items-center rounded-lg ${g.current ? 'bg-white/10 text-gold' : secondary ? 'bg-canvas text-gold-deep' : 'bg-canvas text-navy'}`}>
            <Icon size={17} aria-hidden />
            {g.done && <span className="absolute -end-1 -top-1 grid size-3.5 place-items-center rounded-full bg-gold text-navy ring-2 ring-surface"><Check size={9} strokeWidth={4} aria-hidden /></span>}
          </span>
          {!rail && (
            <span className="flex min-w-0 flex-1 items-center gap-2">
              <span className={`truncate text-[0.93rem] ${g.current ? 'font-bold' : 'font-medium'}`}>{g.label}</span>
              {g.optional && <span className={`shrink-0 rounded-full border px-1.5 text-[0.68rem] font-medium ${g.current ? 'border-gold/70 text-gold' : 'border-gold/70 text-gold-deep'}`}>{g.optional}</span>}
              {g.done && <><Check size={14} strokeWidth={3} className={g.current ? 'text-gold' : 'text-gold-deep'} aria-hidden /><span className="sr-only">{model.doneLabel}</span></>}
            </span>
          )}
        </a>
        {hasSubs && !rail && (
          <button type="button" onClick={onToggle} aria-expanded={open} aria-label={`${open ? model.hideLabel : model.showLabel}: ${g.label}`}
            className={`me-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg ${g.current ? 'hover:bg-white/10' : 'hover:bg-navy/10'}`}>
            <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
          </button>
        )}
      </div>
      {hasSubs && open && !rail && (
        <ul className="slide-in mb-1 mt-0.5 space-y-px ms-[1.65rem] border-s border-gold/50 ps-2.5">
          {g.subs!.map((it) => (
            <li key={it.href}>
              <a href={it.href} onClick={onNavigate} aria-current={it.active ? 'page' : undefined}
                className={`block rounded-lg px-2.5 py-1.5 text-sm transition-colors hover:bg-navy/5 ${it.active ? 'bg-gold/20 font-bold text-navy shadow-[inset_3px_0_0_#C9A45D] rtl:shadow-[inset_-3px_0_0_#C9A45D]' : 'text-muted-strong'}`}>{it.label}</a>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

function NavList({ groups, rail, model, onNavigate, secondary, label }: { groups: NavGroup[]; rail: boolean; model: NavModel; onNavigate?: () => void; secondary?: boolean; label: string }) {
  const currentKey = groups.find((g) => g.current || g.context)?.key ?? ''
  const [manual, setManual] = useState<Record<string, boolean>>({})
  useEffect(() => { setManual({}) }, [currentKey])
  return (
    <nav aria-label={label}>
      <ul className="space-y-0.5">
        {groups.map((g) => {
          const open = manual[g.key] ?? (g.current || !!g.context)
          return <Group key={g.key} g={g} rail={rail} open={open} onToggle={() => setManual({ ...manual, [g.key]: !open })} onNavigate={onNavigate} model={model} secondary={secondary} />
        })}
      </ul>
    </nav>
  )
}

export function Sidebar({ t, nav, collapsed, onToggle, onClose, mobile = false }: {
  t: Shell; nav: NavModel; collapsed: boolean; onToggle?: () => void; onClose?: () => void; mobile?: boolean
}) {
  const c = collapsed && !mobile
  const iconBtn = 'grid size-9 cursor-pointer place-items-center rounded-lg text-navy transition-colors hover:bg-navy/5'
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className={`flex h-14 shrink-0 items-center border-b border-line px-[1.125rem] ${c ? 'justify-center px-0' : 'justify-between'}`}>
        <a href="#" className="flex items-center gap-2.5 text-lg font-extrabold" title={t.home}>
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy text-gold"><Scale size={17} aria-hidden /></span>
          {!c && t.brand}
        </a>
        {mobile && <button onClick={onClose} aria-label={t.closeNav} className={iconBtn}><X size={20} aria-hidden /></button>}
      </div>

      <div className={`flex-1 overflow-y-auto py-3 ${c ? 'px-2' : 'px-3'}`}>
        <NavList groups={nav.stages} rail={c} model={nav} onNavigate={onClose} label={t.stagesLabel} />
        <div className={`mt-3 border-t border-line pt-3 ${c ? 'px-0' : ''}`}>
          {!c && <p className="mb-1.5 px-2.5 text-xs font-bold tracking-wide text-muted-strong">{nav.extrasLabel}</p>}
          <NavList groups={nav.extras} rail={c} model={nav} onNavigate={onClose} secondary label={nav.extrasLabel} />
        </div>
      </div>

      <div className={`flex shrink-0 gap-1 border-t border-line p-3 ${c ? 'flex-col items-center' : 'items-center justify-between'}`}>
        <a href="#" title={t.home} className={`inline-flex h-9 items-center gap-2 rounded-lg text-sm font-medium text-navy transition-colors hover:bg-navy/5 ${c ? 'w-9 justify-center' : 'px-3'}`}>
          <Home size={17} aria-hidden />{c ? <span className="sr-only">{t.home}</span> : t.home}
        </a>
        {!mobile && (
          <button onClick={onToggle} aria-label={c ? t.expand : t.collapse} title={c ? t.expand : t.collapse} className={iconBtn}>
            {c ? <PanelLeftOpen size={18} className="rtl:-scale-x-100" aria-hidden /> : <PanelLeftClose size={18} className="rtl:-scale-x-100" aria-hidden />}
          </button>
        )}
      </div>
    </div>
  )
}
