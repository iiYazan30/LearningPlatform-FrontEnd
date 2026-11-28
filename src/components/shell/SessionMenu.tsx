import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Eye, LogOut, RotateCcw, SlidersHorizontal } from 'lucide-react'
import type { appContent } from '../../lib/appContent'

type Shell = (typeof appContent)['en']['shell']

export function SessionMenu({ t, preview, onPreview, restartLabel, endLabel, onRestart, onEnd }: { t: Shell; preview: boolean; onPreview?: () => void; restartLabel: string; endLabel: string; onRestart: () => void; onEnd: () => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', down); document.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key) }
  }, [open])
  const item = 'flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-medium text-navy hover:bg-navy/5'
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open} className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-navy transition-colors hover:border-gold">
        <SlidersHorizontal size={15} aria-hidden /><span className="hidden sm:inline">{t.session}</span><ChevronDown size={14} aria-hidden />
      </button>
      {open && (
        <div role="menu" className="absolute end-0 top-11 z-50 w-72 rounded-xl border border-line bg-surface p-1.5 shadow-lift">
          <button role="menuitem" className={item} onClick={() => { setOpen(false); onRestart() }}><RotateCcw size={16} aria-hidden />{restartLabel}</button>
          <button role="menuitem" className={item} onClick={() => { setOpen(false); onEnd() }}><LogOut size={16} className="rtl:-scale-x-100" aria-hidden />{endLabel}</button>
          {onPreview && <><div className="my-1.5 border-t border-line" />
          <button role="menuitemcheckbox" aria-checked={preview} className={item} onClick={onPreview}>
            <Eye size={16} aria-hidden />
            <span className="flex-1">{t.preview}<span className="block text-xs font-normal text-muted-strong">{t.previewHint}</span></span>
            <span className={`h-5 w-9 rounded-full p-0.5 transition-colors ${preview ? 'bg-gold' : 'bg-line'}`}><span className={`block size-4 rounded-full bg-white shadow transition-transform ${preview ? 'translate-x-4 rtl:-translate-x-4' : ''}`} /></span>
          </button></>}
        </div>
      )}
    </div>
  )
}
