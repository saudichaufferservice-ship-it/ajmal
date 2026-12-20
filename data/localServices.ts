import type { RouteFAQ } from '@/data/routes';

export type LocalServiceKind = 'hourly' | 'point-to-point';

export interface LocalUseCase {
  title: string;
  text: string;
}

/** A city-specific service landing page, e.g. /hourly-chauffeur-riyadh/. */
export interface LocalService {
  slug: string;
  kind: LocalServiceKind;
  /** Short service name for breadcrumbs, schema and buttons, e.g. "Wedding Car with Driver". Defaults from kind. */
  label?: string;
  city: string;
  /** Slug of the city hub page (without trailing slash). */
  citySlug: string;
  /** <title> (brand is appended by the layout template). */
  title: string;
  h1: string;
  subtitle: string;
  metaDescription: string;
  intro: string[];
  useCasesTitle: string;
  useCases: LocalUseCase[];
  areas: string[];
  faqs: RouteFAQ[];
}

/** Extra content for the main city hub pages, e.g. /riyadh-chauffeur-service/. */
export interface CityHub {
  citySlug: string;
  city: string;
  title: string;
  metaDescription: string;
  subtitle: string;
  intro: string[];
  airport: { name: string; href: string };
  routeSlugs: string[];
  faqs: RouteFAQ[];
}

const RIYADH_AREAS = [
  "Olaya & King Fahd Road", "King Abdullah Financial District (KAFD)", "Diplomatic Quarter",
  "Al Malqa & Hittin", "Al Nakheel & Al Sahafa", "Al Yasmin & Al Narjis", "Al Wurud & Al Sulimaniyah",
  "Diriyah", "Riyadh Front & the airport area", "Riyadh hotels and serviced apartments",
];

const KHOBAR_AREAS = [
  "Al Khobar Corniche", "Al Rakah", "Al Olaya (Khobar)", "Al Aqrabiyah & Al Thuqbah",
  "Dhahran & Saudi Aramco", "King Fahd University (KFUPM)", "Dammam city centre", "Half Moon Bay",
  "Khobar hotels and serviced apartments",
];

