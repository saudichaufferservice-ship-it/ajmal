export interface RouteFAQ {
  question: string;
  answer: string;
}

export interface Route {
  from: string;
  to: string;
  slug: string;
  distance: string;
  time: string;
  /** Border crossing used on this route (cross-border routes only). */
  border?: string;
  /** Short, route-specific introduction shown under the H1. */
  intro?: string;
  /** Route-specific travel notes shown in the travel guide. */
  notes?: string[];
  /** Route-specific FAQs (also emitted as FAQPage structured data). */
  faqs?: RouteFAQ[];
}

/**
 * Riyadh ⇄ cross-border destination. Builds both directions from one definition so the
 * outbound and return pages stay consistent. Notes are written to read correctly both ways.
 */
interface CrossBorderRoute {
  /** Destination name as shown on the page, e.g. "Bahrain". */
  place: string;
  /** Slug fragment, e.g. "bahrain" → /routes/riyadh-to-bahrain/ and /routes/bahrain-to-riyadh/. */
  key: string;
  distance: string;
  time: string;
  border: string;
  /** Where you are dropped off / picked up on the far side of the border. */
  destinations: string;
  notes: string[];
  faqs: RouteFAQ[];
}

const RIYADH = "Riyadh";

function riyadhPair(r: CrossBorderRoute): Route[] {
  const shared = { distance: r.distance, time: r.time, border: r.border, notes: r.notes, faqs: r.faqs };
  return [
    {
      ...shared,
      from: RIYADH,
      to: r.place,
      slug: `riyadh-to-${r.key}`,
      intro: `Private, door-to-door chauffeur service from Riyadh to ${r.place} via the ${r.border} border crossing. Pickup from any Riyadh home, hotel, office or King Khalid International Airport (RUH), with drop-off at ${r.destinations}.`,
    },
    {
      ...shared,
      from: r.place,
      to: RIYADH,
      slug: `${r.key}-to-riyadh`,
      intro: `Private, door-to-door chauffeur service from ${r.place} to Riyadh via the ${r.border} border crossing. Pickup from ${r.destinations}, with drop-off at any Riyadh home, hotel, office or King Khalid International Airport (RUH).`,
    },
  ];
}

const DOCUMENTS_NOTE =
  "Entry rules depend on your nationality and change from time to time, so please confirm your visa requirements before you travel — our team can advise when you book.";

