// Fictional sample submissions. Never executed. Tags map each line to the findings that cite it.
export type CodeLine = { t: string; f?: string[] }
const L = (t: string, f = ''): CodeLine => ({ t, f: f ? f.split(',') : undefined })

export const CODE: Record<1 | 2, { file: string; lines: CodeLine[] }> = {
  1: {
    file: 'SensorPipeline.java',
    lines: [
      L('import java.util.LinkedList;'), L('import java.util.Queue;'), L(''),
      L('public class SensorPipeline {'),
      L('    private final Queue<Reading> buffer = new LinkedList<>();', 'F2'),
      L('    private final Database db = new Database();'), L(''),
      L('    // called by both sensors'),
      L('    public void onReading(Reading r) {', 'F1'),
      L('        buffer.add(r);', 'F1,F2,F5'),
      L('    }'), L(''),
      L('    // runs every 3 seconds'),
      L('    public void flush() {', 'F8'),
      L('        while (!buffer.isEmpty()) {', 'F3'),
      L('            Reading r = buffer.poll();', 'F6'),
      L('            db.save(r);', 'F3,F6'),
      L('        }'), L('    }'), L(''),
      L('    public Reading latest(String sensor) {', 'F4'),
      L('        return db.findLatest(sensor);', 'F4'),
      L('    }'), L('}'),
    ],
  },
  2: {
    file: 'SensorPipeline.java',
    lines: [
      L('import java.util.ArrayDeque;'), L('import java.util.List;'), L('import java.util.Map;'), L('import java.util.concurrent.ConcurrentHashMap;'), L(''),
      L('public class SensorPipeline {'),
      L('    private static final int CAPACITY = 8;', 'F2'),
      L('    private final ArrayDeque<Reading> buffer = new ArrayDeque<>(CAPACITY);', 'F2'),
      L('    private final Map<String, Reading> latest = new ConcurrentHashMap<>();', 'F4'),
      L('    private final Database db = new Database();'),
      L('    private int lost = 0;', 'F5'), L(''),
      L('    public synchronized void onReading(Reading r) {', 'F1,F8'),
      L('        latest.put(r.sensorId(), r);', 'F1,F4'),
      L('        if (buffer.size() >= CAPACITY) {', 'F5'),
      L('            lost++;', 'F5'),
      L('            log.warn("Buffer full, reading rejected");', 'F5'),
      L('            return;'), L('        }'),
      L('        buffer.addLast(r);', 'F2'),
      L('    }'), L(''),
      L('    // runs every 3 seconds'),
      L('    public synchronized void flush() {', 'F8'),
      L('        List<Reading> batch = List.copyOf(buffer);', 'F3'),
      L('        if (batch.isEmpty()) return;'),
      L('        if (db.saveBatch(batch)) {', 'F3,F6'),
      L('            buffer.clear();', 'F6'),
      L('        }'),
      L('        // on failure: keep readings, retry at next flush', 'F6'),
      L('    }'), L(''),
      L('    public Reading latest(String sensor) {', 'F4'),
      L('        return latest.get(sensor);', 'F4'),
      L('    }'), L('}'),
    ],
  },
}

const KW = new Set(['import', 'public', 'private', 'static', 'final', 'class', 'new', 'return', 'if', 'while', 'void', 'int', 'synchronized'])
const TYPES = new Set(['LinkedList', 'Queue', 'Reading', 'Database', 'ArrayDeque', 'Map', 'List', 'ConcurrentHashMap', 'String', 'SensorPipeline'])

/** Tiny Java tokenizer for display only. Returns [text, class] pairs. */
export function highlight(line: string): [string, string][] {
  const out: [string, string][] = []
  const re = /(\/\/.*$)|("[^"]*")|(\b\d+\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(line))) {
    const [t, com, str, num, id] = m
    if (com) out.push([t, 'text-[#7a8494] italic'])
    else if (str) out.push([t, 'text-[#8a6420]'])
    else if (num) out.push([t, 'text-[#a23b34]'])
    else if (id) out.push([t, KW.has(t) ? 'text-[#1c2940] font-bold' : TYPES.has(t) ? 'text-[#5a4a8a]' : ''])
    else out.push([t, ''])
  }
  return out
}
