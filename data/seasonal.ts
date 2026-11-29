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
}

const UAE = ['Dubai', 'Abu Dhabi'];
const BAHRAIN = ['Bahrain'];
const QATAR = ['Doha, Qatar'];
const KUWAIT = ['Kuwait City'];

export const seasonalEvents: SeasonalEvent[] = [
  {
    id: 'uae-national-day-2026',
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