export const localServices: LocalService[] = [
  {
    slug: 'hourly-chauffeur-riyadh',
    kind: 'hourly',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Hourly Chauffeur in Riyadh – Car with Driver by the Hour',
    h1: 'Hourly Chauffeur Service in Riyadh',
    subtitle: 'A private car with driver at your disposal, for as long as you need',
    metaDescription: 'Car with driver by the hour in Riyadh. Your chauffeur waits between meetings, shopping and visits in a GMC Yukon, Mercedes or BMW. WhatsApp quote in 2 min.',
    intro: [
      'Riyadh is a city of long distances and busy roads. With an hourly chauffeur, a private car and professional driver stay with you for the whole booking, so you can move between meetings, appointments and visits without searching for taxis or parking.',
      'Your chauffeur waits while you are inside, adjusts the route when your plans change, and has the car cool and ready the moment you step out. It is the simplest way to fit several stops into one day — from KAFD and Olaya to the Diplomatic Quarter, Diriyah and Boulevard City.',
    ],
    useCasesTitle: 'Popular ways to use an hourly chauffeur in Riyadh',
    useCases: [
      { title: 'Business meetings', text: 'Move between offices in KAFD, Olaya and King Fahd Road while your chauffeur waits outside each meeting.' },
      { title: 'Embassy & government visits', text: 'Visa appointments and meetings in the Diplomatic Quarter, with a driver who knows the gates and drop-off points.' },
      { title: 'Shopping', text: 'Kingdom Centre, Al Faisaliah, Riyadh Park and Via Riyadh — shop at your own pace and leave your bags in the car.' },
      { title: 'Sightseeing', text: 'Diriyah and At-Turaif, Bujairi Terrace, Masmak Fortress and the National Museum in a single day.' },
      { title: 'Events & conferences', text: 'Riyadh Season, Boulevard City, and conferences at Riyadh Front, with pickup when the event ends.' },
      { title: 'Family occasions & weddings', text: 'A dedicated car and driver for guests, family visits and celebrations.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'How does hourly chauffeur hire work in Riyadh?', answer: 'You book a car and driver for a set number of hours. The chauffeur collects you, stays with you for the whole booking, and drives you wherever you need to go within Riyadh, waiting between stops.' },
      { question: 'Is there a minimum number of hours?', answer: 'Tell us how long you need the car and we will confirm the minimum booking and your quote on WhatsApp. Half-day, full-day and multi-day bookings are all available.' },
      { question: 'Can I change my plans during the booking?', answer: 'Yes. Add stops, change the order or extend your day — just tell your chauffeur. Extensions depend on availability, so let us know as early as possible.' },
      { question: 'Does the chauffeur wait while I am in meetings?', answer: 'Yes. Waiting time is part of hourly hire, so your car and driver are ready the moment you come out.' },
      { question: 'Can I start or finish with an airport transfer?', answer: 'Yes. We can collect you at King Khalid International Airport (RUH) and continue as an hourly booking, or end the day with a drop-off at the airport.' },
      { question: 'How is the price for hourly hire calculated?', answer: 'It depends on the vehicle, the number of hours and the areas you plan to visit. Trips outside Riyadh are quoted separately. Message us on WhatsApp for a quote in minutes.' },
    ],
  },
  {
    slug: 'point-to-point-chauffeur-riyadh',
    kind: 'point-to-point',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Point-to-Point Transfer in Riyadh – Private Car with Driver',
    h1: 'Point-to-Point Chauffeur Transfers in Riyadh',
    subtitle: 'Pre-booked private rides from A to B, anywhere in Riyadh',
    metaDescription: 'Pre-booked private car with driver in Riyadh for rides between hotels, offices, KAFD, the Diplomatic Quarter, malls and RUH airport. WhatsApp quote in 2 min.',
    intro: [
      'A point-to-point transfer is a private, one-way ride from your pickup to your destination. You get a professional chauffeur and a premium car, booked in advance, with your quote agreed before you travel.',
      'It is the premium alternative to taxis and ride-hailing for important journeys: hotel to office, home to a dinner reservation, or a meeting across the city. No waiting on the roadside — just a clean, quiet car and a professional driver every time.',
    ],
    useCasesTitle: 'Popular point-to-point rides in Riyadh',
    useCases: [
      { title: 'Hotel to office', text: 'Daily or one-off rides between your hotel and offices in KAFD, Olaya or King Fahd Road.' },
      { title: 'Airport connections', text: 'Direct rides to and from King Khalid International Airport (RUH) — see our Riyadh airport transfer page.' },
      { title: 'Evenings out', text: 'Dinner in Diriyah, Bujairi Terrace or Boulevard City, with a pre-booked ride home.' },
      { title: 'Medical appointments', text: 'Comfortable, punctual rides to hospitals and clinics across the city.' },
      { title: 'Train station transfers', text: 'Rides to and from Riyadh railway station for trains to Dammam, Qassim and beyond.' },
      { title: 'Events & venues', text: 'Drop-off and collection at Riyadh Front, Boulevard City, stadiums and event venues.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'What is a point-to-point transfer?', answer: 'A private, one-way ride from one address to another in Riyadh. The chauffeur drops you off at your destination and the booking ends there.' },
      { question: 'What is the difference between point-to-point and hourly hire?', answer: 'Point-to-point is best for a single journey. If you have several stops, or need the driver to wait, hourly hire is usually better value — see our hourly chauffeur service in Riyadh.' },
      { question: 'Can I book a same-day ride?', answer: 'Often, yes. Message us on WhatsApp with your pickup time and address and we will confirm availability right away. Booking ahead is the best way to secure your preferred vehicle.' },
      { question: 'Can I add a stop on the way?', answer: 'A short stop can usually be added — mention it when you book so it is included in your quote.' },
      { question: 'Is this more expensive than a taxi?', answer: 'It is a premium, pre-booked service with a professional chauffeur and luxury vehicle. Your quote depends on the vehicle and distance — message us on WhatsApp for a quote in minutes.' },
    ],
  },
  {
    slug: 'full-day-car-with-driver-riyadh',
    kind: 'hourly',
    label: 'Full-Day Car with Driver',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Full-Day Car with Driver in Riyadh – Private Chauffeur',
    h1: 'Full-Day Car with Driver in Riyadh',
    subtitle: 'One car and one driver for your whole day, or for several days',
    metaDescription: 'Book a car with driver for a full day or several days in Riyadh: meetings, shopping, family visits and sightseeing. GMC Yukon, sedans and vans. Quote in 2 min.',
    intro: [
      'A full-day booking gives you a private car and driver from morning to evening. Your driver collects you, waits at every stop and takes you to the next place, so you never look for a taxi or a parking space in Riyadh traffic.',
      'Many guests book a full day for a busy programme: meetings in KAFD and Olaya, lunch, an embassy visit in the Diplomatic Quarter, shopping and dinner in Diriyah. Visitors and families also book several days in a row, with the same driver each day when possible.',
    ],
    useCasesTitle: 'What people book a full day for',
    useCases: [
      { title: 'A day of meetings', text: 'Several offices across KAFD, Olaya and King Fahd Road, with the car ready outside every meeting.' },
      { title: 'Visitors and family trips', text: 'Relatives visiting Riyadh, with one car for hospitals, family homes, malls and restaurants.' },
      { title: 'Shopping days', text: 'Kingdom Centre, Riyadh Park, Al Nakheel Mall and Via Riyadh, with your bags kept safely in the car.' },
      { title: 'Several days in a row', text: 'For business trips and long visits: book 2, 3 or more days with the same pickup time each morning.' },
      { title: 'Airport to airport', text: 'Start with a pickup at King Khalid Airport (RUH) and finish with a drop-off for your evening flight.' },
      { title: 'Day trips outside Riyadh', text: 'Edge of the World, Ushaiger heritage village or other towns near Riyadh. Tell us the plan for a quote.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'How many hours is a full day?', answer: 'You choose. Many guests book 8, 10 or 12 hours. Tell us your start time and your plan, and we confirm the hours and your quote on WhatsApp.' },
      { question: 'Can I book the same driver for several days?', answer: 'Yes. Book all the days together and we keep the same driver for you whenever possible.' },
      { question: 'Does the driver wait at every stop?', answer: 'Yes. Waiting is part of a full-day booking. The car stays with you for the whole time you booked.' },
      { question: 'Can I go outside Riyadh during the day?', answer: 'Yes. Trips outside the city, like Edge of the World or Al Kharj, are possible. Tell us when you book so the distance is in your quote.' },
      { question: 'Which cars can I book for a full day?', answer: 'GMC Yukon, Chevrolet Suburban and Tahoe SUVs, executive sedans, and Mercedes Vito or Sprinter vans for groups. Every car comes with a driver.' },
    ],
  },
  {
    slug: 'event-chauffeur-riyadh',
    kind: 'hourly',
    label: 'Event Chauffeur',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Event & Conference Chauffeur in Riyadh – Car with Driver',
    h1: 'Event & Conference Chauffeur in Riyadh',
    subtitle: 'Riyadh Season, concerts, conferences and exhibitions, with a driver who waits and takes you home',
    metaDescription: 'Car with driver for Riyadh Season, concerts, conferences and exhibitions. Drop-off at the venue and a pre-booked ride home, even late at night. Quote in 2 min.',
    intro: [
      'Big events in Riyadh bring heavy traffic, full car parks and long waits for a taxi when everyone leaves at the same time. With a pre-booked chauffeur, you are dropped at the entrance and your driver is ready when the event ends.',
      'We drive guests to Riyadh Season zones like Boulevard City and Boulevard World, to concerts and sports events, and to conferences and exhibitions across the city, including KAFD and the big hotel conference halls. For a conference week, book a car for every day.',
    ],
    useCasesTitle: 'Events we drive guests to',
    useCases: [
      { title: 'Riyadh Season', text: 'Boulevard City, Boulevard World and other Riyadh Season zones, with pickup after the shows.' },
      { title: 'Concerts & sports', text: 'Drop-off near the gate and a planned meeting point after the event, away from the crowds.' },
      { title: 'Conferences', text: 'Large conferences such as LEAP and FII, plus company events in KAFD and the big hotels.' },
      { title: 'Exhibitions', text: 'Daily rides to exhibitions for visitors and exhibitors, with room for samples and display material.' },
      { title: 'Speakers and VIP guests', text: 'Airport pickup, hotel, venue and dinner, all with one driver.' },
      { title: 'Corporate events and gala dinners', text: 'Cars for your guests to and from the venue, timed to your programme.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'Will the driver wait for me during the event?', answer: 'Yes, if you book by the hour. The driver waits near the venue and meets you at an agreed point when you leave. You can also book only a drop-off and a pickup.' },
      { question: 'Can you pick me up late at night?', answer: 'Yes. We work 24/7, so a pickup after a late show or concert is no problem. Book in advance for big event nights.' },
      { question: 'Can I book a car for every day of a conference?', answer: 'Yes. Send us the dates, your hotel and the venue, and we plan a daily pickup and return.' },
      { question: 'Can you take a group to an event?', answer: 'Yes. A Mercedes Vito takes up to 7 people and a Sprinter up to 14. For bigger groups we send several cars together.' },
      { question: 'How early should I book for a big event?', answer: 'As early as possible. Riyadh Season weekends, concerts and big conferences are the busiest nights of the year.' },
    ],
  },
  {
    slug: 'wedding-car-with-driver-riyadh',
    kind: 'hourly',
    label: 'Wedding Car with Driver',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Wedding Car with Driver in Riyadh – Luxury Chauffeur',
    h1: 'Wedding Car with Driver in Riyadh',
    subtitle: 'Luxury cars with professional drivers for the bride and groom, family and wedding guests',
    metaDescription: 'Luxury wedding car with driver in Riyadh: GMC Yukon Denali, Cadillac Escalade or Mercedes S-Class for the couple, plus cars for family and guests. Quote in 2 min.',
    intro: [
      'On a wedding day, every minute is planned. A professional driver and a clean, luxury car take one worry away: the couple and the family arrive at the hall on time, and everyone gets home safely after the celebration.',
      'We provide cars for the bride and groom, for close family, and for guests travelling from hotels or from the airport. Book one car for the couple, or several cars for the whole family.',
    ],
    useCasesTitle: 'Popular wedding bookings',
    useCases: [
      { title: 'Car for the couple', text: 'A GMC Yukon Denali, Cadillac Escalade or Mercedes S-Class with a professional driver.' },
      { title: 'Family cars', text: 'SUVs for parents and close family between homes, the salon and the wedding hall.' },
      { title: 'Guests from hotels', text: 'Rides between hotels and the wedding hall for guests from other cities or abroad.' },
      { title: 'Airport pickups', text: 'Meet and greet at King Khalid Airport (RUH) for guests arriving for the wedding.' },
      { title: 'Engagement and other occasions', text: 'Engagement parties, family celebrations and Eid visits.' },
      { title: 'Several cars together', text: 'A number of cars timed to arrive together for the family.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'Which cars can I book for a wedding?', answer: 'For the couple, most families choose a GMC Yukon Denali, Cadillac Escalade or Mercedes S-Class. For family and guests we have GMC Yukon, Chevrolet Suburban and Tahoe SUVs and Mercedes vans.' },
      { question: 'Can I book the car for the whole evening?', answer: 'Yes. Book by the hour and the driver stays with you from the first pickup until the last drop-off.' },
      { question: 'Can you bring guests from the airport and hotels?', answer: 'Yes. Send us the flight numbers and hotel names, and we plan the pickups.' },
      { question: 'How early should I book a wedding car?', answer: 'As soon as you have the date, especially for weekends and the busy wedding season after Eid.' },
    ],
  },
  {
    slug: 'riyadh-sightseeing-tour-with-driver',
    kind: 'hourly',
    label: 'Sightseeing Tour with Driver',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Riyadh Sightseeing Tour with Private Driver – Diriyah & More',
    h1: 'Riyadh Sightseeing Tour with a Private Driver',
    subtitle: 'Diriyah, Masmak Fortress, the National Museum and Edge of the World, at your own pace',
    metaDescription: 'See Riyadh with a private car and driver: Diriyah, At-Turaif, Masmak Fortress, the National Museum, Kingdom Centre and Edge of the World. Quote in 2 min on WhatsApp.',
    intro: [
      'Riyadh\'s best places are far apart, so a private car with driver is the easiest way to see the city. Your driver takes you from place to place, waits while you visit, and changes the plan when you want to stay longer.',
      'Most visitors combine the old city with Diriyah in one day, and some add a half-day trip to Edge of the World outside Riyadh. Our drivers speak Arabic and English. They are drivers, not licensed tour guides, so for history and stories inside the sites, use the site guides or audio tours.',
    ],
    useCasesTitle: 'Places our guests visit',
    useCases: [
      { title: 'Diriyah and At-Turaif', text: 'The old mud-brick city, a UNESCO World Heritage site, and Bujairi Terrace for lunch or dinner.' },
      { title: 'Masmak Fortress and the old city', text: 'Masmak, Deera and the souqs around Al Safat Square.' },
      { title: 'National Museum and Murabba Palace', text: 'The King Abdulaziz Historical Center, with the museum and palace close together.' },
      { title: 'Kingdom Centre Sky Bridge', text: 'The view over Riyadh from the top of Kingdom Centre, best at sunset.' },
      { title: 'Edge of the World', text: 'Dramatic cliffs outside Riyadh. The last part is a rough desert track, so tell us when you book and we confirm the right car.' },
      { title: 'Shopping and evenings out', text: 'Souq Al Zal for traditional goods, malls, and dinner at Boulevard City or Diriyah.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'How long does a Riyadh city tour take?', answer: 'A good city day with Diriyah, Masmak and the National Museum takes about 6 to 8 hours. Edge of the World needs extra time because it is outside the city.' },
      { question: 'Is the driver also a tour guide?', answer: 'No. Our drivers know the city and speak Arabic and English, but they are not licensed guides. Many sites have their own guides or audio tours.' },
      { question: 'Can you pick me up from my hotel?', answer: 'Yes. We collect you from any hotel or address in Riyadh and drop you back at the end of the day.' },
      { question: 'Do I need tickets for the sites?', answer: 'Some places, like At-Turaif and the Kingdom Centre Sky Bridge, need a ticket or booking. Please check opening times and tickets before your trip.' },
    ],
  },
  {
    slug: 'corporate-chauffeur-riyadh',
    kind: 'hourly',
    label: 'Corporate Chauffeur',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Corporate Chauffeur in Riyadh – Monthly Car with Driver',
    h1: 'Corporate Chauffeur Service in Riyadh',
    subtitle: 'Monthly contracts for companies: a dedicated car and driver for your executives and guests',
    metaDescription: 'Monthly car with driver contracts for companies in Riyadh: a dedicated chauffeur for executives, airport runs and visiting guests in GMC Yukon SUVs and sedans.',
    intro: [
      'Companies in Riyadh use our monthly contracts for a car and driver every working day. Your executive or team has the same driver, who knows the routes, the offices and the daily schedule.',
      'We also cover the extra trips around the contract: airport pickups for visiting managers, cars for guests and clients, and trips to Al Khobar, Dammam, Bahrain or Dubai with the same reliable service.',
    ],
    useCasesTitle: 'How companies use our service',
    useCases: [
      { title: 'Dedicated driver for executives', text: 'A car and driver for a manager or executive every working day, by monthly contract.' },
      { title: 'Daily staff transport', text: 'Fixed pickups and drop-offs for staff between homes, offices and project sites.' },
      { title: 'Visiting managers and clients', text: 'Airport pickup, hotel, office and dinner, all with one driver.' },
      { title: 'Business trips between cities', text: 'Riyadh to Al Khobar, Dammam and Jeddah, and across the border to Bahrain, Dubai, Doha and Kuwait.' },
      { title: 'Events and roadshows', text: 'Several cars for conferences, launches and meeting days.' },
      { title: 'One account for all trips', text: 'One contact person and one agreement for your company trips.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'Do you offer monthly contracts for companies?', answer: 'Yes. Tell us the working days, hours, car type and pickup areas, and we send you a quote for a monthly contract.' },
      { question: 'Will we have the same driver every day?', answer: 'Yes, a dedicated driver is the aim of a monthly contract. If the driver is ever unavailable, we arrange another professional driver.' },
      { question: 'Can you also handle airport runs and guests?', answer: 'Yes. Extra trips like airport pickups, guest transport and trips to other cities can be added to your agreement.' },
      { question: 'Which cars are available for companies?', answer: 'GMC Yukon, Chevrolet Suburban and Tahoe SUVs, executive sedans like the Mercedes S-Class and Genesis G80, and vans for teams.' },
    ],
  },
  {
    slug: 'delegation-transport-riyadh',
    kind: 'hourly',
    label: 'Delegation Transport',
    city: 'Riyadh',
    citySlug: 'riyadh-chauffeur-service',
    title: 'Delegation Transport in Riyadh – Multiple Cars with Drivers',
    h1: 'Delegation & Group Transport in Riyadh',
    subtitle: 'Several cars with professional drivers for delegations, VIP visits and company groups',
    metaDescription: 'Transport for delegations and groups in Riyadh: several GMC SUVs, sedans, vans or a bus with drivers, airport meet and greet and a full programme. Quote in 2 min.',
    intro: [
      'When a delegation or a group visits Riyadh, every car has to be in the right place at the right time. We provide several cars with professional drivers, planned around your programme, from the airport arrival to the last meeting.',
      'Tell us the number of guests, the programme and the type of cars you need. We match SUVs, sedans, vans or a bus to your group and plan the timings so the cars move together.',
    ],
    useCasesTitle: 'What we arrange for groups',
    useCases: [
      { title: 'Airport arrival', text: 'Meet and greet at King Khalid Airport (RUH) for the whole group, with cars for passengers and luggage.' },
      { title: 'A convoy of cars', text: 'Several GMC SUVs or sedans driving together between hotels, meetings and venues.' },
      { title: 'Vans and buses', text: 'Mercedes Vito, Sprinter or a bus for teams and larger groups.' },
      { title: 'Full programme days', text: 'Cars that stay with the group all day, by the hour.' },
      { title: 'Company and government visits', text: 'Delegations attending meetings, conferences and official visits.' },
      { title: 'Trips to other cities', text: 'Group travel from Riyadh to the Eastern Province, Jeddah or across the border.' },
    ],
    areas: RIYADH_AREAS,
    faqs: [
      { question: 'How many cars can you provide?', answer: 'Tell us the size of the group and the dates. We confirm the number and type of cars available with your quote.' },
      { question: 'Can the cars stay with the delegation all day?', answer: 'Yes. Book by the hour and the drivers stay with the group for the whole programme.' },
      { question: 'Can you meet a group at the airport?', answer: 'Yes. Send us the flight details and the number of guests and bags, and we plan cars for people and luggage.' },
      { question: 'Can you mix SUVs, sedans and vans?', answer: 'Yes. For example, sedans for VIP guests, SUVs for the team, and a van for luggage.' },
    ],
  },
  {
    slug: 'hourly-chauffeur-khobar',
    kind: 'hourly',
    city: 'Al Khobar',
    citySlug: 'khobar-chauffeur-service',
    title: 'Hourly Chauffeur in Al Khobar – Car with Driver by the Hour',
    h1: 'Hourly Chauffeur Service in Al Khobar',
    subtitle: 'A private car with driver across Al Khobar, Dhahran and Dammam',
    metaDescription: 'Car with driver by the hour in Al Khobar, Dhahran and Dammam: meetings at Saudi Aramco, shopping and the Corniche. Get a WhatsApp quote in 2 minutes.',
    intro: [
      'Al Khobar, Dhahran and Dammam work as one metropolitan area, and many days involve stops in all three. With an hourly chauffeur, your private car and driver stay with you from the first pickup to the last drop-off.',
      'Your chauffeur waits outside every meeting and appointment, so moving between Saudi Aramco, offices in Dammam, the Corniche and the malls is effortless — with no parking, no taxis and no waiting.',
    ],
    useCasesTitle: 'Popular ways to use an hourly chauffeur in Al Khobar',
    useCases: [
      { title: 'Business in Dhahran & Dammam', text: 'Meetings at Saudi Aramco, Dhahran Techno Valley and Dammam offices, with your driver waiting between appointments.' },
      { title: 'Shopping', text: 'Al Rashid Mall, Mall of Dhahran and the Khobar shopping streets at your own pace.' },
      { title: 'Corniche & leisure', text: 'The Al Khobar Corniche, Half Moon Bay and waterfront restaurants.' },
      { title: 'Culture', text: 'A visit to Ithra — the King Abdulaziz Center for World Culture — in Dhahran.' },
      { title: 'Events & visitors', text: 'Look after visiting colleagues or family with a dedicated car and driver for the day.' },
      { title: 'Bahrain day trips', text: 'Planning to cross the King Fahd Causeway? Ask us about a day trip to Bahrain.' },
    ],
    areas: KHOBAR_AREAS,
    faqs: [
      { question: 'How does hourly chauffeur hire work in Al Khobar?', answer: 'You book a car and driver for a set number of hours. The chauffeur stays with you for the whole booking and drives you anywhere in Al Khobar, Dhahran and Dammam, waiting between stops.' },
      { question: 'Can the hourly booking include Dammam and Dhahran?', answer: 'Yes. Al Khobar, Dhahran and Dammam are all covered within an hourly booking in the Eastern Province.' },
      { question: 'Is there a minimum number of hours?', answer: 'Tell us how long you need the car and we will confirm the minimum booking and your quote on WhatsApp. Half-day, full-day and multi-day bookings are available.' },
      { question: 'Can I start with a pickup from Dammam airport?', answer: 'Yes. We can meet you at King Fahd International Airport (DMM) and continue as an hourly booking.' },
      { question: 'How is the price for hourly hire calculated?', answer: 'It depends on the vehicle, the number of hours and the areas you plan to visit. Message us on WhatsApp for a quote in minutes.' },
    ],
  },
  {
    slug: 'point-to-point-chauffeur-khobar',
    kind: 'point-to-point',
    city: 'Al Khobar',
    citySlug: 'khobar-chauffeur-service',
    title: 'Point-to-Point Transfer in Al Khobar – Private Car with Driver',
    h1: 'Point-to-Point Chauffeur Transfers in Al Khobar',
    subtitle: 'Pre-booked private rides across Al Khobar, Dhahran and Dammam',
    metaDescription: 'Pre-booked private car with driver in Al Khobar for rides to Dhahran, Saudi Aramco, Dammam, the Corniche and DMM airport. WhatsApp quote in 2 minutes.',
    intro: [
      'A point-to-point transfer is a private, one-way ride from your pickup to your destination anywhere in Al Khobar, Dhahran or Dammam, with a professional chauffeur and premium car booked in advance.',
      'It is the comfortable, reliable alternative to taxis for important journeys: from your hotel to Saudi Aramco, from Al Khobar to a meeting in Dammam, or to Dammam railway station or King Fahd International Airport.',
    ],
    useCasesTitle: 'Popular point-to-point rides in Al Khobar',
    useCases: [
      { title: 'Hotel to Saudi Aramco & Dhahran', text: 'Punctual rides to Aramco, KFUPM and Dhahran Techno Valley.' },
      { title: 'Khobar to Dammam', text: 'Fast transfers between Al Khobar and Dammam offices, hotels and homes.' },
      { title: 'Airport connections', text: 'Direct rides to and from King Fahd International Airport (DMM) — see our Dammam airport transfer page.' },
      { title: 'Train station transfers', text: 'Rides to and from Dammam railway station for trains to Riyadh.' },
      { title: 'Evenings out', text: 'Dinner on the Corniche or at Half Moon Bay, with a pre-booked ride home.' },
      { title: 'King Fahd Causeway', text: 'Heading to Bahrain? Ask us about a cross-border transfer over the causeway.' },
    ],
    areas: KHOBAR_AREAS,
    faqs: [
      { question: 'What is a point-to-point transfer in Al Khobar?', answer: 'A private, one-way ride from one address to another in Al Khobar, Dhahran or Dammam. The chauffeur drops you at your destination and the booking ends there.' },
      { question: 'Do you cover rides between Al Khobar and Dammam?', answer: 'Yes. Rides between Al Khobar, Dhahran and Dammam are among our most popular point-to-point transfers.' },
      { question: 'What is the difference between point-to-point and hourly hire?', answer: 'Point-to-point is best for a single journey. If you have several stops or need the driver to wait, hourly hire is usually better — see our hourly chauffeur service in Al Khobar.' },
      { question: 'Can I book a same-day ride?', answer: 'Often, yes. Message us on WhatsApp with your pickup time and address and we will confirm availability right away.' },
    ],
  },
];

export const cityHubs: CityHub[] = [
  {
    citySlug: 'riyadh-chauffeur-service',
    city: 'Riyadh',
    title: 'Chauffeur Service in Riyadh 24/7 – Private Car with Driver',
    metaDescription: 'Licensed Riyadh chauffeur since 2018: GMC Yukon & Suburban, Arabic & English speaking drivers, RUH airport, hourly hire and trips to Dubai, Qatar & Bahrain.',
    subtitle: 'Car with driver for hourly hire, point-to-point rides, airport transfers and intercity trips',
    intro: [
      'From the business towers of KAFD and Olaya to the Diplomatic Quarter and historic Diriyah, Riyadh is best experienced with a private chauffeur. Our drivers know the city, its traffic patterns and its drop-off points, so you arrive on time and relaxed.',
      'Book a car with driver by the hour for a busy day of meetings, a one-way point-to-point ride, a meet-and-greet transfer at King Khalid International Airport, or a long-distance trip from Riyadh to Al Khobar, Jeddah, Bahrain, Qatar or Dubai.',
    ],
    airport: { name: 'Riyadh Airport (RUH) Transfers', href: '/airport-transfer/riyadh-airport/' },
    routeSlugs: ['riyadh-to-dubai', 'riyadh-to-doha', 'riyadh-to-bahrain', 'riyadh-to-khobar', 'riyadh-to-jeddah', 'riyadh-to-abu-dhabi', 'riyadh-to-kuwait'],
    faqs: [
      { question: 'What chauffeur services do you offer in Riyadh?', answer: 'Hourly chauffeur hire, point-to-point transfers, airport transfers at King Khalid International Airport (RUH), and intercity and cross-border trips from Riyadh to Al Khobar, Jeddah, Bahrain, Qatar, the UAE and Kuwait.' },
      { question: 'Which cars are available with a driver in Riyadh?', answer: 'Our main cars are the GMC Yukon, Yukon XL and Yukon Denali, Chevrolet Suburban and Chevrolet Tahoe. We also offer the Cadillac Escalade, Mercedes S-Class, BMW 7 Series, Genesis G80, Ford Taurus, Mercedes Vito and Mercedes Sprinter — all with a professional chauffeur.' },
      { question: 'Are your Riyadh chauffeurs available 24/7?', answer: 'Yes. We take bookings around the clock, including early-morning and late-night airport transfers. Message us on WhatsApp at any time.' },
      { question: 'How do I book a car with driver in Riyadh?', answer: 'Use the booking form on this page or message us on WhatsApp with your pickup, destination, date and time. We will reply with your quote and recommended vehicle.' },
    ],
  },
  {
    citySlug: 'khobar-chauffeur-service',
    city: 'Al Khobar',
    title: 'Chauffeur Service in Al Khobar – Car with Driver',
    metaDescription: 'Private chauffeur & car with driver in Al Khobar, Dhahran and Dammam: hourly hire, city rides, DMM airport transfers and trips to Riyadh & Bahrain.',
    subtitle: 'Car with driver across Al Khobar, Dhahran and Dammam',
    intro: [
      'Al Khobar is the business and leisure heart of the Eastern Province, minutes from Dhahran, Saudi Aramco and Dammam. Our chauffeurs cover the whole metropolitan area, so one booking can take you from the Corniche to a meeting in Dhahran and on to Dammam.',
      'Book a car with driver by the hour, a point-to-point ride, a meet-and-greet transfer at King Fahd International Airport (DMM), or a trip to Riyadh or across the King Fahd Causeway to Bahrain.',
    ],
    airport: { name: 'Dammam Airport (DMM) Transfers', href: '/airport-transfer/dammam-airport/' },
    routeSlugs: ['khobar-to-bahrain', 'khobar-to-dubai', 'khobar-to-kuwait', 'bahrain-to-khobar', 'dammam-to-bahrain', 'khobar-to-riyadh', 'riyadh-to-khobar'],
    faqs: [
      { question: 'What chauffeur services do you offer in Al Khobar?', answer: 'Hourly chauffeur hire, point-to-point transfers across Al Khobar, Dhahran and Dammam, transfers at King Fahd International Airport (DMM), and long-distance trips to Riyadh and Bahrain.' },
      { question: 'Which airport serves Al Khobar?', answer: 'King Fahd International Airport (DMM), north-west of Dammam. The drive to Al Khobar takes around 45–50 minutes depending on traffic.' },
      { question: 'Can you take me from Al Khobar to Bahrain?', answer: 'Yes. Al Khobar is the closest Saudi city to the King Fahd Causeway, and we offer private cross-border transfers to Bahrain.' },
      { question: 'How do I book a car with driver in Al Khobar?', answer: 'Use the booking form on this page or message us on WhatsApp with your pickup, destination, date and time. We will reply with your quote and recommended vehicle.' },
    ],
  },
];

export const findLocalService = (slug: string) => localServices.find(s => s.slug === slug);
export const findCityHub = (citySlug: string) => cityHubs.find(h => h.citySlug === citySlug);
