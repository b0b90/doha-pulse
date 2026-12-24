import { stations, isFast, type Station } from './stations';
import type { Lang } from './site';

export interface Hub {
  slug: string;
  chip: { en: string; ar: string };
  match: (s: Station) => boolean;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  h1: Record<Lang, string>;
  intro: Record<Lang, string[]>;
  faq: Record<Lang, { q: string; a: string }[]>;
  /** Unique intent block so hubs do not cannibalise each other. {count}/{total} are filled from data. */
  extra?: Record<Lang, { h: string; paras: string[]; links: { href: string; label: string }[] }>;
}

const n = (h: Hub) => stations.filter(h.match).length;

export const HUBS: Hub[] = [
  {
    slug: 'lusail', chip: { en: 'Lusail', ar: 'لوسيل' },
    match: (s) => s.district === 'Lusail',
    title: { en: 'EV charging stations in Lusail', ar: 'محطات شحن السيارات الكهربائية في لوسيل' },
    description: {
      en: 'Public EV chargers in Lusail: Lusail Boulevard, Place Vendôme Mall and Crescent Park, with rated speed, connectors and directions.',
      ar: 'شواحن السيارات الكهربائية العامة في لوسيل: بوليفارد لوسيل وبلاس فاندوم وحديقة الهلال، مع القدرة والموصلات والاتجاهات.',
    },
    h1: { en: 'EV charging in Lusail', ar: 'شحن السيارات الكهربائية في لوسيل' },
    intro: {
      en: [
        'Lusail has four charging sites in our directory: Lusail Boulevard, Place Vendôme Mall, Crescent Park and Lusail Marina Promenade. Be honest with yourself before you drive: on 24 December 2026 we found no official source confirming the Boulevard or Place Vendôme chargers, or any Lusail power rating, so this page is a starting point for the Tarsheed app, not a promise. وين أشحن في لوسيل؟ ابدأ من التطبيق ثم هذه القائمة.',
        'Rated speed is the number on the charger, not a promise. Real delivery depends on your car, battery temperature and state of charge, and live availability is in the Tarsheed app. Each station page below shows what we have verified and when.',
      ],
      ar: [
        'في لوسيل أربع محطات شحن في دليلنا: بوليفارد لوسيل وبلاس فاندوم وحديقة الهلال وممشى مرسى لوسيل. وين أشحن في لوسيل؟ ابدأ من تطبيق ترشيد: في 24 ديسمبر 2026 لم نجد مصدرًا رسميًا يؤكد شاحني البوليفارد أو بلاس فاندوم أو أي قدرة في لوسيل، فهذه الصفحة نقطة بداية لا وعد.',
        'القدرة المعلنة هي الرقم المكتوب على الشاحن وليست وعدًا. السرعة الفعلية تعتمد على سيارتك وحرارة البطارية ونسبة الشحن، والحالة المباشرة في تطبيق ترشيد. صفحة كل محطة بالأسفل توضح ما تحققنا منه ومتى.',
      ],
    },
    faq: {
      en: [
        { q: 'What is the fastest EV charger in Lusail?', a: 'Directories list Lusail Boulevard at 100 kW and Place Vendôme at 60 kW, but we found no official source for either rating on 24 December 2026. Check live status and power in the Tarsheed app before relying on them.' },
        { q: 'Can I charge while shopping in Lusail?', a: 'Yes. Place Vendôme Mall and Lusail Boulevard both put chargers next to shops and restaurants.' },
      ],
      ar: [
        { q: 'ما أسرع شاحن للسيارات الكهربائية في لوسيل؟', a: 'تذكر الأدلة بوليفارد لوسيل بقدرة 100 كيلوواط وبلاس فاندوم بقدرة 60 كيلوواط، لكننا لم نجد مصدرًا رسميًا لأي منهما في 24 ديسمبر 2026. تحقق من الحالة والقدرة في تطبيق ترشيد قبل الاعتماد عليهما.' },
        { q: 'هل يمكنني الشحن أثناء التسوق في لوسيل؟', a: 'نعم. بلاس فاندوم وبوليفارد لوسيل يضعان الشواحن بجوار المتاجر والمطاعم.' },
      ],
    },
  },
  {
    slug: 'fast-dc', chip: { en: 'Fast DC', ar: 'شحن سريع' },
    match: (s) => isFast(s),
    title: { en: 'Fast DC EV chargers in Doha and Qatar (50 kW+)', ar: 'شواحن سريعة DC في الدوحة وقطر (50 كيلوواط فأكثر)' },
    description: {
      en: 'Fast DC EV chargers in Qatar, 50 kW and up, ranked by rated speed: Tesla 250 kW, Katara and The Pearl 180 kW, WOQOD Salwa Road and more.',
      ar: 'كل الشواحن السريعة DC التي نتابعها في الدوحة ولوسيل والريان والوكرة وطريق سلوى بقدرة 50 كيلوواط فأكثر، مرتبة حسب القدرة المعلنة مع الموصلات والموقع والاتجاهات.',
    },
    h1: { en: 'Fast DC chargers in Doha', ar: 'الشواحن السريعة DC في الدوحة' },
    intro: {
      en: [
        '{count} of the {total} sites we track list fast DC at 50 kW or more, from the 250 kW Tesla Supercharger at Doha Festival City down to 50 kW mall, airport and museum chargers. Some ratings are directory-reported and flagged unverified on their station pages; the ranked table below separates confirmed speed from reported speed. On a compatible car, DC charging is roughly 20 to 40 minutes to 80 percent at these ratings, if the charger delivers close to its nameplate.',
        'That last part matters. Drivers regularly report delivery well below the rated number, and one site below currently carries fault reports. Check the Tarsheed or Tesla app for live status before you drive across town, and treat the kW figure here as the ceiling, not the guarantee.',
      ],
      ar: [
        '{count} من المحطات الـ{total} التي نتابعها تدرج شحنًا سريعًا DC بقدرة 50 كيلوواط فأكثر، من محطة تسلا بقدرة 250 كيلوواط في دوحة فيستيفال سيتي إلى شواحن 50 كيلوواط في المولات والمطار والمتاحف. بعض القدرات من الأدلة وموسومة غير مؤكدة في صفحات محطاتها؛ والجدول المرتب بالأسفل يفصل السرعة المؤكدة عن المذكورة. في سيارة متوافقة، الشحن السريع نحو 20 إلى 40 دقيقة للوصول إلى 80 بالمئة إذا سلّم الشاحن قريبًا من قدرته المعلنة.',
        'وهذه النقطة مهمة. يبلغ السائقون بانتظام عن سرعات فعلية أقل بكثير من الرقم المعلن، وإحدى المحطات بالأسفل عليها بلاغات أعطال حاليًا. تحقق من تطبيق ترشيد أو Tesla للحالة المباشرة قبل القيادة عبر المدينة، وعامل رقم الكيلوواط هنا كحد أقصى لا كضمان.',
      ],
    },
    faq: {
      en: [
        { q: 'What is the fastest EV charger in Qatar?', a: 'The Tesla Supercharger at Doha Festival City, rated 250 kW with 12 CCS2 stalls. It currently carries driver fault reports, so check the Tesla app first.' },
        { q: 'How long does fast DC charging take in Doha?', a: 'At 50 to 180 kW, most cars reach about 80 percent in 20 to 40 minutes when the charger delivers near its rated speed. Real delivery is often lower.' },
      ],
      ar: [
        { q: 'ما أسرع شاحن للسيارات الكهربائية في قطر؟', a: 'محطة تسلا للشحن السريع في دوحة فيستيفال سيتي بقدرة معلنة 250 كيلوواط و12 موقف CCS2. عليها حاليًا بلاغات أعطال من السائقين، فتحقق من تطبيق Tesla أولًا.' },
        { q: 'كم يستغرق الشحن السريع DC في الدوحة؟', a: 'عند 50 إلى 180 كيلوواط تصل معظم السيارات إلى نحو 80 بالمئة خلال 20 إلى 40 دقيقة عندما يسلّم الشاحن قريبًا من قدرته المعلنة. السرعة الفعلية غالبًا أقل.' },
      ],
    },
  },
  {
    slug: 'malls', chip: { en: 'Malls', ar: 'المولات' },
    match: (s) => s.areaTag === 'mall',
    title: { en: 'EV charging at malls in Doha and Lusail', ar: 'شحن السيارات الكهربائية في مولات الدوحة ولوسيل' },
    description: {
      en: 'Charge while you shop: EV chargers at Doha Festival City, Place Vendôme, Mall of Qatar and Ezdan Mall Al Wakra, with rated speed where confirmed and directions.',
      ar: 'اشحن أثناء التسوق: شواحن السيارات الكهربائية في دوحة فيستيفال سيتي وبلاس فاندوم وقطر مول وإزدان مول الوكرة، مع القدرة المعلنة حيث تأكدت والاتجاهات.',
    },
    h1: { en: 'EV charging at malls in Doha', ar: 'شحن السيارات الكهربائية في مولات الدوحة' },
    intro: {
      en: [
        'Mall charging is the easiest habit in Doha: park, plug in, and let the shopping do the waiting. Our directory tracks five mall sites across four malls: Doha Festival City, Place Vendôme in Lusail, Mall of Qatar in Al Rayyan and Ezdan Mall in Al Wakrah.',
        'Doha Festival City has two very different options in one mall: the 250 kW Tesla Supercharger (12 stalls) and Kahramaa/Tarsheed charging across 46 bays at up to 50 kW, complimentary at its December 2022 launch. That 50 kW figure corrects older 22 kW listings, including ours. Mall of Qatar (B1 Red Zone) and Ezdan Mall Al Wakra are listed without a published power rating, so check the app.',
      ],
      ar: [
        'الشحن في المولات هو العادة الأسهل في الدوحة: اركن، وصّل الشاحن، ودع التسوق يقوم بالانتظار. يتابع دليلنا خمس محطات في أربعة مولات: دوحة فيستيفال سيتي وبلاس فاندوم في لوسيل وقطر مول في الريان وإزدان مول في الوكرة.',
        'في دوحة فيستيفال سيتي خياران مختلفان تمامًا في مول واحد: محطة تسلا للشحن السريع بقدرة 250 كيلوواط (12 موقفًا) وشحن كهرماء وترشيد في 46 موقفًا بقدرة تصل إلى 50 كيلوواط، وكان مجانيًا عند إطلاقه في ديسمبر 2022. رقم 50 كيلوواط يصحح قوائم أقدم بقدرة 22 كيلوواط، منها قائمتنا. قطر مول (مواقف B1 المنطقة الحمراء) وإزدان مول الوكرة مدرجان دون قدرة منشورة، فتحقق من التطبيق.',
      ],
    },
    faq: {
      en: [
        { q: 'Which Doha malls have EV chargers?', a: 'In our directory: Doha Festival City (Tesla 250 kW plus Kahramaa up to 50 kW across 46 bays), Place Vendôme in Lusail (listed 60 kW, unverified), Mall of Qatar and Ezdan Mall Al Wakra (power not published).' },
      ],
      ar: [
        { q: 'أي مولات الدوحة فيها شواحن سيارات كهربائية؟', a: 'في دليلنا: دوحة فيستيفال سيتي (تسلا 250 كيلوواط إضافة إلى كهرماء حتى 50 كيلوواط في 46 موقفًا) وبلاس فاندوم في لوسيل (مذكور 60 كيلوواط، غير مؤكد) وقطر مول وإزدان مول الوكرة (القدرة غير منشورة).' },
      ],
    },
  },
  {
    slug: 'metro', chip: { en: 'Metro', ar: 'المترو' },
    match: (s) => s.areaTag === 'metro',
    title: { en: 'EV charging at Doha Metro park and ride stations', ar: 'شحن السيارات الكهربائية في مواقف مترو الدوحة' },
    description: {
      en: 'EV charging at Doha Metro park and ride car parks: Qatar University and Legtaifiya, with honest unverified-speed flags and directions.',
      ar: 'شواحن سريعة DC في مواقف مترو الدوحة: جامعة قطر ولقطيفية، مع القدرة المعلنة والاتجاهات.',
    },
    h1: { en: 'EV charging at Metro park and ride', ar: 'شحن السيارات الكهربائية في مواقف المترو' },
    intro: {
      en: [
        'Two Doha Metro park and ride car parks in our directory list chargers: Qatar University on the Red Line and Legtaifiya, where the Red and Green lines meet. Directories rate them 150 kW and 50 kW, but we found no official source for either rating on 24 December 2026, so treat speed and plug as unverified. Metro operating hours are not charger hours.',
        'The pattern that works: drive to the station, plug in, ride the Metro into the city, and come back to a charged car. Both pins mark the station car park rather than the exact bay, so follow the Tarsheed app and on-site signs for the charger row.',
      ],
      ar: [
        'في دليلنا موقفان من مواقف مترو الدوحة فيهما شواحن مدرجة: جامعة قطر على الخط الأحمر ولقطيفية حيث يلتقي الخطان الأحمر والأخضر. تذكر الأدلة قدرتي 150 و50 كيلوواط، لكننا لم نجد مصدرًا رسميًا لأي منهما في 24 ديسمبر 2026، فعامل السرعة والموصل كغير مؤكدين. ساعات المترو ليست ساعات الشاحن.',
        'النمط الذي ينجح: قد إلى المحطة، وصّل الشاحن، اركب المترو إلى المدينة، وعد إلى سيارة مشحونة. العلامتان تشيران إلى موقف المحطة لا إلى موقف الشاحن بالضبط، فاتبع تطبيق ترشيد ولافتات الموقع لصف الشواحن.',
      ],
    },
    faq: {
      en: [
        { q: 'Which Doha Metro stations have EV charging?', a: 'Qatar University and Legtaifiya park and ride car parks in our directory. Their listed 150 kW and 50 kW ratings are unverified in official sources we found; check the Tarsheed app.' },
      ],
      ar: [
        { q: 'أي محطات مترو الدوحة فيها شحن سيارات كهربائية؟', a: 'مواقف جامعة قطر ولقطيفية في دليلنا. قدرتا 150 و50 كيلوواط المذكورتان غير مؤكدتين في مصادر رسمية وجدناها؛ تحقق من تطبيق ترشيد.' },
      ],
    },
  },
  {
    slug: '24-hours', chip: { en: '24 hours', ar: '٢٤ ساعة' },
    match: (s) => s.hours === '24/7',
    title: { en: '24-hour EV charging stations in Doha', ar: 'محطات شحن سيارات كهربائية تعمل على مدار الساعة في الدوحة' },
    description: {
      en: '24-hour EV charging in Qatar: Tesla Supercharger Doha Festival City and WOQOD Sawda Natheel on the Salwa Road, plus what is not confirmed elsewhere.',
      ar: 'شحن سيارات كهربائية على مدار الساعة في قطر: تسلا دوحة فيستيفال سيتي ووقود سودا نثيل على طريق سلوى، وما لم يتأكد في غيرهما.',
    },
    h1: { en: '24-hour EV charging in Doha', ar: 'شحن على مدار الساعة في الدوحة' },
    intro: {
      en: [
        'Only two of the {total} sites we track are confirmed open around the clock: the Tesla Supercharger at Doha Festival City and WOQOD Sawda Natheel on the Salwa Road, whose station is open 24 hours. For the other thirty, charger hours are not yet confirmed, which is not the same as closed; mall and venue hours usually govern access. Hamad Airport is open around the clock, but its charger access hours are not stated, so we do not list it here as confirmed 24-hour charging.',
        'At 2 a.m. with a low battery, that distinction is everything. وين أشحن سيارتي الكهربائية بالليل؟ Start with the two confirmed sites below, check live status in the Tesla or operator app, and if you learn the hours of another station, tell us and we will date-stamp it here.',
      ],
      ar: [
        'محطتان فقط من المحطات الـ{total} التي نتابعها مؤكد أنهما تعملان على مدار الساعة: محطة تسلا للشحن السريع في دوحة فيستيفال سيتي ووقود سودا نثيل على طريق سلوى، ومحطتها مفتوحة 24 ساعة. أما الثلاثون الأخرى فلم تُؤكَّد ساعات شواحنها بعد، وهذا لا يعني أنها مغلقة؛ ساعات المول أو المكان تحكم الدخول عادة. مطار حمد مفتوح على مدار الساعة، لكن ساعات دخول شاحنه غير مذكورة، فلا ندرجه هنا كشحن مؤكد على مدار الساعة.',
        'عند الثانية فجرًا وبطارية منخفضة، هذا الفرق هو كل شيء. ابدأ بالمحطتين المؤكدتين بالأسفل، تحقق من الحالة المباشرة في تطبيق Tesla أو ترشيد، وإذا عرفت ساعات محطة أخرى أخبرنا وسنوثقها هنا بتاريخها.',
      ],
    },
    faq: {
      en: [
        { q: 'Where can I charge an EV at night in Doha?', a: 'The Tesla Supercharger at Doha Festival City is confirmed 24/7 in Doha. On the Salwa Road, WOQOD Sawda Natheel station is open 24 hours. Other charger hours are unconfirmed, not necessarily closed.' },
      ],
      ar: [
        { q: 'أين يمكنني شحن سيارتي الكهربائية ليلًا في الدوحة؟', a: 'محطة تسلا للشحن السريع في دوحة فيستيفال سيتي مؤكدة على مدار الساعة في الدوحة. وعلى طريق سلوى محطة وقود سودا نثيل مفتوحة 24 ساعة. ساعات الشواحن الأخرى غير مؤكدة، وليست بالضرورة مغلقة.' },
      ],
    },
  },
  {
    slug: 'ccs2', chip: { en: 'CCS2', ar: 'CCS2' },
    match: (s) => s.connectors.some((c) => c.type === 'CCS2'),
    title: { en: 'CCS2 EV charging stations in Qatar', ar: 'محطات شحن CCS2 في قطر' },
    description: {
      en: 'CCS2 charging stations in Qatar, plus CHAdeMO, Type 2, GB/T and US-import adapter guidance: which plug your car needs and where it fits.',
      ar: 'الشحن السريع بموصل CCS2 في الدوحة ولوسيل والريان والوكرة وطريق سلوى: كل محطات CCS2 التي نتابعها وقدراتها المعلنة، وما تحتاجه السيارات المستوردة من أمريكا.',
    },
    h1: { en: 'CCS2 charging in Qatar', ar: 'الشحن بموصل CCS2 في قطر' },
    intro: {
      en: [
        'CCS2 is the DC fast-charging plug most Qatar-sold EVs use. {count} of the {total} sites we track list CCS2, but several plug types are directory-reported only and flagged unverified, because official Kahramaa releases rarely state the plug. Darb Al Andalus at The Pearl lists 50 kW CHAdeMO as well as CCS2, and the Mesaimeer solar station lists Combo plus CHAdeMO. This page is about fit, not speed: check your car first, then the station.',
        'If your car came from the US with NACS or CCS1, or from China with GB/T, an adapter is not a casual purchase: it must be rated for DC power, lock properly, and be accepted by the car and charger. We do not recommend a specific adapter or price without a dated official source. Type 2 is the AC plug for home and slower public charging.',
      ],
      ar: [
        'موصل CCS2 هو موصل الشحن السريع DC الذي تستخدمه معظم السيارات الكهربائية المباعة في قطر. {count} من المحطات الـ{total} التي نتابعها تدرج CCS2، لكن أنواع موصلات عدة من الأدلة فقط وموسومة غير مؤكدة، لأن بيانات كهرماء الرسمية نادرًا ما تذكر الموصل. درب الأندلس في اللؤلؤة يدرج CHAdeMO بقدرة 50 كيلوواط إضافة إلى CCS2، ومحطة مسيمير الشمسية تدرج Combo وCHAdeMO. هذه الصفحة عن التوافق لا السرعة: تحقق من سيارتك أولًا ثم المحطة.',
        'إذا جاءت سيارتك من أمريكا بموصل NACS أو CCS1 فستحتاج محولًا جيدًا مصنفًا لقدرة الشاحن، وبعض السيارات تحتاج أيضًا فتح منفذ الشحن من الإعدادات. موصل Type 2 هو معيار التيار المتردد هنا، وتستخدمه المحطتان البطيئتان في الدليل.',
      ],
    },
    faq: {
      en: [
        { q: 'What connector do EV chargers in Qatar use?', a: 'CCS2 for DC fast charging and Type 2 for AC. US-import cars with NACS or CCS1 need an adapter.' },
      ],
      ar: [
        { q: 'ما الموصل الذي تستخدمه شواحن السيارات الكهربائية في قطر؟', a: 'CCS2 للشحن السريع DC وType 2 للتيار المتردد. السيارات المستوردة من أمريكا بموصل NACS أو CCS1 تحتاج محولًا.' },
      ],
    },
  },
  {
    slug: 'kahramaa-tarsheed', chip: { en: 'Kahramaa / Tarsheed', ar: 'كهرماء / ترشيد' },
    match: (s) => s.operator.startsWith('Kahramaa'),
    title: { en: 'Kahramaa Tarsheed EV charging stations in Qatar', ar: 'محطات شحن كهرماء وترشيد في قطر' },
    description: {
      en: 'Kahramaa Tarsheed charging stations across Qatar: how the app, registration, colours and pricing work, plus every Kahramaa site we track.',
      ar: 'شواحن كهرماء وترشيد العامة في الدوحة ولوسيل: المواقع والقدرات المعلنة والموصلات ودور تطبيق ترشيد.',
    },
    h1: { en: 'Kahramaa Tarsheed chargers in Qatar', ar: 'شواحن كهرماء وترشيد في قطر' },
    intro: {
      en: [
        'Almost all public charging in Qatar runs through one operator: Kahramaa, under its Tarsheed programme. {count} of the {total} sites in our directory are Kahramaa/Tarsheed chargers, in Doha, Lusail, Al Rayyan, Al Wakrah and Education City, at malls, metro car parks, landmarks and public buildings. That is a curated subset: Kahramaa figures reported in 2025 put the national network far larger, with different units and dates, so use the Tarsheed app for the full live network.',
        'Live availability and the price for a specific station live in the Tarsheed Smart EV Charging app; there is no single published per-kWh tariff we can honestly print. What this page gives you is the map, the rated speeds and the connectors, checked against public sources on the date shown on each station page.',
      ],
      ar: [
        'معظم الشحن العام في قطر يديره مشغل واحد: كهرماء، ضمن برنامج ترشيد. {count} من المحطات الـ{total} في دليلنا هي شواحن كهرماء وترشيد، في الدوحة ولوسيل والريان والوكرة والمدينة التعليمية، في مولات ومواقف مترو ومعالم ومبانٍ عامة. هذه مجموعة مختارة: أرقام كهرماء المذكورة في 2025 تضع الشبكة الوطنية أكبر بكثير، بوحدات وتواريخ مختلفة، فاستخدم تطبيق ترشيد للشبكة المباشرة الكاملة.',
        'الحالة المباشرة وسعر كل محطة موجودان في تطبيق ترشيد للشحن الذكي؛ لا توجد تعرفة موحدة منشورة لكل كيلوواط/ساعة يمكننا طباعتها بصدق. ما تقدمه هذه الصفحة هو الخريطة والقدرات المعلنة والموصلات، مدققة من المصادر العامة في التاريخ الموضح في صفحة كل محطة.',
      ],
    },
    faq: {
      en: [
        { q: 'How do I use a Tarsheed charger?', a: 'Install the Tarsheed Smart EV Charging app, find the station, and follow its start/stop flow. It shows live availability and the station price.' },
        { q: 'How much does Tarsheed charging cost?', a: 'There is no single published per-kWh tariff. Check the specific station price in the Tarsheed app before charging.' },
      ],
      ar: [
        { q: 'كيف أستخدم شاحن ترشيد؟', a: 'ثبّت تطبيق ترشيد للشحن الذكي، اعثر على المحطة، واتبع خطوات البدء والإيقاف فيه. يعرض التطبيق الحالة المباشرة وسعر المحطة.' },
        { q: 'كم تكلفة الشحن في محطات ترشيد؟', a: 'لا توجد تعرفة موحدة منشورة لكل كيلوواط/ساعة. تحقق من سعر المحطة المحددة في تطبيق ترشيد قبل الشحن.' },
      ],
    },
  },
  {
    slug: 'tesla', chip: { en: 'Tesla', ar: 'Tesla' },
    match: (s) => s.operator === 'Tesla',
    title: { en: 'Tesla Supercharger in Doha, Qatar', ar: 'محطة تسلا للشحن السريع في الدوحة، قطر' },
    description: {
      en: 'The Tesla Supercharger at Doha Festival City: 12 CCS2 stalls up to 250 kW, open 24/7, current fault reports, and alternatives nearby.',
      ar: 'محطة تسلا للشحن السريع في دوحة فيستيفال سيتي: 12 موقف CCS2 بقدرة تصل إلى 250 كيلوواط، تعمل على مدار الساعة، بلاغات الأعطال الحالية والبدائل القريبة.',
    },
    h1: { en: 'Tesla Supercharging in Doha', ar: 'الشحن السريع من تسلا في الدوحة' },
    intro: {
      en: [
        'Doha has one Tesla Supercharger site in our directory: twelve CCS2 stalls at Doha Festival City, rated up to 250 kW and open 24/7. It is the fastest charger we track in Qatar, and because the stalls are CCS2, it serves more than Teslas where the car and payment flow allow.',
        'Honest status: driver check-ins in November 2026 reported several stalls out of order, and no fresh official status was found on 24 December 2026. Look at live stall status in the Tesla app before you go. Temporary free Supercharging was reported from 17 March 2026 with no announced end date; current price is unconfirmed. If it is down, the same mall has Kahramaa charging up to 50 kW across 46 bays.',
      ],
      ar: [
        'في الدوحة موقع واحد لمحطة تسلا للشحن السريع في دليلنا: اثنا عشر موقف CCS2 في دوحة فيستيفال سيتي، بقدرة معلنة تصل إلى 250 كيلوواط وتعمل على مدار الساعة. هي أسرع شاحن نتتبعه في قطر، ولأن مواقفها بموصل CCS2 فهي تخدم أكثر من سيارات تسلا حيث تسمح السيارة وطريقة الدفع.',
        'الحالة بصدق: أبلغ سائقون في نوفمبر 2026 عن تعطل عدة مواقف، ولم نجد حالة رسمية أحدث في 24 ديسمبر 2026. انظر حالة المواقف المباشرة في تطبيق Tesla قبل الذهاب. أُبلغ عن شحن مجاني مؤقت من 17 مارس 2026 دون تاريخ انتهاء معلن؛ والسعر الحالي غير مؤكد. إذا كانت متعطلة، ففي المول نفسه شحن كهرماء حتى 50 كيلوواط في 46 موقفًا.',
      ],
    },
    faq: {
      en: [
        { q: 'Where is the Tesla Supercharger in Doha?', a: 'Doha Festival City, 12 CCS2 stalls rated up to 250 kW, open 24/7. Check the Tesla app for live stall status; fault reports are outstanding.' },
      ],
      ar: [
        { q: 'أين محطة تسلا للشحن السريع في الدوحة؟', a: 'دوحة فيستيفال سيتي، 12 موقف CCS2 بقدرة معلنة تصل إلى 250 كيلوواط وتعمل على مدار الساعة. تحقق من تطبيق Tesla لحالة المواقف المباشرة؛ بلاغات الأعطال ما تزال قائمة.' },
      ],
    },
  },
];

