import portrait from '../assets/examiner-portrait.jpg'

/** The AI examiner brand character, cropped from the hero artwork. Reuse in defense screens. */
export function ExaminerAvatar({ size = 56, label = '', className = '' }: { size?: number; label?: string; className?: string }) {
  return (
    <img
      src={portrait}
      alt={label}
      width={size}
      height={size}
      className={`shrink-0 rounded-full border-2 border-gold object-cover shadow-[0_0_24px_-4px_rgb(201_164_93/0.6)] ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
