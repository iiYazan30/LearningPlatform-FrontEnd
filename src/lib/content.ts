import { FileText, BookOpen, Map, SearchCheck, MessagesSquare, Sprout, Brain, Quote, UserRound, SlidersHorizontal, FileSearch, Shuffle } from 'lucide-react'

export type Lang = 'en' | 'ar'

export const content = {
  en: {
    dir: 'ltr', title: 'Try & Defend — Understand your work. Defend your thinking.',
    brand: 'Try & Defend',
    nav: { how: 'How it works', examiner: 'AI Examiner', start: 'Start Learning', switch: 'العربية' },
    hero: {
      eyebrow: 'AI-powered learning companion',
      title: ['Understand your work.', 'Defend your thinking.'],
      body: 'An AI examiner helps you understand your assignment, then asks you to explain your reasoning in a text-based discussion. It never writes your answers.',
      cta: 'Start Learning', demo: 'Try Demo', practice: 'Already have a project? Practice a defense directly',
      badges: ['AI-powered', 'Text-based discussion'],
      alt: 'A friendly AI examiner, shown as a hologram above an open book, gesturing as if asking a question, with assignment, concept and evidence cards floating around him',
    },
    art: {
      q1: 'Why did you choose this method?', q2: 'Explain your reasoning.',
      assignment: 'Assignment', concepts: 'Concepts', evidence: 'Evidence',
      list: ['Relevant', 'Accurate', 'Well-supported'], examiner: 'AI Examiner',
    },
    journey: {
      eyebrow: 'How it works', title: 'Six steps from confusion to confidence',
      body: 'Each step builds on the last, so you always know where you are and what comes next.',
      steps: [
        ['Understand', 'Break the assignment into clear questions and requirements.'],
        ['Learn', 'Study only the concepts you need, explained simply.'],
        ['Plan', 'Outline your own approach before you start writing.'],
        ['Review', 'Get feedback tied to evidence in your own work.'],
        ['Defend', 'Face adaptive questions from the examiner, then transfer what you know to new scenarios.'],
        ['Reflect', 'Review your learning report, the understanding you demonstrated and your next steps.'],
      ],
    },
    examiner: {
      eyebrow: 'Meet your AI examiner', title: 'Meet Your AI Examiner',
      body: 'An AI-powered examiner talks with you in writing, the way a thoughtful professor would. No voice, no video. Just a calm, focused conversation about your work.',
      badges: ['AI-powered', 'Text-based'],
      features: [
        ['Adaptive questions', 'Questions change with your answers: deeper when you are confident, simpler when you are stuck.'],
        ['Evidence-based discussion', 'Every point is tied to your own work, so you explain what you actually wrote.'],
        ['Knowledge transfer', 'Apply your understanding to a new scenario and show it goes beyond this assignment.'],
      ],
      chat: {
        label: 'Example of a text-based discussion', sub: 'AI-powered · Text discussion',
        m1: 'Why did you choose this method?', m2: 'It suits the type of data in my results.',
        m3: 'Good. Which paragraph of your work supports that?', input: 'Type your explanation…',
      },
    },
    values: {
      eyebrow: 'Our principles', title: 'Made for real understanding',
      items: [
        ['Independent thinking', 'You do the work. We ask questions, offer hints and never hand over final answers.'],
        ['Evidence-based feedback', 'Every comment points to a specific part of your work and explains why it matters.'],
        ['Personalized learning', 'Explanations adapt to what you already know and where you get stuck.'],
      ],
      v: { hint: 'Hints offered', never: 'Final answers never given', para: 'Paragraph 2', note: 'Needs a supporting source', focus: 'Your next focus' },
    },
    cta: { title: 'Ready to defend your thinking?', body: 'Start with one assignment and discover how much you already understand.', primary: 'Start Learning', secondary: 'Try Demo' },
    footer: 'Learn to think. Learn to defend.', optional: 'Optional',
    portrait: 'The AI examiner',
  },
  ar: {
    dir: 'rtl', title: 'جرّب ودافع — افهم عملك. دافع عن تفكيرك.',
    brand: 'جرّب ودافع',
    nav: { how: 'كيف يعمل', examiner: 'الممتحِن الذكي', start: 'ابدأ التعلّم', switch: 'English' },
    hero: {
      eyebrow: 'رفيق تعلّم مدعوم بالذكاء الاصطناعي',
      title: ['افهم عملك.', 'دافع عن تفكيرك.'],
      body: 'يساعدك ممتحِن مدعوم بالذكاء الاصطناعي على فهم واجبك، ثم يطلب منك شرح تفكيرك في نقاش نصي. ولا يكتب إجاباتك عنك أبدًا.',
      cta: 'ابدأ التعلّم', demo: 'جرّب العرض', practice: 'لديك مشروع بالفعل؟ تدرّب على الدفاع مباشرة',
      badges: ['مدعوم بالذكاء الاصطناعي', 'نقاش نصي'],
      alt: 'ممتحِن ذكي ودود يظهر كهولوغرام فوق كتاب مفتوح، يشير بيده كأنه يطرح سؤالًا، وحوله بطاقات عائمة للواجب والمفاهيم والشواهد',
    },
    art: {
      q1: 'لماذا اخترت هذه الطريقة؟', q2: 'اشرح طريقة تفكيرك.',
      assignment: 'الواجب', concepts: 'المفاهيم', evidence: 'الشواهد',
      list: ['وثيق الصلة', 'دقيق', 'مدعوم جيدًا'], examiner: 'الممتحِن الذكي',
    },
    journey: {
      eyebrow: 'كيف يعمل', title: 'من الحيرة إلى الثقة في ست خطوات',
      body: 'كل خطوة تبني على التي قبلها، فتعرف دائمًا أين أنت وما التالي.',
      steps: [
        ['افهم', 'حلّل الواجب إلى مطلوبات وأسئلة واضحة.'],
        ['تعلّم', 'ادرس المفاهيم التي تحتاج إليها فقط، بشرح مبسّط.'],
        ['خطّط', 'ضع تصوّرك الخاص للحل قبل أن تبدأ الكتابة.'],
        ['راجع', 'احصل على ملاحظات مستندة إلى شواهد من عملك.'],
        ['دافع', 'أجب عن أسئلة الممتحِن التكيّفية، ثم انقل ما تعلّمته إلى مواقف جديدة.'],
        ['تأمّل', 'اطّلع على تقرير التعلّم، ومستوى فهمك الذي أظهرته، وخطواتك التالية.'],
      ],
    },
    examiner: {
      eyebrow: 'تعرّف على ممتحِنك الذكي', title: 'تعرّف على ممتحِنك الذكي',
      body: 'ممتحِن مدعوم بالذكاء الاصطناعي يحاورك كتابةً، كما يفعل أستاذ متأنٍّ. لا صوت ولا فيديو، بل حوار هادئ ومركّز حول عملك.',
      badges: ['مدعوم بالذكاء الاصطناعي', 'نقاش نصي'],
      features: [
        ['أسئلة تتكيّف معك', 'تتغيّر الأسئلة بحسب إجاباتك، فتتعمّق حين تكون واثقًا وتتبسّط حين تتعثّر.'],
        ['نقاش قائم على الشواهد', 'كل نقطة مرتبطة بعملك أنت، فتشرح ما كتبته فعلًا.'],
        ['نقل المعرفة', 'طبّق فهمك على موقف جديد لتُظهر أنه يتجاوز هذا الواجب.'],
      ],
      chat: {
        label: 'مثال على نقاش نصي', sub: 'مدعوم بالذكاء الاصطناعي · نقاش نصي',
        m1: 'لماذا اخترت هذه الطريقة؟', m2: 'لأنها تناسب نوع البيانات في نتائجي.',
        m3: 'جيد. أي فقرة في عملك تدعم ذلك؟', input: 'اكتب شرحك هنا…',
      },
    },
    values: {
      eyebrow: 'مبادئنا', title: 'صُمّم لفهم حقيقي',
      items: [
        ['تفكير مستقل', 'العمل عملك. نطرح الأسئلة ونقدّم التلميحات، ولا نعطيك الإجابة النهائية.'],
        ['ملاحظات مبنية على أدلة', 'كل ملاحظة تشير إلى موضع محدّد في عملك وتوضّح سبب أهميتها.'],
        ['تعلّم مخصّص', 'تتكيّف الشروحات مع مستواك ومواضع تعثّرك.'],
      ],
      v: { hint: 'تلميحات متاحة', never: 'لا إجابات نهائية', para: 'الفقرة ٢', note: 'تحتاج إلى مصدر داعم', focus: 'تركيزك التالي' },
    },
    cta: { title: 'هل أنت مستعد للدفاع عن أفكارك؟', body: 'ابدأ بواجب واحد، وتعرّف على مدى فهمك له.', primary: 'ابدأ التعلّم', secondary: 'جرّب العرض' },
    footer: 'تعلّم أن تفكّر، وتعلّم أن تدافع.', optional: 'اختياري',
    portrait: 'الممتحِن الذكي',
  },
} as const

export const stepIcons = [FileText, BookOpen, Map, SearchCheck, MessagesSquare, Sprout]
export const valueIcons = [Brain, Quote, UserRound]
export const featureIcons = [SlidersHorizontal, FileSearch, Shuffle]
