import { CheckCircle2, CircleDot, EyeOff, HelpCircle, XCircle } from 'lucide-react'
import type { Status } from '../../lib/reviewContent'

export const STATUS_STYLE: Record<Status, { box: string; Icon: typeof XCircle }> = {
  met: { box: 'border-navy bg-navy text-white', Icon: CheckCircle2 },
  partial: { box: 'border-gold bg-gold/20 text-[#5e430d]', Icon: CircleDot },
  not: { box: 'border-[#a23b34]/50 bg-[#fbf1ef] text-[#8f2f29]', Icon: XCircle },
  insufficient: { box: 'border-[#4a5362]/40 bg-[#eef1f5] text-[#3b4452]', Icon: HelpCircle },
  static: { box: 'border-dashed border-[#727b88] bg-canvas text-[#4a5362]', Icon: EyeOff },
}

/** Status is always conveyed by icon and label, never by color alone. */
export function StatusBadge({ status, label, compact = false }: { status: Status; label: string; compact?: boolean }) {
  const { box, Icon } = STATUS_STYLE[status]
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border font-medium ${compact ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'} ${box}`}>
      <Icon size={compact ? 12 : 14} aria-hidden />{label}
    </span>
  )
}
