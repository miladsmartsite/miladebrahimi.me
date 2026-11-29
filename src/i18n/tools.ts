/**
 * Two interactive tools from Self-Coaching Blueprint, in English, Persian and
 * Arabic: "Find your core values" (/values/, roadmap 13, pp. 39–42) and
 * "Decide what you want" (/goals/, roadmap 14, pp. 75–78). Same method and
 * wording as the 40-day article. {n} is a number filled in by the page.
 */
import type { Lang } from './locales';

type Common = { title: string; description: string; kicker: string; heading: string; intro: string; print: string; reset: string; saved: string };

type Values = Common & {
  people: { title: string; hint: string; placeholder: string };
  choose: { title: string; hint: string };
  qualities: { title: string; hint: string; placeholder: string };
  core: { title: string; hint: string; repeated: string };
  result: { title: string; empty: string };
  next: [string, string];
};

type Goals = Common & {
  pain: string;
  pleasure: string;
  painHint: string;
  pleasureHint: string;
  add: string;
  cross: string;
  crossed: string;
  pick: string;
  use: string;
  footer: string;
};

export const VALUES_COPY: Record<Lang, Values> = {
  en: {
    title: 'Find your core values',
    description: 'A free four-step tool from Self-Coaching Blueprint by Milad Ebrahimi: from five people you admire to your three core values.',
    kicker: 'Free tool · Self-Coaching Blueprint, pp. 39–42',
    heading: 'From people you admire to *your own values.*',
    intro: 'The qualities you admire in others are often the ones you want to grow in yourself. Four short steps; your answers stay on this device.',
    print: 'Print or save as PDF',
    reset: 'Start again',
    saved: 'Your answers stay on this device.',
    people: { title: 'Five people you admire', hint: 'The first names that come to mind are often the most significant.', placeholder: 'Person {n}' },
    choose: { title: 'Choose three of them', hint: 'Tick the three you admire most.' },
    qualities: { title: 'Qualities you admire in each', hint: 'Write at least ten qualities for each person, one per box: words or short phrases.', placeholder: 'Quality {n}' },
    core: { title: 'Your three core values', hint: 'Tap the three qualities that matter most to you. Those that appear for more than one person are marked.', repeated: '×{n}' },
    result: { title: 'My three core values', empty: 'Choose three qualities in step 4.' },
    next: ['Next: ', 'decide what you want'],
  },
  fa: {
    title: 'ارزش‌های اصلی‌ات را پیدا کن',
    description: 'ابزار رایگان چهارقدمی از Self‑Coaching Blueprint نوشتهٔ میلاد ابراهیمی: از پنج نفر که تحسینشان می‌کنی تا سه ارزش اصلی خودت.',
    kicker: 'ابزار رایگان · Self‑Coaching Blueprint، ص. ۳۹ تا ۴۲',
    heading: 'از آدم‌هایی که تحسینشان می‌کنی تا *ارزش‌های خودت.*',
    intro: 'ویژگی‌هایی که در دیگران تحسین می‌کنی اغلب همان‌هایی‌اند که می‌خواهی در خودت پرورش بدهی. چهار قدم کوتاه؛ جواب‌هایت روی همین دستگاه می‌ماند.',
    print: 'چاپ یا ذخیره به‌صورت PDF',
    reset: 'از اول',
    saved: 'جواب‌هایت روی همین دستگاه می‌ماند.',
    people: { title: 'پنج نفر که تحسینشان می‌کنی', hint: 'اولین اسم‌هایی که به ذهنت می‌رسند اغلب مهم‌ترین‌اند.', placeholder: 'نفر {n}' },
    choose: { title: 'سه نفر را انتخاب کن', hint: 'سه نفری را که بیشتر از همه تحسینشان می‌کنی علامت بزن.' },
    qualities: { title: 'ویژگی‌هایی که در هر کدام تحسین می‌کنی', hint: 'برای هر نفر دست‌کم ده ویژگی بنویس، هر کدام در یک خانه: یک کلمه یا عبارت کوتاه.', placeholder: 'ویژگی {n}' },
    core: { title: 'سه ارزش اصلی تو', hint: 'روی سه ویژگی‌ای که برایت از همه مهم‌ترند بزن. ویژگی‌هایی که برای بیش از یک نفر آمده‌اند علامت دارند.', repeated: '×{n}' },
    result: { title: 'سه ارزش اصلی من', empty: 'در قدم ۴ سه ویژگی انتخاب کن.' },
    next: ['قدم بعد: ', 'تصمیم بگیر چه می‌خواهی'],
  },
  ar: {
    title: 'اكتشف قيمك الأساسية',
    description: 'أداة مجانية من أربع خطوات من كتاب Self‑Coaching Blueprint لميلاد إبراهيمي: من خمسة أشخاص تُعجب بهم إلى قيمك الأساسية الثلاث.',
    kicker: 'أداة مجانية · Self‑Coaching Blueprint، ص ٣٩–٤٢',
    heading: 'من أشخاص تُعجب بهم إلى *قيمك أنت.*',
    intro: 'الصفات التي تُعجبك في الآخرين غالبًا هي التي تريد أن تنمّيها في نفسك. أربع خطوات قصيرة، وتبقى إجاباتك على هذا الجهاز.',
    print: 'اطبع أو احفظ PDF',
    reset: 'ابدأ من جديد',
    saved: 'تبقى إجاباتك على هذا الجهاز.',
    people: { title: 'خمسة أشخاص تُعجب بهم', hint: 'الأسماء الأولى التي تخطر ببالك غالبًا هي الأهم.', placeholder: 'الشخص {n}' },
    choose: { title: 'اختر ثلاثة منهم', hint: 'ضع علامة على الثلاثة الذين تُعجب بهم أكثر.' },
    qualities: { title: 'الصفات التي تُعجبك في كل منهم', hint: 'اكتب عشر صفات على الأقل لكل شخص، كل صفة في خانة: كلمة أو عبارة قصيرة.', placeholder: 'الصفة {n}' },
    core: { title: 'قيمك الأساسية الثلاث', hint: 'اضغط على الصفات الثلاث الأهم لك. الصفات التي تكررت لأكثر من شخص عليها علامة.', repeated: '×{n}' },
    result: { title: 'قيمي الأساسية الثلاث', empty: 'اختر ثلاث صفات في الخطوة ٤.' },
    next: ['الخطوة التالية: ', 'قرّر ماذا تريد'],
  },
};

