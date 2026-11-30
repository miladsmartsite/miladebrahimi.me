/**
 * Text of the figures in the four business articles, in English, Persian and
 * Arabic (drawn by src/pages/figure-card/[lang].astro, photographed by `npm
 * run diagrams`). Every line is from the article itself; terms match the
 * Persian and Arabic translations. `*word*` in a title is the bronze accent.
 */
import type { Lang } from './locales';

type Step = { name: string; line: string };
type Foot = { text: string; ref: string };

export type Figures = {
  aiOrder: { kicker: string; title: string; steps: Step[]; mark: string; foot: Foot };
  aiContrast: { kicker: string; title: string; left: { head: string; items: string[] }; right: { head: string; items: string[] }; foot: Foot };
  opsLayers: { kicker: string; title: string; note: string; layers: Step[]; foot: Foot };
  opsTest: { kicker: string; title: string; questions: string[]; foot: Foot };
  prodCycle: { kicker: string; title: string; steps: Step[]; mark: string; loop: string; foot: Foot };
  prodSystem: { kicker: string; title: string; steps: Step[]; foot: Foot };
  mktChain: { kicker: string; title: string; steps: Step[]; foot: Foot };
  mktRules: { kicker: string; title: string; rules: { when: string; what: string }[]; statusesLabel: string; statuses: string[]; foot: Foot };
};

