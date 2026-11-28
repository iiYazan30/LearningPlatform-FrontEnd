import type { Lang } from './content'

const en = {
  shell: {
    brand: 'Try & Defend', home: 'Return home', collapse: 'Collapse sidebar', expand: 'Expand sidebar',
    openNav: 'Open navigation', closeNav: 'Close navigation', stagesLabel: 'Learning stages',
    session: 'Session', restart: 'Restart session', restartConfirm: 'Restart this session? Your added files will be cleared.',
    end: 'End session', preview: 'Preview stage states', previewHint: 'Prototype only',
    prototype: 'Design prototype', crumbHome: 'Home', crumbSession: 'Learning session', switch: 'العربية',
    stages: ['Understand', 'Learn', 'Plan', 'Review', 'Defend & Transfer', 'Reflect'],
    status: { current: 'Current', completed: 'Completed', available: 'Available', skipped: 'Skipped', locked: 'Locked', optional: 'Optional' },
    lockedHint: 'Locked in a full session. Open here for prototype preview.',
    sub: ['Upload assignment', 'Review analysis'], learnSub: ['Concepts', 'Foundations quiz', 'Learning Coach'], reviewSub: ['Upload solution', 'Review workspace'], defendSub: ['Preparation', 'Defense room', 'Summary'], protoNote: 'Prototype: every screen is open for exploration.',
    stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
    placeholderTitle: 'Coming in a later iteration',
    placeholderBody: 'This stage is not part of the prototype yet. Continue with Understand.',
    backToUnderstand: 'Go to Understand',
  },
  understand: {
    title: 'Upload your assignment',
    intro: 'Add the assignment you want to understand. We will break it into clear questions and requirements. The answers stay yours.',
    assignment: { label: 'Assignment', required: 'Required', dropTitle: 'Drag your assignment here', or: 'or', browse: 'browse files', hint: 'PDF, DOCX or TXT, up to 10 MB', sampleLead: 'No file handy?', sample: 'Use a sample assignment', replace: 'Replace', remove: 'Remove', dropHere: 'Drop to add your file', sampleName: 'Smart Lab Sensor Data Pipeline (sample data).pdf' },
    refs: { label: 'Course references', optional: 'Optional', help: 'Lecture notes, readings or a rubric help keep the analysis close to your course.', title: 'Add reference files', hint: 'Up to 5 files · PDF, DOCX or TXT', dropHere: 'Drop to add references' },
    file: { sample: 'Sample', replace: 'Replace', remove: 'Remove' },
    settings: {
      title: 'Before you analyze', language: 'Analysis language', langHelp: 'Used for questions and explanations.',
      langs: { auto: 'Match my assignment', en: 'English', ar: 'العربية' },
      consent: 'I agree to share my uploaded files with an AI service so it can analyze them.',
      more: 'What is shared?', detail: 'Your assignment, any course references and your language choice are sent for analysis. Do not upload files you are not allowed to share. In this prototype, nothing is actually sent.',
      analyze: 'Analyze Assignment', retry: 'Try again', analyzing: 'Analyzing…',
      needFile: 'No file? The sample assignment will be used.', needConsent: '', ready: 'Ready. Results will be sample data.',
      proto: 'Prototype: consent is shown for design only and does not block anything.',
    },
    sampleBanner: 'Sample data. You are using an example assignment, not your own work.',
    loading: { title: 'Analyzing your assignment…', body: 'Simulated for this prototype. Nothing is sent.', cancel: 'Cancel', steps: ['Reading the assignment', 'Finding requirements and constraints', 'Preparing your overview'] },
    error: { title: 'We could not analyze your assignment', body: 'Analysis is not connected in this design prototype, so nothing was analyzed. Your files are still here. You can try again or change them.', dismiss: 'Dismiss' },
    problems: {
      type: (n: string) => `“${n}” is not a supported file type. Use PDF, DOCX or TXT.`,
      size: (n: string) => `“${n}” is larger than 10 MB. Try a smaller file.`,
      limit: 'You can add up to 5 reference files.',
      dismiss: 'Dismiss',
    },
  },
}

