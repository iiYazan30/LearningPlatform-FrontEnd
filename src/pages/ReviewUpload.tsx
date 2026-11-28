import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Eye, FileCode2, FileText, Loader2, Network, Sparkles } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { Dropzone } from '../components/ui/Dropzone'
import { FileRow } from '../components/ui/FileRow'
import { Alert } from '../components/ui/Alert'
import { Checkbox } from '../components/ui/Checkbox'
import { Button } from '../components/ui/Button'
import { CodeViewer } from '../components/review/CodeViewer'
import { ArchDiagram } from '../components/review/ArchDiagram'
import { reviewContent } from '../lib/reviewContent'
import { ACCEPT, toUploaded, type UploadedFile } from '../lib/files'
import { appHref, go } from '../lib/router'
import type { Lang } from '../lib/content'
import type { ReviewState } from '../lib/protoState'
import type { StageStatus } from '../components/ui/StepProgress'

function Preview({ file, lang }: { file: UploadedFile; lang: Lang }) {
  const R = reviewContent[lang]
  const v = file.version ?? 1
  if (file.kind === 'code') return <CodeViewer version={v} max={12} />
  if (file.kind === 'diagram') return <div className="rounded-xl border border-line bg-canvas p-3"><ArchDiagram lang={lang} version={v} compact /></div>
  if (file.kind === 'report') {
    const lines = R.report[v]
    return (
      <div className="mx-auto max-w-md rounded-lg border border-line bg-white p-5 shadow-soft">
        {lines.map((l, i) => i % 2 === 0 ? <p key={i} className="mt-2 text-sm font-bold first:mt-0">{l}</p> : <p key={i} className="text-sm leading-relaxed text-muted-strong">{l}</p>)}
      </div>
    )
  }
  return <p className="rounded-xl bg-canvas p-4 text-sm text-muted-strong">{R.upload.noPreview}</p>
}