export const hubStations = (hub: Hub) => stations.filter(hub.match);
export const hubCount = n;

// WOQOD hub (added 24 Dec 2026): branded list intent WOQOD's own page does not answer.
HUBS.push({
  slug: 'woqod', chip: { en: 'WOQOD', ar: 'وقود' },
  match: (s) => s.operator.includes('WOQOD'),
  title: { en: 'WOQOD EV charging stations in Qatar', ar: 'محطات شحن وقود للسيارات الكهربائية في قطر' },
  description: {
    en: 'Which WOQOD petrol stations have EV chargers? The Salwa Road sites we track, what WOQOD itself reports (22-25 chargers at 19 stations), and app checks.',
    ar: 'أي محطات وقود فيها شواحن سيارات كهربائية؟ محطتا طريق سلوى في دليلنا، وما تذكره وقود نفسها، وكيف تتحقق من التطبيق.',
  },
  h1: { en: 'WOQOD EV charging in Qatar', ar: 'شحن السيارات الكهربائية في وقود' },
  intro: {
    en: [
      'Not every WOQOD petrol station has a charger, whatever older lists say. WOQOD\'s own WOQOD Charge page describes 22 EV chargers across 19 petrol stations, while its results release for the nine months to 30 September 2025 says 25 chargers in 19 stations with Kahramaa. We publish both figures with their dates instead of picking one.',
      'Our directory currently tracks {count} WOQOD sites, both on the Salwa Road toward the Saudi border: Bu Samra and Sawda Natheel. Their 150 kW detail comes from Open Charge Map records last verified in September 2023, so treat speed and plug as stale and check the operator app. Sawda Natheel station itself is open 24 hours.',
    ],
    ar: [
      'ليست كل محطة وقود فيها شاحن، مهما قالت القوائم القديمة. تصف صفحة وقود الرسمية 22 شاحنًا في 19 محطة وقود، بينما يقول بيان نتائجها لتسعة أشهر حتى 30 سبتمبر 2025 إن هناك 25 شاحنًا في 19 محطة مع كهرماء. ننشر الرقمين بتاريخيهما بدل اختيار واحد.',
      'يتابع دليلنا حاليًا {count} من محطات وقود، وكلتاهما على طريق سلوى باتجاه الحدود السعودية: بو سمرة وسودا نثيل. تفاصيل 150 كيلوواط من سجلات Open Charge Map آخر تحقق منها في سبتمبر 2023، فعامل السرعة والموصل كقديمين وتحقق من تطبيق المشغل. محطة سودا نثيل نفسها مفتوحة على مدار الساعة.',
    ],
  },
  faq: {
    en: [
      { q: 'Which WOQOD stations have EV chargers?', a: 'WOQOD reports chargers at 19 petrol stations (22 chargers on its service page; 25 in its September 2025 results release). In our directory: Bu Samra and Sawda Natheel on the Salwa Road.' },
      { q: 'How fast are WOQOD chargers?', a: 'The two Salwa Road sites list 150 kW CCS2 in Open Charge Map records last verified in September 2023. That detail is stale; check the operator app for current power and status.' },
    ],
    ar: [
      { q: 'أي محطات وقود فيها شواحن سيارات كهربائية؟', a: 'تذكر وقود شواحن في 19 محطة وقود (22 شاحنًا في صفحة الخدمة؛ 25 في بيان نتائج سبتمبر 2025). في دليلنا: بو سمرة وسودا نثيل على طريق سلوى.' },
      { q: 'ما سرعة شواحن وقود؟', a: 'تدرج محطتا طريق سلوى 150 كيلوواط CCS2 في سجلات Open Charge Map آخر تحقق منها في سبتمبر 2023. هذه التفاصيل قديمة؛ تحقق من تطبيق المشغل للقدرة والحالة الحاليتين.' },
    ],
  },
});

