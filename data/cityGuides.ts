import type { RouteFAQ } from '@/data/routes';

/** Hand-written local content for city pages that are not full hubs (see cityHubs in localServices.ts). */
export interface CityGuide {
  intro: string[];
  placesTitle: string;
  places: { name: string; text: string }[];
  tips: string[];
  faqs: RouteFAQ[];
  links: { name: string; href: string }[];
}

/** Keyed by city slug. */
export const cityGuides: Record<string, CityGuide> = {
  dubai: {
    intro: [
      "Dubai is spread along more than 50 km of coast, from Deira and the Creek to Dubai Marina and beyond. With a private car and driver you move between meetings, malls, hotels and the airport without waiting for a taxi.",
      "We drive guests inside Dubai by the hour or for a full day, to events and conferences, to weddings, and on day trips to Abu Dhabi. We also drive door to door between Dubai and Saudi Arabia, Bahrain and Qatar in the same car.",
    ],
    placesTitle: "Where our guests go in Dubai",
    places: [
      { name: "Downtown Dubai", text: "Burj Khalifa, Dubai Mall and the Dubai Opera, with drop-off at the right entrance." },
      { name: "DIFC and Business Bay", text: "Offices and meetings along Sheikh Zayed Road, with the car waiting outside." },
      { name: "Dubai Marina, JBR and Palm Jumeirah", text: "Hotels, beaches and restaurants on the coast." },
      { name: "Old Dubai", text: "Al Fahidi, the Creek and the gold and spice souqs in Deira." },
    ],
    tips: [
      "Sheikh Zayed Road is busiest from 7 to 10 in the morning and 5 to 8 in the evening.",
      "On New Year's Eve and big event nights, roads around Downtown close early. Book ahead and plan the pickup point with us.",
      "Driving from Saudi Arabia? See our Riyadh to Dubai and Dammam to Dubai pages for the border and documents.",
    ],
    faqs: [
      { question: "Do you offer a car with driver inside Dubai?", answer: "Yes. Book by the hour, for a full day or for several days, for meetings, shopping, events or sightseeing." },
      { question: "Can you drive me from Dubai to Saudi Arabia?", answer: "Yes. The same car and driver take you through the Ghuwaifat – Al Batha border to Riyadh, Al Khobar or Dammam." },
      { question: "Can you collect me from Dubai airport?", answer: "Yes. We meet you at DXB or DWC, help with your bags and drive you to your hotel or onward to Abu Dhabi or Saudi Arabia." },
    ],
    links: [
      { name: "Dubai airport transfers", href: "/airport-transfer/dubai-airport/" },
      { name: "Dubai to Riyadh with driver", href: "/routes/dubai-to-riyadh/" },
      { name: "Dubai to Al Khobar with driver", href: "/routes/dubai-to-khobar/" },
      { name: "Dubai to Bahrain with driver", href: "/routes/dubai-to-bahrain/" },
    ],
  },
  doha: {
    intro: [
      "Doha has grown fast, from Souq Waqif and the Corniche in the old centre to West Bay, The Pearl and Lusail in the north. A private car with driver is the easiest way to move between them, especially in summer heat and on busy event days.",
      "We drive guests inside Doha by the hour or for a full day, to conferences, matches and races, to weddings, and around the city's museums. We also drive door to door between Doha and Riyadh in the same car.",
    ],
    placesTitle: "Where our guests go in Doha",
    places: [
      { name: "West Bay", text: "Towers, hotels and offices, and the Doha Exhibition and Convention Center." },
      { name: "Souq Waqif and the Corniche", text: "The old market, the Museum of Islamic Art and walks along the bay." },
      { name: "The Pearl and Lusail", text: "Marinas, hotels, Lusail Boulevard and Lusail Stadium." },
      { name: "Education City", text: "Qatar Foundation and the Qatar National Convention Centre." },
    ],
    tips: [
      "The Corniche and West Bay are busiest in the morning and evening rush hours.",
      "Big matches, races and conferences close roads near the venues. Book early and agree a pickup point.",
      "Driving from Saudi Arabia? See our Riyadh to Doha page for the Salwa – Abu Samra border.",
    ],
    faqs: [
      { question: "Do you offer a car with driver inside Doha?", answer: "Yes. Book by the hour, for a full day or for several days, for meetings, events, shopping or sightseeing." },
      { question: "Can you drive me from Doha to Riyadh?", answer: "Yes. The same car and driver take you through the Abu Samra – Salwa border to your address in Riyadh." },
      { question: "Can you collect me from Hamad International Airport?", answer: "Yes. We meet you at DOH, help with your bags and drive you to your hotel or onward to Saudi Arabia." },
    ],
    links: [
      { name: "Doha airport transfers", href: "/airport-transfer/doha-airport/" },
      { name: "Doha to Riyadh with driver", href: "/routes/doha-to-riyadh/" },
      { name: "Salwa & Abu Samra border guide", href: "/blog/salwa-abu-samra-border-guide/" },
      { name: "Qatar border crossing service", href: "/qatar-border-crossing-transport/" },
    ],
  },
  bahrain: {
    intro: [
      "Bahrain is small, but its places are spread across several islands: Manama and Seef in the north, Muharraq and the airport in the north-east, and Sakhir with the race circuit in the south. A private car and driver make a busy day easy.",
      "Many guests come from Saudi Arabia across the King Fahd Causeway. We drive inside Bahrain by the hour or for a full day, to events, weddings and sightseeing, and door to door to Al Khobar, Dammam, Riyadh, Kuwait and Dubai.",
    ],
    placesTitle: "Where our guests go in Bahrain",
    places: [
      { name: "Manama and Bahrain Bay", text: "Hotels, offices, Bab Al Bahrain and the Manama Souq." },
      { name: "Seef and Juffair", text: "Malls, restaurants and hotels, busy in the evenings and at weekends." },
      { name: "Sakhir", text: "Bahrain International Circuit and Exhibition World Bahrain." },
      { name: "Muharraq", text: "The airport and the old town with the Pearling Path, a UNESCO World Heritage site." },
    ],
    tips: [
      "Weekends and holidays bring many visitors from Saudi Arabia, so the causeway and Manama roads are busy on Thursday evening and Friday.",
      "On race weekend, roads to Sakhir are very busy. Book early.",
      "Coming from Saudi Arabia? See our Al Khobar to Bahrain and King Fahd Causeway guide pages.",
    ],
    faqs: [
      { question: "Do you offer a car with driver inside Bahrain?", answer: "Yes. Book by the hour, for a full day or for several days, for meetings, events, shopping or sightseeing." },
      { question: "Can you drive me from Bahrain to Saudi Arabia?", answer: "Yes. The same car and driver take you across the King Fahd Causeway to Al Khobar, Dammam, Riyadh or anywhere in Saudi Arabia." },
      { question: "Can you collect me from Bahrain airport?", answer: "Yes. We meet you at BAH and drive you to your hotel in Bahrain or across the causeway to Saudi Arabia." },
    ],
    links: [
      { name: "Bahrain airport transfers", href: "/airport-transfer/bahrain-airport/" },
      { name: "Bahrain to Al Khobar with driver", href: "/routes/bahrain-to-khobar/" },
      { name: "Bahrain to Riyadh with driver", href: "/routes/bahrain-to-riyadh/" },
      { name: "King Fahd Causeway guide", href: "/blog/king-fahd-causeway-guide/" },
    ],
  },
  jeddah: {
    intro: [
      "Jeddah is the main gate to the Red Sea coast and to Makkah. The city is long and narrow, so a trip from Obhur in the north to Al Balad in the south can take an hour in evening traffic.",
      "Our drivers meet pilgrims at King Abdulaziz Airport, take business guests between meetings on Tahlia Street and King Road, and drive families to the Corniche, Makkah, Madinah and Taif.",
    ],
    placesTitle: "Where our guests go in Jeddah",
    places: [
      { name: "Al Balad", text: "The old town, a UNESCO World Heritage site. Streets are narrow, so your driver drops you at the gate and collects you when you call." },
      { name: "Jeddah Corniche", text: "Walks by the sea, King Fahd's Fountain and the restaurants of the northern waterfront." },
      { name: "Obhur", text: "Beach resorts and diving clubs north of the city, about 40 minutes from the centre." },
      { name: "Haramain station, Al Sulaymaniyah", text: "Trains to Makkah and Madinah. We can take you there, or drive you the whole way." },
    ],
    tips: [
      "Cruise passengers: send us your ship's name and arrival time, and we meet you at Jeddah Islamic Port.",
      "Evenings from 6 to 10 are the busiest on the Corniche road.",
      "Going for Umrah from Jeddah? Allow 1.5 hours to Makkah, and more in Ramadan.",
    ],
    faqs: [
      { question: "How long is the drive from Jeddah to Makkah?", answer: "About 95 km and 1 to 1.5 hours on a normal day. It takes longer in Ramadan and Hajj season." },
      { question: "Can one car take us to Makkah and then Madinah?", answer: "Yes. You can book Jeddah to Makkah now and Makkah to Madinah for a later day, with the same type of car." },
      { question: "Do you collect guests from Jeddah Islamic Port?", answer: "Yes. Send your ship's name, the date and the number of bags on WhatsApp." },
    ],
    links: [
      { name: "Jeddah Airport transfers", href: "/airport-transfer/jeddah-airport/" },
      { name: "Jeddah to Makkah", href: "/routes/jeddah-to-makkah/" },
      { name: "Jeddah to Madinah", href: "/routes/jeddah-to-madinah/" },
      { name: "Jeddah to Riyadh", href: "/routes/jeddah-to-riyadh/" },
    ],
  },
  makkah: {
    intro: [
      "Makkah receives millions of pilgrims every year, and the roads around the Grand Mosque change with the prayer times. A driver who knows the closures saves you a long walk with your bags.",
      "We take pilgrims from Jeddah Airport to their hotel, to the holy sites for Ziyarah, and on to Madinah. Only Muslims may enter Makkah, and there are checkpoints on every road in.",
    ],
    placesTitle: "Ziyarah and places to visit",
    places: [
      { name: "Jabal al-Nour", text: "The mountain of the Hira cave. We drop you at the start of the steps; the climb takes 1 to 2 hours." },
      { name: "Mina, Muzdalifah and Arafat", text: "The Hajj sites, quiet outside the season. A drive through all three takes about two hours." },
      { name: "Jabal Thawr", text: "The mountain where the Prophet ﷺ sheltered during the Hijrah, in the south of the city." },
      { name: "Masjid Aisha (Tan'eem)", text: "The nearest place to enter Ihram again for another Umrah, about 20 minutes from the Haram." },
    ],
    tips: [
      "Roads near the Haram close before each prayer. Plan to arrive at your hotel at least one hour before.",
      "On Friday, avoid arriving between 10 in the morning and 2 in the afternoon.",
      "During Hajj, only vehicles with permits may enter. Ask us early about what is possible.",
    ],
    faqs: [
      { question: "Can you drop us at the hotel door near the Haram?", answer: "Yes, when the road is open. If the police have closed it, the driver takes you to the nearest open point and helps with your bags." },
      { question: "Do you offer a Ziyarah tour in Makkah?", answer: "Yes. Book a car by the hour, and the driver takes you to the places you choose and waits for you." },
      { question: "Can non-Muslims travel with you to Makkah?", answer: "No. The law allows only Muslims to enter Makkah. Non-Muslim guests can travel to Jeddah or Taif." },
    ],
    links: [
      { name: "Makkah to Madinah", href: "/routes/makkah-to-madinah/" },
      { name: "Jeddah to Makkah", href: "/routes/jeddah-to-makkah/" },
      { name: "Hajj and Umrah transport", href: "/hajj-umrah-transport/" },
      { name: "Guide: Jeddah Airport to Makkah", href: "/blog/jeddah-airport-to-makkah-guide/" },
    ],
  },
  madinah: {
    intro: [
      "Madinah is calmer than Makkah and easy to move around, but the hotels near the Prophet's Mosque have little space for cars. Our drivers know which streets are open and where to stop.",
      "Guests use us from Madinah Airport and the Haramain train station, for Ziyarah in the city, and for longer trips to Makkah, Jeddah and AlUla.",
    ],
    placesTitle: "Popular Ziyarah stops",
    places: [
      { name: "Quba Mosque", text: "The first mosque in Islam, about 10 minutes from the Prophet's Mosque by car." },
      { name: "Mount Uhud", text: "The place of the battle and the Martyrs' Cemetery, north of the city." },
      { name: "Masjid al-Qiblatayn", text: "The mosque where the direction of prayer changed to Makkah." },
      { name: "Date market", text: "Buy Ajwa and other Madinah dates, with your car waiting outside for the boxes." },
    ],
    tips: [
      "A Ziyarah of the four places above takes about 3 hours. Early morning is the best time.",
      "Going to Makkah for Umrah? We stop at Abyar Ali so you can enter Ihram.",
      "AlUla is about 330 km away. Leave early, or stay one night.",
    ],
    faqs: [
      { question: "How far is Madinah Airport from the Prophet's Mosque?", answer: "About 15 km, or 20 to 30 minutes by car." },
      { question: "Do you drive from Madinah to AlUla?", answer: "Yes. It is about 330 km and 3.5 to 4 hours each way. We suggest booking the car for the full day or for two days." },
      { question: "Can you meet us at the Haramain train station?", answer: "Yes. Send your train time and the driver waits for you at the station exit." },
    ],
    links: [
      { name: "Madinah Airport transfers", href: "/airport-transfer/madinah-airport/" },
      { name: "Makkah to Madinah", href: "/routes/makkah-to-madinah/" },
      { name: "Jeddah to Madinah", href: "/routes/jeddah-to-madinah/" },
      { name: "Guide: Makkah to Madinah", href: "/blog/makkah-to-madinah-transport-tips/" },
    ],
  },
  dammam: {
    intro: [
      "Dammam is the capital of the Eastern Province and the last stop of the train from Riyadh. Together with Al Khobar and Dhahran it forms one large city, and Bahrain is just over an hour away.",
      "We have cars in the area, so we can collect you from the airport, the railway station, the port or a company compound, and take you across the causeway if you need.",
    ],
    placesTitle: "Places we drive to most",
    places: [
      { name: "Dammam railway station", text: "Trains from Riyadh and Al Hofuf. We wait at the exit and take you on to Khobar, Dhahran or Bahrain." },
      { name: "King Abdulaziz Port", text: "Pick-ups for shipping agents, crews and engineers." },
      { name: "Dammam Corniche and Marjan Island", text: "Family evenings by the sea, with the car waiting nearby." },
      { name: "Jubail Industrial City", text: "About 100 km north. Day trips for engineers and project visits." },
    ],
    tips: [
      "King Fahd Airport is far from the city. Allow 45 minutes from central Dammam.",
      "Thursday evening traffic to the Bahrain causeway starts at about 4 in the afternoon.",
      "For meetings in Dammam, Dhahran and Khobar on the same day, a car by the hour is simplest.",
    ],
    faqs: [
      { question: "Can you take me from Dammam to Bahrain?", answer: "Yes. It is about 75 km and 1 hour 15 minutes of driving, plus the border. The same car and driver take you all the way." },
      { question: "Do you go to Jubail and Ras Tanura?", answer: "Yes, for one-way transfers or for a full day with waiting." },
      { question: "Is it better to take the train or a car from Riyadh?", answer: "The train is good for one person with a small bag. A car is easier for groups, luggage or an address far from the station." },
    ],
    links: [
      { name: "Dammam Airport transfers", href: "/airport-transfer/dammam-airport/" },
      { name: "Dammam to Bahrain", href: "/routes/dammam-to-bahrain/" },
      { name: "Dammam to Dubai", href: "/routes/dammam-to-dubai/" },
      { name: "Riyadh to Dammam", href: "/routes/riyadh-to-dammam/" },
      { name: "Chauffeur in Al Khobar", href: "/khobar-chauffeur-service/" },
    ],
  },
  taif: {
    intro: [
      "Taif sits in the mountains above Makkah, about 1,800 metres high, and stays cool when Jeddah and Makkah are very hot. Families come for the weather, the fruit farms and the famous Taif roses.",
      "The road up from Makkah through Al Hada has many sharp bends. With a driver used to the mountain road, you can enjoy the view instead of watching the road.",
    ],
    placesTitle: "What to see in Taif",
    places: [
      { name: "Al Hada", text: "Mountain views and the cable car down the valley." },
      { name: "Ash Shafa", text: "The highest farms in the area, cool even in August, with honey and fruit sellers along the road." },
      { name: "Rose farms", text: "Open in the harvest season, around March and April. You can see how rose water is made." },
      { name: "Shubra Palace and the old souq", text: "A historic house and market in the centre of the city." },
    ],
    tips: [
      "The Al Hada road sometimes closes for rain, fog or repairs. We then use the longer Al Sayl road.",
      "Al Sayl al-Kabir (Qarn al-Manazil), near Taif, is the Miqat for pilgrims coming from this side.",
      "Bring a light jacket in the evening, even in summer.",
    ],
    faqs: [
      { question: "How far is Taif from Makkah and Jeddah?", answer: "About 90 km from Makkah (1.5 hours) and 170 km from Jeddah (2 to 2.5 hours)." },
      { question: "Can non-Muslims travel from Jeddah to Taif by road?", answer: "Yes. There is a road for non-Muslims that goes around Makkah. Tell us when you book so the driver plans the right route." },
      { question: "Is one day enough for Taif?", answer: "Yes, for Al Hada, Ash Shafa and the souq. Leave Jeddah or Makkah early and book the car for the full day." },
    ],
    links: [
      { name: "Chauffeur in Makkah", href: "/makkah-chauffeur-service/" },
      { name: "Chauffeur in Jeddah", href: "/jeddah-chauffeur-service/" },
      { name: "Riyadh to Jeddah through Taif", href: "/routes/riyadh-to-jeddah/" },
      { name: "Tourist transport", href: "/saudi-tourist-transport/" },
    ],
  },
  tabuk: {
    intro: [
      "Tabuk is the main city of the north-west and the usual starting point for NEOM, the Red Sea beaches of Haql and the canyons of Wadi Disah. Distances are long and fuel stations are few, so a good car matters.",
      "Our SUVs take project teams to NEOM sites and families to the coast. Because our main base is in Riyadh, please book Tabuk trips a few days ahead.",
    ],
    placesTitle: "Trips from Tabuk",
    places: [
      { name: "NEOM and Sharma", text: "About 2 to 2.5 hours by road. Some areas need an entry permit from your host company." },
      { name: "Haql and Maqna", text: "Clear Red Sea water and the Tayyib al-Ism valley, on the Gulf of Aqaba." },
      { name: "Wadi Disah", text: "High sandstone cliffs and palm trees. The road goes to the entrance; inside you need a local 4x4." },
      { name: "Tabuk Castle and Hejaz Railway station", text: "Two historic places in the city, easy to visit in one morning." },
    ],
    tips: [
      "Winter nights are cold, and snow can fall on Jabal al-Lawz in January.",
      "Fill up with fuel and water before you leave the city for the coast.",
      "Going to Jordan? The Halat Ammar border is about 100 km north of Tabuk.",
    ],
    faqs: [
      { question: "Do you drive from Tabuk Airport to NEOM?", answer: "Yes, with advance booking. Please send your flight number and check if your destination needs an entry permit." },
      { question: "How early should I book a car in Tabuk?", answer: "At least 2 to 3 days before. For groups or several days, one week is better." },
      { question: "Can you drive from Tabuk to AlUla?", answer: "Yes. It is about 280 to 300 km and 3 to 3.5 hours. It makes a good one-way trip between the two places." },
    ],
    links: [
      { name: "Riyadh to Jordan", href: "/routes/riyadh-to-jordan/" },
      { name: "Tourist transport", href: "/saudi-tourist-transport/" },
      { name: "City to city transfers", href: "/saudi-city-to-city-transfer/" },
      { name: "Contact us", href: "/contact/" },
    ],
  },
  abha: {
    intro: [
      "Abha is the green capital of the Asir mountains, about 2,200 metres above the sea. In summer it is one of the coolest cities in the Kingdom, and visitors come from all over the Gulf.",
      "The best places are 30 to 60 minutes apart on mountain roads with fog and steep hills. A full-day car with driver is the easiest way to see them. Our main base is in Riyadh, so please book ahead.",
    ],
    placesTitle: "What to see around Abha",
    places: [
      { name: "Al Soudah", text: "The high peaks of Asir, with forests, monkeys by the road and sunset views above the clouds." },
      { name: "Rijal Almaa", text: "A stone heritage village at the bottom of the mountains. The road down is very steep." },
      { name: "Al Habala", text: "An old village on the side of a cliff, once reached only by rope." },
      { name: "Art Street and Al Muftaha", text: "Cafés, murals and the art village in the centre of Abha." },
    ],
    tips: [
      "Afternoon fog and rain are common. Visit Al Soudah in the morning.",
      "July and August are the high season. Book your car when you book your hotel.",
      "Khamis Mushait is only 30 minutes away, so one car can serve both cities.",
    ],
    faqs: [
      { question: "Can you collect us from Abha Airport?", answer: "Yes, with advance booking. The airport is between Abha and Khamis Mushait, about 25 to 30 minutes from both." },
      { question: "Is one day enough for Rijal Almaa and Al Soudah?", answer: "Yes. Start at 8 in the morning, see Al Soudah first, then drive down to Rijal Almaa and return before dark." },
      { question: "Which car is best for the mountains?", answer: "A large SUV such as the GMC Yukon or Chevrolet Tahoe. It is strong on steep roads and comfortable for families." },
    ],
    links: [
      { name: "Tourist transport", href: "/saudi-tourist-transport/" },
      { name: "City to city transfers", href: "/saudi-city-to-city-transfer/" },
      { name: "Hourly chauffeur", href: "/hourly-chauffeur-service-saudi/" },
      { name: "Contact us", href: "/contact/" },
    ],
  },
};