export const crossBorderRoutes: Route[] = [
  ...riyadhPair({
    place: "Bahrain",
    key: "bahrain",
    distance: "500 km",
    time: "5 hours",
    border: "King Fahd Causeway",
    destinations: "any address in Bahrain, including Manama, Seef, Juffair, Amwaj and Bahrain International Airport (BAH)",
    notes: [
      "The drive follows the Riyadh–Dammam highway east, passes Al Khobar, then crosses the 25 km King Fahd Causeway that links Saudi Arabia and Bahrain.",
      "Saudi and Bahraini passport control both take place on the island in the middle of the causeway, so you clear both countries in one stop.",
      "Causeway traffic is heaviest on Thursday evenings, Fridays and public holidays. Tell us your timing and we will plan a departure that avoids the longest queues.",
      "A natural rest stop is Dammam or Al Khobar, roughly four hours into the journey.",
    ],
    faqs: [
      {
        question: "How long does it take to drive from Riyadh to Bahrain?",
        answer: "About 5 hours of driving for roughly 500 km, plus time at the King Fahd Causeway border. Border clearance can take anywhere from a few minutes to over an hour at peak times.",
      },
      {
        question: "What documents do I need to cross the King Fahd Causeway?",
        answer: `A valid passport, a valid Saudi visa or residency to exit the Kingdom, and a Bahrain visa or eVisa if your nationality requires one. ${DOCUMENTS_NOTE}`,
      },
      {
        question: "Can you pick up or drop off at the airport?",
        answer: "Yes. We serve King Khalid International Airport (RUH) in Riyadh and Bahrain International Airport (BAH), as well as any hotel or residential address.",
      },
    ],
  }),
  ...riyadhPair({
    place: "Doha",
    key: "doha",
    distance: "600 km",
    time: "6 hours",
    border: "Salwa – Abu Samra",
    destinations: "any address in Doha, including West Bay, The Pearl, Lusail and Hamad International Airport (DOH)",
    notes: [
      "The route heads southeast via Al Hofuf in Al Ahsa to the Salwa border post on the Saudi side and Abu Samra on the Qatari side.",
      "Al Hofuf is a convenient halfway point for a rest, prayer or meal stop.",
      "Queues at Salwa build up during holidays and major events in Qatar. Booking ahead lets us plan the best departure time.",
      "After the border it is roughly an hour's drive into central Doha.",
    ],
    faqs: [
      {
        question: "How long is the drive from Riyadh to Doha?",
        answer: "Around 6 hours for roughly 600 km, plus time at the Salwa – Abu Samra border, which varies with the day and season.",
      },
      {
        question: "What documents do I need for the Saudi–Qatar border?",
        answer: `A valid passport, a valid Saudi visa or residency to exit the Kingdom, and permission to enter Qatar (visa, visa waiver or GCC residency, depending on nationality). ${DOCUMENTS_NOTE}`,
      },
      {
        question: "Can we stop on the way?",
        answer: "Yes. Short stops for rest, prayer and meals are included — Al Hofuf is the usual halfway stop.",
      },
    ],
  }),
  ...riyadhPair({
    place: "Dubai",
    key: "dubai",
    distance: "1,000 km",
    time: "10 hours",
    border: "Al Batha – Ghuwaifat",
    destinations: "any address in Dubai, including Downtown, Dubai Marina, Palm Jumeirah and Dubai International Airport (DXB)",
    notes: [
      "This is one of the longest road journeys in the GCC: southeast through Al Ahsa to the Al Batha border on the Saudi side and Ghuwaifat on the UAE side.",
      "After the border, the road runs along the coast through the emirate of Abu Dhabi before reaching Dubai.",
      "We plan regular rest and prayer stops so the journey stays comfortable for families and older travellers.",
      "For groups, larger vehicles such as the Mercedes Vito or Sprinter can be arranged on request.",
    ],
    faqs: [
      {
        question: "How long does it take to drive from Riyadh to Dubai?",
        answer: "About 10 hours of driving for roughly 1,000 km, plus time at the Al Batha – Ghuwaifat border and rest stops along the way.",
      },
      {
        question: "What documents do I need to enter the UAE by road?",
        answer: `A valid passport, a valid Saudi visa or residency to exit the Kingdom, and a UAE visa or visa-on-arrival eligibility depending on your nationality. ${DOCUMENTS_NOTE}`,
      },
      {
        question: "Can you take a large family or group?",
        answer: "Yes. Our GMC Yukon XL seats up to 7 passengers with luggage, and for larger groups we can arrange a Mercedes Vito or Mercedes Sprinter.",
      },
    ],
  }),
  ...riyadhPair({
    place: "Abu Dhabi",
    key: "abu-dhabi",
    distance: "950 km",
    time: "9 hours",
    border: "Al Batha – Ghuwaifat",
    destinations: "any address in Abu Dhabi, including the Corniche, Yas Island, Saadiyat Island and Zayed International Airport (AUH)",
    notes: [
      "The route runs southeast through Al Ahsa to the Al Batha border on the Saudi side and Ghuwaifat on the UAE side.",
      "From the border it is a straight coastal drive along the E11 into Abu Dhabi city.",
      "We include rest and prayer stops along the way, with Al Hofuf a common first stop.",
      "Onward travel to Dubai or Al Ain can be added to the same booking.",
    ],
    faqs: [
      {
        question: "How long is the drive from Riyadh to Abu Dhabi?",
        answer: "About 9 hours of driving for roughly 950 km, plus time at the Al Batha – Ghuwaifat border and rest stops.",
      },
      {
        question: "What documents do I need to cross into the UAE?",
        answer: `A valid passport, a valid Saudi visa or residency to exit the Kingdom, and a UAE visa or visa-on-arrival eligibility depending on your nationality. ${DOCUMENTS_NOTE}`,
      },
      {
        question: "Can I continue to Dubai on the same trip?",
        answer: "Yes. Tell us your full itinerary when you book and we will plan a single journey with drop-offs in both Abu Dhabi and Dubai.",
      },
    ],
  }),
  ...riyadhPair({
    place: "Kuwait City",
    key: "kuwait",
    distance: "700–800 km",
    time: "7–8 hours",
    border: "Al Ruqi – Al Salmi or Al Khafji – Al Nuwaiseeb",
    destinations: "any address in Kuwait, including Kuwait City, Salmiya and Kuwait International Airport (KWI)",
    notes: [
      "There are two main options: the inland route via Hafar Al Batin to the Al Ruqi – Al Salmi crossing (about 700 km), or the coastal route via Dammam to Al Khafji – Al Nuwaiseeb (about 800 km). Your chauffeur chooses based on traffic and your drop-off point.",
      "Rest and prayer stops are included along the way — Hafar Al Batin on the inland route, or Dammam on the coastal route.",
      "Border queues are longest around weekends and public holidays, so booking ahead helps us plan your departure.",
      "From either border post it is roughly an hour and a half to central Kuwait City.",
    ],
    faqs: [
      {
        question: "How long does it take to drive from Riyadh to Kuwait?",
        answer: "About 7–8 hours of driving for roughly 700–800 km, plus time at the border. The exact time depends on which crossing is used and on traffic.",
      },
      {
        question: "Which border crossing do you use?",
        answer: "Either the inland Al Ruqi – Al Salmi crossing or the coastal Al Khafji – Al Nuwaiseeb crossing. We pick whichever is faster on the day, or follow your preference.",
      },
      {
        question: "What documents do I need to enter Kuwait by road?",
        answer: `A valid passport, a valid Saudi visa or residency to exit the Kingdom, and a Kuwait visa, eVisa or GCC residency depending on your nationality. ${DOCUMENTS_NOTE}`,
      },
    ],
  }),
  ...riyadhPair({
    place: "Jordan",
    key: "jordan",
    distance: "1,400 km",
    time: "14–15 hours",
    border: "Al Haditha – Al Omari",
    destinations: "any address in Jordan, including Amman, the Dead Sea and Queen Alia International Airport (AMM)",
    notes: [
      "This is our longest route: north through the Kingdom to Al Qurayyat and the Al Haditha border, entering Jordan at Al Omari.",
      "From Al Omari it is roughly a 1.5–2 hour drive to Amman.",
      "Jordan is outside the GCC, so entry rules are different from GCC trips — most visitors need a Jordanian visa, which many nationalities can get on arrival.",
      "Because of the distance, many clients prefer an early-morning departure or an overnight stop along the way. Let us know your preference when booking.",
    ],
    faqs: [
      {
        question: "How long is the drive from Riyadh to Jordan?",
        answer: "About 14–15 hours of driving for roughly 1,400 km to Amman, plus border time at Al Haditha – Al Omari and rest stops. Many travellers split the trip with an overnight stop.",
      },
      {
        question: "What documents do I need to enter Jordan by road?",
        answer: `A valid passport, a valid Saudi visa or residency to exit the Kingdom, and a Jordanian visa (on arrival or in advance, depending on nationality). ${DOCUMENTS_NOTE}`,
      },
      {
        question: "Can you drop off in places other than Amman?",
        answer: "Yes. We can drop off anywhere in Jordan, including the Dead Sea and Queen Alia International Airport (AMM). Share your destination when you book.",
      },
    ],
  }),
];

