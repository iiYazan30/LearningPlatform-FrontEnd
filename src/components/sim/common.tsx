import { useEffect, useRef } from 'react'
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react'
import { Button } from '../ui/Button'

/** Runs fn every `ms` while active. Always calls the latest fn. */
export function useTicker(active: boolean, ms: number, fn: () => void) {
  const ref = useRef(fn)
  ref.current = fn
  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => ref.current(), ms)
    return () => window.clearInterval(id)
  }, [active, ms])
}

type Labels = { play: string; pause: string; step: string; reset: string }
export function ControlBar({ labels, playing, onPlay, onPause, onStep, onReset, extra }: {
  labels: Labels; playing?: boolean; onPlay?: () => void; onPause?: () => void; onStep?: () => void; onReset?: () => void; extra?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {onPlay && (playing ? (
        <Button variant="primary" onClick={onPause}><Pause size={16} aria-hidden />{labels.pause}</Button>
      ) : (
        <Button variant="primary" onClick={onPlay}><Play size={16} aria-hidden />{labels.play}</Button>
      ))}
      {onStep && <Button variant="secondary" onClick={onStep}><StepForward size={16} className="rtl:-scale-x-100" aria-hidden />{labels.step}</Button>}
      {extra}
      {onReset && <Button variant="ghost" onClick={onReset}><RotateCcw size={16} aria-hidden />{labels.reset}</Button>}
    </div>
  )
}

export const readingOf = (id: number) => (id % 2 === 1 ? { kind: 'T' as const, v: (21 + ((id * 7) % 9) / 10).toFixed(1) } : { kind: 'H' as const, v: String(42 + ((id * 3) % 7)) })

export function Narration({ children }: { children: React.ReactNode }) {
  return <p role="status" aria-live="polite" className="min-h-[2.75rem] rounded-xl bg-canvas px-4 py-2.5 text-[0.95rem] leading-relaxed">{children}</p>
}
