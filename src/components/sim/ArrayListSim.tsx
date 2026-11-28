import { useState } from 'react'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { learnContent } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'
import { Button } from '../ui/Button'
import { ControlBar, Narration, readingOf } from './common'

const ADDR = ['0x2A', '0x91', '0x4C', '0xB7', '0x13', '0xE8', '0x65', '0x7D']

export function ArrayListSim({ lang }: { lang: Lang }) {
  const t = learnContent[lang].sim.lists
  const c = learnContent[lang].sim.controls
  const [ids, setIds] = useState([1, 2, 3, 4])
  const [next, setNext] = useState(5)
  const [msg, setMsg] = useState<string>(t.idle)
  const [flash, setFlash] = useState(0)
  const add = () => { if (ids.length >= 8) return; setIds([...ids, next]); setNext(next + 1); setMsg(t.idle) }
  const remove = () => { if (!ids.length) return; setMsg(`${t.arrayMove(ids.length - 1)} ${t.listMove}`); setIds(ids.slice(1)); setFlash(flash + 1) }
  const reset = () => { setIds([1, 2, 3, 4]); setNext(5); setMsg(t.idle) }
  const chip = (id: number, key?: string) => { const r = readingOf(id); return <span key={key ?? id} className="font-bold leading-tight">{r.kind}<br />{r.v}</span> }

  return (
    <div className="space-y-4">
      <div dir="ltr" className="space-y-5 overflow-x-auto pb-1">
        <div className="min-w-[24rem]">
          <p className="mb-2 text-sm font-bold">{t.array}</p>
          <div className="flex gap-0 rounded-xl border-2 border-navy/30 bg-canvas p-1.5">
            {ids.length === 0 && <span className="px-3 py-3 text-sm text-muted-strong">{t.empty}</span>}
            {ids.map((id, i) => (
              <div key={`${flash}-${id}`} className="slide-in flex-1 border-e border-navy/15 text-center last:border-e-0">
                <div className="mx-0.5 rounded-md bg-navy py-2 text-[0.7rem] text-white">{chip(id)}</div>
                <p className="mt-1 text-[0.65rem] text-muted-strong">[{i}]</p><p className="text-[0.6rem] text-muted">+{i * 4}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-[24rem]">
          <p className="mb-2 text-sm font-bold">{t.list}</p>
          <div className="flex items-center gap-1.5">
            {ids.length === 0 && <span className="text-sm text-muted-strong">{t.empty}</span>}
            {ids.map((id, i) => (
              <div key={`l-${flash}-${id}`} className="slide-in flex items-center gap-1.5">
                <div className="relative rounded-lg border-2 border-gold bg-surface px-2 pb-1 pt-4 text-center text-[0.7rem]">
                  {i === 0 && <span className="absolute -top-0.5 start-1 text-[0.6rem] font-bold text-gold-deep">{t.head}</span>}
                  {i === ids.length - 1 && i !== 0 && <span className="absolute -top-0.5 start-1 text-[0.6rem] font-bold text-gold-deep">{t.tail}</span>}
                  {chip(id)}<p className="text-[0.55rem] text-muted-strong">{ADDR[(id + 3) % 8]}</p>
                </div>
                {i < ids.length - 1 && <ArrowRight size={14} className="text-gold-deep" aria-hidden />}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Narration>{msg}</Narration>
      <p className="text-sm text-muted-strong">{t.note}</p>
      <ControlBar labels={c} onReset={reset} extra={<>
        <Button variant="secondary" onClick={add}><Plus size={16} aria-hidden />{t.add}</Button>
        <Button variant="secondary" onClick={remove}><Minus size={16} aria-hidden />{t.remove}</Button>
      </>} />
    </div>
  )
}
