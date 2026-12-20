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
        'Lusail has four public charging sites in our directory, from a 100 kW DC charger on Lusail Boulevard to slower AC charging at Crescent Park, plus Lusail Marina Promenade. They sit in places you would go anyway: the boulevard, a mall, a park and the marina, so the charge can happen while you shop, eat or walk.',
        'Rated speed is the number on the charger, not a promise. Real delivery depends on your car, battery temperature and state of charge, and live availability is in the Tarsheed app. Each station page below shows what we have verified and when.',
      ],
      ar: [
        'في لوسيل أربع محطات شحن عامة في دليلنا، من شاحن سريع بقدرة 100 كيلوواط في بوليفارد لوسيل إلى شحن أبطأ بالتيار المتردد في حديقة الهلال، إضافة إلى ممشى مرسى لوسيل. تقع في أماكن تذهب إليها أصلًا: البوليفارد ومول وحديقة والمرسى، فيمكنك الشحن أثناء التسوق أو الأكل أو المشي.',
        'القدرة المعلنة هي الرقم المكتوب على الشاحن وليست وعدًا. السرعة الفعلية تعتمد على سيارتك وحرارة البطارية ونسبة الشحن، والحالة المباشرة في تطبيق ترشيد. صفحة كل محطة بالأسفل توضح ما تحققنا منه ومتى.',
      ],
    },
    faq: {
      en: [
        { q: 'What is the fastest EV charger in Lusail?', a: 'Lusail Boulevard, rated at 100 kW DC with CCS2. Place Vendôme Mall is rated 60 kW and Crescent Park is 22 kW AC.' },
        { q: 'Can I charge while shopping in Lusail?', a: 'Yes. Place Vendôme Mall and Lusail Boulevard both put chargers next to shops and restaurants.' },
      ],
      ar: [
        { q: 'ما أسرع شاحن للسيارات الكهربائية في لوسيل؟', a: 'بوليفارد لوسيل بقدرة معلنة 100 كيلوواط DC بموصل CCS2. بلاس فاندوم بقدرة 60 كيلوواط وحديقة الهلال 22 كيلوواط AC.' },
        { q: 'هل يمكنني الشحن أثناء التسوق في لوسيل؟', a: 'نعم. بلاس فاندوم وبوليفارد لوسيل يضعان الشواحن بجوار المتاجر والمطاعم.' },
      ],
    },
  },
  {
    slug: 'fast-dc', chip: { en: 'Fast DC', ar: 'شحن سريع' },
    match: (s) => isFast(s),
    title: { en: 'Fast DC EV chargers in Doha and Qatar (50 kW+)', ar: 'شواحن سريعة DC في الدوحة وقطر (50 كيلوواط فأكثر)' },
    description: {
      en: 'Every fast DC charger we track in Doha, Lusail, Al Rayyan, Al Wakrah and on the Salwa Road, 50 kW and up, ranked by rated speed with connectors, location and directions.',
      ar: 'كل الشواحن السريعة DC التي نتابعها في الدوحة ولوسيل والريان والوكرة وطريق سلوى بقدرة 50 كيلوواط فأكثر، مرتبة حسب القدرة المعلنة مع الموصلات والموقع والاتجاهات.',
    },
    h1: { en: 'Fast DC chargers in Doha', ar: 'الشواحن السريعة DC في الدوحة' },
    intro: {
      en: [
        'Seventeen of the thirty-two public sites we track are confirmed fast DC, rated from 50 kW to the 250 kW Tesla Supercharger at Doha Festival City, including two 150 kW WOQOD sites on the Salwa Road toward the Saudi border. On a compatible car, DC charging is the difference between a coffee stop and an afternoon: roughly 20 to 40 minutes to 80 percent at these ratings, if the charger delivers close to its nameplate.',
        'That last part matters. Drivers regularly report delivery well below the rated number, and one site below currently carries fault reports. Check the Tarsheed or Tesla app for live status before you drive across town, and treat the kW figure here as the ceiling, not the guarantee.',
      ],
      ar: [
        'سبع عشرة من المحطات العامة الاثنتين والثلاثين التي نتابعها هي شحن سريع DC مؤكد، بقدرات من 50 كيلوواط إلى محطة تسلا للشحن السريع بقدرة 250 كيلوواط في دوحة فيستيفال سيتي، منها محطتا وقود بقدرة 150 كيلوواط على طريق سلوى باتجاه الحدود السعودية. في سيارة متوافقة، الشحن السريع هو الفرق بين توقف لقهوة وبين عصر كامل: نحو 20 إلى 40 دقيقة للوصول إلى 80 بالمئة بهذه القدرات، إذا سلّم الشاحن قريبًا من قدرته المعلنة.',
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
    h1: { en: 'EV charging at malls', ar: 'شحن السيارات الكهربائية في المولات' },
    intro: {
      en: [
        'Mall charging is the easiest habit in Doha: park, plug in, and let the shopping do the waiting. Our directory tracks five mall sites across four malls: Doha Festival City, Place Vendôme in Lusail, Mall of Qatar in Al Rayyan and Ezdan Mall in Al Wakrah.',
        'Doha Festival City has two very different options in one car park: the 250 kW Tesla Supercharger and slower 22 kW AC chargers from Kahramaa. Pick DC when you are in a hurry, AC when the mall trip will take hours anyway.',
      ],
      ar: [
        'الشحن في المولات هو العادة الأسهل في الدوحة: اركن، وصّل الشاحن، ودع التسوق يقوم بالانتظار. يتابع دليلنا خمس محطات في أربعة مولات: دوحة فيستيفال سيتي وبلاس فاندوم في لوسيل وقطر مول في الريان وإزدان مول في الوكرة.',
        'في دوحة فيستيفال سيتي خياران مختلفان تمامًا في موقف واحد: محطة تسلا للشحن السريع بقدرة 250 كيلوواط وشواحن كهرماء الأبطأ بقدرة 22 كيلوواط AC. اختر الشحن السريع عندما تكون مستعجلًا، والبطيء عندما ستستغرق زيارة المول ساعات أصلًا.',
      ],
    },
    faq: {
      en: [
        { q: 'Which Doha malls have EV chargers?', a: 'In our directory: Doha Festival City (Tesla Supercharger 250 kW plus Kahramaa 22 kW AC), Place Vendôme Mall in Lusail (60 kW DC), Mall of Qatar and Ezdan Mall Al Wakra (power not yet confirmed).' },
      ],
      ar: [
        { q: 'أي مولات الدوحة فيها شواحن سيارات كهربائية؟', a: 'في دليلنا: دوحة فيستيفال سيتي (تسلا للشحن السريع 250 كيلوواط إضافة إلى كهرماء 22 كيلوواط AC) وبلاس فاندوم في لوسيل (60 كيلوواط DC) وقطر مول وإزدان مول الوكرة (القدرة غير مؤكدة بعد).' },
      ],
    },
  },
  {
    slug: 'metro', chip: { en: 'Metro', ar: 'المترو' },
    match: (s) => s.areaTag === 'metro',
    title: { en: 'EV charging at Doha Metro park and ride stations', ar: 'شحن السيارات الكهربائية في مواقف مترو الدوحة' },
    description: {
      en: 'Fast DC chargers at Doha Metro park and ride car parks: Qatar University and Legtaifiya, with rated speed and directions.',
      ar: 'شواحن سريعة DC في مواقف مترو الدوحة: جامعة قطر ولقطيفية، مع القدرة المعلنة والاتجاهات.',
    },
    h1: { en: 'EV charging at Metro park and ride', ar: 'شحن السيارات الكهربائية في مواقف المترو' },
    intro: {
      en: [
        'Two Doha Metro park and ride car parks in our directory carry fast DC chargers: Qatar University on the Red Line, rated 150 kW, and Legtaifiya, where the Red and Green lines meet, rated 50 kW.',
        'The pattern that works: drive to the station, plug in, ride the Metro into the city, and come back to a charged car. Both pins mark the station car park rather than the exact bay, so follow the Tarsheed app and on-site signs for the charger row.',
      ],
      ar: [
        'في دليلنا موقفان من مواقف مترو الدوحة فيهما شحن سريع DC: جامعة قطر على الخط الأحمر بقدرة معلنة 150 كيلوواط، ولقطيفية حيث يلتقي الخطان الأحمر والأخضر بقدرة 50 كيلوواط.',
        'النمط الذي ينجح: قد إلى المحطة، وصّل الشاحن، اركب المترو إلى المدينة، وعد إلى سيارة مشحونة. العلامتان تشيران إلى موقف المحطة لا إلى موقف الشاحن بالضبط، فاتبع تطبيق ترشيد ولافتات الموقع لصف الشواحن.',
      ],
    },
    faq: {
      en: [
        { q: 'Which Doha Metro stations have EV charging?', a: 'Qatar University (150 kW DC) and Legtaifiya (50 kW DC) in our directory, both at the park and ride car parks.' },
      ],
      ar: [
        { q: 'أي محطات مترو الدوحة فيها شحن سيارات كهربائية؟', a: 'جامعة قطر (150 كيلوواط DC) ولقطيفية (50 كيلوواط DC) في دليلنا، وكلاهما في مواقف السيارات التابعة للمحطة.' },
      ],
    },
  },
  {
    slug: '24-hours', chip: { en: '24 hours', ar: '٢٤ ساعة' },
    match: (s) => s.hours === '24/7',
    title: { en: '24-hour EV charging stations in Doha', ar: 'محطات شحن سيارات كهربائية تعمل على مدار الساعة في الدوحة' },
    description: {
      en: 'EV chargers in Doha confirmed open 24 hours: Tesla Supercharger Doha Festival City and Hamad International Airport East Car Park.',
      ar: 'شواحن سيارات كهربائية في الدوحة مؤكد أنها تعمل على مدار الساعة: تسلا دوحة فيستيفال سيتي ومواقف مطار حمد الدولي الشرقية.',
    },
    h1: { en: '24-hour EV charging in Doha', ar: 'شحن على مدار الساعة في الدوحة' },
    intro: {
      en: [
        'Only two sites in our directory are confirmed open around the clock: the Tesla Supercharger at Doha Festival City and the chargers at Hamad International Airport East Car Park. For the other fifteen, opening hours are not yet confirmed, which is not the same as closed; mall and venue hours usually govern access.',
        'At 2 a.m. with a low battery, that distinction is everything. Start with the two confirmed sites below, check live status in the Tesla or Tarsheed app, and if you learn the hours of another station, tell us and we will date-stamp it here.',
      ],
      ar: [
        'محطتان فقط في دليلنا مؤكد أنهما تعملان على مدار الساعة: محطة تسلا للشحن السريع في دوحة فيستيفال سيتي وشواحن مواقف مطار حمد الدولي الشرقية. أما الخمس عشرة الأخرى فلم تُؤكَّد ساعات عملها بعد، وهذا لا يعني أنها مغلقة؛ ساعات المول أو المكان تحكم الدخول عادة.',
        'عند الثانية فجرًا وبطارية منخفضة، هذا الفرق هو كل شيء. ابدأ بالمحطتين المؤكدتين بالأسفل، تحقق من الحالة المباشرة في تطبيق Tesla أو ترشيد، وإذا عرفت ساعات محطة أخرى أخبرنا وسنوثقها هنا بتاريخها.',
      ],
    },
    faq: {
      en: [
        { q: 'Where can I charge an EV at night in Doha?', a: 'The Tesla Supercharger at Doha Festival City and Hamad International Airport East Car Park are the two sites confirmed 24/7 in our directory.' },
      ],
      ar: [
        { q: 'أين يمكنني شحن سيارتي الكهربائية ليلًا في الدوحة؟', a: 'محطة تسلا للشحن السريع في دوحة فيستيفال سيتي ومواقف مطار حمد الدولي الشرقية هما المحطتان المؤكدتان على مدار الساعة في دليلنا.' },
      ],
    },
  },
  {
    slug: 'ccs2', chip: { en: 'CCS2', ar: 'CCS2' },
    match: (s) => s.connectors.some((c) => c.type === 'CCS2'),
    title: { en: 'CCS2 EV charging stations in Qatar', ar: 'محطات شحن CCS2 في قطر' },
    description: {
      en: 'CCS2 fast charging in Doha, Lusail, Al Rayyan, Al Wakrah and on the Salwa Road: every CCS2 site we track, rated speeds, and what US-import NACS or CCS1 cars need.',
      ar: 'الشحن السريع بموصل CCS2 في الدوحة ولوسيل والريان والوكرة وطريق سلوى: كل محطات CCS2 التي نتابعها وقدراتها المعلنة، وما تحتاجه السيارات المستوردة من أمريكا.',
    },
    h1: { en: 'CCS2 charging in Qatar', ar: 'الشحن بموصل CCS2 في قطر' },
    intro: {
      en: [
        'CCS2 is the DC fast-charging standard in Qatar. Fifteen of the thirty-two sites we track are confirmed to offer it, from 50 kW metro chargers to the 250 kW Tesla Supercharger, and every Kahramaa/Tarsheed fast charger in the directory is CCS2. One site, Darb Al Andalus at The Pearl, also carries a 50 kW CHAdeMO plug.',
        'If your car came from the US with NACS or CCS1, you need a quality adapter rated for the charger power, and some cars also need the charge port unlocked in settings. Type 2 is the AC standard here; the two AC sites in the directory use it.',
      ],
      ar: [
        'موصل CCS2 هو معيار الشحن السريع DC في قطر. خمس عشرة من المحطات الاثنتين والثلاثين التي نتابعها مؤكد أنها توفره، من شواحن المترو بقدرة 50 كيلوواط إلى محطة تسلا بقدرة 250 كيلوواط، وكل شاحن سريع لكهرماء وترشيد في الدليل بموصل CCS2. ومحطة واحدة، درب الأندلس في اللؤلؤة، فيها أيضًا منفذ CHAdeMO بقدرة 50 كيلوواط.',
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
    match: (s) => s.operator.includes('Kahramaa'),
    title: { en: 'Kahramaa Tarsheed EV charging stations in Qatar', ar: 'محطات شحن كهرماء وترشيد في قطر' },
    description: {
      en: 'Kahramaa Tarsheed public chargers in Doha and Lusail: locations, rated speeds, connectors, and how the Tarsheed app fits in.',
      ar: 'شواحن كهرماء وترشيد العامة في الدوحة ولوسيل: المواقع والقدرات المعلنة والموصلات ودور تطبيق ترشيد.',
    },
    h1: { en: 'Kahramaa / Tarsheed chargers', ar: 'شواحن كهرماء / ترشيد' },
    intro: {
      en: [
        'Almost all public charging in Qatar runs through one operator: Kahramaa, under its Tarsheed programme. Twenty-four of the thirty-two sites in our directory are Kahramaa/Tarsheed chargers, at malls, metro car parks, landmarks and public buildings.',
        'Live availability and the price for a specific station live in the Tarsheed Smart EV Charging app; there is no single published per-kWh tariff we can honestly print. What this page gives you is the map, the rated speeds and the connectors, checked against public sources on the date shown on each station page.',
      ],
      ar: [
        'معظم الشحن العام في قطر يديره مشغل واحد: كهرماء، ضمن برنامج ترشيد. أربع وعشرون من المحطات الاثنتين والثلاثين في دليلنا هي شواحن كهرماء وترشيد، في مولات ومواقف مترو ومعالم ومبانٍ عامة.',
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
        'Honest status: recent driver check-ins reported several stalls out of order, and that report has not been cleared by a fresh check. Look at live stall status in the Tesla app before you go. If it is down, the same mall has Kahramaa 22 kW AC charging, and the nearest fast DC alternatives are listed on the station page.',
      ],
      ar: [
        'في الدوحة موقع واحد لمحطة تسلا للشحن السريع في دليلنا: اثنا عشر موقف CCS2 في دوحة فيستيفال سيتي، بقدرة معلنة تصل إلى 250 كيلوواط وتعمل على مدار الساعة. هي أسرع شاحن نتتبعه في قطر، ولأن مواقفها بموصل CCS2 فهي تخدم أكثر من سيارات تسلا حيث تسمح السيارة وطريقة الدفع.',
        'الحالة بصدق: أبلغ سائقون مؤخرًا عن تعطل عدة مواقف، ولم يُلغَ هذا البلاغ بتحقق جديد. انظر حالة المواقف المباشرة في تطبيق Tesla قبل الذهاب. إذا كانت متعطلة، ففي المول نفسه شحن كهرماء بقدرة 22 كيلوواط AC، وأقرب بدائل الشحن السريع مذكورة في صفحة المحطة.',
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