const ar: typeof en = {
  shell: {
    brand: 'جرّب ودافع', home: 'العودة إلى الرئيسية', collapse: 'طيّ الشريط الجانبي', expand: 'توسيع الشريط الجانبي',
    openNav: 'فتح القائمة', closeNav: 'إغلاق القائمة', stagesLabel: 'مراحل التعلّم',
    session: 'الجلسة', restart: 'إعادة بدء الجلسة', restartConfirm: 'هل تريد إعادة بدء الجلسة؟ سيتم مسح الملفات التي أضفتها.',
    end: 'إنهاء الجلسة', preview: 'معاينة حالات المراحل', previewHint: 'للنموذج التجريبي فقط',
    prototype: 'نموذج تصميمي', crumbHome: 'الرئيسية', crumbSession: 'جلسة تعلّم', switch: 'English',
    stages: ['افهم', 'تعلّم', 'خطّط', 'راجع', 'دافع وطبّق', 'تأمّل'],
    status: { current: 'الحالية', completed: 'مكتملة', available: 'متاحة', skipped: 'متخطّاة', locked: 'مقفلة', optional: 'اختياري' },
    lockedHint: 'تكون مقفلة في الجلسة الكاملة. مفتوحة هنا للمعاينة التجريبية.',
    sub: ['رفع الواجب', 'مراجعة التحليل'], learnSub: ['المفاهيم', 'اختبار الأساسيات', 'المدرّب التعليمي'], reviewSub: ['رفع الحل', 'مساحة المراجعة'], defendSub: ['التحضير', 'غرفة الدفاع', 'الملخص'], protoNote: 'نموذج تجريبي: جميع الشاشات مفتوحة للاستكشاف.',
    stepOf: (n, total) => `الخطوة ${new Intl.NumberFormat('ar-EG').format(n)} من ${new Intl.NumberFormat('ar-EG').format(total)}`,
    placeholderTitle: 'ستتوفر في إصدار لاحق',
    placeholderBody: 'هذه المرحلة ليست ضمن النموذج التجريبي بعد. تابع مع مرحلة «افهم».',
    backToUnderstand: 'الانتقال إلى «افهم»',
  },
  understand: {
    title: 'ارفع واجبك',
    intro: 'أضف الواجب الذي تريد فهمه، وسنقسّمه إلى أسئلة ومتطلبات واضحة. وتبقى الإجابات من عملك أنت.',
    assignment: { label: 'الواجب', required: 'مطلوب', dropTitle: 'اسحب واجبك وأفلته هنا', or: 'أو', browse: 'تصفّح الملفات', hint: 'PDF أو DOCX أو TXT، حتى ١٠ م.ب', sampleLead: 'لا يوجد ملف جاهز؟', sample: 'استخدم واجبًا تجريبيًا', replace: 'استبدال', remove: 'إزالة', dropHere: 'أفلت الملف لإضافته', sampleName: 'خط معالجة بيانات حساسات المختبر الذكي (بيانات تجريبية).pdf' },
    refs: { label: 'مراجع المقرر', optional: 'اختياري', help: 'تساعد ملاحظات المحاضرات أو القراءات أو معايير التقييم على إبقاء التحليل قريبًا من مقررك.', title: 'أضف ملفات المراجع', hint: 'حتى ٥ ملفات · PDF أو DOCX أو TXT', dropHere: 'أفلت الملفات لإضافتها' },
    file: { sample: 'تجريبي', replace: 'استبدال', remove: 'إزالة' },
    settings: {
      title: 'قبل التحليل', language: 'لغة التحليل', langHelp: 'تُستخدم في الأسئلة والشروحات.',
      langs: { auto: 'مثل لغة واجبي', en: 'English', ar: 'العربية' },
      consent: 'أوافق على مشاركة ملفاتي مع خدمة ذكاء اصطناعي لتحليلها.',
      more: 'ما الذي تتم مشاركته؟', detail: 'يُرسل واجبك وأي مراجع للمقرر واللغة التي اخترتها لغرض التحليل. لا ترفع ملفات لا يحق لك مشاركتها. في هذا النموذج التجريبي لا يُرسل أي شيء فعليًا.',
      analyze: 'حلّل الواجب', retry: 'حاول مرة أخرى', analyzing: 'جارٍ التحليل…',
      needFile: 'لا يوجد ملف؟ سيُستخدم الواجب التجريبي.', needConsent: '', ready: 'جاهز. ستكون النتائج بيانات تجريبية.',
      proto: 'نموذج تجريبي: الموافقة معروضة للتصميم فقط ولا تمنع أي إجراء.',
    },
    sampleBanner: 'بيانات تجريبية. أنت تستخدم واجبًا نموذجيًا وليس من عملك.',
    loading: { title: 'جارٍ تحليل واجبك…', body: 'محاكاة لهذا النموذج التجريبي. لا يُرسل أي شيء.', cancel: 'إلغاء', steps: ['قراءة الواجب', 'استخراج المتطلبات والقيود', 'تجهيز النظرة العامة'] },
    error: { title: 'تعذّر تحليل واجبك', body: 'خدمة التحليل غير متصلة في هذا النموذج التصميمي، لذا لم يُحلَّل أي شيء. ملفاتك ما زالت هنا، ويمكنك المحاولة مجددًا أو تغييرها.', dismiss: 'إغلاق' },
    problems: {
      type: (n) => `«${n}» نوع ملف غير مدعوم. استخدم PDF أو DOCX أو TXT.`,
      size: (n) => `«${n}» أكبر من ١٠ م.ب. جرّب ملفًا أصغر.`,
      limit: 'يمكنك إضافة حتى ٥ ملفات مرجعية.',
      dismiss: 'إغلاق',
    },
  },
}

export const appContent: Record<Lang, typeof en> = { en, ar }
