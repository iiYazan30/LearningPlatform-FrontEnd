import type { Lang } from './content'

/** Simulated analysis of a fictional sample assignment. Clearly sample data; no AI is involved. */
export type Evidence = { id: string; page: string; quote: string }
export type Analysis = {
  title: string
  meta: [string, string][]
  overview: string
  flow: { inputs: string; design: string; designHint: string; history: string; latest: string; sensors: [string, string] }
  requirements: { id: string; text: string; ev: string }[]
  deliverables: { title: string; detail: string; ev: string }[]
  constraints: { label: string; detail: string; ev: string }[]
  objectives: string[]
  concepts: { name: string; note: string }[]
  prerequisites: string[]
  ambiguities: { issue: string; ask: string; assume: string }[]
  questions: string[]
  study: { title: string; minutes: number; why: string }[]
  evidence: Evidence[]
}

const en: Analysis = {
  title: 'Smart Lab Sensor Data Pipeline',
  meta: [['Course', 'Data Structures & Computer Systems'], ['Language', 'Java'], ['Difficulty', 'Intermediate'], ['Due', 'Friday, Week 9 · 17:00']],
  overview: 'Design a system that receives temperature and humidity readings, buffers them in RAM, saves the history to a database, and gives fast access to the latest readings.',
  flow: { inputs: 'Inputs', sensors: ['Temperature', 'Humidity'], design: 'Your design', designHint: 'How do readings travel?', history: 'Saved history', latest: 'Fast latest readings' },
  requirements: [
    { id: 'R1', text: 'Receive readings from two sensors.', ev: 'E1' },
    { id: 'R2', text: 'Implement a bounded FIFO queue in RAM.', ev: 'E2' },
    { id: 'R3', text: 'Persist readings in batches to a database.', ev: 'E3' },
    { id: 'R4', text: 'Provide quick access to the latest readings.', ev: 'E4' },
    { id: 'R5', text: 'Handle buffer overflow and database write failures.', ev: 'E5' },
    { id: 'R6', text: 'Draw the system architecture and justify your design choices.', ev: 'E6' },
  ],
  deliverables: [
    { title: 'Java code or pseudocode', detail: 'Implementation of the pipeline', ev: 'E7' },
    { title: 'Architecture diagram', detail: 'Components and how data moves', ev: 'E7' },
    { title: 'Design explanation', detail: 'Why you chose each structure', ev: 'E7' },
    { title: 'Failure-handling discussion', detail: 'Overflow and write failures', ev: 'E7' },
  ],
  constraints: [
    { label: 'Sample load', detail: 'Two readings per second in total.', ev: 'E8' },
    { label: 'Buffer and flush', detail: 'Capacity of 8 readings; flush to the database every 3 seconds.', ev: 'E8' },
    { label: 'Overflow', detail: 'When the buffer is full, reject new readings and record the loss.', ev: 'E9' },
    { label: 'Safe removal', detail: 'Remove persisted readings only after a successful database commit.', ev: 'E10' },
    { label: 'Individual work', detail: 'Submit on the course portal by Friday of Week 9, 17:00.', ev: 'E11' },
  ],
  objectives: [
    'Choose suitable data structures for buffering and fast access.',
    'Explain how memory layers affect speed and reliability.',
    'Design for buffer overflow and database write failures.',
    'Justify architecture decisions with evidence.',
  ],
  concepts: [
    { name: 'Memory hierarchy', note: 'Fast, small, volatile memory sits above slow, large, persistent storage.' },
    { name: 'FIFO queue', note: 'The oldest item leaves first.' },
    { name: 'Bounded buffer', note: 'A queue with a fixed capacity that must handle “full”.' },
    { name: 'Batching', note: 'Writing several readings together instead of one by one.' },
    { name: 'Application cache', note: 'A program-level copy of recent answers for fast access.' },
    { name: 'Failure handling', note: 'Deciding what happens when a write fails or the buffer is full.' },
  ],
  prerequisites: ['Java classes and interfaces', 'Arrays and linked lists', 'The idea of a database', 'Big-O basics'],
  ambiguities: [
    { issue: 'The brief does not say how many “latest readings” to serve.', ask: 'Should I return only the newest reading per sensor, or the last few?', assume: 'Keep the newest reading per sensor, and state it.' },
    { issue: 'The type of database is not specified.', ask: 'Is a real database required, or can I simulate it?', assume: 'Use a simple stand-in behind an interface, and explain the real choice.' },
    { issue: 'There is no retry policy for failed writes.', ask: 'How should a failed write be retried?', assume: 'Keep the data buffered and retry at the next flush.' },
  ],
  questions: [
    'Which reading should leave the buffer first, and why?',
    'What happens to readings in RAM if the program crashes before a flush?',
    'Should “latest readings” be read from the database every time? Why or why not?',
    'If the buffer fills before the flush, what do you keep and what do you record?',
    'When exactly is it safe to remove a reading from the buffer?',
  ],
  study: [
    { title: 'Memory hierarchy', minutes: 10, why: 'Supports R2 and R5.' },
    { title: 'FIFO queues and buffering', minutes: 10, why: 'Supports R2.' },
    { title: 'Application caching', minutes: 10, why: 'Supports R4.' },
    { title: 'Performance and failure handling', minutes: 15, why: 'Supports R5.' },
  ],
  evidence: [
    { id: 'E1', page: 'p. 1', quote: 'The system must receive temperature and humidity readings from two sensors.' },
    { id: 'E2', page: 'p. 1', quote: 'Incoming readings are held in a bounded FIFO queue in RAM.' },
    { id: 'E3', page: 'p. 1', quote: 'Historical readings are persisted to a database in batches.' },
    { id: 'E4', page: 'p. 2', quote: 'The latest readings must be available quickly, without waiting for the database.' },
    { id: 'E5', page: 'p. 2', quote: 'Describe how the system handles buffer overflow and database write failures.' },
    { id: 'E6', page: 'p. 2', quote: 'Draw the system architecture and justify each design choice.' },
    { id: 'E7', page: 'p. 3', quote: 'Submit Java code or pseudocode, an architecture diagram, a design explanation and a failure-handling discussion.' },
    { id: 'E8', page: 'p. 2', quote: 'Use these sample parameters: two readings per second in total, a buffer capacity of 8 readings and a database flush every 3 seconds.' },
    { id: 'E9', page: 'p. 2', quote: 'When the buffer is full, reject new readings and record the loss.' },
    { id: 'E10', page: 'p. 2', quote: 'Remove persisted readings from the buffer only after the database commit succeeds.' },
    { id: 'E11', page: 'p. 3', quote: 'This is an individual assignment. Submit through the course portal by Friday of Week 9, 17:00.' },
  ],
}

