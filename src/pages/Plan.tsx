import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Lightbulb, Plus, Save, SkipForward, X } from 'lucide-react'
import { StagePage } from '../components/shell/StagePage'
import { Button, ButtonLink } from '../components/ui/Button'
import { learnContent } from '../lib/learnContent'
import { appHref, go } from '../lib/router'
import type { Lang } from '../lib/content'
import type { PlanState } from '../lib/protoState'
import type { StageStatus } from '../components/ui/StepProgress'

const BLOCK_IDS = ['sensors', 'validate', 'buffer', 'cache', 'writer', 'db', 'loss'] as const

export function Plan({ lang, statuses, stepLabel, stageName, state, setState }: {
  lang: Lang; statuses: StageStatus[]; stepLabel: string; stageName: string; state: PlanState; setState: (s: PlanState) => void
}) {
  const t = learnContent[lang].plan
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const Prev = rtl ? ChevronRight : ChevronLeft
  const Next = rtl ? ChevronLeft : ChevronRight
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const [open, setOpen] = useState<string | null>(null)
  const patch = (p: Partial<PlanState>) => setState({ ...state, saved: false, skipped: false, ...p })
  const used = new Set(state.blocks.map((b) => b.id))
  const move = (i: number, d: number) => { const b = [...state.blocks]; const j = i + d; if (j < 0 || j >= b.length) return; [b[i], b[j]] = [b[j], b[i]]; patch({ blocks: b }) }
  const skip = () => { setState({ ...state, skipped: true, saved: false }); go(appHref('review')) }

  return (
    <StagePage statuses={statuses} stepLabel={stepLabel} name={stageName}
      title={<span className="flex flex-wrap items-center gap-3">{t.title}<span className="rounded-full border border-gold bg-gold/10 px-3 py-1 text-sm font-medium text-gold-deep">{learnContent[lang].ui.optional}</span></span>} intro={t.intro}>
      <div className="mb-5 -mt-4 flex justify-end"><Button variant="secondary" onClick={skip}><SkipForward size={16} className="rtl:-scale-x-100" aria-hidden />{t.skip}</Button></div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-6">
          {/* Canvas */}
          <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft" aria-labelledby="canvas-h">
            <h2 id="canvas-h" className="text-lg font-bold">{t.canvas}</h2>
            <p className="text-sm text-muted-strong">{t.canvasHint}</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t.palette}>
              {BLOCK_IDS.map((b) => (
                <button key={b} type="button" disabled={used.has(b)} onClick={() => patch({ blocks: [...state.blocks, { id: b, note: '' }] })}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-gold/60 bg-gold/10 px-3 text-sm font-medium transition-colors hover:bg-gold/25 disabled:cursor-default disabled:border-line disabled:bg-canvas disabled:text-muted-strong">
                  {!used.has(b) && <Plus size={14} aria-hidden />}{t.blocks[b]}
                </button>
              ))}
            </div>
            <div className="mt-4 min-h-40 rounded-xl border-2 border-dashed border-navy/20 bg-canvas p-4">
              {state.blocks.length === 0 ? <p className="py-8 text-center text-sm text-muted-strong">{t.empty}</p> : (
                <ol className="flex flex-wrap items-stretch gap-2">
                  {state.blocks.map((b, i) => (
                    <li key={b.id} className="flex items-center gap-2">
                      <div className="slide-in w-40 rounded-xl border-2 border-navy bg-surface p-2.5">
                        <div className="flex items-center gap-1">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold text-[0.65rem] font-bold">{nf.format(i + 1)}</span>
                          <button type="button" onClick={() => setOpen(open === b.id ? null : b.id)} aria-expanded={open === b.id} className="min-w-0 flex-1 cursor-pointer truncate text-start text-sm font-bold">{t.blocks[b.id as keyof typeof t.blocks]}</button>
                          <button type="button" aria-label={t.remove} onClick={() => patch({ blocks: state.blocks.filter((x) => x.id !== b.id) })} className="grid size-6 cursor-pointer place-items-center rounded-full hover:bg-navy/10"><X size={13} aria-hidden /></button>
                        </div>
                        {b.note && open !== b.id && <p className="mt-1 truncate text-xs text-muted-strong">{b.note}</p>}
                        {open === b.id && (
                          <div className="mt-2 space-y-2">
                            <input value={b.note} onChange={(e) => patch({ blocks: state.blocks.map((x) => (x.id === b.id ? { ...x, note: e.target.value } : x)) })} placeholder={t.notePlaceholder} aria-label={t.notePlaceholder} className="h-8 w-full rounded-lg border border-line px-2 text-xs focus:border-gold focus:outline-none" />
                            <div className="flex justify-between">
                              <button type="button" aria-label={t.moveEarlier} onClick={() => move(i, -1)} className="grid size-7 cursor-pointer place-items-center rounded-md border border-line hover:border-gold"><Prev size={14} aria-hidden /></button>
                              <button type="button" aria-label={t.moveLater} onClick={() => move(i, 1)} className="grid size-7 cursor-pointer place-items-center rounded-md border border-line hover:border-gold"><Next size={14} aria-hidden /></button>
                            </div>
                          </div>
                        )}
                      </div>
                      {i < state.blocks.length - 1 && <Next size={18} className="shrink-0 text-gold-deep" aria-hidden />}
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-strong"><span className="font-medium">{t.sampleNote}:</span>{learnContent[lang].coach.ctx.slice(2).map(([k, v]) => <span key={k}>{k} {v}</span>)}</p>
          </section>

          {/* Choices */}
          <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft" aria-labelledby="choices-h">
            <h2 id="choices-h" className="text-lg font-bold">{t.choices}</h2>
            <div className="mt-3 divide-y divide-line">
              {t.rows.map((r) => {
                const ch = state.choices[r.id] ?? { pick: -1, why: '' }
                return (
                  <div key={r.id} className="grid gap-2 py-3 sm:grid-cols-[11rem_1fr_1.4fr] sm:items-center">
                    <label htmlFor={`pick-${r.id}`} className="font-medium">{r.label}</label>
                    <select id={`pick-${r.id}`} value={ch.pick} onChange={(e) => patch({ choices: { ...state.choices, [r.id]: { ...ch, pick: +e.target.value } } })} className="h-10 rounded-lg border border-line bg-canvas px-3 text-sm focus:border-gold focus:outline-none">
                      <option value={-1}>{t.pick}</option>{r.options.map((o, k) => <option key={o} value={k}>{o}</option>)}
                    </select>
                    <input value={ch.why} onChange={(e) => patch({ choices: { ...state.choices, [r.id]: { ...ch, why: e.target.value } } })} placeholder={t.because} aria-label={`${r.label}: ${t.because}`} className="h-10 rounded-lg border border-line bg-canvas px-3 text-sm placeholder:text-muted focus:border-gold focus:outline-none" />
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft">
            <label htmlFor="notes" className="text-lg font-bold">{t.notes}</label>
            <p className="text-sm text-muted-strong">{t.notesHint}</p>
            <textarea id="notes" rows={6} value={state.notes} onChange={(e) => patch({ notes: e.target.value })} placeholder={t.notesPlaceholder} className="mt-3 w-full resize-none rounded-xl border border-line bg-canvas p-3 text-sm leading-relaxed placeholder:text-muted focus:border-gold focus:outline-none" />
          </section>
          <section className="rounded-2xl bg-canvas p-5">
            <h2 className="flex items-center gap-2 text-lg font-bold"><Lightbulb size={18} className="text-gold-deep" aria-hidden />{t.hintsTitle}</h2>
            <ul className="mt-3 space-y-2" aria-live="polite">
              {t.hintList.slice(0, state.hints).map((h) => <li key={h} className="slide-in rounded-lg border-s-4 border-gold bg-surface px-3 py-2 text-sm leading-relaxed">{h}</li>)}
            </ul>
            <Button variant="secondary" className="mt-3" disabled={state.hints >= t.hintList.length} onClick={() => setState({ ...state, hints: state.hints + 1 })}>{state.hints >= t.hintList.length ? t.noMore : t.showHint}</Button>
          </section>
        </div>
      </div>

      <div className="sticky bottom-[var(--dock,0px)] z-20 mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-soft">
        <p role="status" className="text-sm text-gold-deep">{state.saved ? t.saved : ''}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="lg" onClick={skip}>{t.skip}</Button>
          <Button variant="secondary" size="lg" onClick={() => setState({ ...state, saved: true, skipped: false })}><Save size={18} aria-hidden />{t.save}</Button>
          <ButtonLink href={appHref('review')} size="lg" onClick={() => setState({ ...state, saved: true, skipped: false })}>{t.cont}<Fwd size={18} aria-hidden /></ButtonLink>
        </div>
      </div>
    </StagePage>
  )
}
