import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Eye, FileCode2, FileText, Home, RotateCcw, Shield, Sparkles, Target, Trash2 } from 'lucide-react'
import { Dropzone } from '../components/ui/Dropzone'
import { FileRow } from '../components/ui/FileRow'
import { Checkbox } from '../components/ui/Checkbox'
import { Alert } from '../components/ui/Alert'
import { Button, ButtonLink } from '../components/ui/Button'
import { CodeViewer } from '../components/review/CodeViewer'
import { ArchDiagram } from '../components/review/ArchDiagram'
import { Simulation } from '../components/sim'
import { DefenseTimeline } from '../components/report/DefenseTimeline'
import { TransferEvidence } from '../components/report/TransferEvidence'
import { EvidenceDrawer, type DrawerTarget } from '../components/report/EvidenceDrawer'
import { practiceContent } from '../lib/practiceContent'
import { learnContent, CONCEPT_IDS } from '../lib/learnContent'
import { QUESTIONS, defenseContent } from '../lib/defenseContent'
import { reviewContent } from '../lib/reviewContent'
import { buildReport, emptySnapshot } from '../lib/reportModel'
import { ACCEPT, toUploaded } from '../lib/files'
import { PRACTICE_ROOT, go } from '../lib/router'
import { FOCUS_IDS, practiceOrder, type FocusId, type Practice } from '../lib/session'
import { emptyDefense, type DRecord } from '../lib/protoState'
import type { Lang } from '../lib/content'

type Props = { lang: Lang; setLang?: (l: Lang) => void; practice: Practice; setPractice: (p: Practice) => void }
const ACCEPT_ALL = `${ACCEPT},.java,.png,.jpg,.jpeg`
const Head = ({ eyebrow, title, intro, badge }: { eyebrow: string; title: string; intro: string; badge?: string }) => (
  <header className="overflow-hidden rounded-3xl bg-[radial-gradient(60%_160%_at_12%_0%,#14275a,#0b1838_70%)] px-8 py-7 text-ivory-text ring-1 ring-gold/30">
    <p className="mb-2 flex items-center gap-3 text-sm font-medium text-gold"><span className="h-0.5 w-10 bg-gold" aria-hidden />{eyebrow}</p>
    <h1 className="text-3xl font-extrabold leading-tight xl:text-4xl">{title}</h1>
    <p className="mt-2 max-w-3xl text-lg text-ivory-text/85">{intro}</p>
    {badge && <p className="mt-3 inline-flex rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-sm font-medium text-gold">{badge}</p>}
  </header>
)