const ar: Analysis = {
  title: 'خط معالجة بيانات حساسات المختبر الذكي',
  meta: [['المقرر', 'هياكل البيانات وأنظمة الحاسوب'], ['اللغة', 'Java'], ['المستوى', 'متوسط'], ['موعد التسليم', 'الجمعة، الأسبوع ٩ · ١٧:٠٠']],
  overview: 'صمّم نظامًا يستقبل قراءات الحرارة والرطوبة، ويخزّنها مؤقتًا في الذاكرة، ويحفظ السجل في قاعدة بيانات، ويتيح وصولًا سريعًا إلى أحدث القراءات.',
  flow: { inputs: 'المدخلات', sensors: ['الحرارة', 'الرطوبة'], design: 'تصميمك', designHint: 'كيف تنتقل القراءات؟', history: 'السجل المحفوظ', latest: 'أحدث القراءات بسرعة' },
  requirements: [
    { id: 'R1', text: 'استقبل القراءات من حسّاسين.', ev: 'E1' },
    { id: 'R2', text: 'نفّذ طابورًا محدود السعة بنظام FIFO في الذاكرة (RAM).', ev: 'E2' },
    { id: 'R3', text: 'احفظ القراءات في قاعدة بيانات على دفعات.', ev: 'E3' },
    { id: 'R4', text: 'وفّر وصولًا سريعًا إلى أحدث القراءات.', ev: 'E4' },
    { id: 'R5', text: 'عالج امتلاء المخزن المؤقت وإخفاق الكتابة في قاعدة البيانات.', ev: 'E5' },
    { id: 'R6', text: 'ارسم معمارية النظام وبرّر اختياراتك التصميمية.', ev: 'E6' },
  ],
  deliverables: [
    { title: 'شيفرة Java أو شيفرة زائفة', detail: 'تنفيذ خط المعالجة', ev: 'E7' },
    { title: 'مخطط المعمارية', detail: 'المكوّنات وكيفية انتقال البيانات', ev: 'E7' },
    { title: 'شرح التصميم', detail: 'سبب اختيار كل بنية', ev: 'E7' },
    { title: 'مناقشة معالجة الأعطال', detail: 'الامتلاء وإخفاق الكتابة', ev: 'E7' },
  ],
  constraints: [
    { label: 'الحمل التجريبي', detail: 'قراءتان في الثانية في المجموع.', ev: 'E8' },
    { label: 'المخزن والتفريغ', detail: 'سعة ٨ قراءات، وتفريغ إلى قاعدة البيانات كل ٣ ثوانٍ.', ev: 'E8' },
    { label: 'الامتلاء', detail: 'عند امتلاء المخزن، ارفض القراءات الجديدة وسجّل الفاقد.', ev: 'E9' },
    { label: 'الإزالة الآمنة', detail: 'لا تُزِل القراءات المحفوظة إلا بعد نجاح الحفظ في قاعدة البيانات.', ev: 'E10' },
    { label: 'عمل فردي', detail: 'سلّم عبر بوابة المقرر قبل الساعة ١٧:٠٠ من يوم الجمعة في الأسبوع ٩.', ev: 'E11' },
  ],
  objectives: [
    'اختيار بنى بيانات مناسبة للتخزين المؤقت والوصول السريع.',
    'شرح كيف تؤثر طبقات الذاكرة في السرعة والموثوقية.',
    'التصميم لمواجهة امتلاء المخزن وإخفاق الكتابة في قاعدة البيانات.',
    'تبرير القرارات المعمارية بالأدلة.',
  ],
  concepts: [
    { name: 'هرم الذاكرة', note: 'ذاكرة سريعة وصغيرة ومتطايرة فوق تخزين بطيء وكبير ودائم.' },
    { name: 'طابور FIFO', note: 'العنصر الأقدم يخرج أولًا.' },
    { name: 'المخزن المؤقت المحدود', note: 'طابور ذو سعة ثابتة يجب أن يتعامل مع حالة «الامتلاء».' },
    { name: 'الكتابة على دفعات', note: 'كتابة عدة قراءات معًا بدل كتابتها واحدة واحدة.' },
    { name: 'ذاكرة التخزين المؤقت في التطبيق', note: 'نسخة داخل البرنامج من الإجابات الأخيرة للوصول السريع.' },
    { name: 'معالجة الأعطال', note: 'تحديد ما يحدث عند إخفاق الكتابة أو امتلاء المخزن.' },
  ],
  prerequisites: ['الأصناف والواجهات في Java', 'المصفوفات والقوائم المترابطة', 'فكرة قاعدة البيانات', 'أساسيات Big-O'],
  ambiguities: [
    { issue: 'لا يحدّد التكليف عدد «أحدث القراءات» المطلوب تقديمها.', ask: 'هل أعيد أحدث قراءة لكل حسّاس فقط أم آخر عدة قراءات؟', assume: 'احتفظ بأحدث قراءة لكل حسّاس، واذكر ذلك.' },
    { issue: 'لم يُحدَّد نوع قاعدة البيانات.', ask: 'هل يلزم استخدام قاعدة بيانات حقيقية أم يمكن محاكاتها؟', assume: 'استخدم بديلًا بسيطًا خلف واجهة، واشرح الاختيار الحقيقي.' },
    { issue: 'لا توجد سياسة لإعادة المحاولة عند إخفاق الكتابة.', ask: 'كيف تُعاد محاولة الكتابة الفاشلة؟', assume: 'أبقِ البيانات في المخزن وأعد المحاولة عند التفريغ التالي.' },
  ],
  questions: [
    'أي قراءة يجب أن تغادر المخزن أولًا، ولماذا؟',
    'ماذا يحدث للقراءات في الذاكرة إذا انهار البرنامج قبل التفريغ؟',
    'هل يجب قراءة «أحدث القراءات» من قاعدة البيانات في كل مرة؟ ولماذا؟',
    'إذا امتلأ المخزن قبل التفريغ، فماذا تحتفظ وماذا تسجّل؟',
    'متى بالضبط يكون من الآمن إزالة قراءة من المخزن؟',
  ],
  study: [
    { title: 'هرم الذاكرة', minutes: 10, why: 'يدعم R2 وR5.' },
    { title: 'طوابير FIFO والتخزين المؤقت', minutes: 10, why: 'يدعم R2.' },
    { title: 'التخزين المؤقت في التطبيق', minutes: 10, why: 'يدعم R4.' },
    { title: 'الأداء ومعالجة الأعطال', minutes: 15, why: 'يدعم R5.' },
  ],
  evidence: [
    { id: 'E1', page: 'ص ١', quote: 'يجب أن يستقبل النظام قراءات الحرارة والرطوبة من حسّاسين.' },
    { id: 'E2', page: 'ص ١', quote: 'تُحفظ القراءات الواردة في طابور FIFO محدود السعة في الذاكرة (RAM).' },
    { id: 'E3', page: 'ص ١', quote: 'تُحفظ القراءات التاريخية في قاعدة بيانات على دفعات.' },
    { id: 'E4', page: 'ص ٢', quote: 'يجب أن تتوفر أحدث القراءات بسرعة دون انتظار قاعدة البيانات.' },
    { id: 'E5', page: 'ص ٢', quote: 'صِف كيف يعالج النظام امتلاء المخزن المؤقت وإخفاق الكتابة في قاعدة البيانات.' },
    { id: 'E6', page: 'ص ٢', quote: 'ارسم معمارية النظام وبرّر كل اختيار تصميمي.' },
    { id: 'E7', page: 'ص ٣', quote: 'سلّم شيفرة Java أو شيفرة زائفة، ومخطط المعمارية، وشرحًا للتصميم، ومناقشة لمعالجة الأعطال.' },
    { id: 'E8', page: 'ص ٢', quote: 'استخدم المعلمات التجريبية التالية: قراءتان في الثانية في المجموع، وسعة مخزن ٨ قراءات، وتفريغ إلى قاعدة البيانات كل ٣ ثوانٍ.' },
    { id: 'E9', page: 'ص ٢', quote: 'عندما يمتلئ المخزن، ارفض القراءات الجديدة وسجّل الفاقد.' },
    { id: 'E10', page: 'ص ٢', quote: 'لا تُزِل القراءات المحفوظة من المخزن إلا بعد نجاح الحفظ في قاعدة البيانات.' },
    { id: 'E11', page: 'ص ٣', quote: 'هذا تكليف فردي. سلّمه عبر بوابة المقرر قبل الساعة ١٧:٠٠ من يوم الجمعة في الأسبوع ٩.' },
  ],
}

export const sampleAnalysis: Record<Lang, Analysis> = { en, ar }
