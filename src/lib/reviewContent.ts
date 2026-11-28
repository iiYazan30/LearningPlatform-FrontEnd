import type { Lang } from './content'

export type Status = 'met' | 'partial' | 'not' | 'insufficient' | 'static'
export type Version = 1 | 2
export type CompKind = 'ok' | 'issue' | 'missing' | 'attention'
export type CompId = 'sensors' | 'app' | 'buffer' | 'writer' | 'cache' | 'db'
export const COMP_IDS: CompId[] = ['sensors', 'app', 'buffer', 'writer', 'cache', 'db']
export const FINDING_IDS = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8'] as const
export const REQ_IDS = ['R1', 'R2', 'R3', 'R4', 'R5', 'R6'] as const

export const REQ_STATUS: Record<Version, Record<string, Status>> = {
  1: { R1: 'met', R2: 'partial', R3: 'not', R4: 'not', R5: 'not', R6: 'partial' },
  2: { R1: 'met', R2: 'met', R3: 'met', R4: 'partial', R5: 'partial', R6: 'insufficient' },
}
export const COMP_KIND: Record<Version, Record<CompId, CompKind>> = {
  1: { sensors: 'ok', app: 'ok', buffer: 'issue', writer: 'issue', cache: 'missing', db: 'ok' },
  2: { sensors: 'ok', app: 'ok', buffer: 'ok', writer: 'attention', cache: 'attention', db: 'ok' },
}
export const COMP_FINDINGS: Record<CompId, string[]> = { sensors: ['F1'], app: ['F8'], buffer: ['F2', 'F5'], writer: ['F3', 'F6'], cache: ['F4'], db: ['F6'] }
export const PRIORITY: Record<Version, string[]> = { 1: ['F6', 'F5', 'F3', 'F4', 'F2', 'F7'], 2: ['F6', 'F4', 'F7'] }
export const CONCEPT_OF: Record<string, number> = { F1: 4, F2: 2, F3: 4, F4: 3, F5: 1, F6: 4, F7: 4, F8: 5 }
export const ASSIGN_OF: Record<string, string> = { F1: 'E1', F2: 'E2', F3: 'E3', F4: 'E4', F5: 'E9', F6: 'E10', F7: 'E6', F8: 'E8' }
export const REQ_OF: Record<string, string> = { F1: 'R1', F2: 'R2', F3: 'R3', F4: 'R4', F5: 'R5', F6: 'R5', F7: 'R6', F8: 'R3 · R5' }
export const REFS_OF: Record<string, string[]> = { F2: ['C1'], F3: ['C3'], F4: ['C2'], F5: ['C1'], F6: ['C3'] }
export const SIM_OF: Record<string, 'growth' | 'failure' | 'batch'> = { F5: 'growth', F6: 'failure', F3: 'batch' }

type VF = { status: Status; evidence: string; explain: string; uncertainty?: string }
type Finding = { title: string; question: string; step: string; v: Record<Version, VF> }

