import { StagePage } from '../components/shell/StagePage'
import { ButtonLink } from '../components/ui/Button'
import { appHref } from '../lib/router'
import type { ShellApi } from '../components/shell/AppShell'
import type { StageStatus } from '../components/ui/StepProgress'

/** Neutral stand-in for stages that are not built yet. */
export function StagePlaceholder({ t, stageIndex, statuses }: { t: ShellApi['t']; stageIndex: number; statuses: StageStatus[] }) {
  return (
    <StagePage statuses={statuses} stepLabel={t.stepOf(stageIndex + 1, 6)} name={t.stages[stageIndex]} title={t.stages[stageIndex]} intro={t.placeholderBody}>
      <div className="rounded-2xl border border-dashed border-navy/25 bg-surface p-8">
        <p className="font-bold">{t.placeholderTitle}</p>
        <ButtonLink href={appHref('understand')} className="mt-4">{t.backToUnderstand}</ButtonLink>
      </div>
    </StagePage>
  )
}
