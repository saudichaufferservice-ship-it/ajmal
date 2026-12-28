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
  /** Waypoints in travel order (cross-border routes only). */
  stages?: RouteStage[];
  /** Areas we collect from at the start of the trip. */
  pickupAreas?: string[];
  /** Areas we drop off at the end of the trip. */
  dropoffAreas?: string[];
  /** Slug of the same trip in the opposite direction. */
  reverseSlug?: string;
}

export interface RouteStage {
  name: string;
  /** Direction-neutral description of this point on the route. */
  detail: string;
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
  /** Border crossing; omit for domestic routes inside Saudi Arabia. */
  border?: string;
  /** Where you are dropped off / picked up on the far side of the border. */
  destinations: string;
  /** Pickup / drop-off areas on the far side of the border. */
  areas: string[];
  /** Waypoints from Riyadh to the destination (reversed automatically for the return page). */
  stages: RouteStage[];
  notes: string[];
  faqs: RouteFAQ[];
  /** Extra notes and FAQs for the origin → destination page only. */
  outbound?: DirectionExtra;
  /** Extra notes and FAQs for the destination → origin page only. */
  inbound?: DirectionExtra;
}

interface DirectionExtra {
  notes: string[];
  faqs: RouteFAQ[];
}

/** A place that routes start from (Riyadh, Al Khobar, Dammam, Bahrain). */
interface Origin {
  name: string;
  /** Slug fragment, e.g. "riyadh". */
  key: string;
  areas: string[];
  stage: RouteStage;
  /** Completes "Pickup from …" / "drop-off at …". */
  addresses: string;
}

const RIYADH_ORIGIN: Origin = {
  name: "Riyadh",
  key: "riyadh",
  areas: [
    "Olaya & King Fahd Road",
    "King Abdullah Financial District (KAFD)",
    "Diplomatic Quarter",
    "Al Malqa, Hittin & Al Nakheel",
    "Riyadh hotels and residences",
    "King Khalid International Airport (RUH)",
  ],
  stage: { name: "Riyadh", detail: "Collection or drop-off at any home, hotel, office or King Khalid International Airport (RUH)." },
  addresses: "any Riyadh home, hotel, office or King Khalid International Airport (RUH)",
};

const KHOBAR_ORIGIN: Origin = {
  name: "Al Khobar",
  key: "khobar",
  areas: ["Al Khobar Corniche & Al Rakah", "Al Olaya & Al Aqrabiyah", "Al Thuqbah", "Dhahran & Saudi Aramco", "Half Moon Bay", "Khobar hotels and residences"],
  stage: { name: "Al Khobar", detail: "Collection or drop-off at any home, hotel, office or compound in Al Khobar or Dhahran." },
  addresses: "any home, hotel, office or compound in Al Khobar or Dhahran",
};

const DAMMAM_ORIGIN: Origin = {
  name: "Dammam",
  key: "dammam",
  areas: ["Dammam city centre & Corniche", "Al Faisaliyah & Al Shati", "Al Muraikabat & Al Jalawiyah", "Dammam railway station", "Dammam hotels and residences", "King Fahd International Airport (DMM)"],
  stage: { name: "Dammam", detail: "Collection or drop-off at any home, hotel or office in Dammam, Dammam railway station or King Fahd International Airport (DMM)." },
  addresses: "any Dammam home, hotel, office, the railway station or King Fahd International Airport (DMM)",
};

/** Builds the outbound and return pages for an origin ⇄ destination pair. */
function pair(o: Origin, r: CrossBorderRoute): Route[] {
  const shared = { distance: r.distance, time: r.time, border: r.border, notes: r.notes, faqs: r.faqs };
  const outboundSlug = `${o.key}-to-${r.key}`;
  const returnSlug = `${r.key}-to-${o.key}`;
  const via = r.border ? ` via the ${r.border} border crossing${r.border.includes(' and ') ? 's' : ''}` : '';
  const stages = [o.stage, ...r.stages];
  return [
    {
      ...shared,
      from: o.name,
      to: r.place,
      slug: outboundSlug,
      reverseSlug: returnSlug,
      notes: [...(r.outbound?.notes ?? []), ...r.notes],
      faqs: [...(r.outbound?.faqs ?? []), ...r.faqs],
      stages,
      pickupAreas: o.areas,
      dropoffAreas: r.areas,
      intro: `Private, door-to-door car with driver from ${o.name} to ${r.place}${via}. Pickup from ${o.addresses}, with drop-off at ${r.destinations}.`,
    },
    {
      ...shared,
      from: r.place,
      to: o.name,
      slug: returnSlug,
      reverseSlug: outboundSlug,
      notes: [...(r.inbound?.notes ?? []), ...r.notes],
      faqs: [...(r.inbound?.faqs ?? []), ...r.faqs],
      stages: [...stages].reverse(),
      pickupAreas: r.areas,
      dropoffAreas: o.areas,
      intro: `Private, door-to-door car with driver from ${r.place} to ${o.name}${via}. Pickup from ${r.destinations}, with drop-off at ${o.addresses}.`,
    },
  ];
}

const riyadhPair = (r: CrossBorderRoute) => pair(RIYADH_ORIGIN, r);

const DOCUMENTS_NOTE =
  "Entry rules depend on your nationality and change from time to time, so please confirm your visa requirements before you travel — our team can advise when you book.";

const DUBAI_AREAS = ["Downtown Dubai & Business Bay", "Dubai Marina & JBR", "Palm Jumeirah", "Deira & Bur Dubai", "Dubai hotels and residences", "Dubai International (DXB) & Al Maktoum (DWC) airports"];
const DUBAI_DESTINATIONS = "any address in Dubai, including Downtown, Dubai Marina, Palm Jumeirah and Dubai International Airport (DXB)";
const DUBAI_STAGES: RouteStage[] = [
  { name: "Al Batha border (Saudi Arabia)", detail: "Saudi passport and customs checks at the Al Batha border post." },
  { name: "Ghuwaifat border (UAE)", detail: "UAE passport and customs checks on the other side of the crossing." },
  { name: "E11 coastal highway and Abu Dhabi", detail: "The long coastal road through the emirate of Abu Dhabi, with modern service stations for a break." },
  { name: "Dubai", detail: "Drop-off or collection anywhere in Dubai, including DXB and DWC airports." },
];

const BAHRAIN_ORIGIN: Origin = {
  name: "Bahrain",
  key: "bahrain",
  areas: ["Manama & Bahrain Bay", "Seef & Sanabis", "Juffair & Adliya", "Amwaj Islands & Muharraq", "Bahrain hotels and residences", "Bahrain International Airport (BAH)"],
  stage: { name: "Bahrain", detail: "Collection or drop-off at any home, hotel or office in Bahrain, or Bahrain International Airport (BAH)." },
  addresses: "any home, hotel or office in Bahrain, or Bahrain International Airport (BAH)",
};

