import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import { STAGE_STYLE } from './parts'
import { stepIcons } from '../../lib/content'
import { appContent } from '../../lib/appContent'
import { reportContent } from '../../lib/reportContent'
import { appHref } from '../../lib/router'
import type { Lang } from '../../lib/content'
import type { Report } from '../../lib/reportModel'

const SLUGS = ['understand', 'learn', 'plan', 'review', 'defend', 'reflect']

export function JourneyTimeline({ lang, report }: { lang: Lang; report: Report }) {
  const T = reportContent[lang]; const names = appContent[lang].shell.stages
  const [sel, setSel] = useState(4)
  const Fwd = lang === 'ar' ? ArrowLeft : ArrowRight
  const st = report.stages[sel]
  return (
    <div>
      <ol className="flex items-start" aria-label={T.recorded}>
        {report.stages.map((s, i) => {
          const { ring, Icon } = STAGE_STYLE[s.status]; const Stage = stepIcons[i]; const on = sel === i
          return (
            <li key={i} className="relative flex flex-1 flex-col items-center text-center">
              {i < 5 && <span aria-hidden className={`absolute start-1/2 top-6 h-0.5 w-full ${s.status === 'completed' ? 'bg-gold' : 'bg-line'}`} />}
              <button type="button" onClick={() => setSel(i)} aria-pressed={on} aria-label={`${names[i]}: ${T.stageStatus[s.status]}`} className="group relative z-10 cursor-pointer">
                <span className={`grid size-12 place-items-center rounded-full border-2 transition-shadow ${ring} ${on ? 'shadow-[0_0_0_4px_rgb(201_164_93/0.3)]' : ''}`}><Stage size={19} aria-hidden /></span>
                <span className={`absolute -bottom-1 -end-1 grid size-5 place-items-center rounded-full border-2 border-white ${ring}`}><Icon size={10} strokeWidth={3} aria-hidden /></span>
              </button>
              <span className={`mt-2 text-sm ${on ? 'font-bold' : 'font-medium'}`} dir="auto">{names[i]}</span>
              <span className="text-xs text-muted-strong">{T.stageStatus[s.status]}</span>
            </li>
          )
        })}
      </ol>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-canvas px-4 py-3" aria-live="polite">
        <div><p className="text-sm font-bold">{names[sel]} · {T.stageStatus[st.status]}</p><p className="text-sm text-muted-strong">{T.stageFacts[sel](st.status, st.n, st.total)}</p></div>
        <ButtonLink href={appHref(SLUGS[sel])} variant="secondary">{T.revisit}<Fwd size={15} aria-hidden /></ButtonLink>
      </div>
      <p className="mt-2 text-xs text-muted-strong">{T.stageNote}</p>
    </div>
  )
}