export const FIGURES: Record<Lang, Figures> = {
  en: {
    aiOrder: {
      kicker: 'Section 03 · The right order',
      title: 'Fix the process. *Then* automate.',
      steps: [
        { name: 'Understand', line: 'What really happens today, workarounds included' },
        { name: 'Simplify', line: 'Remove steps that no longer make sense' },
        { name: 'Standardize', line: 'The same situation, handled the same way' },
        { name: 'Automate', line: 'Only once the first three are true' },
        { name: 'Measure', line: 'What actually happened, honestly' },
        { name: 'Improve', line: 'Then return to the start' },
      ],
      mark: 'Step four, not step one',
      foot: { text: 'Skip the first three and you get systems *nobody trusts.*', ref: 'Section 03' },
    },
    aiContrast: {
      kicker: 'Section 02 · Automation is not transformation',
      title: 'The same mess, *faster.*',
      left: {
        head: 'Automate the process you have',
        items: ['Fast and satisfying in the short term', 'The same confusion, at higher speed', 'Less visibility into why it happens'],
      },
      right: {
        head: 'Redesign the process first',
        items: ['Ask: is this the right way to do it?', 'Remove what no longer makes sense', 'A real improvement, not a faster problem'],
      },
      foot: { text: 'The harder question decides whether the result is *an improvement.*', ref: 'Section 02' },
    },
    opsLayers: {
      kicker: 'Section 03 · Five layers',
      title: 'An operating system, *layer by layer.*',
      note: 'Each layer depends on the one before it.',
      layers: [
        { name: 'Structure', line: 'Who owns what, and where it ends' },
        { name: 'Process', line: 'The repeatable way the work happens, written down' },
        { name: 'Visibility', line: 'Anyone can see the state of the work, without asking' },
        { name: 'Accountability', line: 'Whose job was this, and did it happen?' },
        { name: 'Improvement', line: 'The system gets better from what actually happened' },
      ],
      foot: { text: 'Skip one, and *people end up compensating* for the gap.', ref: 'Section 03' },
    },
    opsTest: {
      kicker: 'Section 07 · A practical test',
      title: 'Five questions. *Answer honestly.*',
      questions: [
        'Can management see what is happening, without asking someone?',
        'Does every critical process have one clear owner, a person?',
        'Can the work continue if one key person is away for a week?',
        'Are problems visible early, while they are still small?',
        'Can the process improve from real information about how it runs?',
      ],
      foot: { text: 'A confident yes to all five is rare. The uncomfortable one shows *where the real work is.*', ref: 'Section 07' },
    },
    prodCycle: {
      kicker: 'Section 02 · Productivity has a system',
      title: 'Most advice lives in *one step.*',
      steps: [
        { name: 'Clarity', line: 'What specifically needs to happen' },
        { name: 'Priority', line: 'What matters most right now' },
        { name: 'Execution', line: 'The doing: the simplest part' },
        { name: 'Review', line: 'What worked, and what didn’t' },
        { name: 'Improvement', line: 'Adjust the system' },
      ],
      mark: 'Where most productivity advice lives',
      loop: 'Back to clarity',
      foot: { text: 'A faster car doesn’t help if *the address was wrong.*', ref: 'Section 02' },
    },
    prodSystem: {
      kicker: 'Section 06 · A practical system',
      title: 'Capture. Clarify. *Then do.*',
      steps: [
        { name: 'Capture', line: 'Out of your head, into one place you trust' },
        { name: 'Clarify', line: 'One action, several, or more thinking?' },
        { name: 'Prioritize', line: 'What matters, not what’s loudest' },
        { name: 'Execute', line: 'The clearest, highest-priority item first' },
        { name: 'Review', line: 'On a rhythm, not only when it goes wrong' },
      ],
      foot: { text: 'The constraint was rarely time. It was *the lack of a system.*', ref: 'Section 06' },
    },
    mktChain: {
      kicker: 'Section 03 · Five steps',
      title: 'Attention is only *the first link.*',
      steps: [
        { name: 'Attract', line: 'Content that puts you in front of the right people' },
        { name: 'Capture', line: 'Every enquiry, in one place, the moment it arrives' },
        { name: 'Respond', line: 'A first reply with a clock on it' },
        { name: 'Hand off', line: 'To whoever acts on it, with the context' },
        { name: 'Review', line: 'What came in, and what happened to it' },
      ],
      foot: { text: 'Many setups are strong at the first step and *improvised at the rest.*', ref: 'Section 03' },
    },
    mktRules: {
      kicker: 'Sections 05–06 · Rules and statuses',
      title: 'Rules beat *good intentions.*',
      rules: [
        { when: 'Within 1 hour', what: 'A new lead is logged' },
        { when: 'Within 2 hours', what: 'It gets a reply, from a template' },
        { when: 'Same day', what: 'Qualified leads go to Sales, with the full context' },
        { when: 'After 24 hours', what: 'Anything unanswered is followed up' },
      ],
      statusesLabel: 'Four statuses',
      statuses: ['New', 'Contacted', 'Meeting', 'Lost'],
      foot: { text: 'Every rule is checkable: it happened inside the window, *or it didn’t.*', ref: 'Sections 05–06' },
    },
  },
  fa: {
    aiOrder: {
      kicker: 'بخش ۰۳ · ترتیب درست',
      title: 'اول فرایند را درست کن. *بعد* خودکارش کن.',
      steps: [
        { name: 'بفهم', line: 'آنچه امروز واقعاً اتفاق می‌افتد، با همهٔ راه‌حل‌های دورزننده' },
        { name: 'ساده کن', line: 'قدم‌هایی را که دیگر معنا ندارند حذف کن' },
        { name: 'یکسان کن', line: 'یک موقعیت، همیشه به یک شکل' },
        { name: 'خودکار کن', line: 'فقط وقتی سه قدم اول برقرار است' },
        { name: 'اندازه بگیر', line: 'آنچه واقعاً اتفاق افتاد، صادقانه' },
        { name: 'بهتر کن', line: 'و دوباره از اول' },
      ],
      mark: 'قدم چهارم، نه قدم اول',
      foot: { text: 'سه قدم اول را جا بینداز و به سیستم‌هایی می‌رسی که *هیچ‌کس به آن‌ها اعتماد ندارد.*', ref: 'بخش ۰۳' },
    },
    aiContrast: {
      kicker: 'بخش ۰۲ · خودکارسازی برابر با تحول نیست',
      title: 'همان آشفتگی، *سریع‌تر.*',
      left: {
        head: 'خودکار کردن فرایندی که داری',
        items: ['سریع و در کوتاه‌مدت خوشایند', 'همان سردرگمی، با سرعت بیشتر', 'کمتر می‌بینی چرا اتفاق می‌افتد'],
      },
      right: {
        head: 'اول بازطراحی فرایند',
        items: ['بپرس: آیا این روشِ درستِ انجامش است؟', 'آنچه دیگر معنا ندارد را حذف کن', 'یک بهبود واقعی، نه مشکلی سریع‌تر'],
      },
      foot: { text: 'همان پرسش سخت‌تر است که تعیین می‌کند نتیجه *بهبود باشد.*', ref: 'بخش ۰۲' },
    },
    opsLayers: {
      kicker: 'بخش ۰۳ · پنج لایه',
      title: 'یک سیستم عملیاتی، *لایه به لایه.*',
      note: 'هر لایه به لایهٔ پیش از خودش تکیه دارد.',
      layers: [
        { name: 'ساختار', line: 'چه کسی مسئول چیست، و مسئولیتش کجا تمام می‌شود' },
        { name: 'فرایند', line: 'شیوهٔ تکرارپذیرِ انجام کار، نوشته‌شده' },
        { name: 'دیده‌شدن', line: 'هر کسی وضعیت کار را می‌بیند، بی‌آنکه بپرسد' },
        { name: 'پاسخ‌گویی', line: 'این کار چه کسی بود، و انجام شد یا نه؟' },
        { name: 'بهبود', line: 'سیستم از آنچه واقعاً اتفاق افتاد بهتر می‌شود' },
      ],
      foot: { text: 'یکی را جا بینداز تا *آدم‌ها جای خالی‌اش را جبران کنند.*', ref: 'بخش ۰۳' },
    },
    opsTest: {
      kicker: 'بخش ۰۷ · یک محک کاربردی',
      title: 'پنج پرسش. *صادقانه جواب بده.*',
      questions: [
        'مدیریت می‌تواند ببیند چه اتفاقی می‌افتد، بی‌آنکه از کسی بپرسد؟',
        'هر فرایند حیاتی یک مسئول روشن دارد، یک آدم مشخص؟',
        'اگر یک نفرِ کلیدی یک هفته نباشد، کار ادامه پیدا می‌کند؟',
        'مشکل‌ها زود دیده می‌شوند، وقتی هنوز کوچک‌اند؟',
        'فرایند می‌تواند از اطلاعات واقعیِ اجرای خودش بهتر شود؟',
      ],
      foot: { text: 'بلهٔ مطمئن به هر پنج پرسش کمیاب است. پرسشِ ناخوشایند نشان می‌دهد *کار واقعی کجاست.*', ref: 'بخش ۰۷' },
    },
    prodCycle: {
      kicker: 'بخش ۰۲ · بهره‌وری یک سیستم دارد',
      title: 'بیشتر توصیه‌ها در *یک قدم* می‌مانند.',
      steps: [
        { name: 'روشنی', line: 'دقیقاً چه کاری باید انجام شود' },
        { name: 'اولویت', line: 'چه چیزی الان از همه مهم‌تر است' },
        { name: 'اجرا', line: 'انجام دادن: ساده‌ترین بخش' },
        { name: 'بازبینی', line: 'چه جواب داد و چه نداد' },
        { name: 'بهبود', line: 'سیستم را اصلاح کن' },
      ],
      mark: 'جایی که بیشتر توصیه‌های بهره‌وری می‌مانند',
      loop: 'دوباره به روشنی',
      foot: { text: 'ماشین سریع‌تر کمکی نمی‌کند اگر *نشانی اشتباه باشد.*', ref: 'بخش ۰۲' },
    },
    prodSystem: {
      kicker: 'بخش ۰۶ · یک سیستم کاربردی',
      title: 'ثبت کن. روشن کن. *بعد انجام بده.*',
      steps: [
        { name: 'ثبت کن', line: 'از سرت بیرون، در یک جای مطمئن' },
        { name: 'روشن کن', line: 'یک کار، چند کار، یا فکر بیشتر؟' },
        { name: 'اولویت بده', line: 'آنچه مهم است، نه آنچه پرسروصداتر است' },
        { name: 'اجرا کن', line: 'روشن‌ترین و مهم‌ترین کار، اول' },
        { name: 'بازبینی کن', line: 'با ریتمی منظم، نه فقط وقتی چیزی خراب شد' },
      ],
      foot: { text: 'محدودیت به‌ندرت خودِ زمان بود. *نبودِ یک سیستم* بود.', ref: 'بخش ۰۶' },
    },
    mktChain: {
      kicker: 'بخش ۰۳ · پنج قدم',
      title: 'توجه فقط *حلقهٔ اول* است.',
      steps: [
        { name: 'جذب', line: 'محتوایی که تو را جلوی آدم‌های درست می‌گذارد' },
        { name: 'ثبت', line: 'هر استعلام، در یک جا، همان لحظه که می‌رسد' },
        { name: 'پاسخ', line: 'پاسخ اولی که ساعت دارد' },
        { name: 'تحویل', line: 'به کسی که باید اقدام کند، با زمینهٔ کامل' },
        { name: 'بازبینی', line: 'چه رسید، و چه بر سرش آمد' },
      ],
      foot: { text: 'خیلی از سیستم‌ها در قدم اول قوی‌اند و *در بقیه بداهه.*', ref: 'بخش ۰۳' },
    },
    mktRules: {
      kicker: 'بخش‌های ۰۵ و ۰۶ · قاعده‌ها و وضعیت‌ها',
      title: 'قاعده‌ها بر *نیت‌های خوب* می‌چربند.',
      rules: [
        { when: 'ظرف ۱ ساعت', what: 'سرنخ تازه ثبت می‌شود' },
        { when: 'ظرف ۲ ساعت', what: 'با یک قالب جواب می‌گیرد' },
        { when: 'همان روز', what: 'سرنخ‌های واجد شرایط با زمینهٔ کامل به فروش می‌روند' },
        { when: 'بعد از ۲۴ ساعت', what: 'هر پیام بی‌جواب پیگیری می‌شود' },
      ],
      statusesLabel: 'چهار وضعیت',
      statuses: ['جدید', 'تماس‌گرفته‌شده', 'جلسه', 'ازدست‌رفته'],
      foot: { text: 'هر قاعده قابل بررسی است: یا در مهلت انجام شد، *یا نشد.*', ref: 'بخش‌های ۰۵ و ۰۶' },
    },
  },
  ar: {
    aiOrder: {
      kicker: 'القسم ٠٣ · الترتيب الصحيح',
      title: 'أصلِح العملية أولًا. *ثم* أتمِتها.',
      steps: [
        { name: 'افهم', line: 'ما يحدث فعلًا اليوم، بما فيه الحلول الالتفافية' },
        { name: 'بسّط', line: 'احذف الخطوات التي لم يعد لها معنى' },
        { name: 'وحّد', line: 'الموقف نفسه، يُعالج بالطريقة نفسها' },
        { name: 'أتمِت', line: 'فقط عندما تتحقق الخطوات الثلاث الأولى' },
        { name: 'قِس', line: 'ما حدث فعلًا، بصدق' },
        { name: 'حسّن', line: 'ثم عُد إلى البداية' },
      ],
      mark: 'الخطوة الرابعة، لا الأولى',
      foot: { text: 'تخطَّ الخطوات الثلاث الأولى وستحصل على أنظمة *لا يثق بها أحد.*', ref: 'القسم ٠٣' },
    },
    aiContrast: {
      kicker: 'القسم ٠٢ · الأتمتة لا تساوي التحوّل',
      title: 'الفوضى نفسها، *بسرعة أكبر.*',
      left: {
        head: 'أتمتة العملية كما هي',
        items: ['سريعة ومُرضية على المدى القصير', 'الارتباك نفسه، بسرعة أعلى', 'رؤية أقل لسبب حدوثه'],
      },
      right: {
        head: 'إعادة تصميم العملية أولًا',
        items: ['اسأل: هل هذه هي الطريقة الصحيحة؟', 'احذف ما لم يعد له معنى', 'تحسّن حقيقي، لا مشكلة أسرع'],
      },
      foot: { text: 'السؤال الأصعب هو ما يحدد إن كانت النتيجة *تحسّنًا فعلًا.*', ref: 'القسم ٠٢' },
    },
    opsLayers: {
      kicker: 'القسم ٠٣ · خمس طبقات',
      title: 'نظام تشغيل، *طبقة بعد طبقة.*',
      note: 'كل طبقة تعتمد على الطبقة التي قبلها.',
      layers: [
        { name: 'الهيكل', line: 'من يملك ماذا، وأين تنتهي مسؤوليته' },
        { name: 'العملية', line: 'الطريقة المتكررة لأداء العمل، مكتوبة' },
        { name: 'الرؤية', line: 'يرى أي شخص حالة العمل، دون أن يسأل' },
        { name: 'المساءلة', line: 'عمل من كان هذا، وهل حدث؟' },
        { name: 'التحسين', line: 'يتحسن النظام مما حدث فعلًا' },
      ],
      foot: { text: 'تخطَّ طبقة واحدة، وسيعوّض *الناس عن الفجوة.*', ref: 'القسم ٠٣' },
    },
    opsTest: {
      kicker: 'القسم ٠٧ · اختبار عملي',
      title: 'خمسة أسئلة. *أجب بصدق.*',
      questions: [
        'هل تستطيع الإدارة أن ترى ما يحدث، دون أن تسأل أحدًا؟',
        'هل لكل عملية حيوية مسؤول واحد واضح، شخص بعينه؟',
        'هل يستمر العمل إذا غاب شخص أساسي أسبوعًا؟',
        'هل تظهر المشكلات مبكرًا، وهي ما زالت صغيرة؟',
        'هل يمكن للعملية أن تتحسن من معلومات حقيقية عن سيرها؟',
      ],
      foot: { text: 'الإجابة بنعم واثقة عن الخمسة نادرة. والسؤال غير المريح يدل على *أين يكمن العمل الحقيقي.*', ref: 'القسم ٠٧' },
    },
    prodCycle: {
      kicker: 'القسم ٠٢ · للإنتاجية نظام',
      title: 'معظم النصائح تعيش في *خطوة واحدة.*',
      steps: [
        { name: 'الوضوح', line: 'ما الذي يجب أن يحدث تحديدًا' },
        { name: 'الأولوية', line: 'ما الأهم الآن' },
        { name: 'التنفيذ', line: 'الفعل نفسه: الجزء الأبسط' },
        { name: 'المراجعة', line: 'ما الذي نجح، وما الذي لم ينجح' },
        { name: 'التحسين', line: 'عدّل النظام' },
      ],
      mark: 'حيث تعيش معظم نصائح الإنتاجية',
      loop: 'العودة إلى الوضوح',
      foot: { text: 'السيارة الأسرع لا تفيد إذا كان *العنوان خاطئًا.*', ref: 'القسم ٠٢' },
    },
    prodSystem: {
      kicker: 'القسم ٠٦ · نظام عملي',
      title: 'التقط. وضّح. *ثم نفّذ.*',
      steps: [
        { name: 'التقط', line: 'من رأسك إلى مكان واحد تثق به' },
        { name: 'وضّح', line: 'فعل واحد، أم عدة أفعال، أم تفكير أكثر؟' },
        { name: 'حدّد الأولوية', line: 'ما يهم، لا ما هو أعلى صوتًا' },
        { name: 'نفّذ', line: 'البند الأوضح والأهم أولًا' },
        { name: 'راجع', line: 'بإيقاع منتظم، لا فقط حين يسوء شيء' },
      ],
      foot: { text: 'نادرًا ما كان القيد هو الوقت نفسه، بل *غياب النظام.*', ref: 'القسم ٠٦' },
    },
    mktChain: {
      kicker: 'القسم ٠٣ · خمس خطوات',
      title: 'الانتباه ليس إلا *الحلقة الأولى.*',
      steps: [
        { name: 'الجذب', line: 'محتوى يضعك أمام الأشخاص المناسبين' },
        { name: 'التسجيل', line: 'كل استفسار، في مكان واحد، لحظة وصوله' },
        { name: 'الرد', line: 'رد أول مرتبط بساعة' },
        { name: 'التسليم', line: 'إلى من سيتصرف بشأنه، مع السياق' },
        { name: 'المراجعة', line: 'ما الذي وصل، وماذا حدث له' },
      ],
      foot: { text: 'إعدادات كثيرة قوية في الخطوة الأولى و*مرتجلة في البقية.*', ref: 'القسم ٠٣' },
    },
    mktRules: {
      kicker: 'القسمان ٠٥ و٠٦ · القواعد والحالات',
      title: 'القواعد تتفوق على *النوايا الحسنة.*',
      rules: [
        { when: 'خلال ساعة', what: 'يُسجَّل العميل المحتمل الجديد' },
        { when: 'خلال ساعتين', what: 'يتلقى ردًّا باستخدام قالب' },
        { when: 'في اليوم نفسه', what: 'يذهب المؤهَّلون إلى المبيعات مع السياق الكامل' },
        { when: 'بعد ٢٤ ساعة', what: 'تجري متابعة كل ما بقي دون رد' },
      ],
      statusesLabel: 'أربع حالات',
      statuses: ['جديد', 'تم التواصل', 'اجتماع', 'مفقود'],
      foot: { text: 'كل قاعدة قابلة للتحقق: إما أنها حدثت داخل المهلة، *أو لم تحدث.*', ref: 'القسمان ٠٥ و٠٦' },
    },
  },
};
