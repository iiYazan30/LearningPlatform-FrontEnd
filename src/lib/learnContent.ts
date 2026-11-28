import type { Lang } from './content'

export type ConceptId = 'memory' | 'fifo' | 'arrays' | 'cache' | 'flow' | 'perf'
export const CONCEPT_IDS: ConceptId[] = ['memory', 'fifo', 'arrays', 'cache', 'flow', 'perf']

type Check = { q: string; options: string[]; correct: number; why: string }
type Concept = { name: string; tagline: string; explain: string; objective: string; opener: string; check: Check; hints: [string, string, string, string]; reply: string; relates: string }

const en = {
  ui: {
    learnTitle: 'Learn the foundations', learnIntro: 'One concept at a time. Try the visual, then check yourself.',
    conceptOf: (n: number, t: number) => `Concept ${n} of ${t}`, navigator: 'Concepts', tryIt: 'Try it', check: 'Check your understanding',
    right: 'Correct.', wrong: 'Not quite.', again: 'Try again', askCoach: 'Ask Learning Coach', next: 'Next concept', prev: 'Previous', toQuiz: 'Foundations quiz', optional: 'Optional',
    visited: 'Explored', done: 'Checked', quizCta: 'Take the optional quiz', toPlan: 'Skip to Plan',
  },
  quiz: {
    title: 'Foundations quiz', intro: 'Four quick questions. Optional, and not graded.', progress: (n: number, t: number) => `Question ${n} of ${t}`,
    next: 'Next question', finish: 'See summary', check: 'Check answer', correct: 'Correct', incorrect: 'Not quite', summary: 'Quiz summary',
    score: (n: number, t: number) => `${n} of ${t} correct`, note: 'This is recognition practice. It shows what you can recognize, not whether you can explain and apply ideas on your own. That comes later, in the defense step.',
    retry: 'Try again', toCoach: 'Open Learning Coach', toPlan: 'Continue to Plan', skip: 'Skip quiz', yourAnswer: 'Your answer',
    questions: [
      { q: 'Which item leaves a FIFO queue first?', diagram: 'queue', options: ['Reading C (newest)', 'Reading A (oldest)', 'Reading B (middle)'], correct: 1, why: 'FIFO means first in, first out. Reading A arrived first, so it leaves first.' },
      { q: 'What happens to unpersisted RAM data after a power failure?', diagram: 'power', options: ['It is lost', 'It is saved automatically', 'It moves to the database'], correct: 0, why: 'RAM is volatile. Anything not yet written to persistent storage disappears when power is lost.' },
      { q: 'What is a cache hit?', diagram: 'cache', options: ['The request is answered from the cache', 'The cache has to ask the database', 'The cache is cleared'], correct: 0, why: 'A hit means the value was already in the cache, so no slow trip to the database is needed.' },
      { q: 'How can a queue be implemented?', diagram: 'impl', options: ['Only with an array', 'Only with a linked list', 'With an array, a linked list or other structures'], correct: 2, why: 'FIFO is a behavior. Several structures can provide it, each with different trade-offs.' },
    ],
  },
  coach: {
    title: 'Learning Coach', sub: 'AI-powered · text-based · sample replies', objective: 'Current learning objective', concepts: 'Concepts', profile: 'Knowledge profile', context: 'Assignment context',
    hints: 'Hints', hintLevels: ['Guiding question', 'Conceptual hint', 'Strategic hint', 'Analogous example'], hintTag: (n: number) => `Hint ${n}`, showHint: 'Show hint',
    placeholder: 'Explain your thinking in a sentence…', send: 'Send', you: 'You', coach: 'Coach',
    assisted: 'Assisted practice', assistedNote: 'Hints and coach support. This is not counted as independent understanding.', independent: 'Independent check', independentNote: 'Happens later, in Defend, without hints.',
    levels: ['Not started', 'Explored', 'Practised with help'], visual: 'Try it here', noSolution: 'The coach guides your reasoning. It will not give you the full solution.',
    ctx: [['Assignment', 'Smart Lab Sensor Data Pipeline'], ['Language', 'Java'], ['Load', '2 readings/s'], ['Buffer', '8 readings'], ['Flush', 'every 3 s']],
    related: 'Related requirements', suggest: ['I am not sure where to start', 'Can you check my idea?'], generic: 'Good thinking. What evidence from the assignment supports that?', youKnow: 'What you can do next',
    backToLessons: 'Back to lesson',
  },
  plan: {
    title: 'Plan your approach', intro: 'Optional. Sketch your own design before writing. The coach will not build it for you.', skip: 'Skip Planning', save: 'Save plan', saved: 'Plan saved for this prototype session.', cont: 'Continue to Review',
    notes: 'Notes and assumptions', notesHint: 'What are you assuming? What is still unclear?', notesPlaceholder: 'e.g. I will keep the newest reading per sensor.',
    choices: 'Design choices', because: 'Because…', pick: 'Choose…',
    rows: [
      { id: 'buffer', label: 'Buffer implementation', options: ['Array-based buffer', 'Linked list', 'Not decided'] },
      { id: 'latest', label: 'Latest-readings access', options: ['Cache in RAM', 'Query the database', 'Not decided'] },
      { id: 'failure', label: 'After a failed write', options: ['Retry at next flush', 'Retry immediately', 'Not decided'] },
    ],
    canvas: 'Planning canvas', canvasHint: 'Add components and arrange them in the order data travels.', empty: 'Your canvas is empty. Add a component to begin.', palette: 'Components',
    blocks: { sensors: 'Sensor input', validate: 'Validator', buffer: 'RAM buffer', cache: 'Latest cache', writer: 'Batch writer', db: 'Database', loss: 'Loss log' },
    notePlaceholder: 'What does it do?', moveEarlier: 'Move earlier', moveLater: 'Move later', remove: 'Remove', added: 'Added',
    params: 'Sample parameters', hintsTitle: 'Conceptual hints', showHint: 'Show a hint', noMore: 'That is all the hints for now.',
    hintList: ['Which components must be separate, and which can share memory?', 'For each block, ask what it needs from the one before it.', 'Mark where data is volatile and where it is persistent.'],
    sampleNote: 'Sample parameters from the brief',
  },
  sim: {
    controls: { play: 'Play', pause: 'Pause', step: 'Step', reset: 'Reset' },
    memory: {
      select: 'Select a layer', faster: 'Faster', larger: 'Larger, persistent', speed: 'Speed', size: 'Typical size', power: 'Without power', managed: 'Managed by',
      hw: 'Hardware cache', app: 'Application cache', hwNote: 'Built into the CPU. Automatic. You do not program it.', appNote: 'A data structure in your program, stored in RAM. You decide what it holds.', compare: 'Compare the two caches', hide: 'Hide comparison',
      layers: [
        { name: 'Registers', speed: 'Fastest', size: 'A few dozen values', power: 'Lost', managed: 'The CPU', desc: 'Tiny storage inside the CPU for the values being used right now.' },
        { name: 'CPU cache', speed: 'Very fast', size: 'Kilobytes to megabytes', power: 'Lost', managed: 'Hardware, automatically', desc: 'Keeps recently used memory close to the CPU so repeated access is faster.' },
        { name: 'RAM', speed: 'Fast', size: 'Gigabytes', power: 'Lost', managed: 'Operating system and your program', desc: 'The main working memory. Your queue, variables and application cache live here.' },
        { name: 'Persistent storage', speed: 'Slowest', size: 'Hundreds of gigabytes or more', power: 'Kept', managed: 'File system or database', desc: 'Disks and databases keep data when the power is off, but access is much slower.' },
      ],
    },
    queue: {
      enqueue: 'Add reading', dequeue: 'Remove oldest', flush: 'Flush to database', front: 'Front: leaves first', back: 'Back: enters here', db: 'Database', rejected: 'Rejected', saved: 'Saved', capacity: (n: number, c: number) => `${n} / ${c} slots used`, empty: 'Empty',
      msg: { idle: 'Add readings to fill the buffer.', added: 'Reading added at the back.', full: 'Buffer full. The new reading is rejected and the loss is recorded.', dequeued: 'The oldest reading left from the front.', none: 'Nothing to remove. The buffer is empty.', flushed: 'Batch committed. Saved readings were removed from the buffer.', flushNone: 'Nothing to flush.' },
      sensorT: 'Temperature', sensorH: 'Humidity',
    },
    lists: {
      add: 'Add to end', remove: 'Remove oldest', array: 'Array: contiguous memory', list: 'Linked list: connected nodes', head: 'head', tail: 'tail', addr: 'address',
      arrayMove: (n: number) => `Removing the first item shifted ${n} element${n === 1 ? '' : 's'}.`, listMove: 'Removing the first item moved the head pointer.', idle: 'Add or remove items and compare what changes.',
      note: 'FIFO is the behavior: oldest out first. An array or a linked list can both provide it.', empty: 'Empty',
    },
    cache: {
      reqT: 'Request temperature', reqH: 'Request humidity', app: 'Your program', cache: 'Latest-readings cache', db: 'Database', hit: 'Cache hit', miss: 'Cache miss', empty: 'empty',
      hitMsg: 'Found in the cache. The database is not needed.', missMsg: 'Not in the cache. Fetched from the database, then stored in the cache.', idle: 'Request a reading to see what happens.',
      temperature: 'Temp', humidity: 'Humidity', note: 'This cache is a variable in your program, in RAM. It is not the CPU’s hardware cache.',
      steps: ['Ask the cache', 'Check the cache', 'Ask the database', 'Store in cache', 'Return the value'],
    },
    flow: {
      nodes: { sensors: 'Sensors', app: 'Application', buffer: 'RAM buffer', writer: 'Batch writer', db: 'Database', cache: 'Latest cache' }, ram: 'RAM (volatile)', persistent: 'Persistent', cacheNote: 'Application component, not a hardware layer',
      steps: [
        ['Ready', 'Press Play or Step to follow one reading.'],
        ['1. Sensor sends a reading', 'A temperature reading arrives at the application.'],
        ['2. Application processes it', 'The program checks the reading and adds a timestamp.'],
        ['3. Stored in RAM', 'The reading enters the buffer. The latest cache is updated too.'],
        ['4. Waits for the flush', 'It stays in the buffer until the next flush interval.'],
        ['5. Batch write', 'The writer sends the batch to the database.'],
        ['6. Commit confirmed', 'Only now is the reading removed from the buffer.'],
      ],
    },
    perf: {
      utilization: 'Peak buffer utilization', rate: 'Arrival rate', cap: 'Buffer capacity', interval: 'Flush interval', perSec: 'readings/s', readings: 'readings', secs: 'seconds', baseline: 'Baseline', transfer: 'Transfer scenario', failToggle: 'First flush fails',
      arrivals: 'Arrive', accepted: 'Accepted', rejected: 'Rejected', interval1: 'Interval 1', interval2: 'Interval 2', level: 'Buffer level over time', time: 'time',
      model: 'Simplified model: readings arrive evenly, the buffer starts empty, and only a successful flush empties it. When full, new readings are rejected.',
      fine: 'Everything fits. No readings lost.', loss: (n: number) => `${n} reading${n === 1 ? '' : 's'} lost per interval. Try a larger buffer or a shorter flush interval.`,
      failNote: 'The failed flush keeps data in the buffer, so less room remains next interval.',
    },
  },
  concepts: {
    memory: { name: 'Memory hierarchy', tagline: 'Fast and fragile, or slow and safe', explain: 'Computers store data in layers. Upper layers are faster but smaller, and forget everything when power is lost. The bottom layer is slower but permanent.', objective: 'Explain why a RAM buffer is not durable.', opener: 'Let us start with where your data lives. Which of your readings must still exist after a restart?', check: { q: 'Your buffer holds 8 readings in RAM and the power fails. What happens to them?', options: ['They are still there after restart', 'They are lost', 'They are copied to the database automatically'], correct: 1, why: 'RAM is volatile. Only data written to persistent storage survives.' }, hints: ['Which of your data must survive a restart, and where would you keep it?', 'RAM is fast but volatile. A database on disk is slower but persistent.', 'Decide what lives in RAM for speed, and what must also be written to storage for safety.', 'A whiteboard versus a notebook: the board is quick to write on, but only the notebook survives cleaning.'], reply: 'Good. Now think about the moment between a reading arriving and being saved. What is at risk then?', relates: 'R2, R3, R5' },
    fifo: { name: 'FIFO queues and buffering', tagline: 'First in, first out', explain: 'A FIFO queue serves items in the order they arrived. A bounded queue has a fixed capacity, so it must decide what to do with new arrivals when it is full.', objective: 'Predict the order readings leave a bounded FIFO buffer.', opener: 'If two readings are waiting in the buffer, which one should be written to the database first?', check: { q: 'The buffer holds readings 1, 2 and 3 (1 arrived first). Which leaves first?', options: ['Reading 3', 'Reading 1', 'Reading 2'], correct: 1, why: 'First in, first out: reading 1 arrived first, so it leaves first.' }, hints: ['If two readings are waiting, which should be written first, and why?', 'A FIFO queue removes the oldest item first and adds new items at the back.', 'Define what “full” means for your buffer, then decide what your code does at that moment.', 'A pharmacy ticket line: new people join the end, and whoever waited longest is served next.'], reply: 'Nice. What should happen to a reading that arrives when all 8 slots are used?', relates: 'R2, R5' },
    arrays: { name: 'Arrays and linked lists', tagline: 'Same behavior, different shapes', explain: 'An array stores items side by side in memory. A linked list stores nodes anywhere, joined by pointers. FIFO is the behavior you want. Either structure can provide it.', objective: 'Compare array and linked-list implementations of a queue.', opener: 'Imagine removing the first item of an array. What would have to move?', check: { q: 'Which statement is true?', options: ['A FIFO queue must be built from a linked list', 'A FIFO queue can be built from an array or a linked list', 'A FIFO queue is stored only in a database'], correct: 1, why: 'FIFO describes behavior. Arrays, linked lists and other structures can implement it.' }, hints: ['What would have to move if you remove the first item of an array?', 'Arrays are contiguous and quick to index. Linked lists add and remove at the ends without shifting.', 'For a small, fixed capacity, which one is simpler to keep correct?', 'A row of numbered lockers versus a treasure hunt where each clue points to the next.'], reply: 'Interesting. What would you gain, and lose, by choosing the other structure?', relates: 'R2' },
    cache: { name: 'Application caching', tagline: 'Keep the recent answer close', explain: 'A cache keeps recent answers nearby so the program can skip a slow trip to the database. A hit finds the value in the cache. A miss fetches it, then stores it.', objective: 'Tell a cache hit from a cache miss.', opener: 'Which request will your system get most often, and how fast must the answer be?', check: { q: 'The latest temperature is already in the cache. Asking for it is a…', options: ['Cache hit', 'Cache miss', 'Database write'], correct: 0, why: 'The value was found in the cache, so it is a hit.' }, hints: ['Which request is most frequent, and how fast must it be?', 'A cache answers repeated requests from memory instead of the slower source.', 'Decide when your cache is updated so it never serves stale values.', 'A librarian keeps the most requested books on the desk instead of walking to the stacks each time.'], reply: 'Good. When a new reading arrives, what should happen to the cached value?', relates: 'R4' },
    flow: { name: 'Data flow and persistent storage', tagline: 'Follow one reading', explain: 'A reading travels from a sensor through your program into the RAM buffer, then in batches to the database. The latest-readings cache is a separate component in your program.', objective: 'Trace a reading from sensor to database.', opener: 'Trace one reading from sensor to storage. Where could it be lost?', check: { q: 'When should a reading be removed from the buffer?', options: ['As soon as it is added', 'After the database confirms the commit', 'When the buffer is half full'], correct: 1, why: 'Removing before the commit would lose data if the write failed.' }, hints: ['Trace one reading from sensor to storage. Where could it be lost?', 'Every hand-off can make data wait or fail: input, buffer, writer, database.', 'Write the order of events and mark the moment a reading becomes safe.', 'A parcel travels sender, depot, truck, door. It is only delivered after a signature.'], reply: 'Good. What exactly tells you the database write succeeded?', relates: 'R1, R3, R4, R5' },
    perf: { name: 'Performance and failure handling', tagline: 'When readings outrun the buffer', explain: 'Readings arrive at a rate, the buffer has a capacity, and the database empties it only at each flush. If more readings arrive than fit between flushes, some are rejected.', objective: 'Estimate accepted and rejected readings per flush.', opener: 'With your sample parameters, how many readings arrive between two flushes?', check: { q: 'At 2 readings per second with a 3-second flush, how many arrive per interval?', options: ['6', '8', '12'], correct: 0, why: '2 readings per second times 3 seconds gives 6.' }, hints: ['How many readings arrive between two flushes with these parameters?', 'Compare arrivals per interval with the buffer capacity.', 'If arrivals exceed capacity, choose: bigger buffer, sooner flush, or accept and record the loss.', 'A sink with a small drain: it overflows unless the basin is bigger or the plug opens more often.'], reply: 'Good. What would you record when a reading is rejected?', relates: 'R5' },
  } as Record<ConceptId, Concept>,
}

