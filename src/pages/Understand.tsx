import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Loader2, Sparkles } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { Dropzone } from '../components/ui/Dropzone'
import { FileRow } from '../components/ui/FileRow'
import { Alert } from '../components/ui/Alert'
import { Checkbox } from '../components/ui/Checkbox'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { Button } from '../components/ui/Button'
import { ACCEPT, toUploaded, type UploadedFile } from '../lib/files'
import { analysisPath, go } from '../lib/router'
import { appContent } from '../lib/appContent'
import type { Lang } from '../lib/content'
import type { StageStatus } from '../components/ui/StepProgress'

export type UnderstandState = {
  assignment: UploadedFile | null
  refs: UploadedFile[]
  analysisLang: 'auto' | 'en' | 'ar'
  consent: boolean
}
export const emptyUnderstand: UnderstandState = { assignment: null, refs: [], analysisLang: 'auto', consent: false }

type Status = 'idle' | 'loading'

export function Understand({ lang, statuses, stepLabel, stageName, state, setState }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; state: UnderstandState; setState: (s: UnderstandState) => void
}) {
  const t = appContent[lang].understand
  const [status, setStatus] = useState<Status>('idle')
  const [step, setStep] = useState(0)
  const [more, setMore] = useState(false)
  const timer = useRef<number>(undefined)
  const busy = status === 'loading'
  const { assignment, refs, analysisLang, consent } = state
  const patch = (p: Partial<UnderstandState>) => setState({ ...state, ...p })

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Prototype: no validation. Any file is accepted and nothing leaves the browser.
  const takeAssignment = (files: File[]) => { if (files[0]) patch({ assignment: toUploaded(files[0]) }) }
  const takeRefs = (files: File[]) => patch({ refs: [...refs, ...files.map(toUploaded)] })
  const useSample = () => patch({ assignment: { id: 'sample', name: t.assignment.sampleName, size: 184320, sample: true } })

  const analyze = () => {
    // Prototype: simulated progress, then open the sample analysis. No AI call, no upload.
    if (!assignment) useSample()
    setStatus('loading'); setStep(0)
    const total = t.loading.steps.length
    let i = 0
    const tick = () => {
      i += 1; setStep(i)
      if (i >= total) timer.current = window.setTimeout(() => { setStatus('idle'); go(analysisPath()) }, 450)
      else timer.current = window.setTimeout(tick, 650)
    }
    timer.current = window.setTimeout(tick, 650)
  }
  const cancel = () => { window.clearTimeout(timer.current); setStatus('idle') }

  const hint = !assignment ? t.settings.needFile : t.settings.ready
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName} title={t.title} intro={t.intro}>
      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="space-y-8">
          {assignment?.sample && <Alert kind="info">{t.sampleBanner}</Alert>}

          <section aria-labelledby="h-assign">
            <div className="mb-3 flex items-center gap-2">
              <h2 id="h-assign" className="text-lg font-bold">{t.assignment.label}</h2>
              <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-medium text-white">{t.assignment.required}</span>
            </div>
            {assignment ? (
              <ul><FileRow file={assignment} lang={lang} disabled={busy} onRemove={() => patch({ assignment: null })} onReplace={(f) => takeAssignment([f])}
                sampleLabel={t.file.sample} replaceLabel={t.file.replace} removeLabel={t.file.remove} /></ul>
            ) : (
              <Dropzone onFiles={takeAssignment} accept={ACCEPT} title={t.assignment.dropTitle} or={t.assignment.or} browse={t.assignment.browse} hint={t.assignment.hint} dropLabel={t.assignment.dropHere} disabled={busy}
                footer={<p className="mt-3 text-sm text-muted-strong">{t.assignment.sampleLead}{' '}
                  <button type="button" onClick={useSample} disabled={busy} className="cursor-pointer font-medium text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-deep">{t.assignment.sample}</button></p>} />
            )}
          </section>

          <section aria-labelledby="h-refs">
            <div className="mb-1 flex items-center gap-2">
              <h2 id="h-refs" className="text-lg font-bold">{t.refs.label}</h2>
              <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-muted-strong">{t.refs.optional}</span>
            </div>
            <p className="mb-3 text-sm text-muted-strong">{t.refs.help}</p>
            {refs.length > 0 && (
              <ul className="mb-3 space-y-2">
                {refs.map((f) => (
                  <FileRow key={f.id} file={f} lang={lang} disabled={busy} sampleLabel={t.file.sample} replaceLabel={t.file.replace} removeLabel={t.file.remove}
                    onRemove={() => patch({ refs: refs.filter((r) => r.id !== f.id) })}
                    onReplace={(nf) => patch({ refs: refs.map((r) => (r.id === f.id ? toUploaded(nf) : r)) })} />
                ))}
              </ul>
            )}
            {(
              <Dropzone compact multiple onFiles={takeRefs} accept={ACCEPT} title={t.refs.title} or={t.assignment.or} browse={t.assignment.browse} hint={t.refs.hint} dropLabel={t.refs.dropHere} disabled={busy} />
            )}
          </section>
        </div>

        <aside className="space-y-5 rounded-2xl border border-line bg-surface p-5 shadow-soft xl:sticky xl:top-20">
          <h2 className="text-lg font-bold">{t.settings.title}</h2>
          <div>
            <p className="font-medium" id="lang-l">{t.settings.language}</p>
            <p className="mb-2 text-sm text-muted-strong">{t.settings.langHelp}</p>
            <SegmentedControl label={t.settings.language} value={analysisLang} onChange={(v) => patch({ analysisLang: v })}
              options={[{ value: 'auto', label: t.settings.langs.auto }, { value: 'en', label: t.settings.langs.en }, { value: 'ar', label: t.settings.langs.ar }]} />
          </div>
          <div className="rounded-xl bg-canvas p-4">
            <Checkbox id="consent" checked={consent} onChange={(v) => patch({ consent: v })}>{t.settings.consent}</Checkbox>
            <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="mt-2 inline-flex cursor-pointer items-center gap-1 ps-8 text-sm font-medium text-gold-deep hover:underline">
              {t.settings.more}<ChevronDown size={14} className={`transition-transform ${more ? 'rotate-180' : ''}`} aria-hidden />
            </button>
            {more && <p className="mt-2 ps-8 text-sm leading-relaxed text-muted-strong">{t.settings.detail}</p>}
          </div>

          {busy ? (
            <div className="rounded-xl border border-line bg-canvas p-4" role="status">
              <p className="flex items-center gap-2 font-bold"><Loader2 size={18} className="animate-spin text-gold-deep" aria-hidden />{t.loading.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {t.loading.steps.map((l, i) => (
                  <li key={l} className={`flex items-center gap-2 ${i <= step ? 'text-navy' : 'text-muted'}`}>
                    <span className={`grid size-5 place-items-center rounded-full ${i < step ? 'bg-gold text-navy' : 'border border-line'}`}>{i < step && <Check size={12} strokeWidth={3} aria-hidden />}</span>{l}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-strong">{t.loading.body}</p>
              <Button variant="secondary" size="md" className="mt-3 w-full" onClick={cancel}>{t.loading.cancel}</Button>
            </div>
          ) : (
            <div>
              <Button size="lg" className="w-full" onClick={analyze}>
                <Sparkles size={18} aria-hidden />{t.settings.analyze}<Arrow size={18} aria-hidden />
              </Button>
              <p className="mt-2 text-center text-sm text-muted-strong" aria-live="polite">{hint}</p>
              <p className="mt-1 text-center text-xs text-muted-strong">{t.settings.proto}</p>
            </div>
          )}
        </aside>
      </div>
    </StagePage>
  )
}
