import type { RouteFAQ } from '@/data/routes';

export interface AirportDrive {
  place: string;
  distance: string;
  time: string;
  /** Optional link to the related page (local service, city hub or route). */
  href?: string;
}

export interface Airport {
  name: string;
  slug: string;
  city: string;
  code: string;
  /** Rich content for priority airports. */
  seo?: {
    title: string;
    h1: string;
    subtitle: string;
    metaDescription: string;
    intro: string[];
    drives: AirportDrive[];
    tips: string[];
    faqs: RouteFAQ[];
    /** City hub + related pages to link to. */
    related: { name: string; href: string }[];
  };
}

export const airports: Airport[] = [
  {
    name: "Riyadh King Khalid International Airport",
    slug: "riyadh-airport",
    city: "Riyadh",
    code: "RUH",
    seo: {
      title: "Riyadh Airport Transfer (RUH) – Car with Driver & Meet and Greet",
      h1: "Riyadh Airport Transfer (RUH)",
      subtitle: "Private car with driver and meet & greet at King Khalid International Airport",
      metaDescription: "Riyadh airport transfer at King Khalid International (RUH): meet & greet, flight tracking and a private chauffeur to Olaya, KAFD & all Riyadh. WhatsApp quote.",
      intro: [
        "King Khalid International Airport (RUH) sits north of the city, so the drive into central Riyadh can take anywhere from 25 minutes to over an hour depending on the time of day. A pre-booked car with driver means no taxi queues and no ride-hailing surprises: your chauffeur is waiting in arrivals with a name board, helps with your luggage and drives you straight to your hotel, home or office.",
        "We track your flight, so early arrivals and delays are covered, and we serve every terminal at RUH. Departing? We collect you from anywhere in Riyadh with time to spare for check-in.",
      ],
      drives: [
        { place: "Al Malqa, Hittin & North Riyadh", distance: "≈ 20 km", time: "20–30 min" },
        { place: "King Abdullah Financial District (KAFD)", distance: "≈ 30 km", time: "25–40 min" },
        { place: "Olaya & King Fahd Road", distance: "≈ 35 km", time: "30–45 min" },
        { place: "Diplomatic Quarter", distance: "≈ 45 km", time: "40–55 min" },
        { place: "Diriyah", distance: "≈ 40 km", time: "35–50 min" },
        { place: "Al Khobar (intercity)", distance: "≈ 440 km", time: "≈ 4.5 hours", href: "/routes/riyadh-to-khobar/" },
        { place: "Bahrain (cross-border)", distance: "≈ 520 km", time: "≈ 5.5 hours + border", href: "/routes/riyadh-to-bahrain/" },
      ],
      tips: [
        "Share your flight number when booking — we track your arrival and adjust the pickup time automatically.",
        "RUH has several terminals; we confirm yours from your flight number, so you do not need to know it in advance.",
        "Your chauffeur meets you in the arrivals hall with a name board and helps with your bags to the car.",
        "Travel times in Riyadh vary a lot with traffic; for departures, we plan your pickup around rush hours.",
      ],
      faqs: [
        { question: "Where will my chauffeur meet me at Riyadh airport?", answer: "In the arrivals hall of your terminal at King Khalid International Airport, holding a name board. We confirm the exact meeting point and the chauffeur's contact details before you land." },
        { question: "What happens if my flight is delayed?", answer: "We track your flight and adjust the pickup time to your actual landing time, so your chauffeur is there when you arrive." },
        { question: "How long does it take from RUH to Olaya or KAFD?", answer: "Usually 25–45 minutes depending on traffic — longer at peak times. Your chauffeur picks the fastest route on the day." },
        { question: "Can I go straight from Riyadh airport to another city?", answer: "Yes. We can collect you at RUH and drive you directly to Al Khobar, Bahrain, Qatar, Dubai or any other city in Saudi Arabia." },
        { question: "Do you offer departure transfers to Riyadh airport?", answer: "Yes. We collect you from your home, hotel or office anywhere in Riyadh and plan the pickup so you reach the terminal in good time." },
        { question: "How much is a Riyadh airport transfer?", answer: "It depends on the vehicle and your pickup or drop-off address. Message us on WhatsApp with your flight and destination for a quote in minutes." },
      ],
      related: [
        { name: "Chauffeur service in Riyadh", href: "/riyadh-chauffeur-service/" },
        { name: "Hourly chauffeur in Riyadh", href: "/hourly-chauffeur-riyadh/" },
        { name: "Point-to-point transfers in Riyadh", href: "/point-to-point-chauffeur-riyadh/" },
        { name: "Riyadh to Dubai car with driver", href: "/routes/riyadh-to-dubai/" },
        { name: "Riyadh to Doha (Qatar) car with driver", href: "/routes/riyadh-to-doha/" },
        { name: "Riyadh to Bahrain car with driver", href: "/routes/riyadh-to-bahrain/" },
        { name: "Riyadh to Jeddah car with driver", href: "/routes/riyadh-to-jeddah/" },
      ],
    },
  },
  { name: "Jeddah King Abdulaziz International Airport", slug: "jeddah-airport", city: "Jeddah", code: "JED" },
  { name: "Madinah Prince Mohammad bin Abdulaziz Airport", slug: "madinah-airport", city: "Madinah", code: "MED" },
  {
    name: "Dammam King Fahd International Airport",
    slug: "dammam-airport",
    city: "Dammam",
    code: "DMM",
    seo: {
      title: "Dammam Airport Transfer (DMM) to Al Khobar, Dammam & Dhahran",
      h1: "Dammam Airport Transfer (DMM) to Al Khobar & Dammam",
      subtitle: "Private car with driver and meet & greet at King Fahd International Airport",
      metaDescription: "Dammam airport (DMM) transfer to Al Khobar, Dammam, Dhahran and Bahrain: meet & greet, flight tracking and a private chauffeur. WhatsApp quote in 2 min.",
      intro: [
        "King Fahd International Airport (DMM) serves the whole Eastern Province, but it sits well outside the cities — around 45–50 minutes from Al Khobar. A pre-booked car with driver is the easiest way to cover that distance: your chauffeur meets you in arrivals, helps with your luggage and drives you straight to your hotel, home or office in Al Khobar, Dammam or Dhahran.",
        "We track your flight so delays are covered, and we can take you onward to Saudi Aramco, Jubail, Riyadh or across the King Fahd Causeway to Bahrain.",
      ],
      drives: [
        { place: "Dammam city centre", distance: "≈ 40 km", time: "35–45 min" },
        { place: "Dhahran & Saudi Aramco", distance: "≈ 45 km", time: "40–50 min" },
        { place: "Al Khobar", distance: "≈ 50 km", time: "45–55 min", href: "/khobar-chauffeur-service/" },
        { place: "Half Moon Bay", distance: "≈ 70 km", time: "≈ 1 hour" },
        { place: "Bahrain via King Fahd Causeway", distance: "≈ 80 km", time: "≈ 1 hour + border", href: "/routes/dammam-to-bahrain/" },
        { place: "Riyadh (intercity)", distance: "≈ 400 km", time: "≈ 4 hours", href: "/routes/khobar-to-riyadh/" },
      ],
      tips: [
        "Share your flight number when booking — we track your arrival and adjust the pickup time.",
        "Your chauffeur meets you in the arrivals hall with a name board and helps with your bags to the car.",
        "The airport is a long drive from Al Khobar, so for departures allow extra time for the journey and check-in.",
        "Heading to Bahrain? Bring your passport and visa documents — we can drive you straight from DMM across the causeway.",
      ],
      faqs: [
        { question: "How far is Dammam airport from Al Khobar?", answer: "King Fahd International Airport (DMM) is roughly 50 km from Al Khobar — around 45–55 minutes by car, depending on traffic and your exact address." },
        { question: "Where will my chauffeur meet me at Dammam airport?", answer: "In the arrivals hall at King Fahd International Airport, holding a name board. We confirm the meeting point and the chauffeur's contact details before you land." },
        { question: "What happens if my flight is delayed?", answer: "We track your flight and adjust the pickup to your actual landing time." },
        { question: "Can you take me from Dammam airport to Bahrain?", answer: "Yes. We can drive you from DMM across the King Fahd Causeway to any address in Bahrain. Make sure you have your passport and any visa you need." },
        { question: "Do you offer transfers from Al Khobar to Dammam airport?", answer: "Yes. We collect you from anywhere in Al Khobar, Dhahran or Dammam and plan the pickup so you reach the airport in good time for your flight." },
        { question: "How much is a Dammam airport transfer?", answer: "It depends on the vehicle and your pickup or drop-off address. Message us on WhatsApp with your flight and destination for a quote in minutes." },
      ],
      related: [
        { name: "Chauffeur service in Al Khobar", href: "/khobar-chauffeur-service/" },
        { name: "Hourly chauffeur in Al Khobar", href: "/hourly-chauffeur-khobar/" },
        { name: "Point-to-point transfers in Al Khobar", href: "/point-to-point-chauffeur-khobar/" },
        { name: "Al Khobar to Riyadh car with driver", href: "/routes/khobar-to-riyadh/" },
        { name: "Dammam to Bahrain car with driver", href: "/routes/dammam-to-bahrain/" },
        { name: "Al Khobar to Bahrain car with driver", href: "/routes/khobar-to-bahrain/" },
      ],
    },
  },
  { name: "Makkah Transfer (Via Jeddah JED)", slug: "makkah-airport", city: "Makkah", code: "JED/MED" },
  { name: "Dubai International Airport", slug: "dubai-airport", city: "Dubai", code: "DXB" },
  { name: "Kuwait International Airport", slug: "kuwait-airport", city: "Kuwait", code: "KWI" },
  { name: "Hamad International Airport Doha", slug: "doha-airport", city: "Doha", code: "DOH" }
];
