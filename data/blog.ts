import type { RouteFAQ } from '@/data/routes';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  title: string;
  slug: string;
  /** Also used as the meta description (70–165 characters). */
  excerpt: string;
  date: string;
  updated: string;
  image: string;
  imageAlt: string;
  sections: BlogSection[];
  faqs: RouteFAQ[];
  /** Pages on this site that help the reader book the trip described. */
  links: { name: string; href: string }[];
  /** Official or reference pages to check before travelling. */
  sources?: { name: string; url: string }[];
}

// Keep guides free of prices and tolls (site rule) and point readers to official sources for entry rules.
export const blogPosts: BlogPost[] = [
  {
    title: "King Fahd Causeway Guide: Saudi Arabia to Bahrain by Car",
    slug: "king-fahd-causeway-guide",
    excerpt: "How to cross the King Fahd Causeway by car: documents, the steps at the border, the busiest times to avoid and how long to allow.",
    date: "December 14, 2026",
    updated: "December 14, 2026",
    image: "/gmc-fleet/chevrolet-suburban-black-suv.webp",
    imageAlt: "Black Chevrolet Suburban with driver for trips to Bahrain",
    sections: [
      {
        heading: "What is the King Fahd Causeway?",
        paragraphs: [
          "The King Fahd Causeway is the 25 km road of bridges that links Al Khobar in Saudi Arabia with Bahrain. It is the only road into Bahrain, so every car, taxi and bus uses it.",
          "The border is on an island in the middle. Saudi and Bahraini officers both work there, so you finish the checks for both countries in one stop.",
        ],
      },
      {
        heading: "What documents do you need?",
        paragraphs: ["The rules depend on your nationality and on how you live in Saudi Arabia. Prepare these before you leave home:"],
        bullets: [
          "A valid passport for every traveller, including children and babies. GCC citizens can normally use their national ID.",
          "Residents of Saudi Arabia: a valid Iqama and an exit/re-entry visa.",
          "Visitors: check that your Saudi visa allows you to come back in, if you plan to return. A single-entry visa ends when you leave.",
          "A Bahrain visa or eVisa, if your nationality needs one.",
          "For the car: registration, the owner's permission if it is not yours, and insurance that is valid in Bahrain.",
        ],
      },
      {
        heading: "What happens at the border, step by step",
        paragraphs: ["Going from Saudi Arabia to Bahrain, the usual order is:"],
        bullets: [
          "Toll gate on the Saudi side. Paying in advance through the causeway's app saves time.",
          "Saudi passport control, where you are stamped out.",
          "Bahrain passport control, where you are stamped in.",
          "Customs check, and car insurance if the car does not already have it.",
          "Drive on to Bahrain. Manama is about 20 to 30 minutes from the island.",
        ],
      },
      {
        heading: "When is the causeway busy?",
        paragraphs: [
          "Thursday evening is the hardest time to go to Bahrain, and Saturday evening is the hardest time to come back. Eid, school holidays and national days are also very busy.",
          "Early morning on a working day is usually the quickest. On a normal day allow 30 to 60 minutes for the border. On a holiday weekend, allow several hours.",
        ],
      },
      {
        heading: "Driving yourself or going with a driver",
        paragraphs: [
          "If you drive yourself, you must arrange the car papers and insurance, and rental cars often are not allowed to leave Saudi Arabia. Ask the rental company first.",
          "With a private driver, the car papers are our job. You stay in the same car with the same driver from your door in Riyadh, Al Khobar or Dammam to your address in Bahrain. You only need your own passport and visa.",
        ],
      },
    ],
    faqs: [
      { question: "How long does it take to cross the King Fahd Causeway?", answer: "The drive across takes about 25 minutes. The border checks usually take 30 to 60 minutes on a normal day, and can take several hours on Thursday evenings and holidays." },
      { question: "Can I take a rental car from Saudi Arabia to Bahrain?", answer: "Only if the rental company gives written permission and the insurance covers Bahrain. Many companies do not allow it, so ask before you book." },
      { question: "Is the causeway open 24 hours?", answer: "Yes, it normally works day and night. It can close for a short time because of weather or other reasons, so check the official causeway website before you leave." },
    ],
    links: [
      { name: "Riyadh to Bahrain with driver", href: "/routes/riyadh-to-bahrain/" },
      { name: "Al Khobar to Bahrain with driver", href: "/routes/khobar-to-bahrain/" },
      { name: "Dammam to Bahrain with driver", href: "/routes/dammam-to-bahrain/" },
    ],
    sources: [
      { name: "King Fahd Causeway Authority (official)", url: "https://www.kfca.sa/" },
      { name: "Bahrain eVisa (official)", url: "https://www.evisa.gov.bh/" },
    ],
  },
  {
    title: "Salwa & Abu Samra Border Guide: Saudi Arabia to Qatar by Road",
    slug: "salwa-abu-samra-border-guide",
    excerpt: "Crossing the Salwa (Saudi) – Abu Samra (Qatar) border by car: documents, pre-registration, waiting times and rest stops on the way to Doha.",
    date: "December 14, 2026",
    updated: "December 14, 2026",
    image: "/gmc-fleet/toyota-land-cruiser-qatar.webp",
    imageAlt: "Black Toyota Land Cruiser with driver for Qatar trips",
    sections: [
      {
        heading: "The only land border with Qatar",
        paragraphs: [
          "Qatar has one land border, and it is with Saudi Arabia. The Saudi side is called Salwa and the Qatari side is called Abu Samra. They are a few minutes apart, and each side does its own checks.",
          "From Riyadh to Doha is about 600 km. The driving takes around 6 hours, plus the time at the border and your rest stops.",
        ],
      },
      {
        heading: "What documents do you need?",
        paragraphs: ["Check these a few days before you travel, because some take time to arrange:"],
        bullets: [
          "A passport valid for at least six months for every traveller. GCC citizens can normally use their national ID.",
          "Residents of Saudi Arabia: a valid Iqama and an exit/re-entry visa.",
          "Permission to enter Qatar: a visa, a visa waiver or an entry permit, depending on your nationality.",
          "For the car: registration and Qatar insurance, which can be bought at Abu Samra.",
        ],
      },
      {
        heading: "Pre-register to save time",
        paragraphs: [
          "Qatar lets travellers register before they arrive at Abu Samra. Visitors use the Hayya platform, and Qatar residents use the Metrash app. Pre-registration is optional, but pre-registered cars can use a separate lane.",
          "You need your passport details and the car's number plate. If you travel with us, we send you the plate number before the trip.",
        ],
      },
      {
        heading: "When to travel",
        paragraphs: [
          "The border is busiest on Thursday evenings, at Eid, and around Qatar National Day on 18 December. In busy seasons the wait can reach several hours.",
          "For a smooth trip, leave Riyadh early in the morning on a working day. You can be in Doha by the afternoon.",
        ],
      },
      {
        heading: "Good places to stop",
        paragraphs: [
          "Al Hofuf in Al Ahsa is about halfway and is the best place for food, fuel and prayer. After Al Hofuf the road is long and quiet, so use the toilet and fill up there.",
          "If you have time, Al Ahsa is worth a longer stop. Its palm oasis is a UNESCO World Heritage site, and the old Qaisariya market is in the city centre.",
        ],
      },
      {
        heading: "Will I have to change cars at the border?",
        paragraphs: ["With some companies, yes. With us, no. The same car and the same driver take you from your door in Riyadh to your door in Doha, so you never carry your bags across the border."],
      },
    ],
    faqs: [
      { question: "How long is the drive from Riyadh to Doha?", answer: "About 600 km and 6 hours of driving. With one rest stop and the border, plan for 8 to 9 hours on a normal day." },
      { question: "Is pre-registration needed for Abu Samra?", answer: "It is optional, but it helps. Pre-registered cars can use a separate lane. Visitors register on Hayya and Qatar residents on Metrash." },
      { question: "Do I need a visa for Qatar?", answer: "It depends on your nationality and residence. Many nationalities can enter without arranging a visa first. Check the official Hayya website before you travel." },
    ],
    links: [
      { name: "Riyadh to Doha with driver", href: "/routes/riyadh-to-doha/" },
      { name: "Doha to Riyadh with driver", href: "/routes/doha-to-riyadh/" },
      { name: "Qatar border crossing service", href: "/qatar-border-crossing-transport/" },
    ],
    sources: [
      { name: "Hayya: visit Qatar (official)", url: "https://hayya.qa/" },
      { name: "Qatar Ministry of Interior (official)", url: "https://portal.moi.gov.qa/" },
    ],
  },
  {
    title: "Riyadh to Dubai by Road: Al Batha & Ghuwaifat Border Guide",
    slug: "al-batha-ghuwaifat-border-guide",
    excerpt: "Plan the 1,000 km drive from Riyadh to Dubai: the Al Batha and Ghuwaifat border, documents, rest stops and the best time to leave.",
    date: "December 14, 2026",
    updated: "December 14, 2026",
    image: "/gmc-fleet/gmc-yukon-2026-with-driver.webp",
    imageAlt: "GMC Yukon XL 2026 with driver for trips to Dubai",
    sections: [
      {
        heading: "How far is it?",
        paragraphs: [
          "Riyadh to Dubai is about 1,000 km. The driving takes around 10 hours. With the border and rest stops, most trips take 12 to 14 hours from door to door.",
          "The road leaves Saudi Arabia at Al Batha and enters the UAE at Ghuwaifat. From there the E11 highway follows the coast through Abu Dhabi to Dubai.",
        ],
      },
      {
        heading: "What documents do you need?",
        paragraphs: ["Entry rules for the UAE depend on your passport and your residence. Prepare:"],
        bullets: [
          "A passport valid for at least six months for every traveller, including children. GCC citizens can normally use their national ID.",
          "Residents of Saudi Arabia: a valid Iqama and an exit/re-entry visa.",
          "A UAE visa or eVisa, if your nationality needs one. Residents of GCC countries usually have to apply online before they travel.",
          "A printed copy of any eVisa, because phone signal at the border can be weak.",
          "For the car: registration and insurance that is valid in the UAE.",
        ],
      },
      {
        heading: "The best time to leave",
        paragraphs: [
          "Leave Riyadh very early, around 4 or 5 in the morning. You reach the border before the busy hours and arrive in Dubai in the evening.",
          "Avoid reaching Al Batha on Thursday or Friday evening, when the queue can pass three hours. Eid, UAE National Day and the school holidays are also busy.",
        ],
      },
      {
        heading: "Rest stops",
        paragraphs: ["It is a long day, so plan your breaks:"],
        bullets: [
          "After 2 to 3 hours: a fuel station stop for breakfast and prayer.",
          "Before Al Batha: fill up with fuel. Stations are far apart on this part of the road.",
          "After Ghuwaifat: the UAE side has modern service stations along the E11.",
          "Abu Dhabi: a good place for dinner, about 90 minutes before Dubai.",
        ],
      },
      {
        heading: "By road or by plane?",
        paragraphs: [
          "The flight is faster for one person with a small bag. The road is often better for a family or group, for travellers with a lot of luggage, and for people who do not want to fly.",
          "With a private driver you can sleep, work or stop when the children need a break. The same car then stays with you until your hotel door.",
        ],
      },
    ],
    faqs: [
      { question: "How long does it take to drive from Riyadh to Dubai?", answer: "About 10 hours of driving for 1,000 km. With the border and rest stops, plan for 12 to 14 hours." },
      { question: "Can we stop in Abu Dhabi on the way?", answer: "Yes. The road passes Abu Dhabi, so a meal stop or a drop-off there is easy. Tell us when you book." },
      { question: "Is the Al Batha border open at night?", answer: "Yes, it normally works 24 hours. Check the latest travel news before you leave, especially during holidays." },
    ],
    links: [
      { name: "Riyadh to Dubai with driver", href: "/routes/riyadh-to-dubai/" },
      { name: "Dammam to Dubai with driver", href: "/routes/dammam-to-dubai/" },
      { name: "Bahrain to Dubai with driver", href: "/routes/bahrain-to-dubai/" },
      { name: "Riyadh to Abu Dhabi with driver", href: "/routes/riyadh-to-abu-dhabi/" },
      { name: "UAE border crossing service", href: "/uae-border-crossing-transport/" },
    ],
    sources: [
      { name: "UAE entry permits: ICP (official)", url: "https://icp.gov.ae/en/" },
      { name: "Saudi exit and re-entry visas: Absher (official)", url: "https://www.absher.sa/" },
    ],
  },
  {
    title: "Best way to travel from Jeddah Airport to Makkah",
    slug: "jeddah-airport-to-makkah-guide",
    excerpt: "Compare the Haramain train, taxi and private car from Jeddah Airport (JED) to Makkah, with journey times and tips for Umrah pilgrims.",
    date: "March 5, 2026",
    updated: "December 14, 2026",
    image: "/gmc-fleet/gmc-yukon-airport-transfer-jeddah.webp",
    imageAlt: "GMC Yukon with driver for Jeddah Airport transfers",
    sections: [
      {
        heading: "Your three main choices",
        paragraphs: ["King Abdulaziz International Airport is about 100 km from Makkah. Most pilgrims use one of these:"],
        bullets: [
          "Haramain high-speed train: about 45 minutes from the airport station to Makkah.",
          "Taxi or ride app: about 1 to 1.5 hours, from the rank or pick-up point.",
          "Private car with driver: about 1 to 1.5 hours, booked before you fly, from the arrivals hall to your hotel door.",
        ],
      },
      {
        heading: "When the train is the better choice",
        paragraphs: [
          "The train is fast and comfortable. The airport station is connected to Terminal 1, so it suits people who land there with light bags and whose flight matches the timetable.",
          "Remember two things. Seats can sell out in Ramadan and Hajj season. And Makkah station is not next to the Haram, so you still need a taxi or bus to your hotel.",
        ],
      },
      {
        heading: "When a private car is the better choice",
        paragraphs: ["A private car costs more than a train seat, but it makes sense when:"],
        bullets: [
          "You are a family or a group with many suitcases.",
          "You are with elderly parents or someone in a wheelchair.",
          "You land late at night, or at a terminal away from the train station.",
          "You want to stop on the way, for example to put on Ihram at your hotel in Jeddah.",
        ],
      },
      {
        heading: "Ihram and Miqat",
        paragraphs: [
          "If you fly in for Umrah, you normally pass the Miqat in the air before you land in Jeddah. Many pilgrims put on Ihram before the flight or on the plane, and the crew usually announces the Miqat.",
          "If you are not sure about the rules for your journey, ask a scholar or your Umrah agent before you fly.",
        ],
      },
      {
        heading: "Arriving near the Haram",
        paragraphs: [
          "Roads around the Grand Mosque close at prayer times and in busy seasons. Your driver takes you as close as the police allow. Keep your hotel's phone number ready, because some hotels send a porter to meet you.",
          "Makkah is open to Muslims only, and there are signs on the road from Jeddah showing the last exit for non-Muslims.",
        ],
      },
    ],
    faqs: [
      { question: "How far is Makkah from Jeddah Airport?", answer: "About 100 km. By car it takes 1 to 1.5 hours on a normal day, and longer in Ramadan and Hajj season." },
      { question: "Will the driver wait if my flight is late?", answer: "Yes. We follow your flight, and 60 minutes of waiting after landing is free." },
      { question: "Can you take us to Madinah after Umrah?", answer: "Yes. The same booking can include Makkah to Madinah, which is about 450 km and 4.5 hours by road." },
    ],
    links: [
      { name: "Jeddah Airport transfers", href: "/airport-transfer/jeddah-airport/" },
      { name: "Jeddah to Makkah with driver", href: "/routes/jeddah-to-makkah/" },
      { name: "Hajj and Umrah transport", href: "/hajj-umrah-transport/" },
    ],
    sources: [
      { name: "Haramain High Speed Railway (official)", url: "https://sar.hhr.sa/" },
      { name: "Nusuk: Umrah permits (official)", url: "https://www.nusuk.sa/" },
    ],
  },
  {
    title: "Transport between Makkah and Madinah: A Complete Guide",
    slug: "makkah-to-madinah-transport-tips",
    excerpt: "Makkah to Madinah by train, bus or private car: journey times, prayer stops, places to visit on the way and how to choose.",
    date: "March 1, 2026",
    updated: "December 14, 2026",
    image: "/gmc-fleet/vip-gmc-transportation-makkah.webp",
    imageAlt: "GMC Yukon with driver at a hotel entrance",
    sections: [
      {
        heading: "How far is it?",
        paragraphs: ["Makkah and Madinah are about 450 km apart. You can travel by high-speed train, by bus or by car, and each suits a different kind of traveller."],
      },
      {
        heading: "Compare your options",
        paragraphs: ["Typical journey times, without waiting:"],
        bullets: [
          "Haramain high-speed train: about 2 hours 15 to 2 hours 30 minutes between the two stations.",
          "Private car with driver: about 4.5 hours, from hotel door to hotel door.",
          "Bus: usually 5 to 6 hours, with fixed times and stops.",
        ],
      },
      {
        heading: "The train is fastest, but count the whole trip",
        paragraphs: ["Both stations are outside the Haram areas. Add the taxi to the station, the time to arrive early, and the taxi to your hotel at the other end. For two people with small bags, the train is still the quickest choice."],
      },
      {
        heading: "Why families often choose a car",
        paragraphs: ["With five or six people and all their suitcases, one SUV is simpler than tickets, porters and two taxis. You leave when you are ready, stop when you want, and nobody carries bags."],
      },
      {
        heading: "Places to visit in Madinah on arrival",
        paragraphs: ["If you come by car, you can visit these before you check in. Tell your driver when you book:"],
        bullets: [
          "Quba Mosque, the first mosque in Islam.",
          "Masjid al-Qiblatayn, where the direction of prayer changed to Makkah.",
          "Mount Uhud and the Martyrs' Cemetery.",
          "Dhul Hulaifah (Abyar Ali), the Miqat for people going from Madinah to Makkah.",
        ],
      },
      {
        heading: "Tips for a comfortable trip",
        paragraphs: ["Small things make a big difference on this road:"],
        bullets: [
          "Leave after Fajr. The road is quiet and the weather is cooler.",
          "Avoid Friday around midday, when people travel for Jumu'ah prayer.",
          "In Ramadan and after Hajj, book your car or train several days before.",
          "Going from Madinah to Makkah for Umrah? Plan time to stop at Abyar Ali for Ihram.",
        ],
      },
    ],
    faqs: [
      { question: "How long does it take from Makkah to Madinah by car?", answer: "About 4.5 hours for 450 km, plus a rest or prayer stop." },
      { question: "Can we stop on the way?", answer: "Yes. Stops for prayer, food and rest are included in every trip." },
      { question: "Which car is best for a family with luggage?", answer: "A GMC Yukon XL or Chevrolet Suburban. Both seat 7 people and have the largest boots. For bigger groups, a Mercedes Sprinter seats up to 14." },
    ],
    links: [
      { name: "Makkah to Madinah with driver", href: "/routes/makkah-to-madinah/" },
      { name: "Madinah Airport transfers", href: "/airport-transfer/madinah-airport/" },
      { name: "Hajj and Umrah transport", href: "/hajj-umrah-transport/" },
    ],
    sources: [{ name: "Haramain High Speed Railway (official)", url: "https://sar.hhr.sa/" }],
  },
  {
    title: "Airport transfer guide in Riyadh for Business Travelers",
    slug: "riyadh-airport-transfer-business-guide",
    excerpt: "From King Khalid Airport (RUH) to KAFD, Olaya or the Diplomatic Quarter: travel times, metro or car, and tips for a busy work day.",
    date: "February 25, 2026",
    updated: "December 14, 2026",
    image: "/gmc-fleet/gmc-yukon-front-sunset.webp",
    imageAlt: "Black GMC Yukon with driver in Riyadh",
    sections: [
      {
        heading: "How long does it take from the airport?",
        paragraphs: ["King Khalid International Airport is north of the city. These are normal driving times outside rush hour:"],
        bullets: [
          "King Abdullah Financial District (KAFD): 25 to 40 minutes.",
          "Olaya and King Fahd Road: 30 to 45 minutes.",
          "Diplomatic Quarter: 40 to 55 minutes.",
          "Al Malqa and Hittin: 20 to 30 minutes.",
        ],
      },
      {
        heading: "Rush hour in Riyadh",
        paragraphs: [
          "Traffic is heavy on working days, Sunday to Thursday, from about 7 to 9 in the morning and from 4 to 8 in the evening. A 30-minute trip can take more than an hour.",
          "If your first meeting is at 9, do not plan to land at 7:30. Passport control, bags and traffic can easily take two hours.",
        ],
      },
      {
        heading: "Metro or car?",
        paragraphs: [
          "The Riyadh Metro Yellow Line connects the airport with KAFD. It is a good choice if you travel light and your hotel or office is close to a station.",
          "A car is better if you have luggage, if you must arrive ready for a meeting, or if your address is far from the metro. You can also make calls and work on the way.",
        ],
      },
      {
        heading: "One transfer or a car for the day?",
        paragraphs: ["Choose by the number of stops:"],
        bullets: [
          "One trip, for example airport to hotel: book an airport transfer.",
          "Two or more meetings: book a car by the hour. The driver waits outside, and your bags stay in the car.",
          "Meetings in Al Khobar or Dhahran too: ask for a full-day car or a long-distance trip.",
        ],
      },
      {
        heading: "What to send when you book",
        paragraphs: ["A complete message gets you a quote faster:"],
        bullets: [
          "Flight number and landing time.",
          "Full hotel or office address, or a map pin.",
          "Number of passengers and bags.",
          "The name to write on the welcome sign.",
        ],
      },
    ],
    faqs: [
      { question: "Where will I meet my driver at Riyadh Airport?", answer: "In the arrivals hall of your terminal. The driver holds a sign with your name, and we send you the driver's number before you land." },
      { question: "How long will the driver wait?", answer: "60 minutes after landing is free. We follow your flight, so a delay is not a problem." },
      { question: "Can I book a car for several days?", answer: "Yes. You can book a car and driver for your whole stay." },
    ],
    links: [
      { name: "Riyadh Airport transfers", href: "/airport-transfer/riyadh-airport/" },
      { name: "Hourly chauffeur in Riyadh", href: "/hourly-chauffeur-riyadh/" },
      { name: "Riyadh to Al Khobar with driver", href: "/routes/riyadh-to-khobar/" },
    ],
  },
];
