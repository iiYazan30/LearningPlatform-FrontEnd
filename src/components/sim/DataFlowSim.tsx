import { useState } from 'react'
import { learnContent } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'
import { ControlBar, Narration, useTicker } from './common'

const W = 640
const H = 270
// Token position (x, y) for each of the 7 narrated steps.
const POS: [number, number][] = [[60, 62], [60, 62], [205, 62], [306, 100], [306, 100], [445, 62], [565, 118]]
const ACTIVE: string[][] = [[], ['sensors'], ['app'], ['buffer', 'cache'], ['buffer'], ['writer'], ['db']]

export function DataFlowSim({ lang }: { lang: Lang }) {
  const t = learnContent[lang].sim.flow
  const c = learnContent[lang].sim.controls
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const last = t.steps.length - 1
  const advance = () => setStep((s) => { if (s >= last) { setPlaying(false); return s } return s + 1 })
  useTicker(playing, 1500, advance)
  const on = (id: string) => ACTIVE[step].includes(id)
  const node = (id: string, x: number, y: number, w: number, h: number, label: string, extra = '') => (
    <g key={id}>
      <rect x={x} y={y} width={w} height={h} rx={12} className={`transition-colors duration-300 ${on(id) ? 'fill-gold/25 stroke-gold' : 'fill-white stroke-navy/25'} ${extra}`} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="fill-navy text-[15px] font-bold">{label}</text>
    </g>
  )
  const edge = (x1: number, x2: number, y: number, lit: boolean) => <line x1={x1} y1={y} x2={x2} y2={y} className={`transition-colors duration-300 ${lit ? 'stroke-gold' : 'stroke-navy/25'}`} strokeWidth={lit ? 3 : 2} markerEnd="url(#arr)" />
  return (
    <div className="space-y-4">
      <div dir="ltr" className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[26rem]" role="img" aria-label={t.steps[step][0]}>
          <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" className="fill-navy/50" /></marker></defs>
          {/* RAM region */}
          <rect x={125} y={14} width={355} height={240} rx={18} className="fill-gold/5 stroke-gold" strokeDasharray="6 5" strokeWidth={1.5} />
          <text x={140} y={34} className="fill-gold-deep text-[13px] font-bold">{t.ram}</text>
          {/* persistent region */}
          <rect x={496} y={14} width={134} height={240} rx={18} className="fill-navy/[0.04] stroke-navy/30" strokeWidth={1.5} />
          <text x={510} y={34} className="fill-navy text-[13px] font-bold">{t.persistent}</text>

          {node('sensors', 14, 40, 92, 44, t.nodes.sensors)}
          {node('app', 150, 40, 110, 44, t.nodes.app)}
          {node('buffer', 292, 40, 110, 44, t.nodes.buffer)}
          {node('cache', 150, 160, 130, 50, t.nodes.cache, 'stroke-dasharray-4')}
          {node('db', 520, 90, 90, 56, t.nodes.db)}
          {/* writer sits on the RAM boundary */}
          <g><rect x={414} y={40} width={62} height={44} rx={12} className={`transition-colors duration-300 ${on('writer') ? 'fill-gold/25 stroke-gold' : 'fill-white stroke-navy/25'}`} strokeWidth={2} /><text x={445} y={59} textAnchor="middle" className="fill-navy text-[13px] font-bold">{t.nodes.writer.split(' ')[0]}</text><text x={445} y={72} textAnchor="middle" className="fill-navy text-[13px] font-bold">{t.nodes.writer.split(' ').slice(1).join(' ')}</text></g>

          {edge(106, 148, 62, step >= 1)}
          {edge(260, 290, 62, step >= 3)}
          {edge(402, 412, 62, step >= 5)}
          <line x1={476} y1={62} x2={518} y2={112} className={`transition-colors duration-300 ${step >= 5 ? 'stroke-gold' : 'stroke-navy/25'}`} strokeWidth={step >= 5 ? 3 : 2} markerEnd="url(#arr)" />
          <path d="M205 84 V160" fill="none" strokeDasharray="5 4" className={`transition-colors duration-300 ${step === 3 ? 'stroke-gold' : 'stroke-navy/25'}`} strokeWidth={2} markerEnd="url(#arr)" />
          <text x={150} y={236} className="fill-muted-strong text-[12.5px]">{t.cacheNote}</text>

          {/* buffer slots (reading removed after commit) */}
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x={298 + i * 20} y={92} width={16} height={16} rx={3} className="fill-white stroke-navy/20" />)}
          {step >= 3 && step <= 5 && <rect x={298} y={92} width={16} height={16} rx={3} className="fill-navy" />}

          {step > 0 && (
            <g style={{ transform: `translate(${POS[step][0]}px, ${POS[step][1]}px)`, transition: 'transform .6s ease' }}>
              <circle r={11} className="fill-gold stroke-navy" strokeWidth={2} /><text y={4} textAnchor="middle" className="fill-navy text-[10px] font-extrabold">T</text>
            </g>
          )}
        </svg>
      </div>
      <Narration><span className="font-bold">{t.steps[step][0]}.</span> {t.steps[step][1]}</Narration>
      <ControlBar labels={c} playing={playing} onPlay={() => { if (step >= last) setStep(0); setPlaying(true) }} onPause={() => setPlaying(false)} onStep={() => { setPlaying(false); setStep((s) => (s >= last ? 0 : s + 1)) }} onReset={() => { setPlaying(false); setStep(0) }} />
    </div>
  )
}
