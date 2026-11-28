export function SegmentedControl<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid gap-1 rounded-xl border border-line bg-canvas p-1">
      {options.map((o) => {
        const on = o.value === value
        return (
          <button key={o.value} type="button" role="radio" aria-checked={on} onClick={() => onChange(o.value)}
            className={`h-10 cursor-pointer rounded-lg px-3 text-start text-sm font-medium transition-colors ${on ? 'bg-navy text-white shadow-soft' : 'text-navy hover:bg-navy/5'}`}>
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
