import { useId } from 'react'
import { FileText, RefreshCw, Trash2 } from 'lucide-react'
import { ACCEPT, formatSize, type UploadedFile } from '../../lib/files'
import type { Lang } from '../../lib/content'

export function FileRow({ file, lang, onRemove, onReplace, sampleLabel, replaceLabel, removeLabel, disabled }: {
  file: UploadedFile; lang: Lang; onRemove: () => void; onReplace: (f: File) => void
  sampleLabel: string; replaceLabel: string; removeLabel: string; disabled?: boolean
}) {
  const id = useId()
  const act = 'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-navy transition-colors hover:bg-navy/5 aria-disabled:pointer-events-none aria-disabled:opacity-40'
  return (
    <li className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 shadow-soft">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-canvas text-gold-deep ring-1 ring-line"><FileText size={20} aria-hidden /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium" title={file.name} dir="auto">{file.name}</p>
        <p className="flex items-center gap-2 text-sm text-muted-strong">
          {formatSize(file.size, lang)}
          {file.sample && <span className="rounded-full border border-gold bg-gold/10 px-2 py-px text-xs font-medium text-gold-deep">{sampleLabel}</span>}
        </p>
      </div>
      <label htmlFor={id} aria-disabled={disabled} className={act}>
        <RefreshCw size={15} aria-hidden /><span className="hidden sm:inline">{replaceLabel}</span><span className="sr-only sm:hidden">{replaceLabel}</span>
        <input id={id} type="file" accept={ACCEPT} disabled={disabled} className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onReplace(f); e.target.value = '' }} />
      </label>
      <button type="button" onClick={onRemove} disabled={disabled} aria-label={`${removeLabel}: ${file.name}`} className={`${act} text-[#a23b34] hover:bg-[#a23b34]/10 disabled:opacity-40`}>
        <Trash2 size={15} aria-hidden /><span className="hidden sm:inline">{removeLabel}</span>
      </button>
    </li>
  )
}
