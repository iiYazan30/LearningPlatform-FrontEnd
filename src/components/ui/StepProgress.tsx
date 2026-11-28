export type StageStatus = 'current' | 'completed' | 'available' | 'skipped' | 'locked'

/** Compact step indicator for the top of every stage page. */
export function StepProgress({ statuses, label, name }: { statuses: StageStatus[]; label: string; name: string }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-sm font-medium text-gold-deep"><span>{label}</span><span aria-hidden>·</span><span className="text-muted-strong">{name}</span></p>
      <div className="mt-2 flex gap-1.5" aria-hidden>
        {statuses.map((s, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${s === 'completed' ? 'bg-gold' : s === 'current' ? 'bg-navy' : s === 'skipped' ? 'border border-dashed border-gold bg-transparent' : s === 'available' ? 'bg-gold/40' : 'bg-line'}`} />
        ))}
      </div>
    </div>
  )
}
