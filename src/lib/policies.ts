/** AdSense-ready policy pages, EN + AR. Real practices only, no placeholders. */
export interface PolicySection { h: string; p: string[] }
export interface Policy {
  title: string; desc: string; h1: string; updated: string;
  sections: PolicySection[];
}
export type PolicySlug = 'privacy' | 'terms' | 'cookies' | 'disclaimer' | 'contact' | 'editorial-policy';

const UPDATED_EN = 'Last updated: 20 December 2026';
const UPDATED_AR = 'آخر تحديث: 20 ديسمبر 2026';
const EMAIL = '<a href="mailto:hello@dohapulse.com">hello@dohapulse.com</a>';

export const POLICIES: Record<PolicySlug, { en: Policy; ar: Policy }> = {
  privacy: {
    en: {
      title: 'Privacy Policy | DohaPulse',
      desc: 'How DohaPulse handles data: Google Analytics cookies, geolocation only when you tap, the installable app, and your rights.',
      h1: 'Privacy Policy', updated: UPDATED_EN,
      sections: [
        { h: 'Who we are', p: [`DohaPulse (dohapulse.com) is an independent guide to public EV charging in Qatar. It is not affiliated with Kahramaa, Tarsheed, WOQOD or any government body. Questions about this policy: ${EMAIL}.`] },
        { h: 'What we collect', p: [
          'We do not ask you to create an account, and we do not collect names, phone numbers or payment details on this site.',
          'Like most websites, our hosting and analytics record technical data automatically: pages visited, approximate region, device and browser type, and referring page. This is used in aggregate to understand which station pages and guides are useful.',
        ] },
        { h: 'Google Analytics', p: [
          'We use Google Analytics 4 to measure visits. Google Analytics sets cookies (such as _ga) and processes usage data on our behalf. We use it to see aggregate traffic, not to identify individual visitors. You can block or delete these cookies in your browser settings, or use Google\u2019s opt-out add-on. See <a href="https://policies.google.com/privacy" rel="noopener">Google\u2019s Privacy Policy</a> and <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses data from sites that use its services</a>.',
          'We also use Google Search Console, which reports search queries and indexing status to us in aggregate. It does not give us personal data about individual searchers.',
        ] },
        { h: 'Advertising', p: ['We may show advertising through Google AdSense. Google and its partners may use cookies to serve ads based on your visits to this and other websites. You can opt out of personalised advertising in <a href="https://adssettings.google.com" rel="noopener">Google Ads Settings</a>, and learn more at <a href="https://policies.google.com/technologies/ads" rel="noopener">Google\u2019s advertising policies</a>. Third-party vendors may also serve ads and use cookies; each vendor\u2019s own privacy policy applies to its processing.'] },
        { h: 'Location data', p: ['The "Charge now near me" and "Near me" features use your device location only when you tap them and grant permission in your browser. Your coordinates are used on your device to sort stations by distance. They are not sent to our servers, not stored by us, and not shared. If you tap Navigate, your chosen maps app receives the destination under its own privacy policy.'] },
        { h: 'Installable app (PWA)', p: ['DohaPulse can be installed as an app. A service worker caches pages and assets on your device so the guide opens fast and works offline. This cache stays on your device; you can clear it any time in your browser or app settings. We cannot see or access it.'] },
        { h: 'Email', p: [`If you email us at ${EMAIL}, we receive your email address and whatever you write. We use it only to reply and to correct station data. We do not add you to a mailing list and do not sell or share your address.`] },
        { h: 'Third parties', p: ['Services that may process data when you use this site: Google (Analytics, Search Console, AdSense, Maps links), OpenFreeMap/OpenStreetMap (map tiles), and our web host. Station data itself comes from public sources credited on each page. We do not sell personal data to anyone.'] },
        { h: 'Your rights', p: [`Depending on where you live, you may have rights to access, correct or delete personal data about you, and to object to certain processing. Since we hold almost no personal data ourselves, most requests are answered by pointing you to the relevant Google controls above. For anything else, email ${EMAIL} and we will respond within 30 days.`] },
        { h: 'Children', p: ['This site is a general-audience driving guide and is not directed at children under 13. We do not knowingly collect data from children.'] },
        { h: 'Changes', p: ['If we change this policy, the date at the top changes and the new version applies from publication. Material changes will be noted on this page.'] },
      ],
    },
    ar: {
      title: 'سياسة الخصوصية | نبض الدوحة',
      desc: 'كيف يتعامل نبض الدوحة مع البيانات: ملفات تعريف ارتباط Google Analytics، والموقع الجغرافي عند النقر فقط، والتطبيق القابل للتثبيت، وحقوقك.',
      h1: 'سياسة الخصوصية', updated: UPDATED_AR,
      sections: [
        { h: 'من نحن', p: [`نبض الدوحة (dohapulse.com) دليل مستقل لشحن السيارات الكهربائية العام في قطر. لا علاقة لنا بكهرماء أو ترشيد أو وقود أو أي جهة حكومية. لأسئلة حول هذه السياسة: ${EMAIL}.`] },
        { h: 'ما الذي نجمعه', p: [
          'لا نطلب منك إنشاء حساب، ولا نجمع الأسماء أو أرقام الهواتف أو بيانات الدفع على هذا الموقع.',
          'كما في معظم المواقع، تسجّل الاستضافة وأدوات التحليل بيانات تقنية تلقائيًا: الصفحات التي تمت زيارتها، والمنطقة التقريبية، ونوع الجهاز والمتصفح، والصفحة المُحيلة. تُستخدم هذه البيانات بصورة مجمّعة لفهم صفحات المحطات والأدلة الأكثر فائدة.',
        ] },
        { h: 'Google Analytics', p: [
          'نستخدم Google Analytics 4 لقياس الزيارات. تضع الخدمة ملفات تعريف ارتباط (مثل _ga) وتعالج بيانات الاستخدام نيابة عنا. نستخدمها لرؤية حركة الزيارات بصورة مجمّعة، لا لتحديد هوية الزوار. يمكنك حظر هذه الملفات أو حذفها من إعدادات متصفحك، أو استخدام إضافة إلغاء الاشتراك من Google. راجع <a href="https://policies.google.com/privacy" rel="noopener">سياسة خصوصية Google</a> و<a href="https://policies.google.com/technologies/partner-sites" rel="noopener">كيف تستخدم Google البيانات من المواقع التي تستخدم خدماتها</a>.',
          'نستخدم أيضًا Google Search Console، الذي يبلّغنا عن عبارات البحث وحالة الفهرسة بصورة مجمّعة، ولا يعطينا بيانات شخصية عن الباحثين الأفراد.',
        ] },
        { h: 'الإعلانات', p: ['قد نعرض إعلانات عبر Google AdSense. قد تستخدم Google وشركاؤها ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك لهذا الموقع ومواقع أخرى. يمكنك إلغاء تفعيل الإعلانات المخصصة من <a href="https://adssettings.google.com" rel="noopener">إعدادات إعلانات Google</a>، ومعرفة المزيد من <a href="https://policies.google.com/technologies/ads" rel="noopener">سياسات إعلانات Google</a>. قد يعرض بائعون خارجيون إعلانات أيضًا ويستخدمون ملفات تعريف ارتباط، وتسري سياسة خصوصية كل بائع على معالجته للبيانات.'] },
        { h: 'بيانات الموقع', p: ['تستخدم ميزتا «اشحن الآن بالقرب مني» و«بالقرب مني» موقع جهازك فقط عند النقر عليهما ومنح الإذن في متصفحك. تُستخدم إحداثياتك على جهازك لترتيب المحطات حسب المسافة، ولا تُرسل إلى خوادمنا ولا نخزّنها ولا نشاركها. وعند النقر على «الاتجاهات» يتلقى تطبيق الخرائط الذي اخترته الوجهة وفق سياسة الخصوصية الخاصة به.'] },
        { h: 'التطبيق القابل للتثبيت', p: ['يمكن تثبيت نبض الدوحة كتطبيق. يخزّن عامل خدمة الصفحات والملفات على جهازك ليفتح الدليل بسرعة ويعمل دون اتصال. يبقى هذا التخزين المؤقت على جهازك، ويمكنك مسحه في أي وقت من إعدادات المتصفح أو التطبيق. لا يمكننا رؤيته أو الوصول إليه.'] },
        { h: 'البريد الإلكتروني', p: [`إذا راسلتنا على ${EMAIL} نتلقى عنوان بريدك وما تكتبه. نستخدمه فقط للرد وتصحيح بيانات المحطات. لا نضيفك إلى قائمة بريدية ولا نبيع عنوانك أو نشاركه.`] },
        { h: 'جهات خارجية', p: ['الخدمات التي قد تعالج البيانات عند استخدامك هذا الموقع: Google (التحليلات وSearch Console وAdSense وروابط الخرائط)، وOpenFreeMap/OpenStreetMap (بلاطات الخريطة)، ومستضيف موقعنا. تأتي بيانات المحطات نفسها من مصادر عامة مذكورة في كل صفحة. لا نبيع البيانات الشخصية لأي جهة.'] },
        { h: 'حقوقك', p: [`بحسب مكان إقامتك، قد يكون لك حق الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها، والاعتراض على بعض المعالجات. وبما أننا لا نحتفظ تقريبًا بأي بيانات شخصية بأنفسنا، تُجاب معظم الطلبات بإرشادك إلى عناصر تحكم Google أعلاه. لأي أمر آخر، راسلنا على ${EMAIL} وسنرد خلال 30 يومًا.`] },
        { h: 'الأطفال', p: ['هذا الموقع دليل قيادة لجمهور عام وليس موجّهًا للأطفال دون 13 عامًا. لا نجمع بيانات من الأطفال عن علم.'] },
        { h: 'التغييرات', p: ['إذا غيّرنا هذه السياسة يتغيّر التاريخ في الأعلى وتسري النسخة الجديدة من تاريخ نشرها. ستُذكر التغييرات الجوهرية في هذه الصفحة.'] },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of Use | DohaPulse',
      desc: 'The terms for using DohaPulse: an independent information guide, acceptable use, and limits of liability.',
      h1: 'Terms of Use', updated: UPDATED_EN,
      sections: [
        { h: 'Using this site', p: ['By using dohapulse.com you agree to these terms. DohaPulse is a free, independent information guide to public EV charging in Qatar. It is not affiliated with Kahramaa, Tarsheed, WOQOD, Tesla or any venue listed, and listing a station is not an endorsement by or of the operator.'] },
        { h: 'Information only', p: ['Station locations, power ratings, connectors, prices, hours and facilities are compiled from public and official sources and checked on the date shown on each page. Chargers break, move and change price. Always confirm live availability and price in the operator\u2019s app (for example Tarsheed or Tesla) before you travel. See our <a href="/disclaimer/">Disclaimer</a>.'] },
        { h: 'Acceptable use', p: ['You may read, share and link to our pages. You may not scrape the site at a rate that degrades it for others, misrepresent our data as live or official, or use the site for anything unlawful. Automated access that respects robots.txt and reasonable rate limits is fine.'] },
        { h: 'Our content and third-party data', p: ['Our text, design and original data compilation belong to DohaPulse. Venue photos are from Wikimedia Commons under the licences credited on each page and on the About page. Map data is © OpenStreetMap contributors (ODbL) via OpenFreeMap; station data includes Open Charge Map (CC BY 4.0) where credited. Trademarks belong to their owners.'] },
        { h: 'External links', p: ['We link to operator apps, venue websites and maps. We do not control those sites and are not responsible for their content, prices or privacy practices.'] },
        { h: 'Liability', p: ['The site is provided "as is" without warranties. To the extent permitted by law, we are not liable for losses arising from relying on station information that turns out to be wrong, incomplete or out of date, including a wasted trip to a charger that is busy, broken or removed. Nothing here limits liability that cannot be limited by law.'] },
        { h: 'Changes', p: ['We may update these terms; the date at the top shows the current version. Continuing to use the site after a change means you accept the updated terms.'] },
        { h: 'Contact', p: [`Questions about these terms: ${EMAIL}.`] },
      ],
    },
    ar: {
      title: 'شروط الاستخدام | نبض الدوحة',
      desc: 'شروط استخدام نبض الدوحة: دليل معلومات مستقل، والاستخدام المقبول، وحدود المسؤولية.',
      h1: 'شروط الاستخدام', updated: UPDATED_AR,
      sections: [
        { h: 'استخدام هذا الموقع', p: ['باستخدامك dohapulse.com فأنت توافق على هذه الشروط. نبض الدوحة دليل معلومات مجاني ومستقل لشحن السيارات الكهربائية العام في قطر. لا علاقة لنا بكهرماء أو ترشيد أو وقود أو Tesla أو أي مكان مدرج، وإدراج محطة لا يعني تأييدًا من المشغّل أو له.'] },
        { h: 'معلومات فقط', p: ['تُجمّع مواقع المحطات وقدراتها وموصلاتها وأسعارها وساعاتها ومرافقها من مصادر عامة ورسمية وتُدقّق في التاريخ الموضّح في كل صفحة. الشواحن تتعطل وتنتقل وتتغير أسعارها. تحقق دائمًا من التوفر والسعر المباشرين في تطبيق المشغّل (مثل ترشيد أو Tesla) قبل التوجه. راجع <a href="/ar/disclaimer/">إخلاء المسؤولية</a>.'] },
        { h: 'الاستخدام المقبول', p: ['يمكنك قراءة صفحاتنا ومشاركتها والربط بها. لا يجوز كشط الموقع بمعدل يضر بالآخرين، أو تقديم بياناتنا على أنها مباشرة أو رسمية، أو استخدام الموقع لأي غرض غير قانوني. الوصول الآلي الذي يحترم robots.txt وحدود معدل معقولة مقبول.'] },
        { h: 'محتوانا وبيانات الجهات الخارجية', p: ['نصوصنا وتصميمنا وتجميعنا الأصلي للبيانات ملك لنبض الدوحة. صور الأماكن من ويكيميديا كومنز بموجب التراخيص المذكورة في كل صفحة وفي صفحة من نحن. بيانات الخريطة © مساهمو OpenStreetMap (ODbL) عبر OpenFreeMap، وتشمل بيانات المحطات Open Charge Map (CC BY 4.0) حيث يُذكر ذلك. العلامات التجارية ملك لأصحابها.'] },
        { h: 'روابط خارجية', p: ['نربط بتطبيقات المشغّلين ومواقع الأماكن والخرائط. لا نتحكم في تلك المواقع ولسنا مسؤولين عن محتواها أو أسعارها أو ممارسات الخصوصية فيها.'] },
        { h: 'المسؤولية', p: ['يُقدّم الموقع «كما هو» دون ضمانات. وبالقدر الذي يسمح به القانون، لسنا مسؤولين عن الخسائر الناشئة عن الاعتماد على معلومات محطة تبيّن أنها خاطئة أو ناقصة أو قديمة، بما في ذلك رحلة ضائعة إلى شاحن مشغول أو معطّل أو مُزال. لا يحدّ أي بند هنا من مسؤولية لا يمكن الحد منها قانونًا.'] },
        { h: 'التغييرات', p: ['قد نحدّث هذه الشروط، ويوضّح التاريخ في الأعلى النسخة الحالية. استمرارك في استخدام الموقع بعد أي تغيير يعني قبولك الشروط المحدّثة.'] },
        { h: 'التواصل', p: [`أسئلة حول هذه الشروط: ${EMAIL}.`] },
      ],
    },
  },
  cookies: {
    en: {
      title: 'Cookie Policy | DohaPulse',
      desc: 'Which cookies DohaPulse uses: Google Analytics, possible AdSense advertising cookies, and how to control them.',
      h1: 'Cookie Policy', updated: UPDATED_EN,
      sections: [
        { h: 'What cookies are', p: ['Cookies are small text files a site stores in your browser. Some are needed for a site to work; others measure visits or personalise advertising.'] },
        { h: 'Cookies we use', p: [
          '<b>Google Analytics 4</b> sets cookies such as _ga and _ga_&lt;id&gt; to distinguish visitors and measure how pages are used, in aggregate. Typical lifetime: up to 2 years.',
          '<b>Google AdSense</b> (if ads are shown) and its partners may set cookies to serve and measure ads, including personalised ads based on your visits to this and other sites.',
          'We do not set our own tracking cookies. Preferences such as admin review decisions are stored in your browser\u2019s local storage on your device only and are never sent to us.',
        ] },
        { h: 'Controlling cookies', p: [
          'You can block or delete cookies in your browser settings; the guide itself works without them. For Google advertising cookies, use <a href="https://adssettings.google.com" rel="noopener">Google Ads Settings</a> to opt out of personalised ads. For Analytics, Google offers a <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">browser opt-out add-on</a>.',
          'See also our <a href="/privacy/">Privacy Policy</a> for how data from these cookies is processed.',
        ] },
        { h: 'Changes', p: ['If the cookies we use change, this page and its date are updated.'] },
      ],
    },
    ar: {
      title: 'سياسة ملفات تعريف الارتباط | نبض الدوحة',
      desc: 'ملفات تعريف الارتباط التي يستخدمها نبض الدوحة: Google Analytics، وملفات إعلانات AdSense المحتملة، وكيفية التحكم فيها.',
      h1: 'سياسة ملفات تعريف الارتباط', updated: UPDATED_AR,
      sections: [
        { h: 'ما ملفات تعريف الارتباط', p: ['ملفات تعريف الارتباط ملفات نصية صغيرة يخزّنها الموقع في متصفحك. بعضها لازم لعمل الموقع، وبعضها يقيس الزيارات أو يخصّص الإعلانات.'] },
        { h: 'الملفات التي نستخدمها', p: [
          'تضع <b>Google Analytics 4</b> ملفات مثل _ga و_ga_&lt;id&gt; لتمييز الزوار وقياس استخدام الصفحات بصورة مجمّعة. مدتها المعتادة: حتى سنتين.',
          'قد تضع <b>Google AdSense</b> (عند عرض الإعلانات) وشركاؤها ملفات لعرض الإعلانات وقياسها، بما فيها الإعلانات المخصصة بناءً على زياراتك لهذا الموقع ومواقع أخرى.',
          'لا نضع ملفات تتبع خاصة بنا. تُخزّن تفضيلات مثل قرارات مراجعة الإدارة في التخزين المحلي لمتصفحك على جهازك فقط ولا تُرسل إلينا أبدًا.',
        ] },
        { h: 'التحكم في الملفات', p: [
          'يمكنك حظر ملفات تعريف الارتباط أو حذفها من إعدادات متصفحك، والدليل نفسه يعمل بدونها. لملفات إعلانات Google، استخدم <a href="https://adssettings.google.com" rel="noopener">إعدادات إعلانات Google</a> لإلغاء الإعلانات المخصصة. وللتحليلات، توفّر Google <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">إضافة إلغاء اشتراك للمتصفح</a>.',
          'راجع أيضًا <a href="/ar/privacy/">سياسة الخصوصية</a> لمعرفة كيفية معالجة بيانات هذه الملفات.',
        ] },
        { h: 'التغييرات', p: ['إذا تغيّرت الملفات التي نستخدمها، تُحدّث هذه الصفحة وتاريخها.'] },
      ],
    },
  },
  disclaimer: {
    en: {
      title: 'Disclaimer | DohaPulse',
      desc: 'Station data accuracy disclaimer: check the operator app for live availability, price and faults before you travel.',
      h1: 'Disclaimer', updated: UPDATED_EN,
      sections: [
        { h: 'Data accuracy', p: [
          'DohaPulse compiles public EV charging information from official announcements, operator listings, Open Charge Map, OpenStreetMap and driver reports. Each station page shows its source and the date sources were last checked. We work to keep it accurate, but we cannot guarantee that every location, power rating, connector count, price, opening hour or facility is correct at the moment you read it.',
          'Where we do not know something, the page says "Not confirmed" rather than guessing. A pin marked approximate points at the venue, not the exact charging bay.',
        ] },
        { h: 'Before you travel', p: ['Chargers go out of service, get busy, move within car parks, and change pricing. Before driving to a charger, check live status and price in the operator\u2019s app: Tarsheed for Kahramaa chargers, the Tesla app for Superchargers, or the venue/operator for others. Do not rely on this site alone if your battery is nearly empty; keep a backup station in mind.'] },
        { h: 'No affiliation', p: ['DohaPulse is independent. We are not Kahramaa, Tarsheed, WOQOD, Tesla, any mall, hotel or government body, and we cannot fix a charger, refund a session or change a price. Contact the operator shown on the station page for those.'] },
        { h: 'Costs and calculators', p: ['Charging cost figures are estimates from the tariffs and assumptions shown in the tool. Your actual bill depends on your tariff, vehicle, battery state and the operator\u2019s pricing at the time.'] },
        { h: 'Report an error', p: [`Found wrong data? Email ${EMAIL} or use the <a href="/contact/">contact page</a>. We check every report and update the page with the date.`] },
      ],
    },
    ar: {
      title: 'إخلاء المسؤولية | نبض الدوحة',
      desc: 'إخلاء مسؤولية دقة بيانات المحطات: تحقق من تطبيق المشغّل لمعرفة التوفر والسعر والأعطال قبل التوجه.',
      h1: 'إخلاء المسؤولية', updated: UPDATED_AR,
      sections: [
        { h: 'دقة البيانات', p: [
          'يجمّع نبض الدوحة معلومات شحن السيارات الكهربائية العام من الإعلانات الرسمية وقوائم المشغّلين وOpen Charge Map وOpenStreetMap وتقارير السائقين. تعرض كل صفحة محطة مصدرها وتاريخ آخر تحقق من المصادر. نعمل على الحفاظ على دقتها، لكن لا يمكننا ضمان صحة كل موقع أو قدرة أو عدد موصلات أو سعر أو ساعة عمل أو مرفق في لحظة قراءتك.',
          'حيث لا نعرف شيئًا، تقول الصفحة «غير مؤكد» بدل التخمين. والدبوس الموصوف بالتقريبي يشير إلى المكان لا إلى موقف الشحن بالضبط.',
        ] },
        { h: 'قبل التوجه', p: ['الشواحن تتعطل وتزدحم وتنتقل داخل المواقف وتتغير أسعارها. قبل القيادة إلى شاحن، تحقق من الحالة والسعر المباشرين في تطبيق المشغّل: ترشيد لشواحن كهرماء، وتطبيق Tesla لمحطات الشحن السريع، أو المكان/المشغّل لغيرها. لا تعتمد على هذا الموقع وحده إذا كانت بطاريتك شبه فارغة، واحتفظ بمحطة بديلة في ذهنك.'] },
        { h: 'لا انتماء', p: ['نبض الدوحة مستقل. لسنا كهرماء أو ترشيد أو وقود أو Tesla أو أي مول أو فندق أو جهة حكومية، ولا يمكننا إصلاح شاحن أو ردّ قيمة جلسة أو تغيير سعر. تواصل مع المشغّل الموضّح في صفحة المحطة لتلك الأمور.'] },
        { h: 'التكاليف والحاسبات', p: ['أرقام تكلفة الشحن تقديرات من التعريفات والافتراضات الموضّحة في الأداة. فاتورتك الفعلية تعتمد على تعريفتك وسيارتك وحالة البطارية وتسعير المشغّل وقت الشحن.'] },
        { h: 'الإبلاغ عن خطأ', p: [`وجدت بيانات خاطئة؟ راسلنا على ${EMAIL} أو استخدم <a href="/ar/contact/">صفحة التواصل</a>. نتحقق من كل بلاغ ونحدّث الصفحة مع ذكر التاريخ.`] },
      ],
    },
  },
  contact: {
    en: {
      title: 'Contact | DohaPulse',
      desc: 'Contact DohaPulse: report wrong station data, a broken charger, or a station we are missing.',
      h1: 'Contact', updated: UPDATED_EN,
      sections: [
        { h: 'Email us', p: [`The fastest way to reach us is email: ${EMAIL}. We read every message and reply to station-data reports after checking them.`] },
        { h: 'Report wrong station data', p: ['Use the form below and it will open your email app with the report ready to send. Tell us the station name, what is wrong (location, power, connectors, price, hours, broken charger), and how you know. A photo of the charger or its screen helps, but never share personal documents or payment details.'] },
        { h: 'What we cannot do', p: ['We are an independent guide, not an operator. We cannot repair chargers, unlock a session, refund a payment or change prices. For those, contact the operator named on the station page, or the venue itself.'] },
        { h: 'Response times', p: ['Station-data reports are checked against sources before we reply, so expect an answer within 2–3 working days. If a charger is dangerous or blocking access, contact the operator or venue directly as well; we cannot dispatch anyone.'] },
        { h: 'Press and partnerships', p: [`For media, data or partnership questions, email ${EMAIL} with "Partnership" in the subject.`] },
      ],
    },
    ar: {
      title: 'تواصل معنا | نبض الدوحة',
      desc: 'تواصل مع نبض الدوحة: أبلغ عن بيانات محطة خاطئة أو شاحن معطّل أو محطة تنقصنا.',
      h1: 'تواصل معنا', updated: UPDATED_AR,
      sections: [
        { h: 'راسلنا بالبريد', p: [`أسرع طريقة للوصول إلينا هي البريد الإلكتروني: ${EMAIL}. نقرأ كل رسالة ونرد على بلاغات بيانات المحطات بعد التحقق منها.`] },
        { h: 'الإبلاغ عن بيانات محطة خاطئة', p: ['استخدم النموذج أدناه وسيفتح تطبيق بريدك مع البلاغ جاهزًا للإرسال. اذكر اسم المحطة وما الخطأ (الموقع أو القدرة أو الموصلات أو السعر أو الساعات أو شاحن معطّل) وكيف عرفت. صورة الشاحن أو شاشته تساعد، لكن لا تشارك أبدًا مستندات شخصية أو بيانات دفع.'] },
        { h: 'ما لا يمكننا فعله', p: ['نحن دليل مستقل، لسنا مشغّلًا. لا يمكننا إصلاح الشواحن أو فتح جلسة أو ردّ دفعة أو تغيير الأسعار. لتلك الأمور تواصل مع المشغّل المذكور في صفحة المحطة أو المكان نفسه.'] },
        { h: 'أوقات الرد', p: ['تُدقّق بلاغات بيانات المحطات مقابل المصادر قبل الرد، لذا توقّع إجابة خلال 2–3 أيام عمل. إذا كان الشاحن خطيرًا أو يعيق الوصول، تواصل مع المشغّل أو المكان مباشرة أيضًا؛ لا يمكننا إرسال أحد.'] },
        { h: 'الصحافة والشراكات', p: [`لأسئلة الإعلام أو البيانات أو الشراكات، راسلنا على ${EMAIL} مع كتابة «شراكة» في الموضوع.`] },
      ],
    },
  },
  'editorial-policy': {
    en: {
      title: 'Editorial and Data Policy | DohaPulse',
      desc: 'How DohaPulse sources, verifies and corrects station data and guides, and how advertising is kept separate.',
      h1: 'Editorial and Data Policy', updated: UPDATED_EN,
      sections: [
        { h: 'How stations get listed', p: ['A station is listed when at least one official or reliable public source confirms it: an operator or venue announcement, Open Charge Map, OpenStreetMap, or consistent driver reports. Candidate stations from data feeds are reviewed by a person before publishing; nothing is auto-published.'] },
        { h: 'Verification labels', p: [
          '<b>Listed</b> means confirmed from sources on the date shown. <b>Checked in person</b> means we visited, photographed the chargers and recorded connectors, power and parking. <b>Not yet confirmed</b> means a source lists it but we have not verified it recently. <b>Drivers report faults</b> means recent reports say some chargers are not working.',
          'Unknown values stay unknown: if we have not confirmed a price, plug count, hours or facility, the page says so instead of estimating.',
        ] },
        { h: 'Photos', p: ['Venue photos come from Wikimedia Commons under free licences, credited on the page, and show the venue rather than the charger unless stated. We do not use scraped map or review photos.'] },
        { h: 'Guides', p: ['Guides explain how charging works in Qatar from official sources such as Kahramaa/Tarsheed announcements and operator documentation, with dates shown. News items link their sources. We correct errors openly and update the date when a guide changes materially.'] },
        { h: 'Advertising and independence', p: ['Advertising (for example Google AdSense) is labelled by the ad network and never influences which stations are listed, their order, or what we write about them. We do not accept payment to list, rank or remove a station. Any future sponsored content will be clearly labelled as sponsored.'] },
        { h: 'Corrections', p: [`Report an error via the <a href="/contact/">contact page</a> or ${EMAIL}. Verified corrections are applied and the station page\u2019s checked date is updated.`] },
      ],
    },
    ar: {
      title: 'السياسة التحريرية وسياسة البيانات | نبض الدوحة',
      desc: 'كيف يصدر نبض الدوحة بيانات المحطات والأدلة ويتحقق منها ويصححها، وكيف تُفصل الإعلانات عن المحتوى.',
      h1: 'السياسة التحريرية وسياسة البيانات', updated: UPDATED_AR,
      sections: [
        { h: 'كيف تُدرج المحطات', p: ['تُدرج المحطة عندما يؤكدها مصدر رسمي أو عام موثوق واحد على الأقل: إعلان مشغّل أو مكان، أو Open Charge Map، أو OpenStreetMap، أو تقارير سائقين متسقة. تُراجع المحطات المرشحة من موجزات البيانات بشريًا قبل النشر، ولا يُنشر شيء تلقائيًا.'] },
        { h: 'علامات التحقق', p: [
          '<b>مدرجة</b> تعني مؤكدة من المصادر في التاريخ الموضّح. <b>تم التحقق منها شخصيًا</b> تعني أننا زرناها وصوّرنا الشواحن وسجّلنا الموصلات والقدرة والمواقف. <b>غير مؤكدة بعد</b> تعني أن مصدرًا يدرجها لكننا لم نتحقق منها مؤخرًا. <b>أعطال حسب السائقين</b> تعني أن تقارير حديثة تفيد بأن بعض الشواحن لا تعمل.',
          'القيم المجهولة تبقى مجهولة: إذا لم نؤكد سعرًا أو عدد مقابس أو ساعات أو مرفقًا، تقول الصفحة ذلك بدل التقدير.',
        ] },
        { h: 'الصور', p: ['صور الأماكن من ويكيميديا كومنز بموجب تراخيص حرة، مع ذكر المصدر في الصفحة، وتُظهر المكان لا الشاحن ما لم يُذكر غير ذلك. لا نستخدم صورًا مكشوطة من الخرائط أو التقييمات.'] },
        { h: 'الأدلة', p: ['تشرح الأدلة كيفية عمل الشحن في قطر من مصادر رسمية مثل إعلانات كهرماء/ترشيد ووثائق المشغّلين، مع ذكر التواريخ. وتربط الأخبار بمصادرها. نصحح الأخطاء علنًا ونحدّث التاريخ عند تغيير الدليل جوهريًا.'] },
        { h: 'الإعلانات والاستقلالية', p: ['تُوسم الإعلانات (مثل Google AdSense) من شبكة الإعلانات ولا تؤثر أبدًا في المحطات المدرجة أو ترتيبها أو ما نكتبه عنها. لا نقبل دفعًا لإدراج محطة أو ترتيبها أو إزالتها. وأي محتوى مدعوم مستقبلًا سيُوسم بوضوح بأنه مدعوم.'] },
        { h: 'التصحيحات', p: [`أبلغ عن خطأ عبر <a href="/ar/contact/">صفحة التواصل</a> أو ${EMAIL}. تُطبّق التصحيحات المؤكدة ويُحدّث تاريخ التحقق في صفحة المحطة.`] },
      ],
    },
  },
};
