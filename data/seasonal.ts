import type { Route } from '@/data/routes';

/**
 * GCC holidays and events that drive cross-border travel demand.
 * Each one shows on matching route pages from `showFrom` until `end`, then disappears automatically
 * (route pages revalidate daily). Add next season's events here — dates are YYYY-MM-DD.
 * Islamic-calendar dates are forecasts; keep the "expected" wording until they are announced.
 */
export interface SeasonalEvent {
  id: string;
  name: string;
  /** Human-readable dates shown on the page. */
  dates: string;
  showFrom: string;
  end: string;
  /** Route places this applies to (matched against route.from / route.to); 'all-cross-border' = every border route. */
  places: string[] | 'all-cross-border';
  /** Short paragraph; {to}/{from} are replaced with the route's cities. */
  text: string;
  tips: string[];
  /** Arabic version for /ar/ pages. */
  ar: { name: string; dates: string; text: string; tips: string[] };
}

const UAE = ['Dubai', 'Abu Dhabi'];
const BAHRAIN = ['Bahrain'];
const QATAR = ['Doha, Qatar'];
const KUWAIT = ['Kuwait City'];

export const seasonalEvents: SeasonalEvent[] = [
  {
    id: 'uae-national-day-2026',
    ar: {name: "اليوم الوطني الإماراتي",dates: "2–3 ديسمبر 2026",text: "تحتفل الإمارات باليوم الوطني بالألعاب النارية والفعاليات في دبي وأبوظبي، وتزداد الحركة في منفذ البطحاء – الغويفات بشكل كبير خلال العطلة الطويلة، لذا يصنع التخطيط المسبق فرقًا كبيرًا.",tips: ["احجز مبكرًا، فالسيارات لعطلة نهاية الأسبوع الطويلة تُحجز أولًا.","انطلق في الصباح الباكر لتجنب ساعات الذروة في المنفذ.","جهّز جوازات السفر والتأشيرات لكل المسافرين، بمن فيهم الأطفال."]},
    name: 'UAE National Day',
    dates: '2–3 December 2026',
    showFrom: '2026-10-20',
    end: '2026-12-03',
    places: UAE,
    text: 'The UAE celebrates National Day with fireworks, parades and events across Dubai and Abu Dhabi. Traffic at the Al Batha – Ghuwaifat border rises sharply around the long weekend, so planning ahead makes a big difference.',
    tips: [
      'Book early. Cars for the long weekend are reserved first.',
      'Leave early in the morning to beat the busiest border hours.',
      'Have passports and visas ready for every traveller, including children.',
    ],
  },
  {
    id: 'dubai-shopping-festival-2026',
    ar: {name: "مهرجان دبي للتسوق",dates: "4 ديسمبر 2026 – 17 يناير 2027",text: "يقدّم مهرجان دبي للتسوق 45 يومًا من التخفيضات والحفلات والألعاب النارية في أنحاء المدينة. والسفر بالسيارة مع سائقك الخاص يعني عدم وجود حد للأمتعة في طريق العودة: جي إم سي يوكن XL يتسع لحوالي ست حقائب كبيرة مع مساحة لمشترياتك.",tips: ["اجمع رحلتك مع احتفالات رأس السنة في دبي.","احجز رحلة العودة في نفس الوقت، فالأسابيع حول رأس السنة هي الأكثر ازدحامًا.","مسافر مع مجموعة؟ اسأل عن مرسيدس فيتو أو سبرنتر."]},
    name: 'Dubai Shopping Festival',
    dates: '4 December 2026 – 17 January 2027',
    showFrom: '2026-10-20',
    end: '2027-01-17',
    places: ['Dubai'],
    text: 'The Dubai Shopping Festival brings 45 days of citywide sales, concerts and fireworks. Travelling by road with your own chauffeur means no baggage limits on the way home: the GMC Yukon XL takes around six large suitcases, with room left for shopping.',
    tips: [
      'Combine your trip with New Year’s Eve fireworks in Dubai.',
      'Book your return at the same time. The weeks around New Year are the busiest.',
      'Travelling as a group? Ask about the Mercedes Vito or Sprinter.',
    ],
  },
  {
    id: 'bahrain-national-day-2026',
    ar: {name: "اليوم الوطني البحريني",dates: "16–17 ديسمبر 2026",text: "يُتوقع أن تمنح عطلة اليوم الوطني البحريني عطلة نهاية أسبوع طويلة، وجسر الملك فهد من أكثر المنافذ ازدحامًا في العطلات. السائق الخاص بحجز مسبق يخطط موعد انطلاقك بعيدًا عن ذروة الطوابير.",tips: ["تجنّب العبور مساء بداية العطلة، فالصباح عادةً أسرع.","احجز رحلة العودة مبكرًا، فالجميع يعود في آخر يوم.","احمل جوازات السفر وأي تأشيرة تحتاجها لدخول البحرين."]},
    name: 'Bahrain National Day',
    dates: '16–17 December 2026',
    showFrom: '2026-11-01',
    end: '2026-12-17',
    places: BAHRAIN,
    text: 'Bahrain’s National Day holidays are expected to create a long weekend, and the King Fahd Causeway is always one of the busiest crossings at holiday time. A pre-booked chauffeur plans your departure around the peak queues.',
    tips: [
      'Avoid crossing on the evening the holiday starts. Mornings are usually quicker.',
      'Book your return trip early. Everyone heads home on the last day.',
      'Carry passports and any visas you need for Bahrain.',
    ],
  },
  {
    id: 'qatar-national-day-2026',
    ar: {name: "اليوم الوطني القطري",dates: "18 ديسمبر 2026",text: "يجلب اليوم الوطني القطري احتفالات على كورنيش الدوحة وعطلة نهاية أسبوع طويلة متوقعة. تزداد الطوابير في منفذ سلوى – أبو سمرة حول العطلة، لذا يجعل الانطلاق المبكر والحجز المسبق الرحلة أسهل بكثير.",tips: ["انطلق في الصباح الباكر لتصل إلى سلوى قبل الطوابير.","احجز مبكرًا، فعطلات نهاية الأسبوع الطويلة تمتلئ بسرعة.","تأكد من متطلبات دخول قطر لكل مسافر قبل السفر."]},
    name: 'Qatar National Day',
    dates: '18 December 2026',
    showFrom: '2026-11-01',
    end: '2026-12-18',
    places: QATAR,
    text: 'Qatar National Day brings celebrations along the Doha Corniche and an expected long weekend. Queues at the Salwa – Abu Samra border build up around the holiday, so an early departure and a pre-booked car make the trip far smoother.',
    tips: [
      'Leave early in the morning to reach Salwa before the queues.',
      'Book well ahead. Holiday weekends fill up quickly.',
      'Check Qatar entry requirements for every traveller before you go.',
    ],
  },
  {
    id: 'new-year-2027',
    ar: {name: "ليلة رأس السنة",dates: "31 ديسمبر 2026 – 1 يناير 2027",text: "ليلة رأس السنة من أكثر الليالي ازدحامًا لرحلات الطرق في الخليج، من ألعاب برج خليفة النارية في دبي إلى الاحتفالات في المنامة والدوحة، ورحلات العودة في 1 و2 يناير مزدحمة بالقدر نفسه.",tips: ["احجز الذهاب والعودة الآن، فرحلات العودة بعد رأس السنة تنفد أولًا.","خطط للوصول قبل يوم لتجنب زحام المنافذ في 31 ديسمبر.","اطلب منا تحديد موعد الاستقبال بعد انتهاء الاحتفالات."]},
    name: 'New Year’s Eve',
    dates: '31 December 2026 – 1 January 2027',
    showFrom: '2026-11-15',
    end: '2027-01-01',
    places: [...UAE, ...BAHRAIN, ...QATAR],
    text: 'New Year’s Eve is one of the busiest nights for road trips across the GCC, from the Burj Khalifa fireworks in Dubai to celebrations in Manama and Doha. Return trips on 1–2 January are just as busy.',
    tips: [
      'Book both directions now. New Year return trips sell out first.',
      'Plan to arrive a day early to avoid the 31 December border rush.',
      'Ask us to time your pickup around the end of the celebrations.',
    ],
  },
  {
    id: 'january-school-break-2027',
    ar: {name: "إجازة منتصف العام الدراسي",dates: "يناير 2027 (تحقق من مواعيد مدرستك)",text: "إجازة منتصف العام الدراسي في السعودية من أكثر الأوقات شعبية لرحلات العائلات بالسيارة في الخليج. السيارة مع سائق خاص تتيح للعائلة كلها السفر معًا مع جميع أمتعتها والتوقف كلما احتاج الأطفال إلى استراحة.",tips: ["أخبرنا بأعمار الأطفال لنخطط المقاعد والتوقفات الإضافية.","احجز مبكرًا، فسيارات الدفع الرباعي والفانات العائلية تُحجز أولًا.","يحتاج كل طفل إلى جواز سفر ومستندات دخول خاصة به."]},
    name: 'January school break',
    dates: 'January 2027 (check your school’s dates)',
    showFrom: '2026-12-01',
    end: '2027-01-17',
    places: 'all-cross-border',
    text: 'The Saudi mid-year school break is one of the most popular times for family road trips around the GCC. A private car with driver lets the whole family travel together with all their luggage, stopping whenever the children need a break.',
    tips: [
      'Tell us the ages of the children so we can plan seating and extra stops.',
      'Book early. Family-size SUVs and vans are the first to go.',
      'Every child needs their own passport and entry documents.',
    ],
  },
  {
    id: 'founding-day-2027',
    ar: {name: "يوم التأسيس",dates: "22 فبراير 2027",text: "يوم التأسيس عطلة طويلة مفضلة للرحلات القصيرة إلى البحرين وقطر والإمارات، لذا تكون المنافذ أكثر ازدحامًا من المعتاد.",tips: ["احجز مسبقًا لعطلة نهاية الأسبوع الطويلة.","انطلق مبكرًا لتجنب طوابير المنفذ.","احجز رحلة العودة في نفس الوقت."]},
    name: 'Saudi Founding Day',
    dates: '22 February 2027',
    showFrom: '2027-01-10',
    end: '2027-02-22',
    places: 'all-cross-border',
    text: 'Saudi Founding Day is a popular long weekend for short GCC getaways to Bahrain, Qatar and the UAE, so border crossings are busier than usual.',
    tips: [
      'Book ahead for the long weekend.',
      'Leave early to beat the border queues.',
      'Book your return at the same time.',
    ],
  },
  {
    id: 'kuwait-national-day-2027',
    ar: {name: "العيد الوطني الكويتي وعيد التحرير",dates: "25–26 فبراير 2027",text: "يجلب العيد الوطني وعيد التحرير احتفالات في أنحاء مدينة الكويت وحركة كثيفة في المنافذ السعودية الكويتية حول العطلة.",tips: ["احجز مبكرًا لفترة العطلة.","نختار المنفذ الأسرع في يوم الرحلة: الرقعي أو الخفجي.","جهّز جوازات السفر ومستندات دخول الكويت."]},
    name: 'Kuwait National & Liberation Day',
    dates: '25–26 February 2027',
    showFrom: '2027-01-10',
    end: '2027-02-26',
    places: KUWAIT,
    text: 'Kuwait’s National Day and Liberation Day bring celebrations across Kuwait City and heavy traffic at the Saudi–Kuwait border crossings around the holiday.',
    tips: [
      'Book early for the holiday period.',
      'We choose the faster crossing on the day, Al Ruqi or Al Khafji.',
      'Have passports and Kuwait entry documents ready.',
    ],
  },
  {
    id: 'eid-al-fitr-2027',
    ar: {name: "عيد الفطر",dates: "المتوقع حوالي 9–10 مارس 2027",text: "عيد الفطر هو أكثر مواسم السفر ازدحامًا في الخليج، حيث تزور العائلات أقاربها وتسافر في عطلات، وتشهد المنافذ أطول طوابيرها ويُحجز السائقون بسرعة.",tips: ["احجز قبل عدة أسابيع، فالعيد أكثر أوقاتنا ازدحامًا.","يعتمد الموعد على رؤية الهلال، ويمكننا تعديل حجزك إذا تغيّر موعد العيد.","خطط لوقت إضافي في المنفذ بسبب زحام العطلة."]},
    name: 'Eid al-Fitr',
    dates: 'expected around 9–10 March 2027',
    showFrom: '2027-01-20',
    end: '2027-03-14',
    places: 'all-cross-border',
    text: 'Eid al-Fitr is the busiest travel period of the year across the GCC, as families visit relatives and take holiday trips. Border crossings see their longest queues, and chauffeur availability goes quickly.',
    tips: [
      'Book several weeks ahead. Eid is our busiest time of year.',
      'Exact dates depend on the moon sighting; we can adjust your booking if Eid moves.',
      'Plan a buffer at the border for holiday queues.',
    ],
  },
];

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** Events currently relevant to a route (between showFrom and end, inclusive). */
export function activeEventsForRoute(route: Route, now: Date = new Date()): SeasonalEvent[] {
  const today = isoDay(now);
  return seasonalEvents.filter(e => {
    if (today < e.showFrom || today > e.end) return false;
    if (e.places === 'all-cross-border') return Boolean(route.border);
    const places = e.places;
    return places.some(p => route.from === p || route.to === p);
  });
}

/** All events currently in their promotion window (for the home page). */
export function activeEvents(now: Date = new Date()): SeasonalEvent[] {
  const today = isoDay(now);
  return seasonalEvents.filter(e => today >= e.showFrom && today <= e.end);
}
