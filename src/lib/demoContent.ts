import type { Lang } from './content'

const en = {
  intro: {
    eyebrow: 'Offline Demo', title: 'See Try & Defend end to end',
    statement: 'This is an interactive demonstration using fictional student work and simulated AI responses. No live AI service is required.',
    sample: 'Smart Lab Sensor Data Pipeline · Java · requirements R1–R6',
    facts: ['Fictional student work and scripted responses only.', 'Runs locally in your browser. No AI request, upload or backend.', 'Isolated: it never touches your learning or practice sessions.'],
    artAlt: 'The holographic AI examiner seated behind a desk',
    guided: { title: 'Guided Demo', badge: 'About 3 minutes · 7 scenes', body: 'A presenter-controlled walkthrough of the strongest features. You decide when to move on.', cta: 'Start Guided Demo', scenes: 'Scenes' },
    free: { title: 'Free Exploration', badge: 'Any order', body: 'Open any demo stage without finishing the ones before it. Everything uses the same fictional project.', cta: 'Explore freely' },
    restartNote: 'Restart at any time. Every restart begins from the same fictional starting point.',
    back: 'Back to where you were', backHome: 'Back to home',
  },
  scenes: [
    { name: 'Understand', note: 'The fictional Smart Lab assignment: requirements R1–R6 and the conceptual flow sketch.' },
    { name: 'Visual learning', note: 'Three readings are queued in a buffer of eight. Add a reading, remove the oldest and flush.' },
    { name: 'Guided coaching', note: 'A scripted student misconception is shown. Reveal the hints one at a time to see the ladder.' },
    { name: 'Solution review', note: 'Version 1 removes the batch before saving, so a failure loses data. Run it, then switch to Version 2.' },
    { name: 'Adaptive defense', note: 'Fill a sample answer to see a clearly labelled scripted student reply and examiner feedback.' },
    { name: 'Knowledge transfer', note: 'Hypothetical bounded buffer: 4 readings/s, capacity 8, flush every 3 s. Predict 12 arrive, 8 accepted, 4 rejected.' },
    { name: 'Reflect', note: 'The complete fictional report separates independent, assisted and unassessed evidence.' },
  ],
  bar: { prevShort: 'Previous', nextShort: 'Next', scene: 'Scene', of: 'of', prev: 'Previous scene', next: 'Next scene', jump: 'Jump to scene', restart: 'Restart demo', exit: 'Exit demo', hide: 'Hide controls', show: 'Show demo controls', label: 'Offline Demo — Simulated Responses', free: 'Free exploration', guided: 'Back to Guided Demo', finish: 'Finish', controls: 'Demo presentation controls', progress: 'Scene progress' },
}
const ar: typeof en = {
  intro: {
    eyebrow: 'العرض التجريبي', title: 'شاهد «جرّب ودافع» من البداية إلى النهاية',
    statement: 'هذا عرض تفاعلي يستخدم عملًا طلابيًا خياليًا واستجابات ذكاء اصطناعي محاكاة. لا حاجة إلى أي خدمة ذكاء اصطناعي مباشرة.',
    sample: 'خط معالجة بيانات حساسات المختبر الذكي · Java · المتطلبات R1–R6',
    facts: ['عمل طلابي خيالي واستجابات مكتوبة مسبقًا فقط.', 'يعمل محليًا في متصفحك. بلا طلبات ذكاء اصطناعي أو رفع ملفات أو خادم.', 'معزول: لا يمسّ جلسة تعلّمك ولا جلسات التدريب.'],
    artAlt: 'الممتحن الذكي المجسّم جالسًا خلف مكتبه',
    guided: { title: 'العرض الموجَّه', badge: 'نحو ٣ دقائق · ٧ مشاهد', body: 'جولة يقودها المقدِّم في أبرز الميزات. أنت من يقرّر متى تنتقل.', cta: 'ابدأ العرض الموجَّه', scenes: 'المشاهد' },
    free: { title: 'استكشاف حر', badge: 'بأي ترتيب', body: 'افتح أي مرحلة في العرض دون إنهاء ما قبلها. كل شيء يستخدم المشروع الخيالي نفسه.', cta: 'استكشف بحرية' },
    restartNote: 'أعد التشغيل في أي وقت. تبدأ كل إعادة من نقطة البداية الخيالية نفسها.',
    back: 'العودة إلى حيث كنت', backHome: 'العودة إلى الرئيسية',
  },
  scenes: [
    { name: 'افهم', note: 'واجب المختبر الذكي الخيالي: المتطلبات R1–R6 والمخطط المفاهيمي للتدفق.' },
    { name: 'التعلّم البصري', note: 'ثلاث قراءات في مخزن من ثماني خانات. أضف قراءة، وأزل الأقدم، وفرّغ المخزن.' },
    { name: 'التدريب الموجَّه', note: 'تظهر فكرة خاطئة نموذجية من طالب. اكشف التلميحات واحدًا واحدًا لترى السلّم.' },
    { name: 'مراجعة الحل', note: 'تزيل النسخة ١ الدفعة قبل حفظها فتضيع البيانات عند الفشل. شغّلها ثم انتقل إلى النسخة ٢.' },
    { name: 'الدفاع التكيّفي', note: 'املأ إجابة نموذجية لترى ردّ طالب وملاحظة ممتحن مكتوبَين مسبقًا وموسومَين بوضوح.' },
    { name: 'نقل المعرفة', note: 'مخزن محدود افتراضي: ٤ قراءات/ث وسعة ٨ وتفريغ كل ٣ ث. توقّع وصول ١٢ وقبول ٨ ورفض ٤.' },
    { name: 'تأمّل', note: 'يفصل التقرير الخيالي الكامل بين الأدلة المستقلة والمدعومة بمساعدة وغير المقيَّمة.' },
  ],
  bar: { prevShort: 'السابق', nextShort: 'التالي', scene: 'المشهد', of: 'من', prev: 'المشهد السابق', next: 'المشهد التالي', jump: 'انتقل إلى مشهد', restart: 'إعادة العرض', exit: 'الخروج من العرض', hide: 'إخفاء الأدوات', show: 'إظهار أدوات العرض', label: 'عرض تجريبي — استجابات محاكاة', free: 'استكشاف حر', guided: 'العودة إلى العرض الموجَّه', finish: 'إنهاء', controls: 'أدوات تقديم العرض', progress: 'تقدّم المشاهد' },
}
export const demoContent = { en, ar } satisfies Record<Lang, typeof en>