/** Kuwait places, shared by the Eastern Province and Bahrain routes. */
const KUWAIT_AREAS = ["Kuwait City & Sharq", "Salmiya & Hawalli", "Mangaf & Fintas", "Ahmadi & Fahaheel", "Kuwait hotels and residences", "Kuwait International Airport (KWI)"];
const KUWAIT_DESTINATIONS = "any address in Kuwait, including Kuwait City, Salmiya and Kuwait International Airport (KWI)";
const KUWAIT_STAGES: RouteStage[] = [
  { name: "Al Jubail", detail: "The coastal highway north passes Jubail, a good place for fuel, food and prayer." },
  { name: "Al Khafji border (Saudi Arabia)", detail: "Saudi passport and customs checks at the Al Khafji border post on the coast." },
  { name: "Al Nuwaiseeb border (Kuwait)", detail: "Kuwaiti passport and customs checks on the other side of the crossing." },
  { name: "Kuwait", detail: "About 1 to 1.5 hours from the border to Kuwait City, Salmiya or Kuwait International Airport (KWI)." },
];

export const crossBorderRoutes: Route[] = [
  ...riyadhPair({
    place: "Bahrain",
    key: "bahrain",
    areas: ["Manama & Bahrain Bay","Seef & Sanabis","Juffair & Adliya","Amwaj Islands & Muharraq","Bahrain hotels and residences","Bahrain International Airport (BAH)"],
    stages: [
      { name: "Riyadh–Dammam Highway", detail: "The main east–west highway between the capital and the Eastern Province, with fuel stations and rest areas along the way." },
      { name: "Dammam & Al Khobar", detail: "Roughly four hours from Riyadh and the usual place for a rest, prayer or meal stop before the causeway." },
      { name: "King Fahd Causeway border", detail: "Saudi and Bahraini passport and customs checks both take place on the island in the middle of the 25 km causeway." },
      { name: "Bahrain", detail: "Around 20–30 minutes from the causeway to Manama, Seef, Juffair or Bahrain International Airport (BAH)." },
    ],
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
    place: "Doha, Qatar",
    key: "doha",
    areas: ["West Bay & Corniche","The Pearl-Qatar","Lusail","Msheireb & Souq Waqif","Doha hotels and residences","Hamad International Airport (DOH)"],
    stages: [
      { name: "Al Hofuf (Al Ahsa)", detail: "The main town on the way and the usual halfway stop for rest, prayer and meals." },
      { name: "Salwa border (Saudi Arabia)", detail: "Saudi exit or entry formalities at the Salwa border post." },
      { name: "Abu Samra border (Qatar)", detail: "Qatari entry or exit formalities on the other side of the crossing." },
      { name: "Doha", detail: "Roughly an hour from Abu Samra to West Bay, The Pearl, Lusail or Hamad International Airport (DOH)." },
    ],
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
    areas: ["Downtown Dubai & Business Bay","Dubai Marina & JBR","Palm Jumeirah","Deira & Bur Dubai","Dubai hotels and residences","Dubai International (DXB) & Al Maktoum (DWC) airports"],
    stages: [
      { name: "Al Hofuf (Al Ahsa)", detail: "Our drivers go through Al Hofuf in Al Ahsa, the usual stop for rest, prayer, food and fuel before the long road to the border." },
      { name: "Al Batha border (Saudi Arabia)", detail: "Saudi exit or entry formalities at the Al Batha border post." },
      { name: "Ghuwaifat border (UAE)", detail: "UAE entry or exit formalities on the other side of the crossing." },
      { name: "E11 coastal highway via Abu Dhabi", detail: "A long coastal drive through the emirate of Abu Dhabi — a good place for a final break." },
      { name: "Dubai", detail: "Drop-off or collection anywhere in Dubai, including DXB and DWC airports." },
    ],
    distance: "1,000 km",
    time: "10 hours",
    border: "Al Batha – Ghuwaifat",
    destinations: "any address in Dubai, including Downtown, Dubai Marina, Palm Jumeirah and Dubai International Airport (DXB)",
outbound: {
      "notes": [
        "Most travellers leave Riyadh between 4 and 6 in the morning. The road to Al Hofuf is quiet then, and you reach Dubai in the evening.",
        "Saudi residents: check that your exit and re-entry visa is valid before the day of travel. It is checked at Al Batha.",
        "Staying at a Dubai hotel? Send us the hotel name and your check-in time, so we can plan the arrival."
      ],
      "faqs": [
        {
          "question": "What time should I leave Riyadh to reach Dubai before night?",
          "answer": "Leave at about 5 or 6 in the morning. With the stop in Al Hofuf and the border, you usually reach Dubai in the evening."
        },
        {
          "question": "Can you drop me at Dubai airport (DXB) for a flight?",
          "answer": "Yes. Border waiting times change, so we suggest a late evening flight or a flight the next day, not a short connection."
        }
      ]
    },
    inbound: {
      "notes": [
        "Your driver collects you from your Dubai hotel lobby, home or DXB arrivals. An early start helps you leave Dubai before the morning traffic on Sheikh Zayed Road.",
        "Saudi customs check the car and bags at Al Batha. Alcohol and pork products are not allowed into Saudi Arabia, including duty-free, so do not pack them.",
        "Flying on from Riyadh? We can drop you at King Khalid International Airport (RUH) instead of your home."
      ],
      "faqs": [
        {
          "question": "Do I need a Saudi visa to travel from Dubai to Riyadh by car?",
          "answer": "Yes, unless you are a GCC citizen or a Saudi resident with a valid re-entry visa. Many nationalities can apply for a Saudi eVisa online. Get it before the day you travel."
        },
        {
          "question": "What can I not bring into Saudi Arabia from Dubai?",
          "answer": "Alcohol, pork products and drugs are not allowed. Carry the prescription for any medicines. If you are not sure about an item, ask us before you travel."
        }
      ]
    },
    notes: [
      "This is one of the longest road journeys in the GCC: southeast through Al Hofuf in Al Ahsa to the Al Batha border on the Saudi side and Ghuwaifat on the UAE side.",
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
    areas: ["Abu Dhabi Corniche & Al Maryah Island","Yas Island","Saadiyat Island","Khalifa City & Mohammed Bin Zayed City","Abu Dhabi hotels and residences","Zayed International Airport (AUH)"],
    stages: [
      { name: "Al Hofuf (Al Ahsa)", detail: "Our drivers go through Al Hofuf in Al Ahsa, the usual stop for rest, prayer, food and fuel before the long road to the border." },
      { name: "Al Batha border (Saudi Arabia)", detail: "Saudi exit or entry formalities at the Al Batha border post." },
      { name: "Ghuwaifat border (UAE)", detail: "UAE entry or exit formalities on the other side of the crossing." },
      { name: "E11 coastal highway", detail: "A straight coastal drive between the border and the capital of the UAE." },
      { name: "Abu Dhabi", detail: "Drop-off or collection anywhere in Abu Dhabi, including Zayed International Airport (AUH)." },
    ],
    distance: "950 km",
    time: "9 hours",
    border: "Al Batha – Ghuwaifat",
    destinations: "any address in Abu Dhabi, including the Corniche, Yas Island, Saadiyat Island and Zayed International Airport (AUH)",
    notes: [
      "The route runs southeast through Al Hofuf in Al Ahsa to the Al Batha border on the Saudi side and Ghuwaifat on the UAE side.",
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
    areas: ["Kuwait City & Sharq","Salmiya & Hawalli","Mangaf & Fintas","Kuwait hotels and residences","Kuwait International Airport (KWI)"],
    stages: [
      { name: "Hafar Al Batin or Dammam", detail: "The rest-stop town depends on the crossing: Hafar Al Batin on the inland route, Dammam on the coastal route." },
      { name: "Saudi border post", detail: "Saudi exit or entry formalities at Al Ruqi (inland) or Al Khafji (coastal)." },
      { name: "Kuwaiti border post", detail: "Kuwaiti entry or exit formalities at Al Salmi (inland) or Al Nuwaiseeb (coastal)." },
      { name: "Kuwait City", detail: "Roughly an hour and a half from the border to central Kuwait City, Salmiya or Kuwait International Airport (KWI)." },
    ],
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
    areas: ["Amman — Abdali, Jabal Amman & Sweifieh","Dead Sea hotels","Madaba","Jordan hotels and residences","Queen Alia International Airport (AMM)"],
    stages: [
      { name: "Northern Saudi Arabia", detail: "A long northbound highway journey; many travellers break it with an overnight stop." },
      { name: "Al Qurayyat", detail: "The last Saudi town before the border and a natural place to rest." },
      { name: "Al Haditha border (Saudi Arabia)", detail: "Saudi exit or entry formalities at the Al Haditha border post." },
      { name: "Al Omari border (Jordan)", detail: "Jordanian entry or exit formalities, including visa on arrival for eligible nationalities." },
      { name: "Amman", detail: "Roughly 1.5–2 hours from Al Omari to Amman, the Dead Sea or Queen Alia International Airport (AMM)." },
    ],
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
  // Eastern Province ⇄ Bahrain (the shortest and busiest cross-border trips)
  ...pair(KHOBAR_ORIGIN, {
    place: "Bahrain",
    key: "bahrain",
    distance: "50 km",
    time: "1 hour",
    border: "King Fahd Causeway",
    destinations: "any address in Bahrain, including Manama, Seef, Juffair, Amwaj and Bahrain International Airport (BAH)",
    areas: ["Manama & Bahrain Bay", "Seef & Sanabis", "Juffair & Adliya", "Amwaj Islands & Muharraq", "Bahrain hotels and residences", "Bahrain International Airport (BAH)"],
    stages: [
      { name: "King Fahd Causeway entrance", detail: "Just minutes from Al Khobar — the causeway starts on the city's western edge." },
      { name: "Causeway border island", detail: "Saudi and Bahraini passport, customs and vehicle-insurance checks all happen on the island in the middle of the 25 km causeway." },
      { name: "Bahrain", detail: "Around 20–30 minutes from the causeway to Manama, Seef, Juffair, Amwaj or Bahrain International Airport (BAH)." },
    ],
    notes: [
      "Al Khobar is the closest Saudi city to Bahrain: the King Fahd Causeway begins just outside the city, so the drive itself takes about an hour.",
      "Border time is the main variable. Weekday mornings are usually quick; Thursday evenings, Fridays and holidays can mean long queues, so we plan your departure around them.",
      "Popular for weekend breaks, business meetings in Manama, flights from Bahrain International Airport and Formula 1 weekends at the Bahrain International Circuit.",
      "Same-day return trips are easy — we can wait for you in Bahrain or collect you later in the day.",
    ],
    faqs: [
      { question: "How long does it take to drive from Al Khobar to Bahrain?", answer: "About an hour of driving for roughly 50 km to Manama, plus time at the King Fahd Causeway border — from a few minutes to over an hour at peak times." },
      { question: "Is a private car with driver better than a taxi to Bahrain?", answer: "A pre-booked chauffeur collects you from your door, stays with you through the causeway checkpoints and drops you at your exact address in Bahrain, in a premium car with a professional driver. You agree your quote before you travel." },
      { question: "Can I do a same-day return between Al Khobar and Bahrain?", answer: "Yes. Many clients book a same-day return for meetings or shopping in Manama. Your chauffeur can wait, or collect you at an agreed time." },
    ],
  }),
  ...pair(DAMMAM_ORIGIN, {
    place: "Bahrain",
    key: "bahrain",
    distance: "75 km",
    time: "1 hour 15 min",
    border: "King Fahd Causeway",
    destinations: "any address in Bahrain, including Manama, Seef, Juffair, Amwaj and Bahrain International Airport (BAH)",
    areas: ["Manama & Bahrain Bay", "Seef & Sanabis", "Juffair & Adliya", "Amwaj Islands & Muharraq", "Bahrain hotels and residences", "Bahrain International Airport (BAH)"],
    stages: [
      { name: "Dammam–Khobar highway", detail: "A short drive south through Dammam towards Al Khobar and the causeway." },
      { name: "King Fahd Causeway border island", detail: "Saudi and Bahraini passport, customs and vehicle-insurance checks all take place on the island in the middle of the causeway." },
      { name: "Bahrain", detail: "Around 20–30 minutes from the causeway to Manama, Seef, Juffair, Amwaj or Bahrain International Airport (BAH)." },
    ],
    notes: [
      "From central Dammam the drive to the King Fahd Causeway takes around 30–40 minutes, then 25 km across the causeway into Bahrain.",
      "Flying into King Fahd International Airport (DMM) and heading straight to Bahrain? We can meet you at arrivals and drive you directly across the causeway.",
      "Arriving by train from Riyadh? We can collect you at Dammam railway station and continue to Bahrain.",
      "Causeway queues peak on Thursday evenings, Fridays and public holidays; we time your departure to avoid them where possible.",
    ],
    faqs: [
      { question: "Do you have a limo from Dammam to Bahrain with pickup in Al Khobar?", answer: "Yes. It is a private car with a driver, so there is no station or fixed time. We collect you in Dammam, stop for other passengers in Al Khobar if you need, and cross the causeway to your address in Bahrain." },
      { question: "How long does it take from Dammam to Bahrain by car?", answer: "About 1 hour 15 minutes of driving for roughly 75 km to Manama, plus time at the King Fahd Causeway border, which varies with the day and time." },
      { question: "Can you take me from Dammam airport (DMM) to Bahrain?", answer: "Yes. We meet you in arrivals at King Fahd International Airport and drive you straight across the causeway to your address in Bahrain." },
      { question: "Can you collect me from Dammam railway station?", answer: "Yes. If you are arriving by train from Riyadh, your chauffeur can meet you at Dammam station and drive you on to Bahrain." },
    ],
  }),
  // Eastern Province & Bahrain ⇄ Dubai (from real Search Console queries, Dec 2026)
  ...pair(DAMMAM_ORIGIN, {
    place: "Dubai",
    key: "dubai",
    distance: "880 km",
    time: "9 hours",
    border: "Al Batha – Ghuwaifat",
    destinations: DUBAI_DESTINATIONS,
    areas: DUBAI_AREAS,
    stages: [
      { name: "Al Ahsa (Al Hofuf)", detail: "About 1.5 to 2 hours from Dammam, and the last large city before the desert road. A good stop for food and fuel." },
      ...DUBAI_STAGES,
    ],
outbound: {
      "notes": [
        "From Dammam the road goes south past Abqaiq to Al Ahsa, then on to the Al Batha border.",
        "Saudi residents: your exit and re-entry visa must be valid before you leave Dammam. You can check it in Absher.",
        "Going for a weekend? Book the return at the same time, so we can plan both days."
      ],
      "faqs": [
        {
          "question": "Is Dammam to Dubai shorter than Riyadh to Dubai?",
          "answer": "Yes, by about 120 km and one hour of driving, because Dammam is already in the east of Saudi Arabia."
        },
        {
          "question": "Can we stop in Abu Dhabi on the way to Dubai?",
          "answer": "Yes. The road passes through the emirate of Abu Dhabi, so you can add a stop or a drop-off there. Tell us when you book."
        }
      ]
    },
    inbound: {
      "notes": [
        "Want to continue to Riyadh by train? We can drop you at Dammam railway station. Border waiting can change your arrival time, so choose a later train.",
        "Flying out of King Fahd International Airport (DMM)? Tell us your flight time, and we plan the trip so you arrive at the airport with time to spare.",
        "At Al Batha the Saudi side checks the car and bags. Do not carry alcohol or pork products from Dubai, including duty-free."
      ],
      "faqs": [
        {
          "question": "Do I need a Saudi visa to go from Dubai to Dammam by road?",
          "answer": "Yes, unless you are a GCC citizen or you live in Saudi Arabia with a valid re-entry visa. Visitors from many countries can get a Saudi eVisa online before the trip."
        },
        {
          "question": "Can you drop me at Dammam railway station?",
          "answer": "Yes. If you continue to Riyadh by train, check the train times first and leave some extra time for the border."
        }
      ]
    },
    notes: [
      "Dammam is closer to Dubai than Riyadh is, so the drive is about one hour shorter.",
      "The road goes south through Al Ahsa and the Salwa road, then follows the border area to Al Batha. Fuel stations are far apart there, so we fill up before.",
      "Arriving in Dammam by train or at King Fahd Airport (DMM)? Your driver can meet you there and continue to Dubai.",
      "Leave Dammam at about 5 or 6 in the morning to reach Dubai by evening, even with a busy border.",
    ],
    faqs: [
      { question: "How long does it take from Dammam to Dubai by car?", answer: "About 9 hours of driving for roughly 880 km. With the border and rest stops, plan for 11 to 13 hours." },
      { question: "Can you collect me from Dammam railway station or DMM airport?", answer: "Yes. Send your train or flight number, and the driver waits for you and then drives you directly to Dubai." },
      { question: "Can other passengers join in Al Khobar, Dhahran or Jubail?", answer: "Yes. Tell us all the pickup addresses when you book, so the stops are in your quote." },
    ],
  }),
  ...pair(KHOBAR_ORIGIN, {
    place: "Dubai",
    key: "dubai",
    distance: "860 km",
    time: "9 hours",
    border: "Al Batha – Ghuwaifat",
    destinations: DUBAI_DESTINATIONS,
    areas: DUBAI_AREAS,
    stages: [
      { name: "Al Uqair and Al Ahsa road", detail: "The road south from Al Khobar towards Al Ahsa, with service stations on the first part of the trip." },
      ...DUBAI_STAGES,
    ],
outbound: {
      "notes": [
        "The first part of the drive goes south from Al Khobar and Dhahran towards Al Ahsa, the last big city before the border.",
        "Saudi residents need a valid exit and re-entry visa to leave the Kingdom. Check it in Absher a few days before the trip.",
        "Dubai hotels fill up in school holidays and UAE public holidays. Book your car when you book your hotel."
      ],
      "faqs": [
        {
          "question": "Can you pick up several families from different places in Al Khobar?",
          "answer": "Yes. Send all the addresses and the number of people and bags. If everyone does not fit in one car, we can send two cars."
        },
        {
          "question": "Can I go from Al Khobar to Dubai and come back the same day?",
          "answer": "No. It is about 9 hours of driving each way plus the border, which is too long for one day. Plan at least one night in Dubai."
        }
      ]
    },
    inbound: {
      "notes": [
        "Returning to Dhahran or a company compound? Send the gate details before the trip, so the driver can enter or meet you at the gate.",
        "Coming back with shopping from Dubai? Tell us the number of bags and boxes. Saudi customs at Al Batha check bags, and alcohol is not allowed.",
        "With the border and rest stops, plan to reach Al Khobar about 11 to 13 hours after you leave Dubai."
      ],
      "faqs": [
        {
          "question": "Can I bring shopping and large bags from Dubai to Al Khobar?",
          "answer": "Yes. Tell us how many suitcases and boxes you have. For a lot of luggage we suggest a GMC Yukon XL or a Chevrolet Suburban."
        },
        {
          "question": "What do Al Khobar residents need to re-enter Saudi Arabia?",
          "answer": "Bring your passport and iqama, and make sure your re-entry visa is still valid on the day you come back."
        }
      ]
    },
    notes: [
      "We have cars in Al Khobar, so the driver starts near you and does not come from Riyadh first.",
      "Popular with families from Al Khobar and Dhahran, and with company teams who work in both places.",
      "Aramco or other company compound? Arrange a gate pass for the driver, or meet at the main gate.",
      "Some travellers ask about going through Bahrain. There is no road from Bahrain to the UAE, so the way to Dubai is always through Al Batha.",
    ],
    faqs: [
      { question: "How far is Dubai from Al Khobar by road?", answer: "About 860 km and 9 hours of driving, plus the border at Al Batha and Ghuwaifat and your rest stops." },
      { question: "Is there a limo or chauffeur service from Al Khobar to Dubai?", answer: "Yes. You can book a private GMC Yukon, Chevrolet Suburban or Tahoe, a sedan, or a van for a group, all with a driver." },
      { question: "Can you also drive me from Dubai back to Al Khobar?", answer: "Yes. Book the return with the first trip or later. The driver collects you from any address in Dubai." },
    ],
  }),
  ...pair(BAHRAIN_ORIGIN, {
    place: "Dubai",
    key: "dubai",
    distance: "900 km",
    time: "9.5 hours",
    border: "King Fahd Causeway and Al Batha – Ghuwaifat",
    destinations: DUBAI_DESTINATIONS,
    areas: DUBAI_AREAS,
    stages: [
      { name: "King Fahd Causeway border", detail: "The first border: Bahraini and Saudi checks on the island in the middle of the causeway." },
      { name: "Al Khobar and Al Ahsa", detail: "Through the Eastern Province of Saudi Arabia, with a stop for food, fuel and prayer." },
      ...DUBAI_STAGES,
    ],
outbound: {
      "notes": [
        "Start early in the morning, before the causeway gets busy, so there is enough time for both borders in daylight.",
        "Landing at Bahrain International Airport (BAH)? The driver can meet you in arrivals and start the drive to Dubai from there."
      ],
      "faqs": [
        {
          "question": "Can you pick me up at Bahrain airport and drive me to Dubai?",
          "answer": "Yes. Send your flight number and the driver meets you in arrivals at BAH. After a long flight, think about one night in Bahrain first, because the drive is long."
        }
      ]
    },
    inbound: {
      "notes": [
        "There are two customs checks on the way back: Saudi customs at Al Batha and Bahrain customs at the causeway. Alcohol is not allowed in Saudi Arabia, even in transit.",
        "Flying out from Bahrain? We can drop you at Bahrain International Airport (BAH). Leave a big time margin, because of the two borders."
      ],
      "faqs": [
        {
          "question": "Can I carry duty-free from Dubai to Bahrain by car?",
          "answer": "Not alcohol. The road passes through Saudi Arabia, where alcohol is not allowed, even in transit."
        },
        {
          "question": "Can you drop me at Bahrain airport for a flight?",
          "answer": "Yes, but with two borders the travel time can change. We suggest a flight late at night or the next day."
        }
      ]
    },
    notes: [
      "This trip crosses two borders: the King Fahd Causeway, and then Al Batha – Ghuwaifat. The same car and driver stay with you through both.",
      "There is no direct road between Bahrain and the UAE, so you pass through Saudi Arabia. You need permission to enter or transit Saudi Arabia, even if you do not stay there.",
      "Avoid starting on Thursday evening or at the end of a holiday, when the causeway is full.",
      "It is a long day. If you travel with small children, we can plan one night in Al Ahsa or Abu Dhabi.",
    ],
    faqs: [
      { question: "How long is the drive from Bahrain to Dubai?", answer: "About 9.5 hours of driving for roughly 900 km. With two borders and rest stops, plan for 12 to 15 hours." },
      { question: "Do I need a Saudi visa to go from Bahrain to Dubai by car?", answer: "Yes, unless you are a GCC citizen or your residence gives you entry. You cross Saudi Arabia, so you need a Saudi visa or transit visa, as well as permission to enter the UAE." },
      { question: "Is it better to fly from Bahrain to Dubai?", answer: "For one person with a small bag, the flight is faster. The car is better for families, for a lot of luggage, for pets with the right papers, or if you do not want to fly." },
    ],
  }),
  // Eastern Province & Bahrain ⇄ Kuwait (Al Khafji, the 2nd busiest Saudi land border)
  ...pair(DAMMAM_ORIGIN, {
    place: "Kuwait",
    key: "kuwait",
    distance: "420 km",
    time: "4.5 hours",
    border: "Al Khafji – Al Nuwaiseeb",
    destinations: KUWAIT_DESTINATIONS,
    areas: KUWAIT_AREAS,
    stages: KUWAIT_STAGES,
    notes: [
      "This is the shortest way between Saudi Arabia and Kuwait: straight up the coast through Jubail to the Al Khafji border.",
      "Landing at King Fahd International Airport (DMM)? The airport is north of Dammam, on the way to Kuwait. Your driver meets you in arrivals and drives straight to Kuwait.",
      "Flying out of Dammam? We collect you anywhere in Kuwait and plan the time so you reach DMM well before your flight.",
      "Weekends and holidays are busiest at the border, so mornings on weekdays are usually quicker.",
    ],
    faqs: [
      { question: "How long does it take from Dammam to Kuwait by car?", answer: "About 4.5 hours of driving for roughly 420 km, plus time at the Al Khafji – Al Nuwaiseeb border." },
      { question: "Can you pick me up at Dammam airport (DMM) and drive me to Kuwait?", answer: "Yes. Send your flight number. We track the flight, the driver meets you in arrivals, and the same car takes you to your address in Kuwait. 60 minutes of waiting after landing is free." },
      { question: "Can you drive me from Kuwait to Dammam airport for my flight?", answer: "Yes. Tell us your flight time and we plan the pickup in Kuwait with extra time for the border." },
    ],
  }),
  ...pair(KHOBAR_ORIGIN, {
    place: "Kuwait",
    key: "kuwait",
    distance: "440 km",
    time: "4.5 hours",
    border: "Al Khafji – Al Nuwaiseeb",
    destinations: KUWAIT_DESTINATIONS,
    areas: KUWAIT_AREAS,
    stages: [
      { name: "Dammam", detail: "The road goes north through Dammam to the coastal highway." },
      ...KUWAIT_STAGES,
    ],
    notes: [
      "We have cars in Al Khobar, so your driver starts near you.",
      "Popular with company staff travelling between Al Khobar, Dhahran and Kuwait, and with families visiting relatives.",
      "Live in an Aramco or company compound? Arrange a gate pass for the driver, or meet at the main gate.",
      "We can stop at Dammam airport (DMM) on the way to collect another passenger.",
    ],
    faqs: [
      { question: "How far is Kuwait from Al Khobar by road?", answer: "About 440 km and 4.5 hours of driving, plus time at the Al Khafji – Al Nuwaiseeb border." },
      { question: "Is there a taxi from Al Khobar to Kuwait?", answer: "Yes. Our private taxi and chauffeur service drives you from your door in Al Khobar or Dhahran to your address in Kuwait, in the same car the whole way." },
      { question: "Can you also drive me back from Kuwait to Al Khobar?", answer: "Yes. Book the return with the first trip or later. The driver collects you anywhere in Kuwait." },
    ],
  }),
  ...pair(BAHRAIN_ORIGIN, {
    place: "Kuwait",
    key: "kuwait",
    distance: "490 km",
    time: "5.5 hours",
    border: "King Fahd Causeway and Al Khafji – Al Nuwaiseeb",
    destinations: KUWAIT_DESTINATIONS,
    areas: KUWAIT_AREAS,
    stages: [
      { name: "King Fahd Causeway border", detail: "The first border: Bahraini and Saudi checks on the island in the middle of the causeway." },
      { name: "Al Khobar and Dammam", detail: "Through the Eastern Province of Saudi Arabia to the coastal highway north." },
      ...KUWAIT_STAGES,
    ],
    notes: [
      "This trip crosses two borders: the King Fahd Causeway, and then Al Khafji – Al Nuwaiseeb. The same car and driver stay with you through both.",
      "There is no direct road between Bahrain and Kuwait, so you pass through Saudi Arabia. You need permission to enter or transit Saudi Arabia, even if you do not stay there.",
      "Landing at Bahrain International Airport (BAH)? The driver meets you in arrivals and drives you all the way to Kuwait.",
      "Avoid starting on Thursday evening or at the end of a holiday, when the causeway is full.",
    ],
    faqs: [
      { question: "How long is the drive from Bahrain to Kuwait?", answer: "About 5.5 hours of driving for roughly 490 km. With two borders and a rest stop, plan for 7 to 9 hours." },
      { question: "Do I need a Saudi visa to go from Bahrain to Kuwait by car?", answer: "Yes, unless you are a GCC citizen or your residence gives you entry. You cross Saudi Arabia, so you need a Saudi visa or transit visa, as well as permission to enter Kuwait." },
      { question: "Can you pick me up at Bahrain airport and drive me to Kuwait?", answer: "Yes. Send your flight number. We track the flight, and the driver meets you in arrivals at BAH." },
    ],
  }),
];

/** Riyadh ⇄ major Saudi cities (no border). */
export const domesticRoutes: Route[] = [
  ...riyadhPair({
    place: "Al Khobar",
    key: "khobar",
    distance: "420 km",
    time: "4 hours",
    destinations: "any address in Al Khobar, Dhahran or Dammam, including King Fahd International Airport (DMM)",
    areas: ["Al Khobar Corniche & Al Rakah", "Al Olaya & Al Aqrabiyah (Khobar)", "Dhahran, Saudi Aramco & KFUPM", "Dammam city centre", "Half Moon Bay", "King Fahd International Airport (DMM)"],
    stages: [
      { name: "Riyadh–Dammam Highway", detail: "A fast, straight desert highway (Highway 40) with fuel stations and rest areas along the way." },
      { name: "Midway rest stop", detail: "A short break for coffee, prayer or a stretch, roughly two hours into the drive." },
      { name: "Dammam & Dhahran", detail: "The highway reaches the Eastern Province's twin hubs — handy for drop-offs at Saudi Aramco, KFUPM or Dammam offices." },
      { name: "Al Khobar", detail: "Drop-off or collection anywhere in Al Khobar, from the Corniche and Al Rakah to Half Moon Bay." },
    ],
    notes: [
      "The drive runs almost entirely on the Riyadh–Dammam highway, one of the Kingdom's busiest business corridors.",
      "Compared with the train, a car with driver takes you door to door — no transfer between the station in Dammam and your address in Al Khobar.",
      "Ideal for day trips: leave Riyadh early, attend meetings in Al Khobar or Dhahran, and be back the same evening.",
      "Traffic builds on Thursday afternoons heading east and on Saturday evenings heading back to Riyadh, so plan around these times if you can.",
    ],
    faqs: [
      {
        question: "How long is the drive from Riyadh to Al Khobar?",
        answer: "About 4 hours for roughly 420 km on the Riyadh–Dammam highway, depending on traffic and stops.",
      },
      {
        question: "Is a car with driver better than the train from Riyadh to Dammam?",
        answer: "The train is quick, but it stops in Dammam. A car with driver collects you from your door in Riyadh and drops you at your exact address in Al Khobar, with no station transfers or luggage handling — and you can leave whenever you like.",
      },
      {
        question: "Can I do a same-day return trip between Riyadh and Al Khobar?",
        answer: "Yes. Many business travellers book a same-day return: we drive you to Al Khobar or Dhahran, wait or return for you after your meetings, and bring you back to Riyadh.",
      },
    ],
  }),
  ...riyadhPair({
    place: "Jeddah",
    key: "jeddah",
    distance: "950 km",
    time: "9–10 hours",
    destinations: "any address in Jeddah, including the Corniche, Al Balad, Obhur and King Abdulaziz International Airport (JED)",
    areas: ["Jeddah Corniche & Al Hamra", "Al Balad (historic Jeddah)", "Al Rawdah & Al Zahra", "Obhur", "Jeddah hotels and residences", "King Abdulaziz International Airport (JED)"],
    stages: [
      { name: "Highway 40 westbound", detail: "The long cross-country highway linking Riyadh with the west of the Kingdom, with service stations along the way." },
      { name: "Najd and central Saudi Arabia", detail: "Several hours of open desert highway, with planned rest and prayer stops." },
      { name: "Taif region", detail: "The road approaches the Hejaz mountains near Taif — a natural place for a longer break." },
      { name: "Makkah bypass", detail: "The highway passes Makkah. We can stop in Makkah for Umrah on request (Muslims only); otherwise we take the bypass towards Jeddah." },
      { name: "Jeddah", detail: "Drop-off or collection anywhere in Jeddah, from the Corniche and Al Balad to King Abdulaziz International Airport (JED)." },
    ],
    notes: [
      "This is a full-day drive across the Kingdom, from the Najd plateau to the Red Sea coast.",
      "Many travellers combine the journey with Umrah: we can include a stop in Makkah on the way (Muslim passengers only).",
      "A car with driver is ideal if you are moving with lots of luggage, travelling as a family, or want to stop in Taif or Makkah on the way.",
      "We plan regular rest, prayer and meal stops, and an overnight break can be arranged on request.",
    ],
    faqs: [
      {
        question: "How long is the drive from Riyadh to Jeddah?",
        answer: "About 9–10 hours of driving for roughly 950 km, plus rest and prayer stops along the way.",
      },
      {
        question: "Can we stop in Makkah for Umrah on the way to Jeddah?",
        answer: "Yes. Muslim passengers can add a stop in Makkah for Umrah; tell us when you book so we can plan the timing. Non-Muslim passengers travel via the Makkah bypass.",
      },
      {
        question: "Why take a car with driver instead of flying from Riyadh to Jeddah?",
        answer: "Flying is faster for a single traveller with little luggage. A car with driver suits families, groups and travellers with lots of luggage, and lets you stop in Taif or Makkah on the way — door to door, without airport queues.",
      },
    ],
  }),
];

export const routes: Route[] = [
  { from: "Jeddah", to: "Makkah", slug: "jeddah-to-makkah", distance: "95 km", time: "1.5 hours",
    intro: "Private car from Jeddah Airport, hotels or the port to your hotel in Makkah. It is the most popular trip for Umrah pilgrims, and the driver helps with your bags at both ends.",
      notes: [
        "The main road is the Haramain Expressway, a wide motorway with a checkpoint before Makkah.",
        "Non-Muslims must leave the road before the Makkah boundary. The signs are clear and in English.",
        "Roads near the Haram close around prayer times. Tell us your hotel name so the driver can plan the best street.",
        "In Ramadan and Hajj season the road and the hotel streets are much busier, so book several days before."
      ],
      faqs: [
        {
          question: "How long does Jeddah to Makkah take?",
          answer: "About 1 to 1.5 hours for 95 km on a normal day."
        },
        {
          question: "Can we stop for Ihram?",
          answer: "Yes. If you stay in Jeddah first, most guests put on Ihram at the hotel. If you fly in, prepare before you pass the Miqat in the air."
        },
        {
          question: "Can the driver bring us back after Umrah?",
          answer: "Yes. Umrah usually takes 3 to 4 hours. Book the car by the hour, or book the return for a fixed time."
        }
      ] },
  { from: "Makkah", to: "Madinah", slug: "makkah-to-madinah", distance: "450 km", time: "4.5 hours",
    intro: "Travel from your hotel in Makkah to your hotel near the Prophet's Mosque in one private car, with prayer and food stops when you want them.",
      notes: [
        "The Hijrah Highway is a fast, modern road through the desert, with service stations about every 50 to 80 km.",
        "Leaving after Fajr is the most comfortable: the road is quiet and you reach Madinah before Dhuhr.",
        "On arrival we can stop at Quba Mosque before your hotel.",
        "In Ramadan and Hajj season the road and the hotel streets are much busier, so book several days before."
      ],
      faqs: [
        {
          question: "Is the car slower than the Haramain train?",
          answer: "Yes. The train takes a little over 2 hours and the car about 4.5. But the car goes from hotel to hotel, with no taxis or station waiting."
        },
        {
          question: "Can we visit Badr on the way?",
          answer: "Yes. Badr adds about 1.5 to 2 hours to the trip. Please ask for it when you book."
        },
        {
          question: "Which car is best for 6 people with bags?",
          answer: "A GMC Yukon XL or a Chevrolet Suburban."
        }
      ] },
  { from: "Riyadh", to: "Dammam", slug: "riyadh-to-dammam", distance: "400 km", time: "4 hours",
    intro: "A direct drive from Riyadh to Dammam on Highway 40, for business trips, family visits and flights from King Fahd Airport.",
      notes: [
        "The highway is straight and fast, with speed cameras and many lorries. Camels sometimes cross at night, so our drivers keep to a safe speed.",
        "There are good service areas about halfway for coffee and prayer.",
        "Thursday afternoon and Sunday early morning are the busiest times.",
        "The same trip can continue to Jubail, Al Khobar or Bahrain."
      ],
      faqs: [
        {
          question: "Train or car from Riyadh to Dammam?",
          answer: "The train takes about 4 hours and is good for one person. A car leaves from your door at any time and is better for groups and luggage."
        },
        {
          question: "Can I go and return on the same day?",
          answer: "Yes. It is about 8 hours of driving in total. We plan rest time for the driver."
        },
        {
          question: "Do you go to Dammam port?",
          answer: "Yes, to King Abdulaziz Port and to offices near it."
        }
      ] },
  { from: "Jeddah", to: "Madinah", slug: "jeddah-to-madinah", distance: "415 km", time: "4.5 hours",
    intro: "Go straight from Jeddah Airport or your Jeddah hotel to Madinah, without passing through Makkah. Good for pilgrims who visit the Prophet's Mosque first.",
      notes: [
        "The road runs north near the Red Sea and passes Rabigh before turning to Madinah.",
        "Everyone can use this road, because it does not enter the Makkah boundary.",
        "If you go from Madinah to Makkah later, you enter Ihram at Abyar Ali.",
        "After a long night flight, the back seats of an SUV are a good place to sleep."
      ],
      faqs: [
        {
          question: "How long is Jeddah to Madinah by car?",
          answer: "About 4.5 hours for 415 km, plus one rest stop."
        },
        {
          question: "Can we stop at King Abdullah Economic City?",
          answer: "Yes. It is near the road at Rabigh and has places to eat by the sea."
        },
        {
          question: "Can you pick us up at Jeddah Airport at night?",
          answer: "Yes, 24 hours a day. Waiting is free for 60 minutes after landing."
        }
      ] },
  { from: "Dammam", to: "Khobar", slug: "dammam-to-khobar", distance: "25 km", time: "0.5 hours",
    intro: "A short private transfer between Dammam and Al Khobar, for meetings, hotels, hospitals, the railway station or a connection to Bahrain.",
      notes: [
        "The two cities are joined together, with Dhahran next to both.",
        "It takes 25 to 30 minutes in normal traffic, and up to an hour on Thursday evening.",
        "If you have more than one stop, a car by the hour is simpler than several short trips.",
        "Coming by train? We meet you at Dammam station and take you to your Khobar hotel."
      ],
      faqs: [
        {
          question: "Can you continue from Khobar to Bahrain?",
          answer: "Yes. The King Fahd Causeway starts just outside Al Khobar. You need your passport and, if required, a Bahrain visa."
        },
        {
          question: "Can you enter Saudi Aramco or company compounds?",
          answer: "The driver can enter if your host arranges a gate pass. If not, we meet you at the gate."
        },
        {
          question: "Is this trip available late at night?",
          answer: "Yes, 24 hours a day."
        }
      ] },

  // Riyadh ⇄ Al Khobar / Jeddah
  ...domesticRoutes,

  // Riyadh ⇄ GCC & Jordan cross-border routes
  ...crossBorderRoutes,

  // Other GCC international routes
  { from: "Dubai", to: "Makkah", slug: "dubai-to-makkah", distance: "1,600 km", time: "16 hours",
    border: "Al Batha – Ghuwaifat",
      intro: "A private road trip from Dubai to Makkah for Umrah, through Al Batha and Riyadh or Taif. Families choose it to travel together with all their luggage, and to stop where they like.",
      notes: [
        "Plan it as a two-day trip. We suggest one night in Riyadh.",
        "If you come from the east, your Miqat is Qarn al-Manazil (Al Sayl al-Kabir) near Taif. We stop there for Ihram.",
        "You need an Umrah permit from the Nusuk app and a visa that allows Umrah.",
        "In Ramadan and Hajj season the road and the hotel streets are much busier, so book several days before."
      ],
      faqs: [
        {
          question: "Can we drive from Dubai to Makkah in one day?",
          answer: "It is 16 hours of driving, so we do not advise it. One night in Riyadh makes the trip safe and comfortable."
        },
        {
          question: "Where do we put on Ihram?",
          answer: "At the Miqat near Taif, Al Sayl al-Kabir. It has showers and a large mosque."
        },
        {
          question: "Can the trip include Madinah?",
          answer: "Yes. Dubai, Makkah, Madinah and back is comfortable in 7 to 10 days."
        }
      ] },
  { from: "Dubai", to: "Madinah", slug: "dubai-to-madinah", distance: "1,580 km", time: "16 hours",
    border: "Al Batha – Ghuwaifat",
      intro: "Drive from Dubai to the city of the Prophet ﷺ in a private SUV, with a planned overnight stop and prayer breaks.",
      notes: [
        "The route crosses the Kingdom from east to west: Al Batha, Riyadh, Al Qassim, then Madinah.",
        "Buraydah or Riyadh are good places to sleep. Al Qassim is famous for its dates.",
        "You do not need Ihram to enter Madinah, so you can visit first and go for Umrah later.",
        "In winter the desert nights are cold. Keep jackets inside the car, not in the boot."
      ],
      faqs: [
        {
          question: "How many days should we plan?",
          answer: "Two days for the drive, with one night on the way."
        },
        {
          question: "What can we visit in Madinah with the car?",
          answer: "Quba Mosque, Mount Uhud and Masjid al-Qiblatayn. The driver can also show you the date market."
        },
        {
          question: "Can we return from Jeddah by plane?",
          answer: "Yes. You can book the car one way only and fly back from Jeddah or Madinah."
        }
      ] },
  { from: "Makkah", to: "Dubai", slug: "makkah-to-dubai", distance: "1,600 km", time: "16 hours",
    border: "Al Batha – Ghuwaifat",
      intro: "Go home from Umrah by road. We collect you from your Makkah hotel and drive you to your address in Dubai, with your Zamzam, gifts and suitcases in one car.",
      notes: [
        "Ask your hotel for a late checkout, or leave after Fajr to pass Taif before the heat.",
        "We suggest one night in Riyadh, then the border the next morning.",
        "UAE residents: have your Emirates ID ready. Visitors need a valid UAE visa before the border.",
        "Zamzam is no problem by road, because there is no airline weight limit."
      ],
      faqs: [
        {
          question: "How much luggage can we bring?",
          answer: "A Yukon XL or Suburban takes about 6 large suitcases. For more, we send a van or a second car."
        },
        {
          question: "Can we stop in Taif or Riyadh?",
          answer: "Yes. Both are on the way."
        },
        {
          question: "How long is the border on the way back?",
          answer: "Usually 1 to 2 hours in total. After Eid and school holidays it can be much longer."
        }
      ] },
  { from: "Madinah", to: "Dubai", slug: "madinah-to-dubai", distance: "1,580 km", time: "16 hours",
    border: "Al Batha – Ghuwaifat",
      intro: "A comfortable two-day drive from Madinah back to Dubai, for families who finished their Ziyarah and do not want to fly with many bags.",
      notes: [
        "The first day is Madinah to Riyadh through Al Qassim, about 850 km.",
        "The second day is Riyadh to Dubai through Al Batha, about 1,000 km.",
        "Madinah dates travel well. Buy them on the last morning and keep them inside the cool car.",
        "If you prefer shorter days, add a second night in Al Ahsa."
      ],
      faqs: [
        {
          question: "Can we start after Fajr at the Prophet's Mosque?",
          answer: "Yes. The driver waits at your hotel after the prayer, and your bags can already be in the car."
        },
        {
          question: "Do the children need their own passports?",
          answer: "Yes. Every child needs a passport and, if required, a UAE visa."
        },
        {
          question: "Can you drop us in Abu Dhabi or Sharjah?",
          answer: "Yes. Tell us the address when you ask for the quote."
        }
      ] },
  { from: "Kuwait City", to: "Jeddah", slug: "kuwait-to-jeddah", distance: "1,300 km", time: "13 hours",
    border: "Al Salmi – Al Ruqi",
      intro: "A private car from Kuwait to Jeddah, popular with families who travel for Umrah, summer holidays on the Red Sea or to move with extra luggage.",
      notes: [
        "The road goes through Hafar Al Batin and Al Qassim or Riyadh, then west to Jeddah.",
        "It is 13 hours of driving, so we plan one night on the way.",
        "For Umrah from this direction, the Miqat is Qarn al-Manazil near Taif, or Dhat Irq on the northern road.",
        "Kuwaiti and other GCC citizens can cross with their national ID."
      ],
      faqs: [
        {
          question: "Where do we sleep on the way?",
          answer: "Buraydah or Riyadh. Choose your hotel, or tell us your budget level and we suggest an area."
        },
        {
          question: "Can you take us to Makkah instead of Jeddah?",
          answer: "Yes. Makkah is before Jeddah on this road, so the trip is a little shorter."
        },
        {
          question: "Is the trip possible in Ramadan?",
          answer: "Yes. We plan the stops around Iftar and Suhoor."
        }
      ] }
];

/** Routes that share a city with the given route, then the rest, excluding the route itself. */
export function relatedRoutes(route: Route, limit = 10): Route[] {
  const others = routes.filter(r => r.slug !== route.slug);
  const sharesCity = (r: Route) => [r.from, r.to].some(c => c === route.from || c === route.to);
  return [...others.filter(sharesCity), ...others.filter(r => !sharesCity(r))].slice(0, limit);
}
