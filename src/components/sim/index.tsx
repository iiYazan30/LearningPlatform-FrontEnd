import type { ConceptId } from '../../lib/learnContent'
import type { Lang } from '../../lib/content'
import { MemoryHierarchy } from './MemoryHierarchy'
import { QueueSim } from './QueueSim'
import { ArrayListSim } from './ArrayListSim'
import { CacheSim } from './CacheSim'
import { DataFlowSim } from './DataFlowSim'
import { PerformanceSim } from './PerformanceSim'

export function Simulation({ id, lang }: { id: ConceptId; lang: Lang }) {
  switch (id) {
    case 'memory': return <MemoryHierarchy lang={lang} />
    case 'fifo': return <QueueSim lang={lang} />
    case 'arrays': return <ArrayListSim lang={lang} />
    case 'cache': return <CacheSim lang={lang} />
    case 'flow': return <DataFlowSim lang={lang} />
    case 'perf': return <PerformanceSim lang={lang} />
  }
}
