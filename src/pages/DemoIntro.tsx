import { ArrowLeft, ArrowRight, Compass, Presentation, ShieldCheck } from 'lucide-react'
import { HeroArt } from '../components/HeroArt'
import { Button } from '../components/ui/Button'
import { demoContent } from '../lib/demoContent'
import { content as C } from '../lib/content'
import type { Lang } from '../lib/content'

export function DemoIntro({ lang, onStart, onFree, onBack, canReturn }: { lang: Lang; onStart: () => void; onFree: () => void; onBack: () => void; canReturn: boolean }) {
  const I = demoContent[lang].intro
  const rtl = lang === 'ar'
  const Arrow = rtl ? ArrowLeft : ArrowRight
  const nf = new Intl.NumberFormat(rtl ? 'ar-EG' : 'en')
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl bg-night text-ivory-text shadow-lift ring-1 ring-gold/30">
        <div className="grid xl:grid-cols-[minmax(0,32rem)_1fr]">
          <div className="relative z-10 flex flex-col justify-center gap-5 p-8 xl:p-10">
            <p className="flex items-center gap-3 text-sm font-medium text-gold"><span className="h-0.5 w-10 bg-gold" aria-hidden />{I.eyebrow}</p>
            <h1 className="text-balance text-4xl font-extrabold leading-tight xl:text-5xl">{I.title}</h1>
            <p className="rounded-xl border border-gold/50 bg-gold/10 px-4 py-3 text-lg leading-relaxed text-ivory-text">{I.statement}</p>
            <p className="text-sm text-ivory-text/75" dir="auto">{I.sample}</p>
            <ul className="space-y-1.5">{I.facts.map((f) => <li key={f} className="flex items-start gap-3 text-[0.95rem]"><ShieldCheck size={16} className="mt-1 shrink-0 text-gold" aria-hidden />{f}</li>)}</ul>
          </div>
          <div className="relative min-h-[22rem] self-end">
            <div aria-hidden className="pointer-events-none absolute inset-y-0 start-0 z-10 hidden w-24 bg-gradient-to-r from-night to-transparent xl:block" />
            <HeroArt text={C[lang].art} rtl={rtl} alt={I.artAlt} crop />
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="flex flex-col rounded-2xl border-2 border-gold bg-surface p-6 shadow-soft" aria-labelledby="gd-h">
          <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-navy text-gold"><Presentation size={22} aria-hidden /></span><div><h2 id="gd-h" className="text-xl font-extrabold">{I.guided.title}</h2><p className="text-sm font-medium text-gold-deep">{I.guided.badge}</p></div></div>
          <p className="mt-3 flex-1 leading-relaxed text-muted-strong">{I.guided.body}</p>
          <ol className="mt-3 flex flex-wrap gap-1.5" aria-label={I.guided.scenes}>{demoContent[lang].scenes.map((s, i) => <li key={s.name} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-xs font-medium"><span className="grid size-4 place-items-center rounded-full bg-gold text-[0.65rem] font-bold text-navy tabular-nums">{nf.format(i + 1)}</span>{s.name}</li>)}</ol>
          <Button size="lg" className="mt-5 self-start" onClick={onStart}>{I.guided.cta}<Arrow size={18} aria-hidden /></Button>
        </section>
        <section className="flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-soft" aria-labelledby="fe-h">
          <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-canvas text-navy"><Compass size={22} aria-hidden /></span><div><h2 id="fe-h" className="text-xl font-extrabold">{I.free.title}</h2><p className="text-sm font-medium text-gold-deep">{I.free.badge}</p></div></div>
          <p className="mt-3 flex-1 leading-relaxed text-muted-strong">{I.free.body}</p>
          <Button variant="secondary" size="lg" className="mt-5 self-start" onClick={onFree}>{I.free.cta}<Arrow size={18} aria-hidden /></Button>
        </section>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-strong">
        <p>{I.restartNote}</p>
        <Button variant="ghost" onClick={onBack}>{canReturn ? I.back : I.backHome}</Button>
      </div>
    </div>
  )
}
