import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12 ${className}`}>{children}</div>
}
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-sm font-medium tracking-wide ${dark ? 'text-gold' : 'text-gold-deep'}`}>
      <span className="h-0.5 w-10 bg-gold" aria-hidden />
      {children}
    </p>
  )
}
export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-lg leading-relaxed text-muted-strong md:text-xl">{body}</p>}
    </div>
  )
}

/** Fades content in once when scrolled into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` } as React.CSSProperties}>{children}</div>
}