const en = {
  banner: 'Sample data. These submissions and findings are fictional. No code was executed and no AI service was used.',
  upload: {
    title: 'Upload your solution', intro: 'Add your code, report and architecture diagram. Previews stay on your device.',
    solution: 'Solution files', solutionHint: 'Code, report, diagram', required: 'Required', drop: 'Drag your solution files here', or: 'or', browse: 'browse files', hint: 'JAVA, PDF, PNG and more',
    refs: 'Course references', optional: 'Optional', refsHelp: 'Lecture notes or handouts help the review point to your course.', refsDrop: 'Add references',
    sampleLead: 'No files handy?', sample: 'Load Sample Solution', sampleNote: 'Loads a fictional first submission (Version 1) and a revision (Version 2).',
    group: ['Version 1 · first submission', 'Version 2 · revision'], preview: 'Preview', hidePreview: 'Hide preview', noPreview: 'Preview is not available for this file in the prototype.',
    consent: 'I agree to share my uploaded files with an AI service so it can review them.', more: 'What is shared?', detail: 'Your solution files, any course references and your language choice are sent for review. In this prototype nothing is sent and no code is run.',
    proto: 'Prototype: consent is shown for design only and does not block anything.', analyze: 'Analyze Solution', analyzing: 'Reviewing…', cancel: 'Cancel', hint2: 'No files? The sample solution will be used.', ready: 'Ready. Results will be sample data.',
    steps: ['Reading your files', 'Matching evidence to R1–R6', 'Preparing your review'], simNote: 'Simulated for this prototype. Nothing is sent and no code is run.',
    kinds: { code: 'Code', report: 'Report', diagram: 'Diagram' }, replace: 'Replace', remove: 'Remove', sampleBadge: 'Sample',
  },
  ws: {
    title: 'Review your solution', reviewing: 'Reviewing', versions: ['Version 1', 'Version 2'], versionLabel: 'Version',
    tabs: ['Overview', 'Architecture', 'Code evidence', 'Revisions'], back: 'Back', next: 'Next', toDefend: 'Continue to Defend', sources: 'Evidence',
    context: 'Assignment', coverage: 'Requirement coverage', requirements: 'Requirements', priorities: 'Priority findings', open: 'Open evidence', checklist: 'Revision checklist',
    checklistNote: 'Checking an item records your own progress only. It does not change any assessment.', defense: 'Prepare for Defense',
    defenseBlocks: ['Choices to explain', 'Concepts to revisit', 'Questions your solution raises', 'Visualizations to revisit'],
    limits: 'Review limitations', limitsBody: 'This is a static, simulated review of fictional files. Nothing was run, so runtime behavior, timing and thread safety cannot be confirmed.',
    statusLegend: 'Status key', count: (n: number) => `${n}`,
  },
  status: { met: 'Met', partial: 'Partially met', not: 'Not met', insufficient: 'Insufficient evidence', static: 'Not assessable through static review' } as Record<Status, string>,
  statusDesc: { met: 'The evidence shows the requirement is addressed.', partial: 'Some of the requirement is addressed.', not: 'No evidence that the requirement is addressed.', insufficient: 'There is not enough written evidence to judge.', static: 'Needs the program to run to know.' } as Record<Status, string>,
  arch: {
    select: 'Select a component to see its evidence.', legend: { ok: 'Correct', issue: 'Incorrect', missing: 'Missing', attention: 'Needs explanation' } as Record<CompKind, string>,
    names: { sensors: 'Sensors', app: 'Processing', buffer: 'RAM buffer', writer: 'Writer', cache: 'Latest cache', db: 'Database' } as Record<CompId, string>,
    sub: {
      1: { sensors: 'Temperature · Humidity', app: 'onReading()', buffer: 'LinkedList · no limit', writer: 'save one by one', cache: 'not found', db: 'persistent' },
      2: { sensors: 'Temperature · Humidity', app: 'onReading()', buffer: 'ArrayDeque · 8 slots', writer: 'batch + commit', cache: 'Map in RAM', db: 'persistent' },
    } as Record<Version, Record<CompId, string>>,
    noFinding: 'No finding for this component.', component: 'Component', requirement: 'Requirement', diagram: 'Submitted architecture',
  },
  detail: {
    requirement: 'Requirement', assignment: 'Assignment says', yours: 'Your solution shows', course: 'Course reference', explain: 'What this means', guiding: 'Guiding question', uncertainty: 'Uncertainty',
    reasoning: 'Your reasoning', reasoningPlaceholder: 'Write in your own words what you would change and why…', study: 'Study related concept', see: 'See it in action', hideSim: 'Hide simulation', simNote: 'Illustrative simulation of fictional behavior. Not a measurement.',
    noCode: 'This finding is about the diagram and written explanation, not code.', line: 'Highlighted lines',
  },
  code: { files: 'Files', hint: 'Select a finding. Its lines are highlighted.', findings: 'Findings', otherLines: 'Also cited by other findings' },
  rev: {
    compare: 'Compare versions', reqChanges: 'Requirement status', architecture: 'Architecture', codeChange: 'Changed code', finding: 'Finding', same: 'No change', improved: 'Improved', changed: 'Changed',
    qualityTitle: 'Better submission is not the same as demonstrated understanding', qualityBody: 'Version 2 shows improvements in what was submitted. Whether you can explain and apply those ideas on your own is checked later, in Defend.',
    noLines: 'No code for this finding.', explainOnly: 'This finding concerns the diagram and written reasoning.', version: 'Version',
  },
  sim: {
    note: 'Illustrative simulation of fictional behavior. Not a measurement.',
    growth: { title: 'Buffer growth in Version 1', db: 'Database unavailable', dbOk: 'Database available', inRam: (n: number) => `${n} readings in RAM`, ref: 'Assignment capacity (8): not enforced by Version 1', persisted: 'Saved', lost: 'Lost', second: 'Second', msg: { idle: 'Press Play. Two readings arrive each second and the flush runs every 3 seconds.', flush: 'Flush: all readings in the queue were saved, then removed.', fail: 'Flush failed. poll() already removed one reading, so it is lost. The others stay and the queue keeps growing.', grow: 'More readings arrive. The queue has no limit, so it keeps growing.', over: 'The queue is past the assignment’s capacity of 8. Version 1 still accepts everything and never records a loss.' } },
    failure: { writeFailed: 'write failed', title: 'Database write failure', v1: 'Version 1: remove, then save', v2: 'Version 2: save, then remove', queue: 'Queue', db: 'Database', lost: 'Lost', steps1: ['Three readings wait in the queue.', 'poll() removes reading 1 from the queue.', 'save(reading 1) fails. Reading 1 is no longer anywhere.', 'The loop continues with reading 2, which saves.', 'Readings 2 and 3 are saved. Reading 1 is lost.'], steps2: ['Three readings wait in the queue.', 'The batch is copied. The queue is unchanged.', 'saveBatch fails. Nothing was committed.', 'The readings stay in the queue. Retry at the next flush.', 'saveBatch succeeds. Only now is the queue cleared.'], stepOf: (n: number, t: number) => `Step ${n} of ${t}` },
    batch: { title: 'Individual writes vs. batch', readings: 'Readings per flush', individual: 'Individual writes', batch: 'One batch', calls: 'database calls per flush', perMin: 'per minute (20 flushes)', assume: 'Illustrative assumption: every database call has a fixed overhead and the numbers are call counts, not timings.', baseline: 'Baseline', transfer: 'Transfer', sent: (n: number, t: number) => `${n} of ${t} sent`, db: 'Database' },
  },
  refs: [
    { id: 'C1', title: 'Lecture 4 · Queues and buffering', page: 'slide 12', quote: 'A bounded buffer must say what happens when it is full: block, drop, or overwrite. Record any loss.' },
    { id: 'C2', title: 'Lecture 6 · Caching', page: 'slide 9', quote: 'A cache copy can be stale. State when it is updated and what it may show.' },
    { id: 'C3', title: 'Lab 3 handout · Safe writes', page: 'p. 2', quote: 'Remove data from the buffer only after the write is confirmed. A failed write must leave the data in place.' },
  ],
  report: {
    1: ['1. Overview', 'Sensors send readings to a queue.', '2. Choices', 'I used a queue because it keeps order.', '3. Database', 'Readings are saved into a table.'],
    2: ['1. Overview', 'Sensors feed a bounded buffer, a batch writer and a latest cache.', '2. Choices', 'Buffer of 8, batch writes, in-memory cache.', '3. Failures', 'If a write fails we keep the readings.'],
  } as Record<Version, string[]>,
  files: {
    1: [['SensorPipeline.java', 'code', 3100], ['Design_Explanation.pdf', 'report', 148000], ['Architecture.png', 'diagram', 96000]],
    2: [['SensorPipeline.java', 'code', 3900], ['Design_Explanation.pdf', 'report', 171000], ['Architecture.png', 'diagram', 112000]],
  } as Record<Version, [string, string, number][]>,
  checklist: {
    1: ['Decide what should happen when the buffer is full', 'Reconsider when a reading should leave the queue', 'Explain how the latest readings are served quickly', 'Write why you chose this queue implementation', 'Describe what happens when the database is down'],
    2: ['Explain the trade-off of updating the cache before the capacity check', 'Describe what happens after repeated write failures', 'Explain why the batch size fits a 3-second flush', 'Justify ArrayDeque over a linked list', 'State your assumptions about concurrent sensors'],
  } as Record<Version, string[]>,
  prep: {
    1: [
      ['Why a LinkedList queue', 'When a reading is removed', 'How latest readings are served'],
      ['Bounded vs. unbounded buffers', 'Commit before remove', 'Application cache'],
      ['What happens to reading 1 if save() fails?', 'What if the database is down for a minute at 2 readings per second?', 'Why does latest() ask the database?'],
      ['Buffer growth', 'Database write failure', 'Application caching lesson'],
    ],
    2: [
      ['Why ArrayDeque with capacity 8', 'Why the cache updates before the capacity check', 'How a batch is committed'],
      ['Recovery after repeated write failures', 'Cache and database consistency', 'Batch size vs. flush interval'],
      ['If the database stays down for 30 seconds, which readings are lost?', 'Can latest() return a reading that was rejected?', 'Why is a 3-second flush right for 8 slots?'],
      ['Database write failure', 'Batching and performance', 'Data flow lesson'],
    ],
  } as Record<Version, string[][]>,
  findings: {
    F1: { title: 'Receiving readings from both sensors', question: 'How does your code tell the two sensors apart?', step: 'Check how each reading is identified.', v: {
      1: { status: 'met', evidence: 'onReading(Reading r) accepts readings from either sensor.', explain: 'Both sensors can send readings through one entry point, so the requirement is covered.', uncertainty: 'The Reading class is not shown, so how the sensor is identified is assumed.' },
      2: { status: 'met', evidence: 'onReading stores each reading by sensorId, then continues to the buffer.', explain: 'Readings from both sensors are received and identified.' } } },
    F2: { title: 'Bounded FIFO queue in RAM', question: 'What does your queue do when the ninth reading arrives?', step: 'Decide what the queue should do when full.', v: {
      1: { status: 'partial', evidence: 'new LinkedList<>() with buffer.add(r) and no size check.', explain: 'Readings leave in arrival order, so FIFO is satisfied. The queue has no capacity limit, so the bound in the brief is missing. If the database is slow or down, memory use keeps growing.' },
      2: { status: 'met', evidence: 'CAPACITY = 8 and an ArrayDeque, with addLast(r) after a size check.', explain: 'A fixed capacity of 8 with oldest-first removal matches the brief.', uncertainty: 'Behavior with two sensor threads at once was not exercised.' } } },
    F3: { title: 'Saving in batches', question: 'What is gained, and what is risked, when readings are saved one at a time?', step: 'Compare saving one reading with saving a group.', v: {
      1: { status: 'not', evidence: 'db.save(r) is called once per reading inside a loop. There is no batch or transaction.', explain: 'Each reading is its own write, so a failure can leave only some readings saved. The brief asks for batches.' },
      2: { status: 'met', evidence: 'saveBatch(batch) saves a copy of the buffer in one call.', explain: 'Readings are saved together at each flush, as the brief describes.', uncertainty: 'Whether saveBatch is all-or-nothing depends on Database, which is not shown.' } } },
    F4: { title: 'Fast access to the latest readings', question: 'Where could the newest reading be kept so the database is not asked every time?', step: 'Think about where the latest reading could live.', v: {
      1: { status: 'not', evidence: 'latest(sensor) calls db.findLatest(sensor). There is no in-memory copy.', explain: 'Every request waits for the database, which the brief wants to avoid.' },
      2: { status: 'partial', evidence: 'The latest map is updated at the top of onReading, before the capacity check.', explain: 'Latest readings come from RAM, which is fast. Because the cache updates before the buffer check, it can show a reading that was then rejected and never saved. This trade-off is not explained.', uncertainty: 'Whether that is acceptable depends on what your course expects. Confirm with your instructor.' } } },
    F5: { title: 'Buffer overflow', question: 'What should happen to a reading that arrives when the buffer is full, and who should know?', step: 'Define the full-buffer rule and how you will record it.', v: {
      1: { status: 'not', evidence: 'onReading has no size check and no loss record.', explain: 'With no limit there is no overflow rule: the queue simply grows. The brief requires rejecting readings when full and recording the loss.' },
      2: { status: 'met', evidence: 'At CAPACITY the code increments lost, logs a warning and returns.', explain: 'Full-buffer rejection and loss recording are both present.', uncertainty: 'Only a counter is kept. Whether that is enough is a judgment call.' } } },
    F6: { title: 'Database write failure', question: 'At what moment is a reading safely stored, and when should it leave the queue?', step: 'Trace the reading through a failed write.', v: {
      1: { status: 'not', evidence: 'buffer.poll() runs before db.save(r).', explain: 'If save fails, the reading has already left the queue and is gone. The brief says to remove readings only after a successful commit.' },
      2: { status: 'partial', evidence: 'buffer.clear() runs only after saveBatch returns true. A comment says to retry at the next flush.', explain: 'Readings are kept when a write fails, which is correct. What happens after repeated failures, such as the buffer filling while the database is down, is not explained.', uncertainty: 'Retry timing exists only as a comment, so there is no code to assess.' } } },
    F7: { title: 'Architecture and design reasoning', question: 'Which choice in your diagram would you defend first, and what supports it?', step: 'Write why you chose each component.', v: {
      1: { status: 'partial', evidence: 'The diagram shows sensors, queue and database. Explanation, section 2: “I used a queue because it keeps order.”', explain: 'The diagram is clear, but it has no latest-readings component and gives little reasoning for the choices.' },
      2: { status: 'insufficient', evidence: 'The diagram adds a bounded buffer, a batch writer and a cache. The explanation lists them without comparing alternatives.', explain: 'There is not enough written reasoning to judge whether you can justify the choices: array or linked list, batch size, cache behavior.', uncertainty: 'A short explanation can still reflect good understanding. This review only sees what is written.' } } },
    F8: { title: 'Timing and thread safety under load', question: 'What could happen if both sensors send a reading at the moment a flush starts?', step: 'List what you could only know by running the program.', v: {
      1: { status: 'static', evidence: 'Both sensors call onReading while flush runs on a timer. No synchronization is visible.', explain: 'Whether readings are lost or duplicated during a flush depends on how the program runs. A static review cannot tell.', uncertainty: 'No code was executed.' },
      2: { status: 'static', evidence: 'onReading and flush are both marked synchronized.', explain: 'Synchronization is visible, but whether it keeps up at the sample rate cannot be judged without running the program.', uncertainty: 'No code was executed.' } } },
  } as Record<string, Finding>,
}

