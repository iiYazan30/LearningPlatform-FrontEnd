import { useEffect, type CSSProperties } from 'react'
import { ArrowRight, ArrowLeft, Languages, Scale, Cpu, MessageSquareText, Send, Lock, Lightbulb } from 'lucide-react'
import { content, stepIcons, valueIcons, featureIcons } from '../lib/content'
import { useLang } from '../lib/useLang'
import { appHref } from '../lib/router'
import { ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Container, Eyebrow, Reveal, SectionHeading } from '../components/ui/Section'
import { HeroArt } from '../components/HeroArt'
import { ExaminerAvatar } from '../components/ExaminerAvatar'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

function Badge({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${dark ? 'border-gold/50 bg-white/5 text-gold' : 'border-gold bg-gold/10 text-gold-deep'}`}>
      <Cpu size={14} aria-hidden />{children}
    </span>
  )
}

export default function Landing() {
  const [lang, setLang] = useLang()
  const START = appHref('understand')
  const t = content[lang]
  const rtl = t.dir === 'rtl'
  const Arrow = rtl ? ArrowLeft : ArrowRight
  const revealRef = (el: HTMLLIElement | null) => {
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
  }

  useEffect(() => { document.title = t.title }, [t])
  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0) }, [])

  return (
    <div className="min-h-screen bg-canvas font-sans">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-night">
        <div className="mx-auto flex h-16 w-full max-w-[120rem] items-center justify-between px-6 md:px-10 xl:px-[max(1.5rem,4vw)]">
          <a href="#top" className="flex items-center gap-2.5 text-lg font-extrabold text-ivory-text">
            <span className="grid size-8 place-items-center rounded-lg bg-gold text-navy"><Scale size={16} aria-hidden /></span>
            {t.brand}
          </a>
          <nav className="flex items-center gap-1 sm:gap-2">
            <a href="#how" className="hidden rounded-full px-3 py-2 text-sm font-medium text-ivory-text/80 transition-colors hover:text-gold md:block">{t.nav.how}</a>
            <a href="#examiner" className="hidden rounded-full px-3 py-2 text-sm font-medium text-ivory-text/80 transition-colors hover:text-gold md:block">{t.nav.examiner}</a>
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ivory-text/80 transition-colors hover:text-gold" aria-label="Switch language">
              <Languages size={16} aria-hidden />{t.nav.switch}
            </button>
            <ButtonLink href={START} variant="gold">{t.nav.start}</ButtonLink>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Cinematic hero */}
        <section className="relative overflow-hidden bg-night text-ivory-text">
          <div dir="ltr" className="mx-auto max-w-[120rem] xl:flex xl:justify-end">
            <div dir={t.dir} className="relative z-10 px-6 pb-2 pt-10 md:px-10 md:pt-14 xl:absolute xl:top-1/2 xl:w-[32vw] xl:-translate-y-1/2 xl:p-0 xl:[left:max(1.5rem,4vw)]">
              <div className="rise">
                <Eyebrow dark>{t.hero.eyebrow}</Eyebrow>
                <h1 className="text-balance text-4xl font-extrabold leading-[1.2] sm:text-5xl xl:text-[clamp(2.25rem,3.1vw,3.5rem)]">
                  <span className="block">{t.hero.title[0]}</span>
                  <span className="block text-gold">{t.hero.title[1]}</span>
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory-text/85 md:text-xl">{t.hero.body}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink href={START} variant="gold" size="lg">{t.hero.cta}<Arrow size={18} aria-hidden /></ButtonLink>
                  <ButtonLink href="#/demo" variant="outline-light" size="lg">{t.hero.demo}</ButtonLink>
                </div>
                <a href="#/practice" className="mt-4 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-ivory-text/80 underline decoration-gold/60 decoration-2 underline-offset-4 transition-colors hover:text-gold">{t.hero.practice}<Arrow size={14} aria-hidden /></a>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Badge dark>{t.hero.badges[0]}</Badge>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white/5 px-3 py-1 text-sm font-medium text-gold"><MessageSquareText size={14} aria-hidden />{t.hero.badges[1]}</span>
                </div>
              </div>
            </div>
            <div className="rise w-full xl:w-[min(100%,max(56rem,calc((100svh-4rem)*1.7767)))]" style={delay(150)}>
              <HeroArt text={t.art} rtl={rtl} alt={t.hero.alt} />
            </div>
          </div>
        </section>

        {/* Journey */}
        <section id="how" className="relative -mt-8 scroll-mt-16 rounded-t-[2.5rem] border-t border-gold/50 bg-canvas pb-16 pt-16 md:pb-20 md:pt-20">
          <Container>
            <Reveal><SectionHeading eyebrow={t.journey.eyebrow} title={t.journey.title} body={t.journey.body} /></Reveal>
            <ol className="mt-12 grid gap-x-4 gap-y-8 lg:grid-cols-6">
              {t.journey.steps.map(([name, desc], i) => {
                const Icon = stepIcons[i]
                const optional = i === 2
                const key = i === 4
                const last = i === t.journey.steps.length - 1
                return (
                  <li key={name} className="reveal group relative ps-16 lg:ps-0" style={delay(i * 90)} ref={revealRef}>
                    {!last && (
                      <span aria-hidden className={`absolute start-5 top-12 -bottom-8 w-px border-s-2 lg:start-14 lg:top-5 lg:bottom-auto lg:h-px lg:w-[calc(100%-3.5rem+1rem)] lg:border-s-0 lg:border-t-2 ${i === 1 || optional ? 'border-dashed border-gold/70' : 'border-gold'}`} />
                    )}
                    <span className={`absolute start-0 top-0 grid size-11 place-items-center rounded-full border-2 transition-all duration-200 lg:static ${key ? 'border-gold bg-navy text-gold shadow-[0_0_0_4px_rgb(201_164_93/0.18)]' : 'border-gold bg-surface text-navy group-hover:bg-navy group-hover:text-gold'} ${optional ? 'border-dashed' : ''}`}>
                      <Icon size={20} aria-hidden />
                    </span>
                    <p className="mt-0 text-sm font-bold tabular-nums text-gold-deep lg:mt-5">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold">
                      {name}
                      {optional && <span className="rounded-full border border-gold bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold-deep">{t.optional}</span>}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-strong">{desc}</p>
                  </li>
                )
              })}
            </ol>
          </Container>
        </section>

        {/* Meet your AI examiner */}
        <section id="examiner" className="scroll-mt-16 border-y border-line bg-surface py-16 md:py-20">
          <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <Eyebrow>{t.examiner.eyebrow}</Eyebrow>
              <h2 className="text-3xl font-bold leading-tight md:text-4xl">{t.examiner.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-strong md:text-xl">{t.examiner.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge>{t.examiner.badges[0]}</Badge>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-gold/10 px-3 py-1 text-sm font-medium text-gold-deep"><MessageSquareText size={14} aria-hidden />{t.examiner.badges[1]}</span>
              </div>
              <ul className="mt-8 space-y-5">
                {t.examiner.features.map(([name, desc], i) => {
                  const Icon = featureIcons[i]
                  return (
                    <li key={name} className="flex gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold bg-gold/10 text-gold-deep"><Icon size={20} aria-hidden /></span>
                      <div>
                        <h3 className="text-lg font-bold">{name}</h3>
                        <p className="mt-1 leading-relaxed text-muted-strong">{desc}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <figure aria-label={t.examiner.chat.label} className="relative">
                <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_40%,rgb(201_164_93/0.18),transparent_75%)]" />
                <div className="relative overflow-hidden rounded-[1.5rem] bg-navy text-ivory-text shadow-lift ring-1 ring-gold/40">
                  <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                    <ExaminerAvatar size={44} label={t.portrait} />
                    <div>
                      <p className="font-bold">{t.art.examiner}</p>
                      <p className="text-sm text-gold">{t.examiner.chat.sub}</p>
                    </div>
                  </div>
                  <div className="space-y-4 px-5 py-6 text-base leading-relaxed">
                    <p className="max-w-[85%] rounded-2xl rounded-ss-sm bg-white/10 px-4 py-3">{t.examiner.chat.m1}</p>
                    <p className="ms-auto max-w-[85%] rounded-2xl rounded-se-sm bg-gold px-4 py-3 font-medium text-navy">{t.examiner.chat.m2}</p>
                    <p className="max-w-[85%] rounded-2xl rounded-ss-sm bg-white/10 px-4 py-3">{t.examiner.chat.m3}</p>
                  </div>
                  <div className="mx-5 mb-5 flex items-center justify-between rounded-full border border-white/15 bg-white/5 py-2 ps-5 pe-2 text-sm text-ivory-text/70" aria-hidden>
                    {t.examiner.chat.input}
                    <span className="grid size-9 place-items-center rounded-full bg-gold text-navy"><Send size={16} className="rtl:-scale-x-100" /></span>
                  </div>
                </div>
              </figure>
            </Reveal>
          </Container>
        </section>

        {/* Principles */}
        <section className="py-16 md:py-20">
          <Container>
            <Reveal><SectionHeading eyebrow={t.values.eyebrow} title={t.values.title} /></Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {t.values.items.map(([name, desc], i) => {
                const Icon = valueIcons[i]
                const v = t.values.v
                return (
                  <Reveal key={name} delay={i * 100}>
                    <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift">
                      <div className="border-b border-line bg-canvas p-5" aria-hidden>
                        {i === 0 && (
                          <div className="space-y-2.5 text-sm font-medium">
                            <p className="flex items-center gap-2 rounded-lg border border-gold bg-surface px-3 py-2 text-navy"><Lightbulb size={16} className="text-gold-deep" />{v.hint}</p>
                            <p className="flex items-center gap-2 rounded-lg border border-dashed border-line bg-surface/60 px-3 py-2 text-muted-strong"><Lock size={16} />{v.never}</p>
                          </div>
                        )}
                        {i === 1 && (
                          <div className="space-y-2">
                            <span className="block h-2 w-full rounded bg-line" />
                            <span className="block rounded border-s-4 border-gold bg-gold/15 px-3 py-1.5 text-sm font-medium text-navy">{v.para}<span className="block text-xs font-normal text-muted-strong">{v.note}</span></span>
                            <span className="block h-2 w-4/5 rounded bg-line" />
                          </div>
                        )}
                        {i === 2 && (
                          <div className="space-y-2.5">
                            {[88, 62, 34].map((w, k) => (
                              <span key={k} className="block h-2.5 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-gold" style={{ width: `${w}%` }} /></span>
                            ))}
                            <span className="inline-block text-sm font-medium text-gold-deep">{v.focus}</span>
                          </div>
                        )}
                      </div>
                      <div className="p-7">
                        <Icon className="text-gold-deep" size={26} strokeWidth={1.5} aria-hidden />
                        <h3 className="mt-4 text-xl font-bold">{name}</h3>
                        <p className="mt-2 leading-relaxed text-muted-strong">{desc}</p>
                      </div>
                    </Card>
                  </Reveal>
                )
              })}
            </div>
          </Container>
        </section>

        {/* Final CTA */}
        <section id="start" className="relative isolate scroll-mt-16 overflow-hidden bg-night py-16 text-center text-ivory-text md:py-24">
          <div aria-hidden className="glow-a absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_50%_0%,rgb(201_164_93/0.22),transparent_70%)]" />
          <Container>
            <Reveal>
              <ExaminerAvatar size={88} label={t.portrait} className="mx-auto" />
              <h2 className="mx-auto mt-7 max-w-2xl text-balance text-3xl font-extrabold leading-tight md:text-5xl">{t.cta.title}</h2>
              <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-gold" aria-hidden />
              <p className="mx-auto mt-5 max-w-lg text-lg text-ivory-text/85 md:text-xl">{t.cta.body}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <ButtonLink href={START} variant="gold" size="lg">{t.cta.primary}<Arrow size={18} aria-hidden /></ButtonLink>
                <ButtonLink href="#/demo" variant="outline-light" size="lg">{t.cta.secondary}</ButtonLink>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-night py-7 text-ivory-text">
        <Container className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-2 font-bold"><Scale size={16} className="text-gold" aria-hidden />{t.brand}</span>
          <span className="text-ivory-text/80">{t.footer}</span>
        </Container>
      </footer>
    </div>
  )
}
