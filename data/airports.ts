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
        "After landing, 60 minutes of waiting is free.",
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
  { name: "Jeddah King Abdulaziz International Airport", slug: "jeddah-airport", city: "Jeddah", code: "JED",
    seo: {
      title: "Jeddah Airport Transfer (JED) to Makkah, Madinah & Jeddah",
      h1: "Jeddah Airport Transfer (JED)",
      subtitle: "Meet and greet at King Abdulaziz International Airport, to your hotel in Jeddah, Makkah or Madinah",
      metaDescription: "Jeddah Airport (JED) transfer with driver to Makkah, Madinah and Jeddah hotels. Meet and greet, flight tracking, 60 minutes free waiting. WhatsApp quote.",
      intro: [
        "King Abdulaziz International Airport is where most Umrah pilgrims arrive. It has more than one terminal, and the signs and taxi lines can be tiring after a long flight. Your driver waits inside the arrivals hall with your name on a sign.",
        "From here we drive families straight to their hotel in Makkah, to Madinah, or to the Jeddah Corniche. If you travel in Ihram, the car is cool and private, with water for everyone."
      ],
      drives: [
        {
          place: "Makkah, hotels near the Haram",
          distance: "≈ 100 km",
          time: "1–1.5 hours",
          href: "/routes/jeddah-to-makkah/"
        },
        {
          place: "Jeddah Corniche",
          distance: "≈ 25 km",
          time: "25–45 min"
        },
        {
          place: "Al Balad (old town)",
          distance: "≈ 30 km",
          time: "30–50 min",
          href: "/jeddah-chauffeur-service/"
        },
        {
          place: "Madinah",
          distance: "≈ 400 km",
          time: "≈ 4–4.5 hours",
          href: "/routes/jeddah-to-madinah/"
        },
        {
          place: "Taif",
          distance: "≈ 190 km",
          time: "≈ 2.5 hours",
          href: "/taif-chauffeur-service/"
        }
      ],
      tips: [
        "Tell us your terminal and flight number. Saudia and many large airlines use Terminal 1.",
        "After landing, 60 minutes of waiting is free.",
        "In Ramadan, the road to Makkah is busiest in the hours before Iftar and Taraweeh.",
        "Zamzam water and extra suitcases need space. A Yukon XL or Suburban is best for families."
      ],
      faqs: [
        {
          question: "Can you take us directly from the airport to Makkah?",
          answer: "Yes. The driver takes you to your hotel door, or as close as the police allow."
        },
        {
          question: "We are 10 people. Which car do we need?",
          answer: "A Mercedes Sprinter for up to 14 people, or two SUVs driving together."
        },
        {
          question: "Do you also do the return to the airport?",
          answer: "Yes. For flights from JED, we suggest leaving Makkah 5 to 6 hours before departure in busy seasons."
        }
      ],
      related: [
        {
          name: "Jeddah to Makkah with driver",
          href: "/routes/jeddah-to-makkah/"
        },
        {
          name: "Jeddah to Madinah with driver",
          href: "/routes/jeddah-to-madinah/"
        },
        {
          name: "Chauffeur service in Jeddah",
          href: "/jeddah-chauffeur-service/"
        },
        {
          name: "Guide: Jeddah Airport to Makkah",
          href: "/blog/jeddah-airport-to-makkah-guide/"
        }
      ]
    } },
  { name: "Madinah Prince Mohammad bin Abdulaziz Airport", slug: "madinah-airport", city: "Madinah", code: "MED",
    seo: {
      title: "Madinah Airport Transfer (MED) – Car with Driver",
      h1: "Madinah Airport Transfer (MED)",
      subtitle: "Private car from Prince Mohammad bin Abdulaziz Airport to hotels near the Prophet's Mosque",
      metaDescription: "Madinah Airport (MED) transfer with driver to hotels near the Prophet's Mosque, Makkah and AlUla. Meet and greet and 60 minutes free waiting.",
      intro: [
        "Madinah Airport is small and easy, and only about 20 to 30 minutes from the Prophet's Mosque. Many pilgrims now land here first, visit Madinah for a few days, and then go to Makkah by road.",
        "We can plan the full journey for you: airport to hotel, Ziyarah in the city, then Madinah to Makkah with a stop at Abyar Ali for Ihram."
      ],
      drives: [
        {
          place: "Prophet's Mosque area",
          distance: "≈ 15 km",
          time: "20–30 min",
          href: "/madinah-chauffeur-service/"
        },
        {
          place: "Quba Mosque",
          distance: "≈ 20 km",
          time: "25–35 min"
        },
        {
          place: "Madinah Haramain station",
          distance: "≈ 12 km",
          time: "15–20 min"
        },
        {
          place: "Makkah",
          distance: "≈ 450 km",
          time: "≈ 4.5 hours",
          href: "/routes/makkah-to-madinah/"
        },
        {
          place: "AlUla",
          distance: "≈ 320 km",
          time: "≈ 3.5 hours"
        }
      ],
      tips: [
        "Hotel streets near the mosque are narrow. Send us the hotel name so the driver knows the correct entrance.",
        "After landing, 60 minutes of waiting is free.",
        "After Friday prayer, roads near the mosque are very full for about two hours.",
        "Dates are heavy. Tell us if you will carry many boxes on the way back."
      ],
      faqs: [
        {
          question: "Can we visit Quba on the way to the hotel?",
          answer: "Yes. Ask when you book, and the driver adds a short stop."
        },
        {
          question: "Do you take guests from Madinah Airport to AlUla?",
          answer: "Yes. It is about 3.5 hours by road, one way or with a return the next day."
        },
        {
          question: "Is a car better than the train to Makkah?",
          answer: "The train is faster. The car is easier for families, because it goes from hotel to hotel and stops at Abyar Ali for Ihram."
        }
      ],
      related: [
        {
          name: "Chauffeur service in Madinah",
          href: "/madinah-chauffeur-service/"
        },
        {
          name: "Makkah to Madinah with driver",
          href: "/routes/makkah-to-madinah/"
        },
        {
          name: "Hajj and Umrah transport",
          href: "/hajj-umrah-transport/"
        },
        {
          name: "Guide: Makkah to Madinah",
          href: "/blog/makkah-to-madinah-transport-tips/"
        }
      ]
    } },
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
        { place: "Kuwait via Al Khafji", distance: "≈ 400 km", time: "≈ 4.5 hours + border", href: "/routes/dammam-to-kuwait/" },
      ],
      tips: [
        "Share your flight number when booking — we track your arrival and adjust the pickup time.",
        "Your chauffeur meets you in the arrivals hall with a name board and helps with your bags to the car.",
        "After landing, 60 minutes of waiting is free.",
        "The airport is a long drive from Al Khobar, so for departures allow extra time for the journey and check-in.",
        "Heading to Bahrain? Bring your passport and visa documents — we can drive you straight from DMM across the causeway.",
      ],
      faqs: [
        { question: "How far is Dammam airport from Al Khobar?", answer: "King Fahd International Airport (DMM) is roughly 50 km from Al Khobar — around 45–55 minutes by car, depending on traffic and your exact address." },
        { question: "Where will my chauffeur meet me at Dammam airport?", answer: "In the arrivals hall at King Fahd International Airport, holding a name board. We confirm the meeting point and the chauffeur's contact details before you land." },
        { question: "What happens if my flight is delayed?", answer: "We track your flight and adjust the pickup to your actual landing time." },
        { question: "Can you take me from Dammam airport to Bahrain?", answer: "Yes. We can drive you from DMM across the King Fahd Causeway to any address in Bahrain. Make sure you have your passport and any visa you need." },
        { question: "Can you drive me from Dammam airport to Kuwait?", answer: "Yes. The airport is north of Dammam, on the way to Kuwait. Your driver meets you in arrivals and drives you through the Al Khafji – Al Nuwaiseeb border to your address in Kuwait, in the same car." },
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
        { name: "Dammam to Kuwait car with driver", href: "/routes/dammam-to-kuwait/" },
        { name: "Bahrain airport transfer", href: "/airport-transfer/bahrain-airport/" },
      ],
    },
  },
  { name: "Makkah Transfer (Via Jeddah JED)", slug: "makkah-airport", city: "Makkah", code: "JED/MED",
    seo: {
      title: "Airport Transfer to Makkah from Jeddah or Madinah",
      h1: "Airport Transfer to Makkah",
      subtitle: "Makkah has no airport. We collect you from Jeddah (JED) or Madinah (MED) and drive you to your hotel",
      metaDescription: "Makkah has no airport. Book a private car with driver from Jeddah Airport (1–1.5 hours) or Madinah Airport (4.5 hours) to your Makkah hotel.",
      intro: [
        "Makkah does not have its own airport. Most pilgrims land in Jeddah, about 100 km away. Others land in Madinah, visit the city first, and then travel 450 km to Makkah.",
        "Not sure which airport to book? Choose Jeddah if Umrah is your first plan and you have little time. Choose Madinah if you want to start with a calm visit and enter Ihram on the road at Abyar Ali."
      ],
      drives: [
        {
          place: "From Jeddah Airport (JED)",
          distance: "≈ 100 km",
          time: "1–1.5 hours",
          href: "/airport-transfer/jeddah-airport/"
        },
        {
          place: "From Madinah Airport (MED)",
          distance: "≈ 450 km",
          time: "≈ 4.5–5 hours",
          href: "/airport-transfer/madinah-airport/"
        },
        {
          place: "From Taif Airport (TIF)",
          distance: "≈ 100 km",
          time: "≈ 1.5–2 hours",
          href: "/taif-chauffeur-service/"
        }
      ],
      tips: [
        "Only Muslims may enter Makkah, and there are checkpoints on the roads.",
        "Flying to Jeddah for Umrah? You normally pass the Miqat in the air, so prepare your Ihram before landing.",
        "After landing, 60 minutes of waiting is free.",
        "During Hajj season, entry to Makkah needs a permit."
      ],
      faqs: [
        {
          question: "Which airport is nearest to Makkah?",
          answer: "Jeddah (JED), about 100 km away. Taif Airport is a similar distance, but it has fewer international flights."
        },
        {
          question: "Can you take us to the Haram first and the hotel later?",
          answer: "Most guests go to the hotel first to leave their bags. If you prefer the Haram, the driver can drop you and take you to the hotel later, as an hourly booking."
        },
        {
          question: "Do you have wheelchair space?",
          answer: "A folding wheelchair fits in our SUVs. Tell us when you book so we send the right car."
        }
      ],
      related: [
        {
          name: "Jeddah Airport transfers",
          href: "/airport-transfer/jeddah-airport/"
        },
        {
          name: "Madinah Airport transfers",
          href: "/airport-transfer/madinah-airport/"
        },
        {
          name: "Chauffeur service in Makkah",
          href: "/makkah-chauffeur-service/"
        },
        {
          name: "Hajj and Umrah transport",
          href: "/hajj-umrah-transport/"
        }
      ]
    } },
  { name: "Dubai International Airport", slug: "dubai-airport", city: "Dubai", code: "DXB",
    seo: {
      title: "Dubai Airport Transfer (DXB) to Riyadh, Abu Dhabi & Dubai",
      h1: "Dubai Airport Transfer (DXB)",
      subtitle: "Private car with driver from Dubai International Airport, inside the UAE or all the way to Saudi Arabia",
      metaDescription: "Dubai Airport (DXB) transfer with driver: Dubai hotels, Abu Dhabi, or the full road trip to Riyadh with the same car and driver. Get a WhatsApp quote.",
      intro: [
        "Most companies at Dubai Airport only drive inside the UAE. We also take you across the border to Riyadh, Al Khobar and other Saudi cities, with the same car and driver from the arrivals hall to your door.",
        "This helps travellers who find a better flight to Dubai than to Riyadh, families with many bags, and guests who want to see Dubai or Abu Dhabi first and then continue to Saudi Arabia."
      ],
      drives: [
        {
          place: "Downtown Dubai",
          distance: "≈ 13 km",
          time: "15–25 min"
        },
        {
          place: "Dubai Marina and JBR",
          distance: "≈ 35 km",
          time: "30–45 min"
        },
        {
          place: "Abu Dhabi",
          distance: "≈ 140 km",
          time: "≈ 1.5 hours"
        },
        {
          place: "Al Batha border (Saudi Arabia)",
          distance: "≈ 480 km",
          time: "≈ 5 hours"
        },
        {
          place: "Riyadh",
          distance: "≈ 1,000 km",
          time: "≈ 10 hours + border",
          href: "/routes/dubai-to-riyadh/"
        }
      ],
      tips: [
        "Tell us your terminal: 1, 2 or 3. Terminal 2 is on the other side of the airport.",
        "After landing, 60 minutes of waiting is free.",
        "For Riyadh, have your Saudi visa or Iqama ready before you leave Dubai.",
        "Dubai traffic is heaviest from 5 to 8 in the evening on working days."
      ],
      faqs: [
        {
          question: "Can you drive me from Dubai Airport to Riyadh?",
          answer: "Yes. It is about 1,000 km and 10 hours of driving, plus the border at Ghuwaifat and Al Batha. The same car and driver go all the way."
        },
        {
          question: "Do you do short trips inside Dubai?",
          answer: "Yes, from the airport to hotels, and by the hour."
        },
        {
          question: "Can we stop in Abu Dhabi?",
          answer: "Yes. The Sheikh Zayed Grand Mosque is close to the road to Saudi Arabia and is a popular stop."
        }
      ],
      related: [
        {
          name: "Dubai to Riyadh with driver",
          href: "/routes/dubai-to-riyadh/"
        },
        {
          name: "UAE border crossing service",
          href: "/uae-border-crossing-transport/"
        },
        {
          name: "Dubai to Makkah with driver",
          href: "/routes/dubai-to-makkah/"
        },
        {
          name: "Guide: Al Batha border",
          href: "/blog/al-batha-ghuwaifat-border-guide/"
        }
      ]
    } },
  { name: "Bahrain International Airport", slug: "bahrain-airport", city: "Bahrain", code: "BAH",
    seo: {
      title: "Bahrain Airport Transfer (BAH) to Khobar, Dammam, Riyadh & Kuwait",
      h1: "Bahrain Airport Transfer (BAH) to Saudi Arabia & Kuwait",
      subtitle: "Private car with driver from Bahrain International Airport across the King Fahd Causeway, in the same car to your door",
      metaDescription: "Bahrain Airport (BAH) transfer with driver to Al Khobar, Dammam, Dhahran, Riyadh and Kuwait. Meet & greet, flight tracking, same car across the causeway.",
      intro: [
        "Many travellers to the Eastern Province land at Bahrain International Airport (BAH) and continue by road. The airport is on Muharraq island, and the King Fahd Causeway to Saudi Arabia is about 30 to 40 minutes away.",
        "Your driver meets you in arrivals, helps with your bags and drives you across the causeway to Al Khobar, Dammam, Dhahran or Riyadh, or on to Kuwait, without changing cars. Flying out of Bahrain? We collect you in Saudi Arabia or Kuwait and plan extra time for the causeway."
      ],
      drives: [
        { place: "Al Khobar", distance: "≈ 60 km", time: "≈ 1 hour + border", href: "/routes/bahrain-to-khobar/" },
        { place: "Dhahran & Saudi Aramco", distance: "≈ 65 km", time: "≈ 1 hour + border", href: "/khobar-chauffeur-service/" },
        { place: "Dammam", distance: "≈ 80 km", time: "≈ 1.25 hours + border", href: "/routes/bahrain-to-dammam/" },
        { place: "Dammam airport (DMM)", distance: "≈ 100 km", time: "≈ 1.5 hours + border", href: "/airport-transfer/dammam-airport/" },
        { place: "Riyadh", distance: "≈ 480 km", time: "≈ 5 hours + border", href: "/routes/bahrain-to-riyadh/" },
        { place: "Kuwait", distance: "≈ 490 km", time: "≈ 5.5 hours + 2 borders", href: "/routes/bahrain-to-kuwait/" },
        { place: "Dubai", distance: "≈ 900 km", time: "≈ 9.5 hours + 2 borders", href: "/routes/bahrain-to-dubai/" }
      ],
      tips: [
        "Send us your flight number, not only the time. We track the flight and adjust the pickup.",
        "After landing, 60 minutes of waiting is free.",
        "Keep your passport and Saudi visa, Iqama or GCC ID ready. You need them at the causeway.",
        "Thursday evening, weekends and the end of holidays are busiest on the causeway. For a departure flight, leave extra time.",
        "Going to Kuwait or Dubai? You also cross a second border, so check you have permission to enter that country."
      ],
      faqs: [
        { question: "Can you pick me up at Bahrain airport and drive me to Saudi Arabia?", answer: "Yes. The driver meets you in arrivals at BAH and drives you across the King Fahd Causeway to your address in Al Khobar, Dammam, Dhahran, Riyadh or anywhere in the Eastern Province, in the same car." },
        { question: "How long from Bahrain airport to Al Khobar?", answer: "About 1 hour of driving for roughly 60 km, plus the time at the causeway border. On a quiet day the whole trip takes about 1.5 hours." },
        { question: "Can you take me from Bahrain airport to Kuwait?", answer: "Yes. You cross the causeway into Saudi Arabia and then the Al Khafji – Al Nuwaiseeb border into Kuwait, with the same car and driver. You need permission to enter Saudi Arabia and Kuwait." },
        { question: "Can you drive me from Al Khobar or Dammam to Bahrain airport for my flight?", answer: "Yes. Tell us your flight time and we plan the pickup with extra time for the causeway." },
        { question: "What documents do I need?", answer: "A passport for every traveller, and a Saudi visa, Iqama or GCC ID to enter Saudi Arabia. Entry rules depend on your nationality, so please check them before you travel." }
      ],
      related: [
        { name: "Bahrain to Al Khobar with driver", href: "/routes/bahrain-to-khobar/" },
        { name: "Bahrain to Dammam with driver", href: "/routes/bahrain-to-dammam/" },
        { name: "Bahrain to Riyadh with driver", href: "/routes/bahrain-to-riyadh/" },
        { name: "Bahrain to Kuwait with driver", href: "/routes/bahrain-to-kuwait/" },
        { name: "King Fahd Causeway guide", href: "/blog/king-fahd-causeway-guide/" },
        { name: "Bahrain border crossing service", href: "/bahrain-border-crossing-transport/" }
      ]
    } },
  { name: "Kuwait International Airport", slug: "kuwait-airport", city: "Kuwait", code: "KWI",
    seo: {
      title: "Kuwait Airport Transfer (KWI) to Kuwait City & Riyadh",
      h1: "Kuwait Airport Transfer (KWI)",
      subtitle: "Private car with driver from Kuwait International Airport, in Kuwait or across the border to Saudi Arabia",
      metaDescription: "Kuwait Airport (KWI) transfer with driver to Kuwait City, Salmiya, Khafji, Dammam and Riyadh. Same car across the border. Get a WhatsApp quote.",
      intro: [
        "Kuwait Airport is close to everything: Kuwait City and Salmiya are about 20 to 30 minutes away. For Saudi Arabia, the road south reaches the Al Nuwaiseeb border in about one hour.",
        "We take guests to hotels and offices in Kuwait, to oil and gas sites near Khafji, and on longer trips to Dammam and Riyadh without changing cars at the border."
      ],
      drives: [
        {
          place: "Kuwait City",
          distance: "≈ 17 km",
          time: "20–30 min"
        },
        {
          place: "Salmiya",
          distance: "≈ 17 km",
          time: "20–30 min"
        },
        {
          place: "Al Nuwaiseeb border",
          distance: "≈ 95 km",
          time: "≈ 1 hour"
        },
        {
          place: "Dammam & Dammam airport (DMM)",
          distance: "≈ 420 km",
          time: "≈ 4.5 hours + border",
          href: "/routes/kuwait-to-dammam/"
        },
        {
          place: "Al Khobar",
          distance: "≈ 440 km",
          time: "≈ 4.5 hours + border",
          href: "/routes/kuwait-to-khobar/"
        },
        {
          place: "Bahrain",
          distance: "≈ 490 km",
          time: "≈ 5.5 hours + 2 borders",
          href: "/routes/kuwait-to-bahrain/"
        },
        {
          place: "Riyadh",
          distance: "≈ 700–800 km",
          time: "≈ 7–8 hours + border",
          href: "/routes/kuwait-to-riyadh/"
        }
      ],
      tips: [
        "The airport has several terminals, so send us your flight number, not only the time.",
        "After landing, 60 minutes of waiting is free.",
        "Dust storms can slow the desert roads in spring and summer. We plan extra time.",
        "National holidays on 25 and 26 February are very busy at the border."
      ],
      faqs: [
        {
          question: "Which border do you use for Riyadh?",
          answer: "Al Salmi and Al Ruqi for the inland road, or Al Nuwaiseeb and Al Khafji for the coast. The driver chooses the quicker one on the day."
        },
        {
          question: "Can you take workers to Khafji?",
          answer: "Yes, one way or every day. A Mercedes Sprinter carries up to 14 people."
        },
        {
          question: "What do I need to enter Saudi Arabia from Kuwait?",
          answer: "A passport and a Saudi visa or Iqama. GCC citizens can use their national ID."
        }
      ],
      related: [
        {
          name: "Kuwait to Riyadh with driver",
          href: "/routes/kuwait-to-riyadh/"
        },
        {
          name: "Kuwait border crossing service",
          href: "/kuwait-border-crossing-transport/"
        },
        {
          name: "Kuwait to Jeddah with driver",
          href: "/routes/kuwait-to-jeddah/"
        },
        {
          name: "Kuwait to Dammam with driver",
          href: "/routes/kuwait-to-dammam/"
        },
        {
          name: "Kuwait to Bahrain with driver",
          href: "/routes/kuwait-to-bahrain/"
        }
      ]
    } },
  { name: "Hamad International Airport Doha", slug: "doha-airport", city: "Doha", code: "DOH",
    seo: {
      title: "Doha Airport Transfer (DOH) to Doha Hotels & Riyadh",
      h1: "Doha Airport Transfer (DOH)",
      subtitle: "Private car with driver from Hamad International Airport, in Qatar or door to door to Riyadh",
      metaDescription: "Doha Airport (DOH) transfer with driver to West Bay, The Pearl, Lusail and Riyadh. Same car and driver across the Salwa border. Get a WhatsApp quote.",
      intro: [
        "Hamad International Airport is on the edge of Doha, so most hotels are 20 to 35 minutes away. Together with our partner company in Qatar, we drive guests in the city and by the hour.",
        "We are also one of the easiest ways from Doha to Saudi Arabia. The car that meets you at the airport takes you through Abu Samra and Salwa to your door in Riyadh, with no change at the border."
      ],
      drives: [
        {
          place: "Souq Waqif and Msheireb",
          distance: "≈ 12 km",
          time: "15–25 min"
        },
        {
          place: "West Bay",
          distance: "≈ 17 km",
          time: "20–30 min"
        },
        {
          place: "The Pearl and Lusail",
          distance: "≈ 30 km",
          time: "30–40 min"
        },
        {
          place: "Abu Samra border",
          distance: "≈ 100 km",
          time: "≈ 1 hour 15 min"
        },
        {
          place: "Riyadh",
          distance: "≈ 600 km",
          time: "≈ 6 hours + border",
          href: "/routes/doha-to-riyadh/"
        }
      ],
      tips: [
        "Going to Riyadh? Ask about pre-registration for Abu Samra; pre-registered cars can use a separate lane.",
        "After landing, 60 minutes of waiting is free.",
        "Qatar National Day on 18 December closes some Corniche roads.",
        "Our partner’s Toyota Land Cruiser is available for Qatar trips."
      ],
      faqs: [
        {
          question: "Can you drive from Doha Airport to Riyadh?",
          answer: "Yes. It takes about 6 hours plus the border, with the same car and driver from the arrivals hall to your door."
        },
        {
          question: "Can you take us from Doha to Al Ahsa?",
          answer: "Yes. Al Hofuf is about 250 km away, on the road to Riyadh."
        },
        {
          question: "Do you offer cars by the hour in Doha?",
          answer: "Yes, with our partner company in Qatar. Send us your plan for the day on WhatsApp."
        }
      ],
      related: [
        {
          name: "Doha to Riyadh with driver",
          href: "/routes/doha-to-riyadh/"
        },
        {
          name: "Riyadh to Doha with driver",
          href: "/routes/riyadh-to-doha/"
        },
        {
          name: "Qatar border crossing service",
          href: "/qatar-border-crossing-transport/"
        },
        {
          name: "Guide: Salwa and Abu Samra border",
          href: "/blog/salwa-abu-samra-border-guide/"
        }
      ]
    } }
];