export const routes: Route[] = [
  { from: "Jeddah", to: "Makkah", slug: "jeddah-to-makkah", distance: "95 km", time: "1.5 hours" },
  { from: "Makkah", to: "Madinah", slug: "makkah-to-madinah", distance: "450 km", time: "4.5 hours" },
  { from: "Riyadh", to: "Dammam", slug: "riyadh-to-dammam", distance: "400 km", time: "4 hours" },
  { from: "Jeddah", to: "Madinah", slug: "jeddah-to-madinah", distance: "415 km", time: "4.5 hours" },
  { from: "Dammam", to: "Khobar", slug: "dammam-to-khobar", distance: "25 km", time: "0.5 hours" },

  // Riyadh ⇄ GCC & Jordan cross-border routes
  ...crossBorderRoutes,

  // Other GCC international routes
  { from: "Dubai", to: "Makkah", slug: "dubai-to-makkah", distance: "1,600 km", time: "16 hours" },
  { from: "Dubai", to: "Madinah", slug: "dubai-to-madinah", distance: "1,580 km", time: "16 hours" },
  { from: "Makkah", to: "Dubai", slug: "makkah-to-dubai", distance: "1,600 km", time: "16 hours" },
  { from: "Madinah", to: "Dubai", slug: "madinah-to-dubai", distance: "1,580 km", time: "16 hours" },
  { from: "Kuwait City", to: "Jeddah", slug: "kuwait-to-jeddah", distance: "1,300 km", time: "13 hours" },

  // Specific Border Hubs
  { from: "Al Nuwaiseeb", to: "Kuwait Border", slug: "al-nuwaiseeb-saudi-kuwait", distance: "Border Point", time: "Fast Clearance" },
  { from: "Al Khafji", to: "Kuwait City", slug: "al-khafji-saudi-kuwait", distance: "Border Hub", time: "Direct Access" },
  { from: "Salwa", to: "Doha Border", slug: "salwa-saudi-qatar", distance: "Border Point", time: "Cross-Border" },
  { from: "Al Batha", to: "Dubai Border", slug: "al-batha-saudi-uae", distance: "Border Point", time: "GCC Link" },
  { from: "King Fahd Causeway", to: "Manama, Bahrain", slug: "king-fahd-causeway-saudi-bahrain", distance: "25 km", time: "0.5 hours" }
];

/** Routes that share a city with the given route, then the rest, excluding the route itself. */
export function relatedRoutes(route: Route, limit = 10): Route[] {
  const others = routes.filter(r => r.slug !== route.slug);
  const sharesCity = (r: Route) => [r.from, r.to].some(c => c === route.from || c === route.to);
  return [...others.filter(sharesCity), ...others.filter(r => !sharesCity(r))].slice(0, limit);
}
