import type { Lang } from './content'

export const navContent = {
  en: {
    more: 'Other ways to explore', practice: 'Direct Practice', demo: 'Offline Demo',
    practiceSub: ['Choose project', 'Set up session', 'Practice room', 'Summary'],
    demoSub: ['Introduction', 'Guided demo', 'Free exploration'],
    done: 'Completed', optional: 'Optional', expandGroup: 'Show pages', collapseGroup: 'Hide pages',
    crumbPractice: 'Direct Practice', crumbDemo: 'Offline Demo', badgeDemo: 'Offline Demo — Simulated Responses', badgePractice: 'Practice · scripted sample',
    restartPractice: 'Restart practice', restartPracticeConfirm: 'Clear this Direct Practice session? Your guided learning session is not affected.',
    restartDemo: 'Restart demo', restartDemoConfirm: 'Restart the Offline Demo? Only the demo is reset. Your learning session is not affected.',
    exitDemo: 'Exit demo', endPractice: 'Leave practice',
  },
  ar: {
    more: 'طرق أخرى للاستكشاف', practice: 'التدريب المباشر', demo: 'العرض التجريبي',
    practiceSub: ['اختر المشروع', 'إعداد الجلسة', 'غرفة التدريب', 'الملخص'],
    demoSub: ['مقدّمة', 'العرض الموجَّه', 'استكشاف حر'],
    done: 'مكتملة', optional: 'اختياري', expandGroup: 'إظهار الصفحات', collapseGroup: 'إخفاء الصفحات',
    crumbPractice: 'التدريب المباشر', crumbDemo: 'العرض التجريبي', badgeDemo: 'عرض تجريبي — استجابات محاكاة', badgePractice: 'تدريب · عيّنة مكتوبة مسبقًا',
    restartPractice: 'إعادة التدريب', restartPracticeConfirm: 'مسح جلسة التدريب المباشر هذه؟ لن تتأثر جلسة التعلّم الموجَّه.',
    restartDemo: 'إعادة العرض', restartDemoConfirm: 'إعادة العرض التجريبي؟ يُعاد ضبط العرض فقط ولا تتأثر جلسة التعلّم.',
    exitDemo: 'الخروج من العرض', endPractice: 'مغادرة التدريب',
  },
} satisfies Record<Lang, unknown>
