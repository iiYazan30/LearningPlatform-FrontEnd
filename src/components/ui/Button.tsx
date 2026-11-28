import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold' | 'outline-light'
const styles: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-soft',
  gold: 'bg-gold text-navy font-bold hover:bg-[#d6b46f] shadow-[0_8px_24px_-10px_rgb(201_164_93/0.7)]',
  'outline-light': 'border border-white/40 text-ivory-text hover:border-gold hover:text-gold',
  secondary: 'bg-surface text-navy border border-navy/20 hover:border-navy/50',
  ghost: 'text-navy hover:bg-navy/5',
}
const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer'
const sizes = { md: 'h-10 px-5 text-sm', lg: 'h-12 px-7 text-base' }

type Common = { variant?: Variant; size?: keyof typeof sizes; children: ReactNode; className?: string }

export function Button({ variant = 'primary', size = 'md', className = '', ...p }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`${base} ${sizes[size]} ${styles[variant]} ${className}`} {...p} />
}
export function ButtonLink({ variant = 'primary', size = 'md', className = '', ...p }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`${base} ${sizes[size]} ${styles[variant]} ${className}`} {...p} />
}
