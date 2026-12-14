/**
 * Pickup / destination suggestions for the trip search box, and city detection so a search can be
 * matched to a route guide (e.g. "Hamad Airport, Doha" → doha → /routes/riyadh-to-doha/).
 */
export interface Place {
  en: string;
  ar: string;
  /** City key used in route slugs (routes/{from}-to-{to}). */
  city: string;
}

export const PLACES: Place[] = [
  { en: 'King Khalid International Airport (RUH), Riyadh', ar: 'مطار الملك خالد الدولي، الرياض', city: 'riyadh' },
  { en: 'Olaya, Riyadh', ar: 'العليا، الرياض', city: 'riyadh' },
  { en: 'KAFD, Riyadh', ar: 'مركز الملك عبدالله المالي، الرياض', city: 'riyadh' },
  { en: 'Diplomatic Quarter, Riyadh', ar: 'الحي الدبلوماسي، الرياض', city: 'riyadh' },
  { en: 'Riyadh', ar: 'الرياض', city: 'riyadh' },
  { en: 'Al Khobar', ar: 'الخبر', city: 'khobar' },
  { en: 'Dhahran', ar: 'الظهران', city: 'khobar' },
  { en: 'Dammam', ar: 'الدمام', city: 'dammam' },
  { en: 'King Fahd International Airport (DMM), Dammam', ar: 'مطار الملك فهد الدولي، الدمام', city: 'dammam' },
  { en: 'Manama, Bahrain', ar: 'المنامة، البحرين', city: 'bahrain' },
  { en: 'Bahrain International Airport (BAH)', ar: 'مطار البحرين الدولي', city: 'bahrain' },
  { en: 'Doha, Qatar', ar: 'الدوحة، قطر', city: 'doha' },
  { en: 'Hamad International Airport (DOH), Doha', ar: 'مطار حمد الدولي، الدوحة', city: 'doha' },
  { en: 'Dubai, UAE', ar: 'دبي، الإمارات', city: 'dubai' },
  { en: 'Dubai International Airport (DXB)', ar: 'مطار دبي الدولي', city: 'dubai' },
  { en: 'Abu Dhabi, UAE', ar: 'أبوظبي، الإمارات', city: 'abu-dhabi' },
  { en: 'Kuwait City', ar: 'مدينة الكويت', city: 'kuwait' },
  { en: 'Jeddah', ar: 'جدة', city: 'jeddah' },
  { en: 'King Abdulaziz International Airport (JED), Jeddah', ar: 'مطار الملك عبدالعزيز الدولي، جدة', city: 'jeddah' },
  { en: 'Makkah', ar: 'مكة المكرمة', city: 'makkah' },
  { en: 'Madinah', ar: 'المدينة المنورة', city: 'madinah' },
];

/** Words that identify a city inside free text the customer typed (order matters: specific first). */
const CITY_WORDS: [string, string[]][] = [
  ['abu-dhabi', ['abu dhabi', 'abudhabi', 'zayed international', 'أبوظبي', 'ابوظبي', 'ابو ظبي']],
  ['dubai', ['dubai', 'دبي']],
  ['doha', ['doha', 'qatar', 'hamad international', 'الدوحة', 'الدوحه', 'قطر']],
  ['bahrain', ['bahrain', 'manama', 'البحرين', 'المنامة']],
  ['kuwait', ['kuwait', 'الكويت']],
  ['dammam', ['dammam', 'king fahd international', 'الدمام', 'مطار الملك فهد']],
  ['khobar', ['khobar', 'dhahran', 'الخبر', 'الظهران']],
  ['jeddah', ['jeddah', 'jiddah', 'king abdulaziz', 'جدة', 'جده']],
  ['makkah', ['makkah', 'mecca', 'مكة']],
  ['madinah', ['madinah', 'medina', 'المدينة']],
  ['riyadh', ['riyadh', 'king khalid', 'olaya', 'kafd', 'diplomatic quarter', 'الرياض', 'مطار الملك خالد', 'العليا']],
];

export function detectCity(text: string): string | undefined {
  const t = text.toLowerCase();
  return CITY_WORDS.find(([, words]) => words.some(w => t.includes(w)))?.[0];
}
