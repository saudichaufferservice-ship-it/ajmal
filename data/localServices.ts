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