// Unique intent blocks per hub.
const EXTRA: Record<string, Hub['extra']> = {
  lusail: {
    en: { h: 'Charging in Lusail, honestly', paras: ['Lusail is where our data is weakest, and we would rather say so than copy a list. Marhaba lists Crescent Park and Lusail Marina Promenade; Lusail City promoted stations along the promenade and elsewhere in September 2026. For the Boulevard and Place Vendôme, no official confirmation was found. If you live in Lusail, your reliable plan is the Tarsheed app plus a backup in Doha, such as Katara or Doha Festival City.'], links: [{ href: '/stations/katara-cultural-village/', label: 'Katara 180 kW station' }, { href: '/guides/tarsheed-smart-ev-app-guide/', label: 'Tarsheed app guide' }] },
    ar: { h: 'الشحن في لوسيل بصدق', paras: ['لوسيل هي حيث بياناتنا أضعف، ونفضّل قول ذلك على نسخ قائمة. تدرج مرحبا حديقة الهلال وممشى مرسى لوسيل؛ وروّجت مدينة لوسيل لمحطات على الممشى وأماكن أخرى في سبتمبر 2026. أما البوليفارد وبلاس فاندوم فلم نجد تأكيدًا رسميًا لهما. إذا كنت تسكن لوسيل فخطتك الموثوقة هي تطبيق ترشيد مع بديل في الدوحة مثل كتارا أو دوحة فيستيفال سيتي.'], links: [{ href: '/stations/katara-cultural-village/', label: 'محطة كتارا 180 كيلوواط' }, { href: '/guides/tarsheed-smart-ev-app-guide/', label: 'دليل تطبيق ترشيد' }] },
  },
  'fast-dc': {
    en: { h: 'Fastest charger in Qatar, ranked', paras: ['The table below ranks every fast site by listed rating and flags unverified ratings, because a directory number is not a promise. The confirmed top end is Tesla at 250 kW, then Katara and The Pearl at 180 kW. Your car may charge slower than any of these: battery temperature, state of charge and the car\'s own limit decide the real curve.'], links: [{ href: '/guides/ev-charging-stations-qatar-where-to-charge/', label: 'Where to charge in Qatar, by area' }, { href: '/tools/charging-cost/', label: 'Charging cost calculator' }] },
    ar: { h: 'أسرع شاحن في قطر، مرتبًا', paras: ['يرتب الجدول بالأسفل كل محطة سريعة حسب قدرتها المذكورة ويوسم غير المؤكدة، لأن رقم الدليل ليس وعدًا. القمة المؤكدة هي تسلا بقدرة 250 كيلوواط، ثم كتارا واللؤلؤة بقدرة 180 كيلوواط. قد تشحن سيارتك أبطأ من أي منها: حرارة البطارية ونسبة الشحن وحد السيارة نفسه يقررون المنحنى الحقيقي.'], links: [{ href: '/guides/ev-charging-stations-qatar-where-to-charge/', label: 'وين أشحن في قطر حسب المنطقة' }, { href: '/tools/charging-cost/', label: 'حاسبة تكلفة الشحن' }] },
  },
  malls: {
    en: { h: 'Mall charging etiquette', paras: ['Destination charging works when the car finishes about when you do. Do not leave a car on a 50 kW charger for a three-hour film after it hits 80 percent, and move when the app says the session ended. Parking charges and Friday prayer closures are separate from charging: Mall of Qatar closes Friday 11:30-13:00, for example.'], links: [{ href: '/guides/ev-charging-hamad-airport-malls-hotels-doha/', label: 'Airport, mall and hotel charging guide' }] },
    ar: { h: 'آداب الشحن في المولات', paras: ['ينجح شحن الوجهة عندما تنتهي السيارة مع انتهائك تقريبًا. لا تترك سيارة على شاحن 50 كيلوواط لفيلم من ثلاث ساعات بعد وصولها إلى 80 بالمئة، وحرّكها عندما يقول التطبيق إن الجلسة انتهت. رسوم المواقف وإغلاق صلاة الجمعة منفصلان عن الشحن: قطر مول يغلق الجمعة 11:30-13:00 مثلًا.'], links: [{ href: '/guides/ev-charging-hamad-airport-malls-hotels-doha/', label: 'دليل شحن المطار والمولات والفنادق' }] },
  },
  metro: {
    en: { h: 'Park, charge, ride', paras: ['The useful pattern is a commute, not a top-up: plug in at the park and ride, take the Metro, and return to a charged car. That only works if the charger is live and your return time fits the session, so check the Tarsheed app first. Qatar Rail is 105 inside Qatar for Metro questions; charger faults are a Kahramaa matter on 991.'], links: [{ href: '/guides/tarsheed-smart-ev-app-guide/', label: 'Tarsheed app: colours and faults' }] },
    ar: { h: 'اركن واشحن واركب', paras: ['النمط المفيد هو التنقل اليومي لا الشحن السريع العابر: وصّل الشاحن في الموقف، اركب المترو، وعد إلى سيارة مشحونة. ينجح ذلك فقط إذا كان الشاحن يعمل ووقت عودتك يناسب الجلسة، فتحقق من تطبيق ترشيد أولًا. قطر للسكك الحديدية 105 داخل قطر لأسئلة المترو؛ وأعطال الشواحن عند كهرماء على 991.'], links: [{ href: '/guides/tarsheed-smart-ev-app-guide/', label: 'تطبيق ترشيد: الألوان والأعطال' }] },
  },
  '24-hours': {
    en: { h: 'Your 2 a.m. plan', paras: ['Check live status before you move: a confirmed 24-hour site with fault reports is still a gamble. In Doha that means the Tesla app for Festival City; on the Salwa Road, Sawda Natheel is a full petrol station open around the clock, which is why it matters for border runs. Everything else on this site has unconfirmed charger hours until a venue or operator states them.'], links: [{ href: '/stations/tesla-supercharger-doha-festival-city/', label: 'Tesla Supercharger station page' }, { href: '/stations/woqod-sawda-natheel-salwa-road/', label: 'WOQOD Sawda Natheel station page' }] },
    ar: { h: 'خطتك عند الثانية فجرًا', paras: ['تحقق من الحالة المباشرة قبل التحرك: محطة مؤكدة على مدار الساعة وعليها بلاغات أعطال تبقى مقامرة. في الدوحة يعني ذلك تطبيق Tesla لدوحة فيستيفال سيتي؛ وعلى طريق سلوى سودا نثيل محطة وقود كاملة مفتوحة على مدار الساعة، ولهذا تهم رحلات الحدود. كل ما عداهما في هذا الموقع ساعات شواحنه غير مؤكدة حتى يذكرها المكان أو المشغل.'], links: [{ href: '/stations/tesla-supercharger-doha-festival-city/', label: 'صفحة محطة تسلا للشحن السريع' }, { href: '/stations/woqod-sawda-natheel-salwa-road/', label: 'صفحة محطة وقود سودا نثيل' }] },
  },
  ccs2: {
    en: { h: 'Adapters: CCS1, NACS and GB/T', paras: ['Imported cars are where Qatar charging gets expensive to guess. A GB/T-to-CCS2 or NACS-to-CCS2 adapter must carry DC current safely, lock to both sides and talk to the car; a cheap adapter that fails any of those is not a bargain. Ask the seller for the rated current, temperature protection and a written return terms, and test at low power first. Our connector guide explains the plugs without selling you one.'], links: [{ href: '/guides/ccs2-chademo-type-2-connectors-qatar/', label: 'CCS2, CHAdeMO and Type 2 explained' }, { href: '/guides/byd-charging-qatar/', label: 'Charging a BYD in Qatar' }] },
    ar: { h: 'المحولات: CCS1 وNACS وGB/T', paras: ['السيارات المستوردة هي حيث يصبح التخمين في شحن قطر مكلفًا. محول GB/T إلى CCS2 أو NACS إلى CCS2 يجب أن يحمل تيار DC بأمان ويثبت في الطرفين ويتواصل مع السيارة؛ والمحول الرخيص الذي يفشل في أي منها ليس صفقة. اطلب من البائع التيار المصنف والحماية من الحرارة وشروط إرجاع مكتوبة، وجرّب بقدرة منخفضة أولًا. دليل الموصلات عندنا يشرح المقابس دون أن يبيعك واحدًا.'], links: [{ href: '/guides/ccs2-chademo-type-2-connectors-qatar/', label: 'شرح CCS2 وCHAdeMO وType 2' }, { href: '/guides/byd-charging-qatar/', label: 'شحن BYD في قطر' }] },
  },
  'kahramaa-tarsheed': {
    en: { h: 'Using Tarsheed, step by step', paras: ['Register in the Tarsheed Smart EV Charging app with National Authentication (Tawtheeq) or email, add your vehicle, then read the map colours: green available, orange in use, grey maintenance. Price is shown per station in the app; no single published per-kWh tariff was found on 24 December 2026. Faults: Kahramaa 991, WhatsApp 3030 3991.'], links: [{ href: '/guides/tarsheed-smart-ev-app-guide/', label: 'Full Tarsheed app guide' }, { href: '/guides/ev-charging-cost-qatar-free-or-paid/', label: 'Is charging free in Qatar?' }] },
    ar: { h: 'استخدام ترشيد خطوة بخطوة', paras: ['سجّل في تطبيق ترشيد للشحن الذكي بالتوثيق الوطني أو البريد الإلكتروني، أضف سيارتك، ثم اقرأ ألوان الخريطة: الأخضر متاح والبرتقالي قيد الاستخدام والرمادي صيانة. السعر يظهر لكل محطة في التطبيق؛ ولم نجد تعرفة موحدة منشورة لكل كيلوواط/ساعة في 24 ديسمبر 2026. الأعطال: كهرماء 991، واتساب 3030 3991.'], links: [{ href: '/guides/tarsheed-smart-ev-app-guide/', label: 'دليل تطبيق ترشيد الكامل' }, { href: '/guides/ev-charging-cost-qatar-free-or-paid/', label: 'هل الشحن مجاني في قطر؟' }] },
  },
  tesla: {
    en: { h: 'Tesla owners: the daily reality', paras: ['One Supercharger site cannot be your whole charging plan. Most Tesla charging in Qatar will be home AC under Kahramaa approval rules, or Kahramaa public chargers with a CCS2 plug. Keep the Supercharger for fast top-ups, check stall status in the Tesla app, and remember the same mall\'s 46 Kahramaa bays are the backup when stalls are down.'], links: [{ href: '/guides/tesla-charging-qatar-supercharger-guide/', label: 'Tesla charging in Qatar guide' }, { href: '/stations/doha-festival-city-kahramaa/', label: 'Kahramaa chargers at the same mall' }] },
    ar: { h: 'مالكو تسلا: الواقع اليومي', paras: ['موقع واحد للشحن السريع لا يمكن أن يكون خطتك الكاملة. معظم شحن تسلا في قطر سيكون AC في المنزل ضمن قواعد موافقة كهرماء، أو شواحن كهرماء العامة بموصل CCS2. احتفظ بالشاحن السريع للشحنات السريعة، تحقق من حالة المواقف في تطبيق Tesla، وتذكر أن مواقف كهرماء الـ46 في المول نفسه هي البديل عند تعطل المواقف.'], links: [{ href: '/guides/tesla-charging-qatar-supercharger-guide/', label: 'دليل شحن تسلا في قطر' }, { href: '/stations/doha-festival-city-kahramaa/', label: 'شواحن كهرماء في المول نفسه' }] },
  },
  woqod: {
    en: { h: 'Forecourt charging', paras: ['Charge where you used to fill up is a good habit on long roads, especially the Salwa Road run to the border. It is not yet a city network in our data: we track two WOQOD sites, and WOQOD itself reports chargers at 19 stations nationally. If your local WOQOD has a charger we do not list, tell us the station name and we will check it.'], links: [{ href: '/guides/woqod-ev-charging-stations-guide/', label: 'WOQOD Charge guide' }, { href: '/news/woqod-25-ev-chargers-19-stations-2025/', label: 'WOQOD reports 25 chargers' }] },
    ar: { h: 'الشحن في محطة الوقود', paras: ['اشحن حيث كنت تملأ الوقود عادة جيدة على الطرق الطويلة، خاصة طريق سلوى إلى الحدود. ليست بعد شبكة مدينة في بياناتنا: نتابع محطتي وقود، وتذكر وقود نفسها شواحن في 19 محطة وطنيًا. إذا كان في محطة وقود قربك شاحن لا ندرجه، أخبرنا باسم المحطة وسنتحقق منه.'], links: [{ href: '/guides/woqod-ev-charging-stations-guide/', label: 'دليل شحن وقود' }, { href: '/news/woqod-25-ev-chargers-19-stations-2025/', label: 'وقود تذكر 25 شاحنًا' }] },
  },
};
for (const h of HUBS) if (EXTRA[h.slug]) h.extra = EXTRA[h.slug];
