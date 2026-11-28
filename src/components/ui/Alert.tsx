import type { ReactNode } from 'react'
import { AlertCircle, Info, X } from 'lucide-react'

const tone = {
  error: { box: 'border-[#c0524a]/40 bg-[#fbf1ef]', icon: 'text-[#a23b34]', Icon: AlertCircle },
  info: { box: 'border-gold/50 bg-gold/10', icon: 'text-gold-deep', Icon: Info },
}

export function Alert({ kind = 'info', title, children, actions, onDismiss, dismissLabel = 'Dismiss' }: {
  kind?: keyof typeof tone; title?: string; children?: ReactNode; actions?: ReactNode; onDismiss?: () => void; dismissLabel?: string
}) {
  const { box, icon, Icon } = tone[kind]
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={`flex gap-3 rounded-xl border p-4 ${box}`}>
      <Icon size={20} className={`mt-0.5 shrink-0 ${icon}`} aria-hidden />
      <div className="min-w-0 flex-1 text-sm leading-relaxed">
        {title && <p className="text-base font-bold text-navy">{title}</p>}
        {children && <div className="text-navy/85">{children}</div>}
        {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
      </div>
      {onDismiss && (
        <button onClick={onDismiss} aria-label={dismissLabel} className="-m-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-navy/60 hover:bg-navy/5 hover:text-navy">
          <X size={16} aria-hidden />
        </button>
      )}
    </div>
  )
}
