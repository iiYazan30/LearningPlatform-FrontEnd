import { useId, useState, type ReactNode } from 'react'
import { UploadCloud } from 'lucide-react'

/** Accessible drag-and-drop file target. The native input is the focus target; the label is the surface. */
export function Dropzone({ onFiles, accept, multiple = false, title, browse, or, hint, dropLabel, compact = false, disabled = false, footer }: {
  onFiles: (files: File[]) => void; accept: string; multiple?: boolean; title: string; browse: string; or: string; hint: string
  dropLabel: string; compact?: boolean; disabled?: boolean; footer?: ReactNode
}) {
  const id = useId()
  const [over, setOver] = useState(false)
  const handle = (list: FileList | null) => { if (list && list.length) onFiles(Array.from(list)) }
  return (
    <div>
      <label htmlFor={id}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) handle(e.dataTransfer.files) }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold ${compact ? 'gap-1 px-5 py-5' : 'gap-2 px-6 py-12'} ${over ? 'border-gold bg-gold/10' : 'border-navy/25 bg-surface hover:border-gold hover:bg-gold/5'} ${disabled ? 'pointer-events-none opacity-50' : ''}`}>
        <span className={`grid place-items-center rounded-full bg-gold/15 text-gold-deep ${compact ? 'size-10' : 'size-14'}`}><UploadCloud size={compact ? 20 : 26} aria-hidden /></span>
        <span className={`font-bold text-navy ${compact ? 'text-base' : 'text-xl'}`}>{over ? dropLabel : title}</span>
        <span className="text-sm text-muted-strong">{or} <span className="font-medium text-navy underline decoration-gold decoration-2 underline-offset-4">{browse}</span></span>
        <span className="text-sm text-muted-strong">{hint}</span>
        <input id={id} type="file" accept={accept} multiple={multiple} disabled={disabled} className="sr-only"
          onChange={(e) => { handle(e.target.files); e.target.value = '' }} />
      </label>
      {footer}
    </div>
  )
}
