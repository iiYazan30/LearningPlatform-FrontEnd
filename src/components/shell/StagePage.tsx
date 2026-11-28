import type { ReactNode } from 'react'
import { StepProgress, type StageStatus } from '../ui/StepProgress'

/** Shared header for every learning stage: step indicator, heading and short instructions. */
export function StagePage({ statuses, stepLabel, name, title, intro, children }: {
  statuses: StageStatus[]; stepLabel: string; name: string; title: ReactNode; intro?: string; children: ReactNode
}) {
  return (
    <div>
      <div className="max-w-2xl">
        <StepProgress statuses={statuses} label={stepLabel} name={name} />
        <h1 className="mt-5 text-3xl font-extrabold leading-tight md:text-4xl">{title}</h1>
        {intro && <p className="mt-2 text-lg leading-relaxed text-muted-strong">{intro}</p>}
      </div>
      <div className="mt-8">{children}</div>
    </div>
  )
}
