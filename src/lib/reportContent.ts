import type { Lang } from './content'
import type { CStatus, ColKey, StageStatus } from './reportModel'

const en = {
  headline: 'Look how far you’ve come.', eyebrow: 'Learning Readiness Report', session: 'Learning session', submission: 'Submission', source: 'Report source',
  sources: { session: 'Current prototype session', sample: 'Fictional sample report' }, sampleBadge: 'Fictional sample data',
  sampleBanner: 'This report is built from a fictional completed session. It is not your work and not a verified assessment.',
  sessionBanner: 'Built only from what was recorded in this prototype session. Missing evidence is shown as missing.',
  fromSampleWarn: 'Your defense evidence came from the sample loader, so it is fictional. The rest of this report uses what you actually did.',
  summaryLine: (a: number, b: number, c: number) => `${a} concepts independently demonstrated · ${b} needing practice · ${c} not assessed`,
  tabs: ['Overview', 'Concepts', 'Defense evidence', 'Next steps'], exportPdf: 'Export PDF', previewPrint: 'Preview print layout', closePreview: 'Close preview', printNow: 'Print or save as PDF',
  exportHelp: 'Opens your browser’s print dialog. Choose “Save as PDF” as the destination.', exportOpened: 'The print dialog was opened. Nothing is saved until you choose Save as PDF.', exportClosed: 'The print dialog was closed. No file has been created by this page.',
  counts: ['Independently demonstrated', 'Needs further practice', 'Not assessed'], countsNote: 'Counted from the recorded evidence below. No scores, grades or confidence values.',
  stageStatus: { completed: 'Completed', attempted: 'Attempted', skipped: 'Skipped', notstarted: 'Not started', insufficient: 'Insufficient evidence' } as Record<StageStatus, string>,
  stageNote: 'Finishing a stage does not prove understanding. Evidence is read from the concept profile.', revisit: 'Revisit', recorded: 'Recorded activity',
  stageFacts: [
    (s: StageStatus) => (s === 'completed' ? 'Analysis confirmed' : s === 'attempted' ? 'Assignment added, analysis not confirmed' : 'No assignment recorded'),
    (s: StageStatus, n?: number, t?: number) => (s === 'notstarted' ? 'No lessons opened' : `${n} of ${t} lessons opened`),
    (s: StageStatus) => (s === 'skipped' ? 'Planning skipped' : s === 'completed' ? 'Plan saved' : s === 'attempted' ? 'Plan started, not saved' : 'No plan recorded'),
    (s: StageStatus) => (s === 'completed' ? 'Review workspace opened' : s === 'attempted' ? 'Solution added, review not opened' : 'No solution review'),
    (s: StageStatus, n?: number, t?: number) => (s === 'notstarted' ? 'No defense recorded' : s === 'insufficient' ? 'Questions only skipped or unanswered' : `${n} of ${t} questions attempted`),
    (s: StageStatus) => (s === 'notstarted' ? 'No evidence to reflect on' : 'Report opened'),
  ],
  cStatus: { independent: 'Independently demonstrated', assisted: 'Demonstrated with assistance', needs: 'Needs further explanation', insufficient: 'Insufficient evidence', notassessed: 'Not assessed' } as Record<CStatus, string>,
  cDesc: {
    independent: 'A supported answer given without hints.', assisted: 'A supported answer, but hints were used.', needs: 'A partial or unsupported answer was recorded.',
    insufficient: 'Some activity exists, but nothing that shows independent understanding.', notassessed: 'No evidence recorded for this concept.',
  } as Record<CStatus, string>,
  cols: { quiz: 'Foundations quiz', coach: 'Assisted coaching', review: 'Solution review', defInd: 'Independent defense', defAss: 'Assisted defense', transfer: 'Knowledge transfer' } as Record<ColKey, string>,
  cell: { quizCorrect: 'Correct', quizWrong: 'Incorrect', coachUsed: 'Used', rv_met: 'Met', rv_partial: 'Partly met', rv_not: 'Not met', rv_insufficient: 'Unclear', rv_static: 'Not assessable', supported: 'Supported', partial: 'Partial', unsupported: 'Unsupported', recorded: 'Recorded', skipped: 'Skipped', assistedOk: 'Supported, hints', assistedNeeds: 'Needs, hints' } as Record<string, string>,
  matrixRules: ['A correct quiz answer is recognition practice. It does not show independent understanding.', 'Simulations, checklists and planning never count as competency.', 'A stronger revised submission does not show stronger independent understanding.', 'Only supported answers given without hints count as independently demonstrated, in this scripted prototype.'],
  concept: 'Concept', status: 'Status', inspect: 'Inspect evidence', noEvidence: 'No evidence recorded for this concept.',
  drawer: {
    title: 'Evidence', question: 'Question', response: 'Your response', requirement: 'Requirement', concept: 'Concept', version: 'Submission', code: 'Code excerpt', component: 'Architecture component', hints: (n: number) => `${n} hint${n === 1 ? '' : 's'} used`, noHints: 'No hints used',
    independent: 'Independent', assisted: 'Assisted', feedback: 'Scripted examiner feedback', limits: 'Assessment limits', openLesson: 'Open the lesson', openFinding: 'Open the review finding', openDefense: 'Revisit this question', close: 'Close', original: 'Original, preserved', later: 'Later explanation', replay: 'Replay the visualization', replayNote: 'Replays are for learning only. They do not change anything recorded.',
    kind: { lesson: 'Lesson check', quiz: 'Foundations quiz', coach: 'Assisted coaching', review: 'Solution review', defense: 'Defense', transfer: 'Knowledge transfer' } as Record<string, string>, recordKind: { prediction: 'Prediction', postsim: 'After simulation', independent: 'Answer', transfer: 'Transfer explanation', followup: 'Follow-up answer', skipped: 'Skipped' } as Record<string, string>,
    limit: { lesson: 'Recognition practice only.', quiz: 'Recognition practice only. It shows what you can recognize, not what you can explain.', coach: 'Assisted practice. Not independent evidence.', review: 'A static, simulated review of fictional files. Nothing was run.', defense: 'Scripted prototype response. Typed text is not assessed by AI.', transfer: 'Scripted prototype response, given after a simulation or hints where marked.' } as Record<string, string>,
    unassessed: 'Typed text saved, not assessed', correct: 'Correct', incorrect: 'Incorrect',
  },
  improve: {
    title: 'Solution improvement', intro: 'How the submitted work changed between Version 1 and Version 2.', rows: [
      ['Buffer', 'Unbounded queue', 'Bounded to 8 readings', 'F2'], ['Database writes', 'Saved one by one', 'Saved in batches', 'F3'], ['Removal', 'Remove before save', 'Commit before remove', 'F6'], ['Latest readings', 'Cache missing', 'Application cache added', 'F4'],
      ['Reasoning and recovery', 'Partial reasoning', 'Recovery and trade-offs still thin', 'F7'],
    ] as [string, string, string, string][], statement: 'An improved submission demonstrates changes to the work. Independent understanding is assessed separately.', unavailable: 'No solution review was recorded, so there is nothing to compare.', reqStatus: 'Requirement status', show: 'Show code', hide: 'Hide code', openReview: 'Open the review',
  },
  transfer: {
    title: 'Knowledge transfer', intro: 'Predict, Simulate, Explain on a hypothetical change. Original requirements are untouched.', hypo: 'Hypothetical change', assumptions: 'Original assumptions', predict: 'Your prediction', simulate: 'Observed outcome', explain: 'Your explanation', assist: 'Assistance used', gaps: 'Remaining gaps', replay: 'Replay simulation', notAssessed: 'Not assessed', notAssessedBody: 'This challenge was not attempted.',
    matched: 'Your prediction matched the simulation.', differed: 'Your prediction differed from the simulation.', predRecordedOnly: 'Recorded as written. Not assessed.', afterSim: 'Written after observing the simulation', noAssist: 'No hints used', noGaps: 'No open gap recorded in the scripted response.', independentPred: 'Independent prediction', assistedPred: 'Prediction after a hint',
    A: { title: 'Higher arrival rate', change: 'Arrival rate rises from 2 to 4 readings per second.', assume: ['Buffer capacity 8, flush every 3 seconds.', 'Buffer starts empty, first flush succeeds.', 'Policy: reject newest and record the loss.'], outcome: '12 readings arrive, 8 are accepted and 4 are rejected.', note: 'This applies to a bounded 8-reading buffer. Version 1’s actual implementation is unbounded, so it would accept all 12.' },
    B: { title: 'Database unavailable', change: 'The database is unavailable for 9 seconds while readings arrive at 2 per second.', assume: ['Flush attempts every 3 seconds.', 'Version 1 polls before saving and stops on failure.', 'Version 2 keeps the batch until commit.'], outcome: { 1: 'The queue keeps growing and one reading is lost at each failed flush.', 2: 'The buffer fills to 8, later readings are rejected and recorded, and nothing in the buffer is lost.' } as Record<number, string> },
  },
  defense: {
    title: 'Defense evidence', stats: ['Attempted', 'Independent', 'Assisted', 'Skipped', 'Follow-ups'], timeline: 'Chronological record', show: 'Show record', hide: 'Hide record', openEvidence: 'Open evidence', none: 'No defense session recorded.', notAnswered: 'Not answered yet.',
    scripted: 'Scripted demonstration', pathNote: 'Assessment label comes from the scripted path you selected, not from AI.', view: ['Timeline', 'Knowledge transfer'], noPath: 'Typed text recorded. Not assessed.',
  },
  steps: {
    title: 'Personalized next steps', intro: 'Ordered by what the recorded evidence leaves unresolved.', why: 'Why this', evidence: 'Evidence', open: 'Open', none: 'Nothing unresolved was recorded. Keep practicing with another defense.',
    activity: ['Revisit the memory hierarchy lesson', 'Explain FIFO queues in your own words', 'Compare arrays and linked lists again', 'Revisit the application-cache lesson', 'Review database failure handling', 'Explain the trade-offs of increasing buffer capacity'],
    reason: { needs: (t: string) => `Your answer on “${t}” was partial or unsupported.`, assisted: (t: string) => `You needed hints on “${t}”.`, insufficient: () => 'Only recognition practice or a skipped question is recorded for this concept.', notassessed: () => 'No evidence has been recorded for this concept yet.', transfer: (t: string) => `“${t}” still needs an independent attempt.`, review: () => 'These review findings were not fully met in your submitted version.' },
    transferTitle: 'Retry a transfer challenge independently', reviewTitle: 'Revisit unresolved solution findings',
    reflect: 'Your reflections', reflectNote: 'Private notes. These are your own words, not assessment evidence.', prompts: ['What I understand better now', 'What I still find difficult', 'What I want to practice next'], include: 'Include my notes in the PDF',
    actions: { learn: 'Continue learning', solution: 'Revisit solution', defense: 'Practice another defense', home: 'Return home' },
  },
  states: {
    emptyTitle: 'No report yet', emptyBody: 'Nothing has been recorded in this session, so there is nothing to report. Your report never invents results.', load: 'Load Sample Report', start: 'Start with Understand',
    missing: { quiz: 'No Foundations quiz was attempted.', review: 'No solution review is available.', transfer: 'No transfer challenge was attempted.', plan: 'Planning was skipped.', defense: 'No defense was recorded.' },
  },
  controls: { title: 'Prototype sample controls', note: 'For design review only. Not part of the student experience.', source: 'Report source', variant: 'Sample state', variants: { complete: 'Complete sample', full: 'Full defense', short: 'Short defense', partial: 'Partial evidence', skippedPlan: 'Skipped planning', noQuiz: 'No quiz', noReview: 'No solution review', noTransfer: 'No transfer', empty: 'Empty report' } as Record<string, string> },
  print: { title: 'Learning Readiness Report', limits: 'Evidence limits', limitsBody: 'Prototype data. Scripted responses, simulated review, no code was run, no AI service was used. This is not a grade, certificate, authorship check or plagiarism check.', generated: 'Prepared in the Try & Defend prototype', concepts: 'Concept understanding profile', defense: 'Defense evidence', solution: 'Solution review summary', transfer: 'Knowledge transfer', next: 'Next steps' },
}