export function ReviewUpload({ lang, statuses, stepLabel, stageName, state, setState }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; state: ReviewState; setState: (s: ReviewState) => void
}) {
  const R = reviewContent[lang]
  const u = R.upload
  const rtl = lang === 'ar'
  const Arrow = rtl ? ArrowLeft : ArrowRight
  const [busy, setBusy] = useState(false)
  const [step, setStep] = useState(0)
  const [more, setMore] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const patch = (p: Partial<ReviewState>) => setState({ ...state, ...p })

  const loadSample = () => {
    const files: UploadedFile[] = ([1, 2] as const).flatMap((v) => R.files[v].map(([name, kind, size]) => ({ id: `s${v}-${name}`, name: v === 2 ? name.replace('.', '_v2.') : name, size, sample: true, kind: kind as UploadedFile['kind'], version: v })))
    patch({ solution: files })
  }
  const analyze = () => {
    if (!state.solution.length) loadSample()
    setBusy(true); setStep(0)
    let i = 0
    const tick = () => {
      i += 1; setStep(i)
      if (i >= u.steps.length) timer.current = window.setTimeout(() => { setBusy(false); go(`${appHref('review')}/results`) }, 450)
      else timer.current = window.setTimeout(tick, 650)
    }
    timer.current = window.setTimeout(tick, 650)
  }
  const cancel = () => { window.clearTimeout(timer.current); setBusy(false) }
  const groups = ([1, 2] as const).map((v) => ({ v, files: state.solution.filter((f) => f.version === v) }))
  const own = state.solution.filter((f) => !f.version)
  const Ico = (k?: string) => (k === 'code' ? FileCode2 : k === 'diagram' ? Network : FileText)

  const row = (f: UploadedFile) => {
    const I = Ico(f.kind)
    return (
      <li key={f.id}>
        <div className="flex items-center gap-1">
          <div className="min-w-0 flex-1">
            <FileRow file={f} lang={lang} disabled={busy} sampleLabel={u.sampleBadge} replaceLabel={u.replace} removeLabel={u.remove}
              onRemove={() => patch({ solution: state.solution.filter((x) => x.id !== f.id) })}
              onReplace={(nf) => patch({ solution: state.solution.map((x) => (x.id === f.id ? { ...toUploaded(nf), kind: f.kind, version: f.version } : x)) })} />
          </div>
          <button type="button" onClick={() => setOpen(open === f.id ? null : f.id)} aria-expanded={open === f.id} aria-label={`${open === f.id ? u.hidePreview : u.preview}: ${f.name}`}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface hover:border-gold"><Eye size={16} aria-hidden /></button>
        </div>
        {open === f.id && <div className="slide-in mt-2 mb-3 ps-2"><div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-strong"><I size={13} aria-hidden />{f.kind ? u.kinds[f.kind] : ''}</div><Preview file={f} lang={lang} /></div>}
      </li>
    )
  }

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={u.title} intro={u.intro}>
      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="space-y-8">
          {state.solution.some((f) => f.sample) && <Alert kind="info">{R.banner}</Alert>}
          <section aria-labelledby="sol-h">
            <div className="mb-3 flex items-center gap-2"><h2 id="sol-h" className="text-lg font-bold">{u.solution}</h2><span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-medium text-white">{u.required}</span></div>
            {state.solution.length === 0 ? (
              <Dropzone multiple onFiles={(fs) => patch({ solution: [...state.solution, ...fs.map(toUploaded)] })} accept={ACCEPT + ',.java,.png,.jpg,.jpeg'} title={u.drop} or={u.or} browse={u.browse} hint={u.hint} dropLabel={u.drop} disabled={busy}
                footer={<div className="mt-3 text-sm text-muted-strong">{u.sampleLead}{' '}<button type="button" onClick={loadSample} className="cursor-pointer font-medium text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-deep">{u.sample}</button><p className="mt-1 text-xs">{u.sampleNote}</p></div>} />
            ) : (
              <div className="space-y-4">
                {groups.filter((g) => g.files.length).map((g) => (
                  <div key={g.v}><p className="mb-2 text-sm font-bold text-gold-deep">{u.group[g.v - 1]}</p><ul className="space-y-2">{g.files.map(row)}</ul></div>
                ))}
                {own.length > 0 && <ul className="space-y-2">{own.map(row)}</ul>}
                <Dropzone compact multiple onFiles={(fs) => patch({ solution: [...state.solution, ...fs.map(toUploaded)] })} accept={ACCEPT + ',.java,.png,.jpg,.jpeg'} title={u.drop} or={u.or} browse={u.browse} hint={u.hint} dropLabel={u.drop} disabled={busy} />
              </div>
            )}
          </section>

          <section aria-labelledby="ref-h">
            <div className="mb-1 flex items-center gap-2"><h2 id="ref-h" className="text-lg font-bold">{u.refs}</h2><span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-muted-strong">{u.optional}</span></div>
            <p className="mb-3 text-sm text-muted-strong">{u.refsHelp}</p>
            {state.refs.length > 0 && <ul className="mb-3 space-y-2">{state.refs.map((f) => (
              <FileRow key={f.id} file={f} lang={lang} disabled={busy} sampleLabel={u.sampleBadge} replaceLabel={u.replace} removeLabel={u.remove}
                onRemove={() => patch({ refs: state.refs.filter((x) => x.id !== f.id) })} onReplace={(nf) => patch({ refs: state.refs.map((x) => (x.id === f.id ? toUploaded(nf) : x)) })} />
            ))}</ul>}
            <Dropzone compact multiple onFiles={(fs) => patch({ refs: [...state.refs, ...fs.map(toUploaded)] })} accept={ACCEPT} title={u.refsDrop} or={u.or} browse={u.browse} hint={u.hint} dropLabel={u.refsDrop} disabled={busy} />
          </section>
        </div>

        <aside className="space-y-5 rounded-2xl border border-line bg-surface p-5 shadow-soft xl:sticky xl:top-20">
          <div className="rounded-xl bg-canvas p-4">
            <Checkbox id="rconsent" checked={state.consent} onChange={(v) => patch({ consent: v })}>{u.consent}</Checkbox>
            <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="mt-2 inline-flex cursor-pointer items-center gap-1 ps-8 text-sm font-medium text-gold-deep hover:underline">{u.more}<ChevronDown size={14} className={`transition-transform ${more ? 'rotate-180' : ''}`} aria-hidden /></button>
            {more && <p className="mt-2 ps-8 text-sm leading-relaxed text-muted-strong">{u.detail}</p>}
          </div>
          {busy ? (
            <div className="rounded-xl border border-line bg-canvas p-4" role="status">
              <p className="flex items-center gap-2 font-bold"><Loader2 size={18} className="animate-spin text-gold-deep" aria-hidden />{u.analyzing}</p>
              <ul className="mt-3 space-y-2 text-sm">{u.steps.map((l, i) => <li key={l} className={`flex items-center gap-2 ${i <= step ? 'text-navy' : 'text-muted'}`}><span className={`grid size-5 place-items-center rounded-full ${i < step ? 'bg-gold text-navy' : 'border border-line'}`}>{i < step && <Check size={12} strokeWidth={3} aria-hidden />}</span>{l}</li>)}</ul>
              <p className="mt-3 text-xs text-muted-strong">{u.simNote}</p>
              <Button variant="secondary" className="mt-3 w-full" onClick={cancel}>{u.cancel}</Button>
            </div>
          ) : (
            <div>
              <Button size="lg" className="w-full" onClick={analyze}><Sparkles size={18} aria-hidden />{u.analyze}<Arrow size={18} aria-hidden /></Button>
              <p className="mt-2 text-center text-sm text-muted-strong" aria-live="polite">{state.solution.length ? u.ready : u.hint2}</p>
              <p className="mt-1 text-center text-xs text-muted-strong">{u.proto}</p>
            </div>
          )}
        </aside>
      </div>
    </StagePage>
  )
}
