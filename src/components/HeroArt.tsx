import type { CSSProperties, ReactNode } from 'react'
import art from '../assets/examiner-hero.jpg'

// The artwork is text-free; labels are localized HTML placed in the original panel positions.
// Coordinates are in artwork pixels (1672 x 941), converted to percentages so everything scales together.
const W = 1672
const H = 941
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%`,
})
// Floor keeps labels legible on the cropped mobile view, where the artwork is rendered small.
const fs = (px: number): CSSProperties => ({ fontSize: `max(${Math.max(8, Math.min(10, px * 0.4))}px, ${(px / W) * 100}cqw)` })

type ArtText = { q1: string; q2: string; assignment: string; concepts: string; evidence: string; list: readonly string[]; examiner: string }

function Label({ style, children, className = '' }: { style: CSSProperties; children: ReactNode; className?: string }) {
  return <div className={`absolute flex items-center text-left text-ivory-text ${className}`} style={style}>{children}</div>
}

export function HeroArt({ text, rtl, alt, crop = false }: { text: ArtText; rtl: boolean; alt: string; crop?: boolean }) {
  const d = rtl ? 'rtl' : 'ltr'
  // In RTL, flex-end is the physical left: pins text beside the artwork's icons.
  const pin: CSSProperties = { justifyContent: rtl ? 'flex-end' : 'flex-start' }
  const k = rtl ? 0.88 : 1 // Arabic glyphs run wider in the same panel
  return (
    // dir=ltr keeps the artwork unmirrored in Arabic; text overlays set their own direction.
    <div dir="ltr" className={`relative w-full overflow-hidden ${crop ? '' : 'md:overflow-visible'}`}>
      {/* Mobile: crop to the character and panels, keeping proportions */}
      <div className={`relative [container-type:inline-size] ${crop ? '-ml-[53.8%] w-[153.8%]' : '-ml-[53.8%] w-[153.8%] md:ml-0 md:w-full'}`}>
        <img src={art} alt={alt} width={W} height={H} className="block h-auto w-full select-none" fetchPriority="high" />

        {/* ambient light */}
        <div aria-hidden className="glow-a pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(34% 46% at 68% 52%, rgb(201 164 93 / .20), transparent 70%)' }} />
        <div aria-hidden className="glow-b pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(14% 22% at 91% 52%, rgb(255 190 90 / .22), transparent 70%)' }} />

        {/* edge blending into the night background */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[18%] bg-gradient-to-r from-night to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-night to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-night via-night/70 to-transparent" />

        <div aria-hidden dir={d} className="pointer-events-none absolute inset-0 font-bold">
          <Label style={{ ...box(795, 108, 300, 82), ...fs(29 * k * (rtl ? 0.88 : 1)), lineHeight: 1.25 }} className="art-chip justify-center text-center">{text.q1}</Label>
          <Label style={{ ...box(1296, 140, 190, 70), ...fs(26 * k), lineHeight: 1.25, '--d': '1.2s' } as CSSProperties} className="art-chip justify-center text-center">{text.q2}</Label>
          <Label style={{ ...box(731, 228, 140, 44), ...fs(27 * k), ...pin }} className="font-medium">{text.assignment}</Label>
          <Label style={{ ...box(711, 368, 130, 38), ...fs(27 * k), ...pin }} className="font-medium">{text.concepts}</Label>
          <Label style={{ ...box(1346, 250, 120, 36), ...fs(28 * k), ...pin }} className="font-medium">{text.evidence}</Label>
          <div className="absolute grid grid-rows-3 font-medium text-ivory-text" style={{ ...box(1385, 298, 140, 101), ...fs(22 * k), textAlign: 'left' }}>
            {text.list.map((l) => <span key={l} className="flex items-center whitespace-nowrap" style={pin}>{l}</span>)}
          </div>
          <Label style={{ ...box(1112, 614, 136, 42), ...fs(27 * k * (rtl ? 0.9 : 1)), ...pin }} className="whitespace-nowrap font-bold">{text.examiner}</Label>
        </div>
      </div>
    </div>
  )
}