const ar: typeof en = {
  banner: 'بيانات تجريبية. هذه الحلول والملاحظات خيالية. لم يُنفَّذ أي كود ولم تُستخدم خدمة ذكاء اصطناعي.',
  upload: {
    title: 'ارفع حلّك', intro: 'أضف الشيفرة والتقرير ومخطط المعمارية. تبقى المعاينات على جهازك.',
    solution: 'ملفات الحل', solutionHint: 'شيفرة، تقرير، مخطط', required: 'مطلوب', drop: 'اسحب ملفات حلّك وأفلتها هنا', or: 'أو', browse: 'تصفّح الملفات', hint: 'JAVA وPDF وPNG وغيرها',
    refs: 'مراجع المقرر', optional: 'اختياري', refsHelp: 'تساعد ملاحظات المحاضرات أو النشرات المراجعةَ على الربط بمقررك.', refsDrop: 'أضف مراجع',
    sampleLead: 'لا توجد ملفات جاهزة؟', sample: 'حمّل حلًا تجريبيًا', sampleNote: 'يحمّل تسليمًا أول خياليًا (النسخة ١) ونسخة معدّلة (النسخة ٢).',
    group: ['النسخة ١ · التسليم الأول', 'النسخة ٢ · النسخة المعدّلة'], preview: 'معاينة', hidePreview: 'إخفاء المعاينة', noPreview: 'المعاينة غير متاحة لهذا الملف في النموذج التجريبي.',
    consent: 'أوافق على مشاركة ملفاتي مع خدمة ذكاء اصطناعي لمراجعتها.', more: 'ما الذي تتم مشاركته؟', detail: 'تُرسل ملفات حلّك وأي مراجع للمقرر ولغتك المختارة لغرض المراجعة. في هذا النموذج التجريبي لا يُرسل أي شيء ولا يُشغَّل أي كود.',
    proto: 'نموذج تجريبي: الموافقة معروضة للتصميم فقط ولا تمنع أي إجراء.', analyze: 'حلّل الحل', analyzing: 'جارٍ المراجعة…', cancel: 'إلغاء', hint2: 'لا ملفات؟ سيُستخدم الحل التجريبي.', ready: 'جاهز. ستكون النتائج بيانات تجريبية.',
    steps: ['قراءة ملفاتك', 'مطابقة الأدلة مع R1–R6', 'تجهيز مراجعتك'], simNote: 'محاكاة لهذا النموذج التجريبي. لا يُرسل أي شيء ولا يُشغَّل أي كود.',
    kinds: { code: 'شيفرة', report: 'تقرير', diagram: 'مخطط' }, replace: 'استبدال', remove: 'إزالة', sampleBadge: 'تجريبي',
  },
  ws: {
    title: 'راجع حلّك', reviewing: 'قيد المراجعة', versions: ['النسخة ١', 'النسخة ٢'], versionLabel: 'النسخة',
    tabs: ['نظرة عامة', 'المعمارية', 'أدلة الشيفرة', 'المراجعات'], back: 'رجوع', next: 'التالي', toDefend: 'تابع إلى «دافع»', sources: 'الأدلة',
    context: 'الواجب', coverage: 'تغطية المتطلبات', requirements: 'المتطلبات', priorities: 'الملاحظات ذات الأولوية', open: 'افتح الدليل', checklist: 'قائمة المراجعة',
    checklistNote: 'تحديد عنصر يسجّل تقدّمك أنت فقط ولا يغيّر أي تقييم.', defense: 'استعدّ للدفاع',
    defenseBlocks: ['اختيارات عليك شرحها', 'مفاهيم لإعادة النظر فيها', 'أسئلة يثيرها حلّك', 'رسوم تفاعلية لإعادة زيارتها'],
    limits: 'حدود المراجعة', limitsBody: 'هذه مراجعة ثابتة ومحاكاة لملفات خيالية. لم يُشغَّل شيء، لذا لا يمكن تأكيد السلوك أثناء التشغيل أو التوقيت أو أمان الخيوط.',
    statusLegend: 'مفتاح الحالات', count: (n) => `${new Intl.NumberFormat('ar-EG').format(n)}`,
  },
  status: { met: 'مستوفى', partial: 'مستوفى جزئيًا', not: 'غير مستوفى', insufficient: 'أدلة غير كافية', static: 'لا يمكن تقييمه بالمراجعة الثابتة' },
  statusDesc: { met: 'تُظهر الأدلة أن المتطلب مُعالَج.', partial: 'جزء من المتطلب مُعالَج.', not: 'لا دليل على معالجة المتطلب.', insufficient: 'لا توجد أدلة مكتوبة كافية للحكم.', static: 'يلزم تشغيل البرنامج لمعرفة ذلك.' },
  arch: {
    select: 'اختر مكوّنًا لترى أدلته.', legend: { ok: 'صحيح', issue: 'غير صحيح', missing: 'مفقود', attention: 'يحتاج إلى شرح' },
    names: { sensors: 'الحسّاسات', app: 'المعالجة', buffer: 'مخزن RAM', writer: 'الكاتب', cache: 'كاش الأحدث', db: 'قاعدة البيانات' },
    sub: {
      1: { sensors: 'الحرارة · الرطوبة', app: 'onReading()', buffer: 'LinkedList · بلا حد', writer: 'حفظ واحدًا واحدًا', cache: 'غير موجود', db: 'دائمة' },
      2: { sensors: 'الحرارة · الرطوبة', app: 'onReading()', buffer: 'ArrayDeque · ٨ خانات', writer: 'دفعة + تثبيت', cache: 'Map في الذاكرة', db: 'دائمة' },
    },
    noFinding: 'لا توجد ملاحظة لهذا المكوّن.', component: 'المكوّن', requirement: 'المتطلب', diagram: 'المعمارية المقدَّمة',
  },
  detail: {
    requirement: 'المتطلب', assignment: 'ما يقوله الواجب', yours: 'ما يُظهره حلّك', course: 'مرجع المقرر', explain: 'ماذا يعني هذا', guiding: 'سؤال موجِّه', uncertainty: 'عدم اليقين',
    reasoning: 'تبريرك', reasoningPlaceholder: 'اكتب بكلماتك ما الذي ستغيّره ولماذا…', study: 'ادرس المفهوم المرتبط', see: 'شاهدها عمليًا', hideSim: 'إخفاء المحاكاة', simNote: 'محاكاة توضيحية لسلوك خيالي. وليست قياسًا.',
    noCode: 'هذه الملاحظة تخص المخطط والشرح المكتوب لا الشيفرة.', line: 'الأسطر المميّزة',
  },
  code: { files: 'الملفات', hint: 'اختر ملاحظة لتُميَّز أسطرها.', findings: 'الملاحظات', otherLines: 'تستشهد بها ملاحظات أخرى أيضًا' },
  rev: {
    compare: 'قارن بين النسختين', reqChanges: 'حالة المتطلبات', architecture: 'المعمارية', codeChange: 'الشيفرة المتغيّرة', finding: 'الملاحظة', same: 'لا تغيير', improved: 'تحسّن', changed: 'تغيّر',
    qualityTitle: 'تحسّن التسليم ليس هو الفهم المُثبَت', qualityBody: 'تُظهر النسخة ٢ تحسّنًا فيما سُلِّم. أما قدرتك على شرح هذه الأفكار وتطبيقها بنفسك فتُفحص لاحقًا في «دافع».',
    noLines: 'لا شيفرة لهذه الملاحظة.', explainOnly: 'تخص هذه الملاحظة المخطط والتبرير المكتوب.', version: 'النسخة',
  },
  sim: {
    note: 'محاكاة توضيحية لسلوك خيالي. وليست قياسًا.',
    growth: { title: 'نمو المخزن في النسخة ١', db: 'قاعدة البيانات غير متاحة', dbOk: 'قاعدة البيانات متاحة', inRam: (n) => `${new Intl.NumberFormat('ar-EG').format(n)} قراءات في الذاكرة`, ref: 'سعة الواجب (٨): لا تفرضها النسخة ١', persisted: 'محفوظة', lost: 'مفقودة', second: 'الثانية', msg: { idle: 'اضغط تشغيل. تصل قراءتان كل ثانية ويجري التفريغ كل ٣ ثوانٍ.', flush: 'تفريغ: حُفظت كل القراءات في الطابور ثم أُزيلت.', fail: 'فشل التفريغ. أزالت poll() قراءة بالفعل فضاعت. وتبقى الأخرى ويواصل الطابور النمو.', grow: 'تصل قراءات أكثر. لا حد للطابور، فيواصل النمو.', over: 'تجاوز الطابور سعة الواجب البالغة ٨. ما زالت النسخة ١ تقبل كل شيء ولا تسجّل أي فاقد.' } },
    failure: { writeFailed: 'فشلت الكتابة', title: 'إخفاق الكتابة في قاعدة البيانات', v1: 'النسخة ١: أزِل ثم احفظ', v2: 'النسخة ٢: احفظ ثم أزِل', queue: 'الطابور', db: 'قاعدة البيانات', lost: 'مفقودة', steps1: ['ثلاث قراءات تنتظر في الطابور.', 'تُزيل poll() القراءة ١ من الطابور.', 'يفشل save(القراءة ١). لم تعد القراءة ١ في أي مكان.', 'تتابع الحلقة مع القراءة ٢ وتُحفظ.', 'حُفظت القراءتان ٢ و٣. وفُقدت القراءة ١.'], steps2: ['ثلاث قراءات تنتظر في الطابور.', 'تُنسخ الدفعة. الطابور لم يتغيّر.', 'يفشل saveBatch. لم يُثبَّت شيء.', 'تبقى القراءات في الطابور. تُعاد المحاولة عند التفريغ التالي.', 'ينجح saveBatch. الآن فقط يُفرَّغ الطابور.'], stepOf: (n, t) => `الخطوة ${new Intl.NumberFormat('ar-EG').format(n)} من ${new Intl.NumberFormat('ar-EG').format(t)}` },
    batch: { title: 'الكتابة الفردية مقابل الدفعة', readings: 'القراءات في كل تفريغ', individual: 'كتابات فردية', batch: 'دفعة واحدة', calls: 'استدعاءات لقاعدة البيانات في كل تفريغ', perMin: 'في الدقيقة (٢٠ تفريغًا)', assume: 'افتراض توضيحي: لكل استدعاء لقاعدة البيانات كلفة ثابتة، والأرقام عدد استدعاءات لا أزمنة.', baseline: 'الأساسية', transfer: 'النقل', sent: (n, t) => `${new Intl.NumberFormat('ar-EG').format(n)} من ${new Intl.NumberFormat('ar-EG').format(t)} أُرسلت`, db: 'قاعدة البيانات' },
  },
  refs: [
    { id: 'C1', title: 'المحاضرة ٤ · الطوابير والتخزين المؤقت', page: 'الشريحة ١٢', quote: 'على المخزن المحدود أن يحدّد ما يحدث عند امتلائه: الانتظار أو الإسقاط أو الكتابة فوق القديم. وسجّل أي فاقد.' },
    { id: 'C2', title: 'المحاضرة ٦ · التخزين المؤقت', page: 'الشريحة ٩', quote: 'قد تكون نسخة الكاش قديمة. حدّد متى تُحدَّث وما الذي قد تعرضه.' },
    { id: 'C3', title: 'نشرة المختبر ٣ · الكتابة الآمنة', page: 'ص ٢', quote: 'أزِل البيانات من المخزن فقط بعد تأكيد الكتابة. ويجب أن تُبقي الكتابة الفاشلة البيانات في مكانها.' },
  ],
  report: {
    1: ['١. نظرة عامة', 'ترسل الحسّاسات القراءات إلى طابور.', '٢. الاختيارات', 'استخدمت طابورًا لأنه يحفظ الترتيب.', '٣. قاعدة البيانات', 'تُحفظ القراءات في جدول.'],
    2: ['١. نظرة عامة', 'تغذّي الحسّاسات مخزنًا محدودًا وكاتب دفعات وكاش أحدث القراءات.', '٢. الاختيارات', 'مخزن من ٨، وكتابة بالدفعات، وكاش في الذاكرة.', '٣. الأعطال', 'إذا فشلت الكتابة نُبقي القراءات.'],
  },
  files: en.files,
  checklist: {
    1: ['قرّر ما يجب أن يحدث عند امتلاء المخزن', 'أعد النظر في وقت خروج القراءة من الطابور', 'اشرح كيف تُقدَّم أحدث القراءات بسرعة', 'اكتب سبب اختيارك لهذا التنفيذ للطابور', 'صِف ما يحدث عندما تكون قاعدة البيانات متوقفة'],
    2: ['اشرح مقايضة تحديث الكاش قبل فحص السعة', 'صِف ما يحدث بعد إخفاقات كتابة متكررة', 'اشرح لماذا يناسب حجم الدفعة تفريغًا كل ٣ ثوانٍ', 'برّر اختيار ArrayDeque بدل القائمة المترابطة', 'اذكر افتراضاتك عن الحسّاسات المتزامنة'],
  },
  prep: {
    1: [
      ['لماذا طابور LinkedList', 'متى تُزال القراءة', 'كيف تُقدَّم أحدث القراءات'],
      ['المخازن المحدودة وغير المحدودة', 'التثبيت قبل الإزالة', 'كاش التطبيق'],
      ['ماذا يحدث للقراءة ١ إذا فشل save()؟', 'ماذا لو توقفت قاعدة البيانات دقيقة بمعدل قراءتين في الثانية؟', 'لماذا يسأل latest() قاعدة البيانات؟'],
      ['نمو المخزن', 'إخفاق الكتابة في قاعدة البيانات', 'درس التخزين المؤقت في التطبيق'],
    ],
    2: [
      ['لماذا ArrayDeque بسعة ٨', 'لماذا يُحدَّث الكاش قبل فحص السعة', 'كيف تُثبَّت الدفعة'],
      ['التعافي بعد إخفاقات كتابة متكررة', 'اتساق الكاش مع قاعدة البيانات', 'حجم الدفعة مقابل فترة التفريغ'],
      ['إذا بقيت قاعدة البيانات متوقفة ٣٠ ثانية، أي القراءات تُفقد؟', 'هل يمكن أن يعيد latest() قراءة رُفضت؟', 'لماذا يناسب تفريغ كل ٣ ثوانٍ ٨ خانات؟'],
      ['إخفاق الكتابة في قاعدة البيانات', 'الدفعات والأداء', 'درس تدفق البيانات'],
    ],
  },
  findings: {
    F1: { title: 'استقبال القراءات من الحسّاسين', question: 'كيف تميّز شيفرتك بين الحسّاسين؟', step: 'افحص كيف تُعرَّف كل قراءة.', v: {
      1: { status: 'met', evidence: 'تقبل onReading(Reading r) قراءات من أي حسّاس.', explain: 'يمكن للحسّاسين إرسال قراءاتهما عبر نقطة دخول واحدة، فالمتطلب مغطّى.', uncertainty: 'لم يُعرض الصنف Reading، لذا تعريف الحسّاس افتراضي.' },
      2: { status: 'met', evidence: 'تخزّن onReading كل قراءة بحسب sensorId ثم تتابع إلى المخزن.', explain: 'تُستقبل قراءات الحسّاسين وتُعرَّف.' } } },
    F2: { title: 'طابور FIFO محدود السعة في الذاكرة', question: 'ماذا يفعل طابورك عند وصول القراءة التاسعة؟', step: 'قرّر ما يفعله الطابور عند الامتلاء.', v: {
      1: { status: 'partial', evidence: 'new LinkedList<>() مع buffer.add(r) دون فحص للحجم.', explain: 'تخرج القراءات بترتيب وصولها، فسلوك FIFO متحقق. لكن لا حد لسعة الطابور، فالحد المطلوب في التكليف مفقود. وإذا كانت قاعدة البيانات بطيئة أو متوقفة يستمر استهلاك الذاكرة بالنمو.' },
      2: { status: 'met', evidence: 'CAPACITY = 8 مع ArrayDeque، وaddLast(r) بعد فحص الحجم.', explain: 'سعة ثابتة من ٨ مع إزالة الأقدم أولًا، وهذا يطابق التكليف.', uncertainty: 'لم يُختبر السلوك مع خيطين للحسّاسين في آن واحد.' } } },
    F3: { title: 'الحفظ على دفعات', question: 'ما الذي يُكسَب وما الذي يُخاطَر به عند حفظ القراءات واحدة واحدة؟', step: 'قارن بين حفظ قراءة واحدة وحفظ مجموعة.', v: {
      1: { status: 'not', evidence: 'يُستدعى db.save(r) مرة لكل قراءة داخل حلقة. لا دفعة ولا معاملة.', explain: 'كل قراءة كتابة مستقلة، فقد يترك الإخفاق بعض القراءات محفوظة فقط. والتكليف يطلب دفعات.' },
      2: { status: 'met', evidence: 'يحفظ saveBatch(batch) نسخة من المخزن في استدعاء واحد.', explain: 'تُحفظ القراءات معًا عند كل تفريغ كما يصف التكليف.', uncertainty: 'كون saveBatch كلًّا أو لا شيء يعتمد على Database التي لم تُعرض.' } } },
    F4: { title: 'وصول سريع إلى أحدث القراءات', question: 'أين يمكن حفظ أحدث قراءة حتى لا تُسأل قاعدة البيانات في كل مرة؟', step: 'فكّر في مكان يمكن أن تعيش فيه أحدث قراءة.', v: {
      1: { status: 'not', evidence: 'تستدعي latest(sensor) الدالة db.findLatest(sensor). لا توجد نسخة في الذاكرة.', explain: 'ينتظر كل طلب قاعدة البيانات، وهو ما يريد التكليف تجنّبه.' },
      2: { status: 'partial', evidence: 'تُحدَّث الخريطة latest في أول onReading، قبل فحص السعة.', explain: 'تأتي أحدث القراءات من الذاكرة وهي سريعة. ولأن الكاش يُحدَّث قبل فحص المخزن، قد يعرض قراءة رُفضت لاحقًا ولم تُحفظ. ولا يُشرح هذا الاختيار.', uncertainty: 'قبول ذلك يعتمد على ما يتوقعه مقررك. استشر أستاذك.' } } },
    F5: { title: 'امتلاء المخزن', question: 'ماذا يجب أن يحدث لقراءة تصل والمخزن ممتلئ، ومن يجب أن يعلم؟', step: 'حدّد قاعدة الامتلاء وكيف ستسجّل الفاقد.', v: {
      1: { status: 'not', evidence: 'لا فحص للحجم ولا تسجيل للفاقد في onReading.', explain: 'بلا حد لا توجد قاعدة امتلاء: يكبر الطابور ببساطة. والتكليف يطلب رفض القراءات عند الامتلاء وتسجيل الفاقد.' },
      2: { status: 'met', evidence: 'عند CAPACITY تزيد الشيفرة lost وتسجّل تحذيرًا وتعود.', explain: 'رفض القراءات عند الامتلاء وتسجيل الفاقد موجودان معًا.', uncertainty: 'يُحفظ عدّاد فقط. وكفايته مسألة تقدير.' } } },
    F6: { title: 'إخفاق الكتابة في قاعدة البيانات', question: 'في أي لحظة تصبح القراءة مخزّنة بأمان، ومتى يجب أن تغادر الطابور؟', step: 'تتبّع القراءة عبر كتابة فاشلة.', v: {
      1: { status: 'not', evidence: 'يعمل buffer.poll() قبل db.save(r).', explain: 'إذا فشل الحفظ تكون القراءة قد غادرت الطابور وضاعت. والتكليف يقول أزِل القراءات فقط بعد نجاح التثبيت.' },
      2: { status: 'partial', evidence: 'لا يعمل buffer.clear() إلا بعد أن يعيد saveBatch القيمة true. وتشير ملاحظة إلى إعادة المحاولة عند التفريغ التالي.', explain: 'تُبقى القراءات عند فشل الكتابة وهذا صحيح. لكن ما يحدث بعد إخفاقات متكررة، كامتلاء المخزن أثناء توقف قاعدة البيانات، غير مشروح.', uncertainty: 'توقيت إعادة المحاولة موجود في تعليق فقط، فلا شيفرة لتقييمها.' } } },
    F7: { title: 'المعمارية وتبرير التصميم', question: 'أي اختيار في مخططك ستدافع عنه أولًا، وما الذي يدعمه؟', step: 'اكتب سبب اختيارك لكل مكوّن.', v: {
      1: { status: 'partial', evidence: 'يُظهر المخطط الحسّاسات والطابور وقاعدة البيانات. الشرح، القسم ٢: «استخدمت طابورًا لأنه يحفظ الترتيب.»', explain: 'المخطط واضح، لكنه يخلو من مكوّن أحدث القراءات ويقدّم تبريرًا قليلًا للاختيارات.' },
      2: { status: 'insufficient', evidence: 'يضيف المخطط مخزنًا محدودًا وكاتب دفعات وكاشًا. ويسردها الشرح دون مقارنة بدائل.', explain: 'لا يوجد تبرير مكتوب كافٍ للحكم على قدرتك على تعليل الاختيارات: مصفوفة أم قائمة مترابطة، حجم الدفعة، سلوك الكاش.', uncertainty: 'قد يعكس شرح قصير فهمًا جيدًا. وهذه المراجعة ترى المكتوب فقط.' } } },
    F8: { title: 'التوقيت وأمان الخيوط تحت الحمل', question: 'ماذا قد يحدث إذا أرسل الحسّاسان قراءة لحظة بدء التفريغ؟', step: 'اذكر ما لا تعرفه إلا بتشغيل البرنامج.', v: {
      1: { status: 'static', evidence: 'يستدعي الحسّاسان onReading بينما يعمل flush بمؤقّت. لا تزامن ظاهر.', explain: 'ضياع القراءات أو تكرارها أثناء التفريغ يتوقف على طريقة تشغيل البرنامج. ولا تستطيع المراجعة الثابتة معرفة ذلك.', uncertainty: 'لم يُنفَّذ أي كود.' },
      2: { status: 'static', evidence: 'كل من onReading وflush معلَّم بـ synchronized.', explain: 'التزامن ظاهر، لكن قدرته على مواكبة المعدل التجريبي لا تُعرف دون تشغيل البرنامج.', uncertainty: 'لم يُنفَّذ أي كود.' } } },
  },
}

export const reviewContent: Record<Lang, typeof en> = { en, ar }