// ------------------------------------------------------------------ 1. Project selection
export function PracticeSelect({ lang, practice, setPractice }: Props) {
  const P = practiceContent[lang].select
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const L = learnContent[lang]
  const { project } = practice
  const [open, setOpen] = useState<string | null>(null)
  const patch = (p: Partial<typeof project>) => setPractice({ ...practice, project: { ...project, ...p } })
  const loadSample = () => patch({ source: 'sample', files: [] })
  const addFiles = (fs: File[]) => patch({ source: 'local', files: [...project.files, ...fs.map(toUploaded)] })
  const next = () => { if (project.source === 'none') setPractice({ ...practice, project: { ...project, source: 'sample' } }); go(`${PRACTICE_ROOT}/setup`) }
  const fileRow = (f: (typeof project.files)[number]) => (
    <li key={f.id} className="flex items-center gap-1">
      <div className="min-w-0 flex-1"><FileRow file={f} lang={lang} sampleLabel="" replaceLabel={P.replace} removeLabel={P.remove}
        onRemove={() => { const files = project.files.filter((x) => x.id !== f.id); patch({ files, source: files.length ? 'local' : 'none' }) }}
        onReplace={(nf) => patch({ files: project.files.map((x) => (x.id === f.id ? toUploaded(nf) : x)) })} /></div>
      <button type="button" onClick={() => setOpen(open === f.id ? null : f.id)} aria-expanded={open === f.id} aria-label={`${open === f.id ? P.hidePreview : P.previewFile}: ${f.name}`} className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface hover:border-gold"><Eye size={16} aria-hidden /></button>
    </li>
  )

  return (
    <div className="space-y-6">
      <Head eyebrow={P.eyebrow} title={P.title} intro={P.intro} badge={P.badge} />
      <ul className="grid gap-3 md:grid-cols-3">{P.points.map((t, i) => <li key={t} className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-xs font-bold text-navy">{new Intl.NumberFormat(rtl ? 'ar-EG' : 'en').format(i + 1)}</span>{t}</li>)}</ul>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-6">
          <section aria-labelledby="pp-h">
            <div className="mb-1 flex items-center gap-2"><h2 id="pp-h" className="text-lg font-bold">{P.project}</h2><span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-medium text-white">{P.required}</span></div>
            <p className="mb-3 text-sm text-muted-strong">{P.projectHelp}</p>
            {project.files.length > 0 && (
              <div className="mb-3 space-y-2">
                <ul className="space-y-2">{project.files.map(fileRow)}</ul>
                {open && <p className="slide-in rounded-xl bg-canvas p-3 text-sm text-muted-strong">{P.localNoPreview}</p>}
              </div>
            )}
            {project.source === 'sample' && (
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-gold/60 bg-gold/10 px-4 py-3">
                <FileCode2 size={20} className="shrink-0 text-gold-deep" aria-hidden />
                <div className="min-w-0 flex-1"><p className="font-bold">{P.sampleProject}</p><p className="text-sm text-muted-strong">{P.sampleNote}</p></div>
                <button type="button" onClick={() => patch({ source: 'none' })} className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-sm font-medium hover:border-gold"><Trash2 size={14} aria-hidden />{P.removeSample}</button>
              </div>
            )}
            <Dropzone compact={project.files.length > 0 || project.source === 'sample'} multiple onFiles={addFiles} accept={ACCEPT_ALL} title={project.source === 'sample' ? P.replace : P.drop} or={P.or} browse={P.browse} hint={P.hint} dropLabel={P.drop}
              footer={project.source !== 'sample' ? <p className="mt-3 text-sm text-muted-strong">{P.sampleLead}{' '}<button type="button" onClick={loadSample} className="cursor-pointer font-medium text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-deep">{P.loadSample}</button></p> : undefined} />
            {project.source === 'local' && <div className="mt-3"><Alert kind="info">{P.localNote}</Alert></div>}
          </section>

          <section>
            <div className="mb-2 flex items-center gap-2"><label htmlFor="pdesc" className="text-lg font-bold">{P.desc}</label><span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-muted-strong">{P.optional}</span></div>
            <textarea id="pdesc" rows={3} value={project.description} onChange={(e) => patch({ description: e.target.value })} placeholder={P.descPlaceholder} className="w-full resize-none rounded-xl border border-line bg-surface p-3 leading-relaxed placeholder:text-muted focus:border-gold focus:outline-none" />
          </section>

          <section>
            <div className="mb-1 flex items-center gap-2"><h2 className="text-lg font-bold">{P.refs}</h2><span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-muted-strong">{P.optional}</span></div>
            <p className="mb-3 text-sm text-muted-strong">{P.refsHelp}</p>
            {project.refs.length > 0 && <ul className="mb-3 space-y-2">{project.refs.map((f) => <FileRow key={f.id} file={f} lang={lang} sampleLabel="" replaceLabel={P.replace} removeLabel={P.remove} onRemove={() => patch({ refs: project.refs.filter((x) => x.id !== f.id) })} onReplace={(nf) => patch({ refs: project.refs.map((x) => (x.id === f.id ? toUploaded(nf) : x)) })} />)}</ul>}
            <Dropzone compact multiple onFiles={(fs) => patch({ refs: [...project.refs, ...fs.map(toUploaded)] })} accept={ACCEPT} title={P.refsDrop} or={P.or} browse={P.browse} hint={P.hint} dropLabel={P.refsDrop} />
          </section>
        </div>

        {/* Compact project preview */}
        <section className="rounded-2xl border border-line bg-surface p-5 shadow-soft xl:sticky xl:top-20" aria-labelledby="pv-h">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="pv-h" className="text-lg font-bold">{P.preview}</h2>
            {project.source === 'sample' && <span className="rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 text-xs font-medium text-gold-deep">{P.sampleNote}</span>}
            {project.source === 'local' && <span className="rounded-full border border-dashed border-navy/40 px-2.5 py-0.5 text-xs font-medium text-muted-strong">{P.ownTag}</span>}</div>
          {project.source !== 'sample' ? (
            <div className="rounded-xl border border-dashed border-navy/25 bg-canvas p-6 text-center text-sm text-muted-strong">
              <FileText className="mx-auto mb-2 text-gold-deep" size={26} aria-hidden />
              <p>{project.source === 'local' ? P.localNote : P.noPreview}</p>
              <Button variant="secondary" className="mt-4" onClick={loadSample}><Sparkles size={16} aria-hidden />{P.loadSample}</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><p className="text-xl font-extrabold">{P.sampleProject}</p><p className="text-sm text-muted-strong">{P.languageLabel}: <span dir="ltr" className="font-bold text-navy">{P.language}</span></p></div>
                <div role="radiogroup" aria-label={P.version} className="inline-flex rounded-full border border-line bg-canvas p-1">
                  {([1, 2] as const).map((n) => <button key={n} role="radio" aria-checked={project.version === n} onClick={() => patch({ version: n })} className={`h-9 cursor-pointer rounded-full px-4 text-sm font-medium ${project.version === n ? 'bg-navy text-white shadow-soft' : 'hover:bg-navy/5'}`}>{P.versions[n - 1]}</button>)}
                </div>
              </div>
              <p className="text-xs text-muted-strong">{P.versionHelp}</p>
              <div><p className="mb-1.5 text-sm font-bold">{P.arch}</p><div className="rounded-xl border border-line bg-canvas p-3"><ArchDiagram lang={lang} version={project.version} compact /></div></div>
              <div><p className="mb-1.5 text-sm font-bold">{P.concepts}</p><ul className="flex flex-wrap gap-1.5">{CONCEPT_IDS.map((id) => <li key={id} className="rounded-full border border-line bg-canvas px-3 py-1 text-sm">{L.concepts[id].name}</li>)}</ul></div>
              <div><p className="mb-1 text-sm font-bold">{P.excerpts}</p><p className="mb-1.5 text-xs text-muted-strong">{P.excerptNote}</p><CodeViewer version={project.version} finding="F6" only="F6" /></div>
            </div>
          )}
        </section>
      </div>

      <div className="sticky bottom-[var(--dock,0px)] z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface/95 px-5 py-3 shadow-soft">
        <p className="text-sm text-muted-strong">{project.source === 'none' ? P.contHint : P.proto}</p>
        <Button size="lg" onClick={next}>{P.cont}<Fwd size={18} aria-hidden /></Button>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ 2. Session configuration
export function PracticeSetup({ lang, setLang, practice, setPractice }: Props) {
  const S = practiceContent[lang].setup
  const rtl = lang === 'ar'
  const Fwd = rtl ? ArrowLeft : ArrowRight
  const Bwd = rtl ? ArrowRight : ArrowLeft
  const [prefs, setPrefs] = useState(false)
  const [more, setMore] = useState(false)
  const { project, setup } = practice
  const order = practiceOrder(setup.focus, setup.length)
  const D = defenseContent[lang]
  const patch = (p: Partial<typeof setup>) => setPractice({ ...practice, setup: { ...setup, ...p } })
  const start = () => {
    setPractice({ ...practice, defense: { ...emptyDefense, version: project.version, duration: 'full', consent: setup.consent, started: true, index: 0, transferIntro: false } })
    go(`${PRACTICE_ROOT}/room`)
  }
  const ctx = project.source === 'local' ? S.localCtx(project.files[0]?.name ?? '') : S.sampleCtx
  const seg = <T extends string>(label: string, value: T, set: (v: T) => void, opts: [T, string][]) => (
    <div><p className="mb-1.5 text-sm font-bold">{label}</p>
      <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap rounded-full border border-line bg-canvas p-1">
        {opts.map(([k, l]) => <button key={k} role="radio" aria-checked={value === k} onClick={() => set(k)} className={`h-9 cursor-pointer rounded-full px-4 text-sm font-medium ${value === k ? 'bg-navy text-white shadow-soft' : 'hover:bg-navy/5'}`}>{l}</button>)}
      </div></div>
  )
  return (
    <div className="space-y-6">
      <Head eyebrow={S.eyebrow} title={S.title} intro={S.intro} />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="space-y-6">
          <section aria-labelledby="fo-h">
            <h2 id="fo-h" className="text-lg font-bold">{S.focusTitle}</h2><p className="mb-3 text-sm text-muted-strong">{S.focusHelp}</p>
            <div role="radiogroup" aria-labelledby="fo-h" className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
              {FOCUS_IDS.map((id: FocusId) => {
                const on = setup.focus === id
                return (
                  <button key={id} role="radio" aria-checked={on} onClick={() => patch({ focus: id })} className={`flex cursor-pointer flex-col items-start gap-1 rounded-2xl border-2 p-4 text-start transition-colors ${on ? 'border-gold bg-gold/10 shadow-soft' : 'border-line bg-surface hover:border-gold/70'}`}>
                    <span className="flex w-full items-center gap-2"><span className={`grid size-6 place-items-center rounded-full ${on ? 'bg-navy text-gold' : 'border border-line text-transparent'}`}><Check size={13} strokeWidth={3} aria-hidden /></span><span className="font-bold">{S.focus[id].title}</span></span>
                    <span className="text-sm text-muted-strong">{S.focus[id].desc}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface">
            <button type="button" onClick={() => setPrefs(!prefs)} aria-expanded={prefs} className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-start"><span><span className="block text-lg font-bold">{S.prefs}</span><span className="text-sm text-muted-strong">{S.prefsToggle}</span></span><ChevronDown size={18} className={`transition-transform ${prefs ? 'rotate-180' : ''}`} aria-hidden /></button>
            {prefs && (
              <div className="slide-in space-y-5 border-t border-line px-5 py-5">
                <div>{seg(S.difficulty, setup.difficulty, (v) => patch({ difficulty: v }), [['foundation', S.levels.foundation], ['intermediate', S.levels.intermediate], ['advanced', S.levels.advanced]])}<p className="mt-1.5 text-xs text-muted-strong">{S.difficultyNote}</p></div>
                {seg(S.length, setup.length, (v) => patch({ length: v }), [['short', S.lengths.short], ['standard', S.lengths.standard]])}
                <div>{seg(S.lang, lang, (v) => setLang?.(v), [['en', 'English'], ['ar', 'العربية']])}<p className="mt-1.5 text-xs text-muted-strong">{S.langNote}</p></div>
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-4 rounded-2xl border border-line bg-surface p-5 shadow-soft xl:sticky xl:top-20" aria-label={S.plan}>
          <div className="rounded-xl bg-canvas p-4">
            <p className="mb-1 flex items-center gap-2 text-sm font-bold text-gold-deep"><Shield size={14} aria-hidden />{S.context}</p>
            <p className="text-sm leading-relaxed">{ctx}</p>
            {project.source === 'sample' && <p className="mt-1 text-xs text-muted-strong" dir="ltr">{practiceContent[lang].select.versions[project.version - 1]}</p>}
            <ButtonLink href={PRACTICE_ROOT} variant="ghost" className="mt-1 -ms-3">{S.change}</ButtonLink>
          </div>
          <div><p className="mb-1 text-sm font-bold">{S.plan}</p><p className="text-sm text-muted-strong">{S.focus[setup.focus].title} · {S.questionsN(order.length)}</p>
            <ol className="mt-2 space-y-1">{order.map((id) => <li key={id} className="flex items-center gap-2 text-sm"><Target size={13} className="shrink-0 text-gold-deep" aria-hidden />{D.q[id].title}</li>)}</ol></div>
          <div className="rounded-xl bg-canvas p-4">
            <Checkbox id="pconsent" checked={setup.consent} onChange={(v) => patch({ consent: v })}>{S.consent}</Checkbox>
            <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="mt-2 inline-flex cursor-pointer items-center gap-1 ps-8 text-sm font-medium text-gold-deep hover:underline">{S.more}<ChevronDown size={14} className={more ? 'rotate-180' : ''} aria-hidden /></button>
            {more && <p className="mt-2 ps-8 text-sm leading-relaxed text-muted-strong">{S.detail}</p>}
            <p className="mt-2 ps-8 text-xs text-muted-strong">{S.proto}</p>
          </div>
          <Button size="lg" className="w-full" onClick={start}><Sparkles size={18} aria-hidden />{S.start}<Fwd size={18} aria-hidden /></Button>
          <ButtonLink href={PRACTICE_ROOT} variant="ghost" className="w-full"><Bwd size={16} aria-hidden />{S.back}</ButtonLink>
        </aside>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ 4. Standalone summary
type RowKind = keyof (typeof practiceContent)['en']['summary']['kinds']
const GOOD: RowKind[] = ['supported', 'supportedSim']

export function PracticeSummary({ lang, practice, setPractice }: Props) {
  const S = practiceContent[lang].summary
  const D = defenseContent[lang]; const L = learnContent[lang]; const RV = reviewContent[lang]
  const rtl = lang === 'ar'
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  const { setup, project, defense } = practice
  const order = practiceOrder(setup.focus, setup.length)
  const v = project.version
  const [drawer, setDrawer] = useState<DrawerTarget>(null)
  const [concept, setConcept] = useState<number | null>(null)
  const recs = defense.records

  const rows = order.map((id) => {
    const meta = QUESTIONS.find((q) => q.id === id)!
    const mine = recs.filter((r) => r.qid === id)
    const main = mine.find((r) => ['independent', 'postsim', 'transfer'].includes(r.kind)) as DRecord | undefined
    const pred = mine.find((r) => r.kind === 'prediction'); const skipped = mine.some((r) => r.kind === 'skipped')
    const kind: RowKind = !main ? (skipped ? 'skipped' : pred ? 'predictionOnly' : 'none')
      : main.path === null ? (main.assisted ? 'typedAssisted' : 'typed')
      : main.assisted ? 'assisted' : main.path === 'supported' ? (main.kind === 'independent' ? 'supported' : 'supportedSim') : 'needs'
    return { id, meta, main, pred, kind, title: D.q[id].title, attempted: !!main || !!pred }
  })
  const attempted = rows.filter((r) => r.attempted).length
  const tile = [attempted, rows.filter((r) => GOOD.includes(r.kind)).length, rows.filter((r) => r.main?.assisted).length, rows.filter((r) => r.main && r.main.path === null).length, rows.filter((r) => r.kind === 'skipped').length]
  const gapConcepts = [...new Set(rows.filter((r) => !GOOD.includes(r.kind)).map((r) => r.meta.concept))]
  const report = useMemo(() => buildReport({ ...emptySnapshot(), defense: { ...defense, version: v } }, lang, 'session', order), [defense, v, lang, order.join()]) // eslint-disable-line react-hooks/exhaustive-deps
  const hasTransfer = rows.some((r) => r.meta.type === 'transfer' && r.attempted)
  const focusTitle = practiceContent[lang].setup.focus[setup.focus].title
  const cName = (i: number) => L.concepts[CONCEPT_IDS[i]].name
  const nav = { lesson: (c: number) => { setDrawer(null); setConcept(c) } }

  const again = () => { setPractice({ ...practice, defense: { ...emptyDefense, version: v, duration: 'full', consent: setup.consent, started: true, index: 0, transferIntro: false } }); go(`${PRACTICE_ROOT}/room`) }
  const retry = (id: string) => { const i = order.indexOf(id); setPractice({ ...practice, defense: { ...defense, started: true, index: Math.max(0, i), transferIntro: false, records: recs.filter((r) => r.qid !== id) } }); go(`${PRACTICE_ROOT}/room`) }

  if (recs.length === 0) return (
    <div className="space-y-6">
      <Head eyebrow={S.eyebrow} title={S.title} intro={S.intro} />
      <section className="grid place-items-center rounded-3xl border border-dashed border-navy/30 bg-surface px-8 py-14 text-center"><Target className="text-gold-deep" size={30} aria-hidden /><h2 className="mt-3 text-2xl font-extrabold">{S.empty}</h2><p className="mt-1 text-muted-strong">{S.emptyBody}</p>
        <ButtonLink href={PRACTICE_ROOT} size="lg" className="mt-5">{S.startNew}</ButtonLink></section>
    </div>
  )

  const kindStyle = (k: RowKind) => GOOD.includes(k) ? 'border-navy bg-navy text-white' : k === 'needs' ? 'border-[#a23b34]/50 bg-[#fbf1ef] text-[#8f2f29]' : k === 'assisted' || k === 'typedAssisted' ? 'border-gold bg-gold/20 text-[#5e430d]' : 'border-dashed border-[#727b88] bg-canvas text-[#4a5362]'
  const acts: { key: string; text: string; run: () => void }[] = [
    ...gapConcepts.slice(0, 2).map((c) => ({ key: `c${c}`, text: S.actRevisit(cName(c)), run: () => setConcept(c) })),
    ...rows.filter((r) => !GOOD.includes(r.kind) && r.kind !== 'none').slice(0, 2).map((r) => ({ key: `q${r.id}`, text: S.actRetry(r.title), run: () => retry(r.id) })),
    ...(setup.focus !== 'transfer' ? [{ key: 'tr', text: S.actTransfer, run: () => { setPractice({ ...practice, setup: { ...setup, focus: 'transfer' } }); go(`${PRACTICE_ROOT}/setup`) } }] : []),
  ].slice(0, 4)

  return (
    <div className="space-y-6">
      <Head eyebrow={S.eyebrow} title={S.title} intro={S.ctx(focusTitle, practiceContent[lang].select.versions[v - 1])} badge={S.badge} />
      {defense.fromSample && <Alert kind="error">{S.fromSample}</Alert>}

      <section aria-label={S.tiles[0]}>
        <div className="grid gap-3 md:grid-cols-5">
          {S.tiles.map((l, i) => (
            <div key={l} className={`rounded-2xl border p-4 ${i === 1 ? 'border-navy bg-navy text-white' : i === 2 ? 'border-gold bg-gold/15' : i >= 3 ? 'border-dashed border-[#727b88] bg-canvas' : 'border-line bg-surface'}`}>
              <p className="text-4xl font-extrabold tabular-nums">{nf.format(tile[i])}{i === 0 && <span className="text-lg font-medium opacity-70"> / {nf.format(order.length)}</span>}</p><p className="mt-1 text-sm font-medium">{l}</p>
            </div>))}
        </div>
        <p className="mt-2 text-xs text-muted-strong">{S.tilesNote}</p>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <section className="rounded-2xl border border-line bg-surface p-5" aria-labelledby="rec-h">
          <h2 id="rec-h" className="text-lg font-bold">{S.records}</h2><p className="mb-3 text-sm text-muted-strong">{S.recordsNote}</p>
          <ul className="space-y-2">{rows.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-3">
              <span className="min-w-0 flex-1"><span className="block font-bold">{r.title}</span><span className="text-xs text-muted-strong">{D.room.types[r.meta.type]} · {cName(r.meta.concept)}</span></span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${kindStyle(r.kind)}`}>{S.kinds[r.kind]}</span>
            </li>))}</ul>
        </section>
        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-surface p-5"><h2 className="mb-2 text-lg font-bold">{S.topics}</h2>
            <ul className="flex flex-wrap gap-1.5">{[...new Set(rows.filter((r) => r.attempted || r.kind === 'skipped').map((r) => r.meta.concept))].map((c) => <li key={c} className="rounded-full border border-line bg-canvas px-3 py-1 text-sm">{cName(c)}</li>)}</ul></section>
          <section className="rounded-2xl border border-line bg-surface p-5"><h2 className="mb-2 text-lg font-bold">{S.gaps}</h2>
            {gapConcepts.length === 0 ? <p className="text-sm text-muted-strong">{S.gapsNone}</p> : <><p className="mb-2 text-sm text-muted-strong">{S.gapsLead}</p><ul className="space-y-1">{gapConcepts.map((c) => <li key={c}><button onClick={() => setConcept(c)} className="inline-flex cursor-pointer items-center gap-2 text-start text-sm font-medium hover:text-gold-deep"><span className="size-1.5 rounded-full bg-gold" aria-hidden />{cName(c)}</button></li>)}</ul></>}</section>
        </div>
      </div>

      <section className="rounded-2xl border border-line bg-surface p-5" aria-labelledby="tl-h">
        <h2 id="tl-h" className="mb-3 text-lg font-bold">{S.evidence}</h2>
        <DefenseTimeline lang={lang} report={report} onOpen={(e) => setDrawer({ item: e })} />
        <div className="mt-5 grid gap-3 md:grid-cols-2">{rows.filter((r) => r.attempted).map((r) => { const f = RV.findings[r.meta.finding]; return (
          <div key={r.id} className="rounded-xl bg-canvas p-3 text-sm leading-relaxed"><p className="text-xs font-bold text-muted-strong">{r.title} · {S.requirement} {r.meta.req}</p><p className="mt-0.5"><span className="font-bold">{f.title}. </span><span className="text-muted-strong">{S.yourCode}: {f.v[v].evidence}</span></p></div>) })}</div>
        <p className="mt-2 text-xs text-muted-strong">{S.evidenceNote}</p>
      </section>

      {hasTransfer && <section className="rounded-2xl border border-line bg-surface p-5"><h2 className="mb-3 text-lg font-bold">{S.transfer}</h2><TransferEvidence lang={lang} report={report} /></section>}

      <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border border-line bg-surface p-5"><h2 className="mb-3 text-lg font-bold">{S.activities}</h2>
          <ul className="space-y-2">{acts.map((a) => <li key={a.key}><button onClick={a.run} className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-2.5 text-start hover:border-gold"><BookOpen size={16} className="shrink-0 text-gold-deep" aria-hidden /><span className="flex-1 text-sm font-medium">{a.text}</span></button></li>)}</ul></section>
        <section className="rounded-2xl bg-canvas p-5 text-sm leading-relaxed"><h2 className="mb-1 font-bold">{S.excluded}</h2><p className="text-muted-strong">{S.excludedBody}</p></section>
      </div>

      {concept !== null && (
        <section className="slide-in rounded-2xl border border-gold/60 bg-surface p-5" aria-label={cName(concept)}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-extrabold">{cName(concept)}</h2><Button variant="ghost" onClick={() => setConcept(null)}>{rtl ? 'إغلاق' : 'Close'}</Button></div>
          <p className="mb-4 max-w-3xl leading-relaxed text-muted-strong">{L.concepts[CONCEPT_IDS[concept]].explain}</p>
          <Simulation id={CONCEPT_IDS[concept]} lang={lang} />
        </section>
      )}

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3">
        <Button size="lg" onClick={again}><RotateCcw size={17} aria-hidden />{S.actions.again}</Button>
        <ButtonLink href={`${PRACTICE_ROOT}/setup`} variant="secondary" size="lg" onClick={() => setPractice({ ...practice, defense: emptyDefense })}><Target size={17} aria-hidden />{S.actions.change}</ButtonLink>
        <Button variant="secondary" size="lg" onClick={() => setConcept(concept ?? gapConcepts[0] ?? rows[0].meta.concept)}><BookOpen size={17} aria-hidden />{S.actions.concepts}</Button>
        <ButtonLink href="#" variant="ghost" size="lg" className="ms-auto"><Home size={17} aria-hidden />{S.actions.home}</ButtonLink>
      </div>
      <EvidenceDrawer target={drawer} report={report} lang={lang} onClose={() => setDrawer(null)} onOpen={setDrawer} nav={nav} />
    </div>
  )
}