const ar: typeof en = {
  headline: 'انظر كم تقدّمت.', eyebrow: 'تقرير الجاهزية التعليمية', session: 'جلسة التعلّم', submission: 'التسليم', source: 'مصدر التقرير',
  sources: { session: 'جلسة النموذج التجريبي الحالية', sample: 'تقرير تجريبي خيالي' }, sampleBadge: 'بيانات تجريبية خيالية',
  sampleBanner: 'بُني هذا التقرير من جلسة مكتملة خيالية. ليس من عملك وليس تقييمًا موثّقًا.',
  sessionBanner: 'مبني فقط على ما سُجّل في جلسة هذا النموذج التجريبي. وتظهر الأدلة الناقصة على أنها ناقصة.',
  fromSampleWarn: 'جاءت أدلة الدفاع لديك من محمّل العيّنة، فهي خيالية. أما بقية التقرير فيعتمد على ما فعلته أنت.',
  summaryLine: (a, b, c) => `${a} مفاهيم أُثبتت باستقلال · ${b} تحتاج إلى تدريب · ${c} لم تُقيَّم`,
  tabs: ['نظرة عامة', 'المفاهيم', 'أدلة الدفاع', 'الخطوات التالية'], exportPdf: 'تصدير PDF', previewPrint: 'معاينة تخطيط الطباعة', closePreview: 'إغلاق المعاينة', printNow: 'اطبع أو احفظ بصيغة PDF',
  exportHelp: 'يفتح نافذة الطباعة في متصفحك. اختر «حفظ بصيغة PDF» وجهةً.', exportOpened: 'فُتحت نافذة الطباعة. لا يُحفظ شيء حتى تختار «حفظ بصيغة PDF».', exportClosed: 'أُغلقت نافذة الطباعة. لم تُنشئ هذه الصفحة أي ملف.',
  counts: ['أُثبتت باستقلال', 'تحتاج إلى مزيد من التدريب', 'لم تُقيَّم'], countsNote: 'محسوبة من الأدلة المسجّلة أدناه. بلا درجات أو تقديرات أو قيم ثقة.',
  stageStatus: { completed: 'مكتملة', attempted: 'جرى الشروع فيها', skipped: 'متخطّاة', notstarted: 'لم تبدأ', insufficient: 'أدلة غير كافية' },
  stageNote: 'إنهاء مرحلة لا يثبت الفهم. تُقرأ الأدلة من ملف المفاهيم.', revisit: 'أعد الزيارة', recorded: 'النشاط المسجّل',
  stageFacts: [
    (s) => (s === 'completed' ? 'تم تأكيد التحليل' : s === 'attempted' ? 'أُضيف الواجب ولم يُؤكَّد التحليل' : 'لا واجب مسجّل'),
    (s, n, t) => (s === 'notstarted' ? 'لم يُفتح أي درس' : `فُتح ${new Intl.NumberFormat('ar-EG').format(n ?? 0)} من ${new Intl.NumberFormat('ar-EG').format(t ?? 0)} دروس`),
    (s) => (s === 'skipped' ? 'تُخطّي التخطيط' : s === 'completed' ? 'حُفظت الخطة' : s === 'attempted' ? 'بدأت الخطة ولم تُحفظ' : 'لا خطة مسجّلة'),
    (s) => (s === 'completed' ? 'فُتحت مساحة المراجعة' : s === 'attempted' ? 'أُضيف الحل ولم تُفتح المراجعة' : 'لا مراجعة للحل'),
    (s, n, t) => (s === 'notstarted' ? 'لا دفاع مسجّل' : s === 'insufficient' ? 'أسئلة متخطّاة أو بلا إجابة فقط' : `حوولت ${new Intl.NumberFormat('ar-EG').format(n ?? 0)} من ${new Intl.NumberFormat('ar-EG').format(t ?? 0)} أسئلة`),
    (s) => (s === 'notstarted' ? 'لا أدلة للتأمّل فيها' : 'فُتح التقرير'),
  ],
  cStatus: { independent: 'أُثبت باستقلال', assisted: 'أُثبت بمساعدة', needs: 'يحتاج إلى مزيد من الشرح', insufficient: 'أدلة غير كافية', notassessed: 'لم يُقيَّم' },
  cDesc: { independent: 'إجابة مدعومة دون تلميحات.', assisted: 'إجابة مدعومة لكن استُخدمت تلميحات.', needs: 'سُجّلت إجابة جزئية أو غير مدعومة.', insufficient: 'يوجد نشاط، لكن لا ما يُظهر فهمًا مستقلًا.', notassessed: 'لا أدلة مسجّلة لهذا المفهوم.' },
  cols: { quiz: 'اختبار الأساسيات', coach: 'تدريب بمساعدة', review: 'مراجعة الحل', defInd: 'دفاع مستقل', defAss: 'دفاع بمساعدة', transfer: 'نقل المعرفة' },
  cell: { quizCorrect: 'صحيحة', quizWrong: 'خاطئة', coachUsed: 'استُخدم', rv_met: 'مستوفى', rv_partial: 'جزئي', rv_not: 'غير مستوفى', rv_insufficient: 'غير واضح', rv_static: 'غير قابل للتقييم', supported: 'مدعومة', partial: 'جزئية', unsupported: 'غير مدعومة', recorded: 'مسجّلة', skipped: 'متخطّاة', assistedOk: 'مدعومة بتلميح', assistedNeeds: 'ناقصة بتلميح' },
  matrixRules: ['الإجابة الصحيحة في الاختبار تدريب على التعرّف ولا تُظهر فهمًا مستقلًا.', 'المحاكاة وقوائم المراجعة والتخطيط لا تُعدّ كفاءة أبدًا.', 'التسليم المعدّل الأقوى لا يعني فهمًا مستقلًا أقوى.', 'في هذا النموذج المكتوب مسبقًا، لا يُعدّ مُثبَتًا باستقلال إلا الإجابة المدعومة دون تلميحات.'],
  concept: 'المفهوم', status: 'الحالة', inspect: 'افحص الأدلة', noEvidence: 'لا أدلة مسجّلة لهذا المفهوم.',
  drawer: {
    title: 'الدليل', question: 'السؤال', response: 'إجابتك', requirement: 'المتطلب', concept: 'المفهوم', version: 'التسليم', code: 'مقتطف من الشيفرة', component: 'مكوّن المعمارية', hints: (n) => `استُخدم ${new Intl.NumberFormat('ar-EG').format(n)} تلميح`, noHints: 'لم تُستخدم تلميحات',
    independent: 'مستقلة', assisted: 'بمساعدة', feedback: 'ملاحظات الممتحِن المكتوبة مسبقًا', limits: 'حدود التقييم', openLesson: 'افتح الدرس', openFinding: 'افتح ملاحظة المراجعة', openDefense: 'أعد زيارة هذا السؤال', close: 'إغلاق', original: 'الأصل، محفوظ', later: 'شرح لاحق', replay: 'أعد تشغيل الرسم التفاعلي', replayNote: 'الإعادة للتعلّم فقط. ولا تغيّر أي شيء مسجّل.',
    kind: { lesson: 'اختبار الدرس', quiz: 'اختبار الأساسيات', coach: 'تدريب بمساعدة', review: 'مراجعة الحل', defense: 'الدفاع', transfer: 'نقل المعرفة' }, recordKind: { prediction: 'توقّع', postsim: 'بعد المحاكاة', independent: 'إجابة', transfer: 'شرح النقل', followup: 'إجابة المتابعة', skipped: 'متخطّاة' },
    limit: { lesson: 'تدريب على التعرّف فقط.', quiz: 'تدريب على التعرّف فقط. يُظهر ما تستطيع تمييزه لا ما تستطيع شرحه.', coach: 'تدريب بمساعدة. ليس دليلًا مستقلًا.', review: 'مراجعة ثابتة ومحاكاة لملفات خيالية. لم يُشغَّل شيء.', defense: 'ردّ مكتوب مسبقًا. لا يُقيَّم النص المكتوب بالذكاء الاصطناعي.', transfer: 'ردّ مكتوب مسبقًا، قُدّم بعد محاكاة أو تلميحات حيث يُشار.' },
    unassessed: 'نص مكتوب محفوظ وغير مُقيَّم', correct: 'صحيحة', incorrect: 'خاطئة',
  },
  improve: {
    title: 'تحسّن الحل', intro: 'كيف تغيّر العمل المُسلَّم بين النسختين ١ و٢.', rows: [
      ['المخزن', 'طابور بلا حد', 'محدود بـ ٨ قراءات', 'F2'], ['كتابات قاعدة البيانات', 'حفظ واحدًا واحدًا', 'حفظ على دفعات', 'F3'], ['الإزالة', 'أزِل ثم احفظ', 'ثبّت ثم أزِل', 'F6'], ['أحدث القراءات', 'الكاش مفقود', 'أُضيف كاش التطبيق', 'F4'],
      ['التبرير والتعافي', 'تبرير جزئي', 'التعافي والمقايضات ما زالا ضعيفين', 'F7'],
    ], statement: 'التسليم المحسَّن يُثبت تغيّر العمل. أما الفهم المستقل فيُقيَّم على حدة.', unavailable: 'لم تُسجَّل مراجعة للحل، فلا شيء للمقارنة.', reqStatus: 'حالة المتطلبات', show: 'اعرض الشيفرة', hide: 'أخفِ الشيفرة', openReview: 'افتح المراجعة',
  },
  transfer: {
    title: 'نقل المعرفة', intro: 'توقّع، حاكِ، اشرح على تغيير افتراضي. والمتطلبات الأصلية لم تُمَسّ.', hypo: 'التغيير الافتراضي', assumptions: 'الافتراضات الأصلية', predict: 'توقّعك', simulate: 'النتيجة المرصودة', explain: 'شرحك', assist: 'المساعدة المستخدمة', gaps: 'الفجوات المتبقية', replay: 'أعد تشغيل المحاكاة', notAssessed: 'لم يُقيَّم', notAssessedBody: 'لم يُحاوَل هذا التحدّي.',
    matched: 'طابق توقّعك المحاكاة.', differed: 'اختلف توقّعك عن المحاكاة.', predRecordedOnly: 'سُجّل كما كُتب. غير مُقيَّم.', afterSim: 'كُتب بعد رصد المحاكاة', noAssist: 'لم تُستخدم تلميحات', noGaps: 'لا فجوة مفتوحة في الرد المكتوب مسبقًا.', independentPred: 'توقّع مستقل', assistedPred: 'توقّع بعد تلميح',
    A: { title: 'معدل وصول أعلى', change: 'يرتفع معدل الوصول من قراءتين إلى ٤ قراءات في الثانية.', assume: ['سعة المخزن ٨ والتفريغ كل ٣ ثوانٍ.', 'يبدأ المخزن فارغًا وينجح التفريغ الأول.', 'السياسة: ارفض الأحدث وسجّل الفاقد.'], outcome: 'تصل ١٢ قراءة، وتُقبل ٨، وتُرفض ٤.', note: 'ينطبق هذا على مخزن محدود بثماني قراءات. أما تنفيذ النسخة ١ الفعلي فبلا حد، فكان سيقبل القراءات الـ ١٢ كلها.' },
    B: { title: 'قاعدة البيانات غير متاحة', change: 'قاعدة البيانات غير متاحة لمدة ٩ ثوانٍ بينما تصل القراءات بمعدل قراءتين في الثانية.', assume: ['محاولات التفريغ كل ٣ ثوانٍ.', 'تُزيل النسخة ١ القراءة قبل الحفظ وتتوقف عند الفشل.', 'تُبقي النسخة ٢ الدفعة حتى التثبيت.'], outcome: { 1: 'يواصل الطابور النمو وتضيع قراءة عند كل تفريغ فاشل.', 2: 'يمتلئ المخزن إلى ٨، وتُرفض القراءات اللاحقة وتُسجَّل، ولا يضيع شيء مما في المخزن.' } },
  },
  defense: {
    title: 'أدلة الدفاع', stats: ['المحاولة', 'مستقلة', 'بمساعدة', 'متخطّاة', 'متابعات'], timeline: 'السجل الزمني', show: 'اعرض السجل', hide: 'أخفِ السجل', openEvidence: 'افتح الدليل', none: 'لا جلسة دفاع مسجّلة.', notAnswered: 'لم يُجَب بعد.',
    scripted: 'عرض مكتوب مسبقًا', pathNote: 'تأتي صيغة التقييم من المسار المكتوب الذي اخترتَه، لا من الذكاء الاصطناعي.', view: ['السجل الزمني', 'نقل المعرفة'], noPath: 'سُجّل النص المكتوب. غير مُقيَّم.',
  },
  steps: {
    title: 'خطوات تالية مخصّصة', intro: 'مرتّبة بحسب ما تتركه الأدلة المسجّلة دون حسم.', why: 'لماذا هذا', evidence: 'الدليل', open: 'افتح', none: 'لم يُسجَّل شيء غير محسوم. واصل التدرّب بدفاع آخر.',
    activity: ['أعد النظر في درس هرم الذاكرة', 'اشرح طوابير FIFO بكلماتك', 'قارن المصفوفات والقوائم المترابطة مجددًا', 'أعد النظر في درس كاش التطبيق', 'راجع معالجة إخفاق قاعدة البيانات', 'اشرح مقايضات زيادة سعة المخزن'],
    reason: { needs: (t) => `كانت إجابتك عن «${t}» جزئية أو غير مدعومة.`, assisted: (t) => `احتجتَ إلى تلميحات في «${t}».`, insufficient: () => 'لا يوجد لهذا المفهوم إلا تدريب على التعرّف أو سؤال متخطّى.', notassessed: () => 'لم تُسجَّل أدلة لهذا المفهوم بعد.', transfer: (t) => `«${t}» ما زال يحتاج إلى محاولة مستقلة.`, review: () => 'لم تُستوفَ هذه الملاحظات كاملةً في النسخة التي سلّمتها.' },
    transferTitle: 'أعد محاولة تحدّي النقل باستقلال', reviewTitle: 'أعد النظر في ملاحظات الحل غير المحسومة',
    reflect: 'تأمّلاتك', reflectNote: 'ملاحظات خاصة بك بكلماتك، وليست دليل تقييم.', prompts: ['ما أفهمه أفضل الآن', 'ما ما زلت أجده صعبًا', 'ما أريد أن أتدرّب عليه تاليًا'], include: 'ضمّن ملاحظاتي في ملف PDF',
    actions: { learn: 'تابع التعلّم', solution: 'أعد زيارة الحل', defense: 'تدرّب على دفاع آخر', home: 'العودة إلى الرئيسية' },
  },
  states: {
    emptyTitle: 'لا تقرير بعد', emptyBody: 'لم يُسجَّل شيء في هذه الجلسة، فلا شيء للإبلاغ عنه. ولا يخترع تقريرك نتائج أبدًا.', load: 'حمّل تقريرًا تجريبيًا', start: 'ابدأ بمرحلة «افهم»',
    missing: { quiz: 'لم يُحاوَل اختبار الأساسيات.', review: 'لا مراجعة للحل متاحة.', transfer: 'لم يُحاوَل أي تحدّي نقل.', plan: 'تُخطّي التخطيط.', defense: 'لم يُسجَّل دفاع.' },
  },
  controls: { title: 'عناصر تحكم تجريبية', note: 'لمراجعة التصميم فقط. ليست جزءًا من تجربة الطالب.', source: 'مصدر التقرير', variant: 'حالة العيّنة', variants: { complete: 'عيّنة مكتملة', full: 'دفاع كامل', short: 'دفاع قصير', partial: 'أدلة جزئية', skippedPlan: 'تخطّي التخطيط', noQuiz: 'بلا اختبار', noReview: 'بلا مراجعة للحل', noTransfer: 'بلا نقل', empty: 'تقرير فارغ' } },
  print: { title: 'تقرير الجاهزية التعليمية', limits: 'حدود الأدلة', limitsBody: 'بيانات نموذج تجريبي. ردود مكتوبة مسبقًا ومراجعة محاكاة، ولم يُشغَّل أي كود ولم تُستخدم خدمة ذكاء اصطناعي. وليس هذا درجة أو شهادة أو فحصًا للتأليف أو للانتحال.', generated: 'أُعدّ في نموذج «جرّب ودافع» التجريبي', concepts: 'ملف فهم المفاهيم', defense: 'أدلة الدفاع', solution: 'ملخص مراجعة الحل', transfer: 'نقل المعرفة', next: 'الخطوات التالية' },
}

export const reportContent: Record<Lang, typeof en> = { en, ar }
