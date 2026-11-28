import { Check, Hourglass, MessageSquareText, PenLine, Sparkles, Radio } from 'lucide-react'
import bust from '../../assets/examiner-bust.png'
import type { ExState } from '../../lib/defenseContent'

const ICON: Record<ExState, typeof Check> = { ready: Sparkles, asking: Radio, awaiting: PenLine, processing: Hourglass, feedback: MessageSquareText, completed: Check }

/** The approved holographic examiner (existing artwork) with CSS lighting for each session state. No facial animation is implied. */
export function ExaminerStage({ state, label, stateLabel, size = 13 }: { state: ExState; label: string; stateLabel: string; size?: number }) {
  const Icon = ICON[state]
  return (
    <div className="ex relative shrink-0" data-state={state} style={{ width: `${size}rem` }}>
      <div className="relative" style={{ height: `${size * 1.09}rem` }}>
        <span className="ex-ring ex-r1" style={{ inset: '6% 10% 14% 10%' }} aria-hidden />
        <span className="ex-ring ex-r2" style={{ inset: '6% 10% 14% 10%' }} aria-hidden />
        <span className="ex-ring ex-r3" style={{ inset: '6% 10% 14% 10%' }} aria-hidden />
        <div aria-hidden className="absolute inset-x-6 bottom-4 h-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(201_164_93/0.35),transparent)] blur-md" />
        <img src={bust} alt="" width={472} height={516} className="ex-bust ex-float relative h-full w-full select-none object-contain" draggable={false} />
        <span className="absolute bottom-[10.5%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/70 bg-night px-3 py-0.5 text-[0.7rem] font-bold text-ivory-text">{label}</span>
      </div>
      <p role="status" aria-live="polite" className="mx-auto -mt-1 flex w-fit items-center gap-2 rounded-full border border-gold/50 bg-white/5 px-3 py-1 text-xs font-medium text-ivory-text">
        {state === 'asking' ? <span className="signal flex h-3 items-end gap-0.5" aria-hidden><i className="h-full w-0.5 origin-bottom bg-gold" /><i className="h-full w-0.5 origin-bottom bg-gold" /><i className="h-full w-0.5 origin-bottom bg-gold" /></span> : <Icon size={13} className="text-gold" aria-hidden />}
        {stateLabel}
      </p>
    </div>
  )
}