const ar: typeof en = {
  ui: {
    learnTitle: 'تعلّم الأساسيات', learnIntro: 'مفهوم واحد في كل مرة. جرّب الرسم التفاعلي ثم اختبر نفسك.',
    conceptOf: (n, t) => `المفهوم ${new Intl.NumberFormat('ar-EG').format(n)} من ${new Intl.NumberFormat('ar-EG').format(t)}`, navigator: 'المفاهيم', tryIt: 'جرّب', check: 'اختبر فهمك',
    right: 'صحيح.', wrong: 'ليس تمامًا.', again: 'حاول مجددًا', askCoach: 'اسأل المدرّب التعليمي', next: 'المفهوم التالي', prev: 'السابق', toQuiz: 'اختبار الأساسيات', optional: 'اختياري',
    visited: 'تمت المعاينة', done: 'تم الاختبار', quizCta: 'جرّب الاختبار الاختياري', toPlan: 'تخطَّ إلى التخطيط',
  },
  quiz: {
    title: 'اختبار الأساسيات', intro: 'أربعة أسئلة سريعة. اختياري وبدون درجات.', progress: (n, t) => `السؤال ${new Intl.NumberFormat('ar-EG').format(n)} من ${new Intl.NumberFormat('ar-EG').format(t)}`,
    next: 'السؤال التالي', finish: 'عرض الملخص', check: 'تحقق من الإجابة', correct: 'صحيح', incorrect: 'ليس تمامًا', summary: 'ملخص الاختبار',
    score: (n, t) => `${new Intl.NumberFormat('ar-EG').format(n)} من ${new Intl.NumberFormat('ar-EG').format(t)} صحيحة`, note: 'هذا تدريب على التعرّف. يُظهر ما تستطيع تمييزه، لا ما إذا كنت تستطيع الشرح والتطبيق بنفسك. وهذا يأتي لاحقًا في خطوة الدفاع.',
    retry: 'حاول مجددًا', toCoach: 'افتح المدرّب التعليمي', toPlan: 'تابع إلى التخطيط', skip: 'تخطَّ الاختبار', yourAnswer: 'إجابتك',
    questions: [
      { q: 'أي عنصر يغادر طابور FIFO أولًا؟', diagram: 'queue', options: ['القراءة C (الأحدث)', 'القراءة A (الأقدم)', 'القراءة B (في الوسط)'], correct: 1, why: 'FIFO تعني الداخل أولًا يخرج أولًا. القراءة A وصلت أولًا، فتخرج أولًا.' },
      { q: 'ماذا يحدث لبيانات الذاكرة (RAM) غير المحفوظة بعد انقطاع الكهرباء؟', diagram: 'power', options: ['تُفقد', 'تُحفظ تلقائيًا', 'تنتقل إلى قاعدة البيانات'], correct: 0, why: 'الذاكرة RAM متطايرة. أي بيانات لم تُكتب في تخزين دائم تختفي عند انقطاع الكهرباء.' },
      { q: 'ما المقصود بإصابة الكاش (Cache Hit)؟', diagram: 'cache', options: ['يُجاب الطلب من الكاش', 'يضطر الكاش إلى سؤال قاعدة البيانات', 'يُمسح الكاش'], correct: 0, why: 'الإصابة تعني أن القيمة كانت في الكاش مسبقًا، فلا حاجة لرحلة بطيئة إلى قاعدة البيانات.' },
      { q: 'كيف يمكن تنفيذ الطابور؟', diagram: 'impl', options: ['بمصفوفة فقط', 'بقائمة مترابطة فقط', 'بمصفوفة أو قائمة مترابطة أو بنى أخرى'], correct: 2, why: 'FIFO سلوك. يمكن لعدة بنى أن توفّره، ولكل منها مزايا وعيوب.' },
    ],
  },
  coach: {
    title: 'المدرّب التعليمي', sub: 'مدعوم بالذكاء الاصطناعي · نصي · ردود تجريبية', objective: 'هدف التعلّم الحالي', concepts: 'المفاهيم', profile: 'ملف المعرفة', context: 'سياق الواجب',
    hints: 'التلميحات', hintLevels: ['سؤال موجِّه', 'تلميح مفاهيمي', 'تلميح استراتيجي', 'مثال مشابه'], hintTag: (n) => `تلميح ${new Intl.NumberFormat('ar-EG').format(n)}`, showHint: 'اعرض التلميح',
    placeholder: 'اشرح فكرتك في جملة…', send: 'إرسال', you: 'أنت', coach: 'المدرّب',
    assisted: 'تدريب بمساعدة', assistedNote: 'تلميحات ودعم من المدرّب. لا يُحتسب هذا فهمًا مستقلًا.', independent: 'اختبار مستقل', independentNote: 'يأتي لاحقًا في «دافع»، دون تلميحات.',
    levels: ['لم يبدأ', 'تمت المعاينة', 'تدرّب بمساعدة'], visual: 'جرّب هنا', noSolution: 'المدرّب يوجّه تفكيرك ولن يعطيك الحل الكامل.',
    ctx: [['الواجب', 'خط معالجة بيانات حساسات المختبر الذكي'], ['اللغة', 'Java'], ['الحمل', 'قراءتان/ثانية'], ['المخزن', '٨ قراءات'], ['التفريغ', 'كل ٣ ثوانٍ']],
    related: 'المتطلبات المرتبطة', suggest: ['لست متأكدًا من أين أبدأ', 'هل يمكنك فحص فكرتي؟'], generic: 'تفكير جيد. ما الدليل من الواجب الذي يدعم ذلك؟', youKnow: 'ما يمكنك فعله لاحقًا',
    backToLessons: 'العودة إلى الدرس',
  },
  plan: {
    title: 'خطّط لأسلوبك', intro: 'اختياري. ارسم تصميمك الخاص قبل الكتابة. لن يبنيه لك المدرّب.', skip: 'تخطَّ التخطيط', save: 'احفظ الخطة', saved: 'حُفظت الخطة خلال هذه الجلسة التجريبية.', cont: 'تابع إلى المراجعة',
    notes: 'ملاحظات وافتراضات', notesHint: 'ما الذي تفترضه؟ وما الذي ما زال غير واضح؟', notesPlaceholder: 'مثال: سأحتفظ بأحدث قراءة لكل حسّاس.',
    choices: 'خيارات التصميم', because: 'لأن…', pick: 'اختر…',
    rows: [
      { id: 'buffer', label: 'تنفيذ المخزن المؤقت', options: ['مخزن قائم على مصفوفة', 'قائمة مترابطة', 'لم أقرّر بعد'] },
      { id: 'latest', label: 'الوصول إلى أحدث القراءات', options: ['كاش في الذاكرة', 'استعلام قاعدة البيانات', 'لم أقرّر بعد'] },
      { id: 'failure', label: 'بعد إخفاق الكتابة', options: ['إعادة المحاولة عند التفريغ التالي', 'إعادة المحاولة فورًا', 'لم أقرّر بعد'] },
    ],
    canvas: 'لوحة التخطيط', canvasHint: 'أضف المكوّنات ورتّبها بحسب مسار البيانات.', empty: 'لوحتك فارغة. أضف مكوّنًا لتبدأ.', palette: 'المكوّنات',
    blocks: { sensors: 'مدخلات الحسّاسات', validate: 'المدقّق', buffer: 'مخزن الذاكرة', cache: 'كاش الأحدث', writer: 'كاتب الدفعات', db: 'قاعدة البيانات', loss: 'سجل الفاقد' },
    notePlaceholder: 'ماذا يفعل؟', moveEarlier: 'تقديم', moveLater: 'تأخير', remove: 'إزالة', added: 'مضاف',
    params: 'المعلمات التجريبية', hintsTitle: 'تلميحات مفاهيمية', showHint: 'اعرض تلميحًا', noMore: 'هذه كل التلميحات حاليًا.',
    hintList: ['أي المكوّنات يجب أن تنفصل، وأيها يمكنه مشاركة الذاكرة؟', 'لكل مكوّن، اسأل: ماذا يحتاج من المكوّن الذي قبله؟', 'حدّد أين تكون البيانات متطايرة وأين تكون دائمة.'],
    sampleNote: 'معلمات تجريبية من التكليف',
  },
  sim: {
    controls: { play: 'تشغيل', pause: 'إيقاف مؤقت', step: 'خطوة', reset: 'إعادة ضبط' },
    memory: {
      select: 'اختر طبقة', faster: 'أسرع', larger: 'أكبر ودائم', speed: 'السرعة', size: 'الحجم المعتاد', power: 'عند انقطاع الكهرباء', managed: 'تُدار بواسطة',
      hw: 'كاش العتاد', app: 'كاش التطبيق', hwNote: 'مدمج في المعالج. يعمل تلقائيًا ولا تبرمجه أنت.', appNote: 'بنية بيانات في برنامجك، مخزّنة في الذاكرة RAM. أنت تقرّر ما تحتويه.', compare: 'قارن بين الكاشين', hide: 'إخفاء المقارنة',
      layers: [
        { name: 'المسجّلات', speed: 'الأسرع', size: 'بضع عشرات من القيم', power: 'تُفقد', managed: 'المعالج', desc: 'تخزين صغير جدًا داخل المعالج للقيم المستخدمة الآن.' },
        { name: 'كاش المعالج', speed: 'سريع جدًا', size: 'كيلوبايت إلى ميغابايت', power: 'تُفقد', managed: 'العتاد، تلقائيًا', desc: 'يُبقي الذاكرة المستخدمة حديثًا قرب المعالج ليتسارع تكرار الوصول.' },
        { name: 'الذاكرة RAM', speed: 'سريعة', size: 'غيغابايت', power: 'تُفقد', managed: 'نظام التشغيل وبرنامجك', desc: 'ذاكرة العمل الرئيسية. يعيش فيها طابورك ومتغيراتك وكاش التطبيق.' },
        { name: 'التخزين الدائم', speed: 'الأبطأ', size: 'مئات الغيغابايت أو أكثر', power: 'تبقى', managed: 'نظام الملفات أو قاعدة البيانات', desc: 'الأقراص وقواعد البيانات تحفظ البيانات عند انقطاع الكهرباء، لكن الوصول إليها أبطأ بكثير.' },
      ],
    },
    queue: {
      enqueue: 'أضف قراءة', dequeue: 'أزل الأقدم', flush: 'فرّغ إلى قاعدة البيانات', front: 'المقدمة: تخرج أولًا', back: 'المؤخرة: تدخل هنا', db: 'قاعدة البيانات', rejected: 'مرفوضة', saved: 'محفوظة', capacity: (n, c) => `${new Intl.NumberFormat('ar-EG').format(n)} / ${new Intl.NumberFormat('ar-EG').format(c)} خانات مستخدمة`, empty: 'فارغ',
      msg: { idle: 'أضف قراءات لملء المخزن.', added: 'أُضيفت القراءة في المؤخرة.', full: 'المخزن ممتلئ. رُفضت القراءة الجديدة وسُجّل الفاقد.', dequeued: 'غادرت القراءة الأقدم من المقدمة.', none: 'لا شيء لإزالته. المخزن فارغ.', flushed: 'تم حفظ الدفعة. أُزيلت القراءات المحفوظة من المخزن.', flushNone: 'لا شيء للتفريغ.' },
      sensorT: 'الحرارة', sensorH: 'الرطوبة',
    },
    lists: {
      add: 'أضف في النهاية', remove: 'أزل الأقدم', array: 'مصفوفة: ذاكرة متجاورة', list: 'قائمة مترابطة: عُقد متصلة', head: 'الرأس', tail: 'الذيل', addr: 'العنوان',
      arrayMove: (n) => `إزالة العنصر الأول أزاحت ${new Intl.NumberFormat('ar-EG').format(n)} من العناصر.`, listMove: 'إزالة العنصر الأول نقلت مؤشر الرأس فقط.', idle: 'أضف أو أزل عناصر وقارن ما الذي يتغيّر.',
      note: 'FIFO هو السلوك: الأقدم يخرج أولًا. ويمكن للمصفوفة أو القائمة المترابطة توفيره.', empty: 'فارغ',
    },
    cache: {
      reqT: 'اطلب الحرارة', reqH: 'اطلب الرطوبة', app: 'برنامجك', cache: 'كاش أحدث القراءات', db: 'قاعدة البيانات', hit: 'إصابة الكاش', miss: 'إخفاق الكاش', empty: 'فارغ',
      hitMsg: 'وُجدت القيمة في الكاش. لا حاجة إلى قاعدة البيانات.', missMsg: 'القيمة ليست في الكاش. جُلبت من قاعدة البيانات ثم خُزّنت في الكاش.', idle: 'اطلب قراءة لترى ما يحدث.',
      temperature: 'الحرارة', humidity: 'الرطوبة', note: 'هذا الكاش متغيّر في برنامجك داخل الذاكرة RAM. وليس كاش العتاد في المعالج.',
      steps: ['اسأل الكاش', 'افحص الكاش', 'اسأل قاعدة البيانات', 'خزّن في الكاش', 'أعد القيمة'],
    },
    flow: {
      nodes: { sensors: 'الحسّاسات', app: 'التطبيق', buffer: 'مخزن RAM', writer: 'كاتب الدفعات', db: 'قاعدة البيانات', cache: 'كاش الأحدث' }, ram: 'الذاكرة RAM (متطايرة)', persistent: 'دائم', cacheNote: 'مكوّن في التطبيق وليس طبقة عتاد',
      steps: [
        ['جاهز', 'اضغط تشغيل أو خطوة لتتبّع قراءة واحدة.'],
        ['١. الحسّاس يرسل قراءة', 'تصل قراءة حرارة إلى التطبيق.'],
        ['٢. التطبيق يعالجها', 'يتحقق البرنامج من القراءة ويضيف ختمًا زمنيًا.'],
        ['٣. تُخزَّن في RAM', 'تدخل القراءة المخزن، ويُحدَّث كاش الأحدث أيضًا.'],
        ['٤. تنتظر التفريغ', 'تبقى في المخزن حتى موعد التفريغ التالي.'],
        ['٥. كتابة الدفعة', 'يرسل الكاتب الدفعة إلى قاعدة البيانات.'],
        ['٦. تأكيد الحفظ', 'الآن فقط تُزال القراءة من المخزن.'],
      ],
    },
    perf: {
      utilization: 'أعلى استخدام للمخزن', rate: 'معدل الوصول', cap: 'سعة المخزن', interval: 'فترة التفريغ', perSec: 'قراءة/ثانية', readings: 'قراءات', secs: 'ثوانٍ', baseline: 'الحالة الأساسية', transfer: 'سيناريو النقل', failToggle: 'يفشل التفريغ الأول',
      arrivals: 'تصل', accepted: 'مقبولة', rejected: 'مرفوضة', interval1: 'الفترة ١', interval2: 'الفترة ٢', level: 'مستوى المخزن عبر الزمن', time: 'الزمن',
      model: 'نموذج مبسّط: تصل القراءات بانتظام، ويبدأ المخزن فارغًا، ولا يُفرَّغ إلا بتفريغ ناجح. عند الامتلاء تُرفض القراءات الجديدة.',
      fine: 'كل شيء يتسع. لا قراءات مفقودة.', loss: (n) => `${new Intl.NumberFormat('ar-EG').format(n)} من القراءات تُفقد في كل فترة. جرّب مخزنًا أكبر أو فترة تفريغ أقصر.`,
      failNote: 'التفريغ الفاشل يُبقي البيانات في المخزن، فتقلّ المساحة المتاحة في الفترة التالية.',
    },
  },
  concepts: {
    memory: { name: 'هرم الذاكرة', tagline: 'سريعة وهشّة، أو بطيئة وآمنة', explain: 'تخزّن الحواسيب البيانات في طبقات. الطبقات العليا أسرع وأصغر وتنسى كل شيء عند انقطاع الكهرباء. الطبقة السفلى أبطأ لكنها دائمة.', objective: 'اشرح لماذا لا يُعدّ مخزن RAM دائمًا.', opener: 'لنبدأ بمكان وجود بياناتك. أي قراءاتك يجب أن تبقى بعد إعادة التشغيل؟', check: { q: 'يحمل مخزنك ٨ قراءات في RAM ثم تنقطع الكهرباء. ماذا يحدث لها؟', options: ['تبقى بعد إعادة التشغيل', 'تُفقد', 'تُنسخ تلقائيًا إلى قاعدة البيانات'], correct: 1, why: 'الذاكرة RAM متطايرة. لا ينجو إلا ما كُتب في تخزين دائم.' }, hints: ['أي بياناتك يجب أن تنجو من إعادة التشغيل، وأين ستحفظها؟', 'الذاكرة RAM سريعة لكنها متطايرة. وقاعدة البيانات على القرص أبطأ لكنها دائمة.', 'قرّر ما يبقى في RAM للسرعة، وما يجب كتابته أيضًا في التخزين للأمان.', 'سبّورة مقابل دفتر: الكتابة على السبّورة سريعة، لكن الدفتر وحده ينجو من المسح.'], reply: 'جيد. فكّر الآن في اللحظة بين وصول القراءة وحفظها. ما المعرّض للخطر حينها؟', relates: 'R2، R3، R5' },
    fifo: { name: 'طوابير FIFO والتخزين المؤقت', tagline: 'الداخل أولًا يخرج أولًا', explain: 'يخدم طابور FIFO العناصر بترتيب وصولها. والطابور المحدود له سعة ثابتة، لذا عليه أن يقرّر ما يفعله بالوافدين الجدد عند امتلائه.', objective: 'توقّع ترتيب خروج القراءات من مخزن FIFO محدود.', opener: 'إذا انتظرت قراءتان في المخزن، فأيهما يجب كتابتها أولًا في قاعدة البيانات؟', check: { q: 'يحتوي المخزن القراءات ١ و٢ و٣ (وصلت ١ أولًا). أيها تخرج أولًا؟', options: ['القراءة ٣', 'القراءة ١', 'القراءة ٢'], correct: 1, why: 'الداخل أولًا يخرج أولًا: القراءة ١ وصلت أولًا فتخرج أولًا.' }, hints: ['إذا انتظرت قراءتان، فأيهما تُكتب أولًا ولماذا؟', 'يزيل طابور FIFO العنصر الأقدم أولًا ويضيف الجديد في المؤخرة.', 'حدّد معنى «ممتلئ» في مخزنك، ثم قرّر ما تفعله شيفرتك عندها.', 'طابور تذاكر في صيدلية: يلتحق الوافدون بالنهاية، ويُخدم من انتظر أطول مدة.'], reply: 'جميل. ماذا يجب أن يحدث لقراءة تصل بينما الخانات الثماني كلها مستخدمة؟', relates: 'R2، R5' },
    arrays: { name: 'المصفوفات والقوائم المترابطة', tagline: 'السلوك نفسه بأشكال مختلفة', explain: 'تخزّن المصفوفة العناصر متجاورة في الذاكرة. وتخزّن القائمة المترابطة عُقدًا في أي مكان تربطها مؤشرات. FIFO هو السلوك المطلوب، ويمكن لأي من البنيتين توفيره.', objective: 'قارن بين تنفيذ الطابور بمصفوفة وبقائمة مترابطة.', opener: 'تخيّل إزالة العنصر الأول من مصفوفة. ما الذي سيتحرّك؟', check: { q: 'أي العبارات صحيحة؟', options: ['يجب بناء طابور FIFO من قائمة مترابطة', 'يمكن بناء طابور FIFO من مصفوفة أو قائمة مترابطة', 'يُخزَّن طابور FIFO في قاعدة بيانات فقط'], correct: 1, why: 'FIFO يصف سلوكًا. يمكن للمصفوفات والقوائم المترابطة وبنى أخرى تنفيذه.' }, hints: ['ما الذي سيتحرّك إذا أزلت العنصر الأول من مصفوفة؟', 'المصفوفات متجاورة وسريعة الفهرسة. والقوائم المترابطة تضيف وتزيل عند الطرفين دون إزاحة.', 'لسعة صغيرة وثابتة، أيهما أبسط في إبقائه صحيحًا؟', 'صف خزائن مرقّمة مقابل لعبة كنز تشير فيها كل إشارة إلى التالية.'], reply: 'مثير. ماذا ستكسب وماذا ستخسر إن اخترت البنية الأخرى؟', relates: 'R2' },
    cache: { name: 'التخزين المؤقت في التطبيق', tagline: 'أبقِ الإجابة الأخيرة قريبة', explain: 'يحتفظ الكاش بالإجابات الأخيرة قريبة ليتجنب البرنامج رحلة بطيئة إلى قاعدة البيانات. الإصابة تجد القيمة في الكاش، والإخفاق يجلبها ثم يخزّنها.', objective: 'ميّز بين إصابة الكاش وإخفاقه.', opener: 'أي طلب سيصل نظامك أكثر من غيره، وما مدى سرعة الإجابة المطلوبة؟', check: { q: 'أحدث قراءة حرارة موجودة في الكاش. طلبها يُعدّ…', options: ['إصابة كاش', 'إخفاق كاش', 'كتابة في قاعدة البيانات'], correct: 0, why: 'وُجدت القيمة في الكاش، فهي إصابة.' }, hints: ['أي الطلبات أكثر تكرارًا، وما سرعتها المطلوبة؟', 'يجيب الكاش عن الطلبات المتكررة من الذاكرة بدل المصدر الأبطأ.', 'قرّر متى يُحدَّث الكاش حتى لا يقدّم قيمًا قديمة.', 'أمين مكتبة يضع الكتب الأكثر طلبًا على مكتبه بدل المشي إلى الرفوف كل مرة.'], reply: 'جيد. عند وصول قراءة جديدة، ماذا يجب أن يحدث للقيمة المخزّنة؟', relates: 'R4' },
    flow: { name: 'تدفق البيانات والتخزين الدائم', tagline: 'تتبّع قراءة واحدة', explain: 'تنتقل القراءة من الحسّاس عبر برنامجك إلى مخزن RAM، ثم على دفعات إلى قاعدة البيانات. وكاش أحدث القراءات مكوّن منفصل في برنامجك.', objective: 'تتبّع قراءة من الحسّاس إلى قاعدة البيانات.', opener: 'تتبّع قراءة واحدة من الحسّاس إلى التخزين. أين يمكن أن تُفقد؟', check: { q: 'متى يجب إزالة القراءة من المخزن؟', options: ['فور إضافتها', 'بعد أن تؤكد قاعدة البيانات نجاح الحفظ', 'عندما يمتلئ المخزن إلى النصف'], correct: 1, why: 'الإزالة قبل تأكيد الحفظ تُضيّع البيانات إذا فشلت الكتابة.' }, hints: ['تتبّع قراءة واحدة من الحسّاس إلى التخزين. أين يمكن أن تُفقد؟', 'كل تسليم قد يجعل البيانات تنتظر أو تفشل: المدخل، المخزن، الكاتب، قاعدة البيانات.', 'اكتب ترتيب الأحداث وعلّم اللحظة التي تصبح فيها القراءة آمنة.', 'طرد ينتقل من المرسل إلى المستودع فالشاحنة فالباب. ولا يُعدّ مسلَّمًا إلا بعد توقيع.'], reply: 'جيد. ما الذي يخبرك بالضبط أن الكتابة في قاعدة البيانات نجحت؟', relates: 'R1، R3، R4، R5' },
    perf: { name: 'الأداء ومعالجة الأعطال', tagline: 'عندما تسبق القراءات المخزن', explain: 'تصل القراءات بمعدّل، وللمخزن سعة، وتُفرغه قاعدة البيانات عند كل تفريغ فقط. إذا وصل أكثر مما يتسع بين تفريغين، رُفض بعضه.', objective: 'قدّر القراءات المقبولة والمرفوضة في كل تفريغ.', opener: 'بمعلماتك التجريبية، كم قراءة تصل بين تفريغين؟', check: { q: 'بمعدل قراءتين في الثانية وتفريغ كل ٣ ثوانٍ، كم قراءة تصل في كل فترة؟', options: ['٦', '٨', '١٢'], correct: 0, why: 'قراءتان في الثانية × ٣ ثوانٍ = ٦.' }, hints: ['كم قراءة تصل بين تفريغين بهذه المعلمات؟', 'قارن عدد الواصل في الفترة بسعة المخزن.', 'إذا زاد الواصل عن السعة فاختر: مخزن أكبر، أو تفريغ أبكر، أو قبول الفاقد وتسجيله.', 'حوض بمصرف صغير: يفيض ما لم يكن الحوض أكبر أو يُفتح المصرف أكثر.'], reply: 'جيد. ماذا ستسجّل عند رفض قراءة؟', relates: 'R5' },
  },
}

export const learnContent: Record<Lang, typeof en> = { en, ar }
