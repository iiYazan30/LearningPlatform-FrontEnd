import type { Lang } from './content'

const en = {
  tabs: ['Overview', 'Requirements', 'Concepts', 'Clarifications'],
  submit: 'You will submit', explore: 'Explore the analysis', checklistHint: 'Tick each item once you understand it.', conceptHint: 'Select a concept to see what it means.',
  back: 'Back', next: 'Next', confirmShort: 'Confirm', sources: 'Sources', sourcesTitle: 'Source evidence', sourceFrom: 'From the original assignment', otherSources: 'Other sources', close: 'Close',
  noCorrections: 'No corrections yet.', openPoints: (n: number) => `${n} open points`, items: (n: number) => `${n} items`,
  banner: 'Sample data. This analysis is simulated for the “Smart Lab Sensor Data Pipeline” example. No AI was used and nothing was uploaded.',
  bannerOwn: 'Sample data. Your file was not analyzed. These are simulated results for the “Smart Lab Sensor Data Pipeline” example.',
  sampleBadge: 'Sample data', change: 'Change assignment', expandAll: 'Expand all', collapseAll: 'Collapse all',
  overviewLabel: 'At a glance', source: 'Source', showExcerpt: 'Show original excerpt', hideExcerpt: 'Hide excerpt', optional: 'Optional',
  sec: {
    requirements: 'Requirements', deliverables: 'Expected deliverables', constraints: 'Constraints', objectives: 'Learning objectives',
    concepts: 'Concepts and prerequisites', ambiguities: 'Ambiguities to clarify', questions: 'Guiding questions', study: 'Study suggestions', evidence: 'Source evidence',
  },
  secHint: {
    requirements: 'What your work must do', deliverables: 'What you will hand in', constraints: 'Rules you must follow', objectives: 'What you should be able to do afterwards',
    concepts: 'Ideas to know before you start', ambiguities: 'Points the brief leaves open', questions: 'Think about these as you plan', study: 'Short, optional refreshers', evidence: 'Where each point comes from',
  },
  keyConcepts: 'Key concepts', prerequisites: 'Prerequisites', unclear: 'What is unclear', ask: 'Ask your instructor', assume: 'Or assume', minutes: (n: number) => `${n} min`,
  confirm: {
    title: 'Confirm this analysis', body: 'Does this match how you read the assignment? Add anything we missed or got wrong.',
    placeholder: 'e.g. The deadline is moved to Week 10.', add: 'Add correction', corrections: 'Your corrections', remove: 'Remove correction',
    confirm: 'Confirm analysis', confirmed: 'Analysis confirmed', confirmedBody: 'Your corrections are saved for this prototype session.',
    next: 'Continue to Learn', note: 'Prototype: you can continue to Learn at any time.',
  },
}
const ar: typeof en = {
  tabs: ['نظرة عامة', 'المتطلبات', 'المفاهيم', 'التوضيحات'],
  submit: 'ما ستسلّمه', explore: 'استكشف التحليل', checklistHint: 'ضع علامة على كل بند بعد أن تفهمه.', conceptHint: 'اختر مفهومًا لترى معناه.',
  back: 'رجوع', next: 'التالي', confirmShort: 'تأكيد', sources: 'المصادر', sourcesTitle: 'الشواهد من النص', sourceFrom: 'من نص الواجب الأصلي', otherSources: 'مصادر أخرى', close: 'إغلاق',
  noCorrections: 'لا توجد تصحيحات بعد.', openPoints: (n) => `${new Intl.NumberFormat('ar-EG').format(n)} نقاط مفتوحة`, items: (n) => `${new Intl.NumberFormat('ar-EG').format(n)} عناصر`,
  banner: 'بيانات تجريبية. هذا التحليل محاكى لمثال «خط معالجة بيانات حساسات المختبر الذكي». لم يُستخدم ذكاء اصطناعي ولم يُرفع أي شيء.',
  bannerOwn: 'بيانات تجريبية. لم يُحلَّل ملفك. هذه نتائج محاكاة لمثال «خط معالجة بيانات حساسات المختبر الذكي».',
  sampleBadge: 'بيانات تجريبية', change: 'تغيير الواجب', expandAll: 'توسيع الكل', collapseAll: 'طيّ الكل',
  overviewLabel: 'نظرة سريعة', source: 'المصدر', showExcerpt: 'عرض المقتطف الأصلي', hideExcerpt: 'إخفاء المقتطف', optional: 'اختياري',
  sec: {
    requirements: 'المتطلبات', deliverables: 'المخرجات المطلوبة', constraints: 'القيود', objectives: 'أهداف التعلّم',
    concepts: 'المفاهيم والمتطلبات السابقة', ambiguities: 'نقاط تحتاج إلى توضيح', questions: 'أسئلة إرشادية', study: 'اقتراحات للدراسة', evidence: 'الشواهد من النص',
  },
  secHint: {
    requirements: 'ما يجب أن يحققه عملك', deliverables: 'ما ستسلّمه', constraints: 'القواعد التي يجب الالتزام بها', objectives: 'ما ستكون قادرًا على فعله بعد ذلك',
    concepts: 'أفكار تلزم قبل البدء', ambiguities: 'نقاط تركها التكليف مفتوحة', questions: 'فكّر فيها وأنت تخطّط', study: 'مراجعات قصيرة اختيارية', evidence: 'من أين جاءت كل نقطة',
  },
  keyConcepts: 'المفاهيم الأساسية', prerequisites: 'المتطلبات السابقة', unclear: 'ما غير الواضح', ask: 'اسأل أستاذك', assume: 'أو افترض', minutes: (n) => `${new Intl.NumberFormat('ar-EG').format(n)} دقيقة`,
  confirm: {
    title: 'أكّد هذا التحليل', body: 'هل يطابق قراءتك للواجب؟ أضف أي شيء فاتنا أو أخطأنا فيه.',
    placeholder: 'مثال: تم تأجيل موعد التسليم إلى الأسبوع ١٠.', add: 'أضف تصحيحًا', corrections: 'تصحيحاتك', remove: 'إزالة التصحيح',
    confirm: 'تأكيد التحليل', confirmed: 'تم تأكيد التحليل', confirmedBody: 'حُفظت تصحيحاتك خلال هذه الجلسة التجريبية.',
    next: 'تابع إلى «تعلّم»', note: 'نموذج تجريبي: يمكنك المتابعة إلى «تعلّم» في أي وقت.',
  },
}
export const analysisContent: Record<Lang, typeof en> = { en, ar }