export const GOALS_COPY: Record<Lang, Goals> = {
  en: {
    title: 'Decide what you want',
    description: 'A free tool from Self-Coaching Blueprint by Milad Ebrahimi: write the pain, flip it into what you want instead, cross the pain out, and turn one into a 40-day goal.',
    kicker: 'Free tool · Self-Coaching Blueprint, pp. 75–78',
    heading: 'Write the pain. Flip it. *Cross it out.*',
    intro: "One of the main drivers of our decisions is the wish to avoid pain and seek pleasure. Use it: write what you don't want, then what you'd like to experience instead.",
    print: 'Print or save as PDF',
    reset: 'Start again',
    saved: 'Your answers stay on this device.',
    pain: "Pain · what I don't want",
    pleasure: 'Pleasure · what I want instead',
    painHint: 'For example: rushing through every morning',
    pleasureHint: 'For example: calm, planned mornings',
    add: 'Add a row',
    cross: 'Cross out the pain',
    crossed: 'From now on, put all your attention and energy into the pleasure column. The clearer your goals, the faster you reach them.',
    pick: 'Choose one to turn into a 40-day goal',
    use: 'Make it my 40-day plan',
    footer: 'miladebrahimi.me · Self-Coaching Blueprint, pp. 75–78',
  },
  fa: {
    title: 'تصمیم بگیر چه می‌خواهی',
    description: 'ابزار رایگان از Self‑Coaching Blueprint نوشتهٔ میلاد ابراهیمی: رنج را بنویس، برعکسش کن، رنج را خط بزن و یکی را به هدف ۴۰ روزه تبدیل کن.',
    kicker: 'ابزار رایگان · Self‑Coaching Blueprint، ص. ۷۵ تا ۷۸',
    heading: 'رنج را بنویس. برعکسش کن. *خطش بزن.*',
    intro: 'یکی از محرک‌های اصلی تصمیم‌های ما میل به دوری از رنج و جست‌وجوی لذت است. از آن استفاده کن: بنویس چه چیزهایی را نمی‌خواهی، بعد به‌جایش دوست داری چه چیزی را تجربه کنی.',
    print: 'چاپ یا ذخیره به‌صورت PDF',
    reset: 'از اول',
    saved: 'جواب‌هایت روی همین دستگاه می‌ماند.',
    pain: 'رنج · آنچه نمی‌خواهم',
    pleasure: 'لذت · آنچه به‌جایش می‌خواهم',
    painHint: 'مثلاً: با عجله گذراندن هر صبح',
    pleasureHint: 'مثلاً: صبح‌های آرام و برنامه‌ریزی‌شده',
    add: 'یک ردیف دیگر',
    cross: 'رنج‌ها را خط بزن',
    crossed: 'از این به بعد، همهٔ توجه و انرژی‌ات را به ستون لذت بده. هر چه هدف‌هایت روشن‌تر باشند، زودتر به آن‌ها می‌رسی.',
    pick: 'یکی را برای تبدیل به هدف ۴۰ روزه انتخاب کن',
    use: 'برنامهٔ ۴۰ روزه‌ام کن',
    footer: 'miladebrahimi.me · Self‑Coaching Blueprint، صفحه‌های ۷۵ تا ۷۸',
  },
  ar: {
    title: 'قرّر ماذا تريد',
    description: 'أداة مجانية من كتاب Self‑Coaching Blueprint لميلاد إبراهيمي: اكتب الألم، واقلبه إلى ما تريده بدلًا منه، واشطب الألم، وحوّل واحدًا إلى هدف لأربعين يومًا.',
    kicker: 'أداة مجانية · Self‑Coaching Blueprint، ص ٧٥–٧٨',
    heading: 'اكتب الألم. اقلبه. *اشطبه.*',
    intro: 'من أهم دوافع قراراتنا الرغبة في تجنّب الألم والسعي إلى المتعة. فاستفد منها: اكتب ما لا تريده، ثم ما تودّ أن تعيشه بدلًا منه.',
    print: 'اطبع أو احفظ PDF',
    reset: 'ابدأ من جديد',
    saved: 'تبقى إجاباتك على هذا الجهاز.',
    pain: 'الألم · ما لا أريده',
    pleasure: 'المتعة · ما أريده بدلًا منه',
    painHint: 'مثلًا: الاستعجال في كل صباح',
    pleasureHint: 'مثلًا: صباحات هادئة ومخطّط لها',
    add: 'أضف صفًا',
    cross: 'اشطب الألم',
    crossed: 'من الآن فصاعدًا، وجّه كل انتباهك وطاقتك نحو عمود المتعة. فكلما كانت أهدافك أوضح، بلغتها أسرع.',
    pick: 'اختر واحدًا لتحوّله إلى هدف لأربعين يومًا',
    use: 'اجعله خطتي لأربعين يومًا',
    footer: 'miladebrahimi.me · Self‑Coaching Blueprint، الصفحات ٧٥–٧٨',
  },
};
