import { reviewContent, COMP_IDS, COMP_KIND, type CompId, type CompKind, type Version } from '../../lib/reviewContent'
import type { Lang } from '../../lib/content'

const POS: Record<CompId, [number, number, number, number]> = {
  sensors: [4, 62, 126, 96], app: [166, 70, 100, 80], buffer: [302, 50, 142, 120], writer: [486, 70, 100, 80], cache: [158, 188, 150, 52], db: [612, 62, 104, 96],
}
const KIND_STYLE: Record<CompKind, { stroke: string; fill: string; dash?: string; glyph: string; gfill: string }> = {
  ok: { stroke: '#1c2940', fill: '#ffffff', glyph: '✓', gfill: '#1c2940' },
  issue: { stroke: '#a23b34', fill: '#fbf1ef', glyph: '✕', gfill: '#a23b34' },
  missing: { stroke: '#727b88', fill: '#faf8f3', dash: '6 5', glyph: '+', gfill: '#727b88' },
  attention: { stroke: '#c9a45d', fill: '#fbf5e6', glyph: '!', gfill: '#8a6420' },
}

/** The student's submitted architecture as SVG. Missing components are dashed; incorrect ones are marked. */
export function ArchDiagram({ lang, version, selected, onSelect, compact = false, power = false }: { lang: Lang; version: Version; selected?: CompId | null; onSelect?: (c: CompId) => void; compact?: boolean; power?: boolean }) {
  const A = reviewContent[lang].arch
  const kinds = COMP_KIND[version]
  const edge = (x1: number, y1: number, x2: number, y2: number, dashed = false, bad = false) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={bad ? '#a23b34' : '#1c2940'} strokeOpacity={dashed ? 0.4 : 0.6} strokeWidth={2} strokeDasharray={dashed ? '5 4' : undefined} markerEnd="url(#ah)" />
  )
  return (
    <div dir="ltr">
      <svg viewBox="0 0 730 260" className="w-full" role="img" aria-label={A.diagram}>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1c2940" fillOpacity=".6" /></marker></defs>
        {edge(130, 110, 164, 110)}{edge(266, 110, 300, 110)}{edge(444, 110, 484, 110, false, kinds.writer === 'issue')}{edge(586, 110, 610, 110)}
        {edge(210, 150, 210, 186, kinds.cache === 'missing', false)}
        {COMP_IDS.map((id) => {
          const [x, y, w, h] = POS[id]; const k = kinds[id]; const st = KIND_STYLE[k]; const sel = selected === id
          const sub = A.sub[version][id]
          const Wrap = onSelect ? 'g' : 'g'
          return (
            <Wrap key={id} onClick={() => onSelect?.(id)} onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(id) } }} tabIndex={onSelect ? 0 : undefined} role={onSelect ? 'button' : undefined}
              aria-label={`${A.names[id]}: ${A.legend[k]}`} style={{ cursor: onSelect ? 'pointer' : 'default', outline: 'none' }}>
              {sel && <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={18} fill="none" stroke="#c9a45d" strokeWidth={3} />}
              <rect x={x} y={y} width={w} height={h} rx={14} fill={st.fill} stroke={st.stroke} strokeWidth={2.2} strokeDasharray={st.dash} />
              <text x={x + w / 2} y={y + (id === 'buffer' ? 30 : h / 2 - 2)} textAnchor="middle" fontSize={compact ? 16 : 15} fontWeight={700} fill="#1c2940">{A.names[id]}</text>
              <text x={x + w / 2} y={y + (id === 'buffer' ? 48 : h / 2 + 16)} textAnchor="middle" fontSize={11} fill="#4a5362">{sub}</text>
              {id === 'buffer' && (k === 'ok' ? Array.from({ length: 8 }, (_, i) => <rect key={i} x={x + 10 + i * 15.5} y={y + 66} width={12} height={22} rx={3} fill={power ? '#a23b34' : '#1c2940'} fillOpacity={power ? (i < 5 ? 0.25 : 0.1) : i < 5 ? 0.9 : 0.2} />)
                : Array.from({ length: 5 }, (_, i) => <rect key={i} x={x + 10 + i * 15.5} y={y + 66} width={12} height={22} rx={3} fill={power ? '#a23b34' : '#1c2940'} fillOpacity={power ? 0.25 : 0.85} />))}
              {id === 'buffer' && k !== 'ok' && <text x={x + 10 + 5 * 15.5} y={y + 83} fontSize={18} fill="#a23b34" fontWeight={700}>→ ∞</text>}
              {power && id === 'buffer' && <text x={x + w / 2} y={y + h + 20} textAnchor="middle" fontSize={16} fontWeight={800} fill="#a23b34">⚡ ✕</text>}
              <circle cx={x + w - 4} cy={y + 4} r={12} fill="#fff" stroke={st.stroke} strokeWidth={2} />
              <text x={x + w - 4} y={y + 9} textAnchor="middle" fontSize={14} fontWeight={800} fill={st.gfill}>{st.glyph}</text>
            </Wrap>
          )
        })}
      </svg>
      {!compact && (
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-strong" aria-label="legend">
          {(['ok', 'issue', 'missing', 'attention'] as CompKind[]).map((k) => (
            <li key={k} className="flex items-center gap-1.5"><span className="grid size-4 place-items-center rounded-full border-2 bg-white text-[0.6rem] font-extrabold" style={{ borderColor: KIND_STYLE[k].stroke, color: KIND_STYLE[k].gfill }}>{KIND_STYLE[k].glyph}</span>{A.legend[k]}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
