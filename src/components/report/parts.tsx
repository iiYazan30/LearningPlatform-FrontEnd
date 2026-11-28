import { AlertCircle, Check, CheckCircle2, CircleDashed, HelpCircle, LifeBuoy, Minus, SkipForward, X } from 'lucide-react'
import type { Cell, CStatus, StageStatus } from '../../lib/reportModel'

export const C_STYLE: Record<CStatus, { box: string; Icon: typeof Check }> = {
  independent: { box: 'border-navy bg-navy text-white', Icon: CheckCircle2 },
  assisted: { box: 'border-gold bg-gold/20 text-[#5e430d]', Icon: LifeBuoy },
  needs: { box: 'border-[#a23b34]/50 bg-[#fbf1ef] text-[#8f2f29]', Icon: AlertCircle },
  insufficient: { box: 'border-[#4a5362]/40 bg-[#eef1f5] text-[#3b4452]', Icon: HelpCircle },
  notassessed: { box: 'border-dashed border-[#727b88] bg-canvas text-[#4a5362]', Icon: CircleDashed },
}

export function CStatusBadge({ status, label, small = false }: { status: CStatus; label: string; small?: boolean }) {
  const { box, Icon } = C_STYLE[status]
  return <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border font-medium ${small ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'} ${box}`}><Icon size={small ? 12 : 14} aria-hidden />{label}</span>
}

const TONE: Record<Cell['tone'], { Icon: typeof Check; cls: string }> = {
  good: { Icon: CheckCircle2, cls: 'text-navy' }, warn: { Icon: LifeBuoy, cls: 'text-[#8a6420]' }, bad: { Icon: X, cls: 'text-[#a23b34]' }, neutral: { Icon: Check, cls: 'text-[#4a5362]' }, none: { Icon: Minus, cls: 'text-[#9aa1ab]' },
}
export function CellView({ cell, text }: { cell: Cell; text: string }) {
  const { Icon, cls } = TONE[cell.tone]
  return <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${cls}`}><Icon size={14} aria-hidden />{cell.tone === 'none' ? <span aria-label="none">—</span> : text}</span>
}

export const STAGE_STYLE: Record<StageStatus, { ring: string; Icon: typeof Check }> = {
  completed: { ring: 'border-navy bg-navy text-white', Icon: Check },
  attempted: { ring: 'border-gold bg-gold/25 text-[#5e430d]', Icon: LifeBuoy },
  skipped: { ring: 'border-dashed border-gold bg-surface text-gold-deep', Icon: SkipForward },
  notstarted: { ring: 'border-dashed border-[#9aa1ab] bg-canvas text-[#727b88]', Icon: Minus },
  insufficient: { ring: 'border-[#4a5362]/50 bg-[#eef1f5] text-[#3b4452]', Icon: HelpCircle },
}
