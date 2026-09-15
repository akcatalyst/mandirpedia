// =================================================================
// PANCHANG API UTILITY
// Uses Prokerala API v2 — set NEXT_PUBLIC_PROKERALA_CLIENT_ID and
// NEXT_PUBLIC_PROKERALA_CLIENT_SECRET in .env.local
// Falls back to mock data if API key not set or request fails.
// =================================================================

export interface PanchangData {
  tithi: { name: string; paksha: string; endTime: string };
  nakshatra: { name: string; lord: string; endTime: string };
  yoga: { name: string; endTime: string };
  karana: { name: string; endTime: string };
  vara: { name: string };
  paksha: { name: string };
  sunRashi: { name: string };
  moonRashi: { name: string };
}

export interface SunTimings {
  sunrise: string;
  solarNoon: string;
  sunset: string;
  moonrise: string;
  moonset: string;
}

export interface ChogadhiyaSlot {
  name: string;
  type: 'good' | 'bad' | 'neutral';
  startTime: string;
  endTime: string;
}

export interface RahuKaal {
  rahuKaal: { startTime: string; endTime: string };
  yamaganda: { startTime: string; endTime: string };
  gulika: { startTime: string; endTime: string };
}

export interface Muhurta {
  brahmaMuhurta: { startTime: string; endTime: string };
  abhijitMuhurta: { startTime: string; endTime: string };
}

export interface RashifalData {
  rashi: string;
  rashiHindi: string;
  symbol: string;
  lord: string;
  prediction: string;
  lucky: { color: string; number: string; day: string };
  health: string;
  career: string;
  love: string;
  score: number;
}

// ===== MOCK DATA (used when API is unavailable) =====
export const MOCK_PANCHANG: PanchangData = {
  tithi: { name: 'Dwadashi', paksha: 'Shukla', endTime: '08:23 PM' },
  nakshatra: { name: 'Uttara Phalguni', lord: 'Sun', endTime: '03:45 PM' },
  yoga: { name: 'Shiva', endTime: '11:30 PM' },
  karana: { name: 'Vanij', endTime: '08:23 PM' },
  vara: { name: 'Somavar (Monday)' },
  paksha: { name: 'Shukla Paksha' },
  sunRashi: { name: 'Kanya (Virgo)' },
  moonRashi: { name: 'Simha (Leo)' },
};

export const MOCK_SUN_TIMINGS: SunTimings = {
  sunrise: '06:13 AM',
  solarNoon: '12:21 PM',
  sunset: '06:30 PM',
  moonrise: '04:18 PM',
  moonset: '02:45 AM',
};

export const MOCK_CHOGADHIYA_DAY: ChogadhiyaSlot[] = [
  { name: 'Udveg', type: 'bad', startTime: '06:13', endTime: '07:42' },
  { name: 'Char', type: 'good', startTime: '07:42', endTime: '09:12' },
  { name: 'Labh', type: 'good', startTime: '09:12', endTime: '10:41' },
  { name: 'Amrit', type: 'good', startTime: '10:41', endTime: '12:11' },
  { name: 'Kaal', type: 'bad', startTime: '12:11', endTime: '13:40' },
  { name: 'Shubh', type: 'good', startTime: '13:40', endTime: '15:10' },
  { name: 'Rog', type: 'bad', startTime: '15:10', endTime: '16:39' },
  { name: 'Udveg', type: 'bad', startTime: '16:39', endTime: '18:09' },
];

export const MOCK_CHOGADHIYA_NIGHT: ChogadhiyaSlot[] = [
  { name: 'Shubh', type: 'good', startTime: '18:09', endTime: '19:39' },
  { name: 'Amrit', type: 'good', startTime: '19:39', endTime: '21:09' },
  { name: 'Char', type: 'good', startTime: '21:09', endTime: '22:39' },
  { name: 'Rog', type: 'bad', startTime: '22:39', endTime: '00:09' },
  { name: 'Kaal', type: 'bad', startTime: '00:09', endTime: '01:39' },
  { name: 'Labh', type: 'good', startTime: '01:39', endTime: '03:09' },
  { name: 'Udveg', type: 'bad', startTime: '03:09', endTime: '04:39' },
  { name: 'Shubh', type: 'good', startTime: '04:39', endTime: '06:09' },
];

export const MOCK_RAHUKAAL: RahuKaal = {
  rahuKaal: { startTime: '07:30 AM', endTime: '09:00 AM' },
  yamaganda: { startTime: '10:30 AM', endTime: '12:00 PM' },
  gulika: { startTime: '01:30 PM', endTime: '03:00 PM' },
};

export const MOCK_MUHURTA: Muhurta = {
  brahmaMuhurta: { startTime: '04:38 AM', endTime: '05:26 AM' },
  abhijitMuhurta: { startTime: '11:57 AM', endTime: '12:45 PM' },
};

export const RASHIFAL_DATA: RashifalData[] = [
  {
    rashi: 'Aries', rashiHindi: 'मेष', symbol: '♈', lord: 'Mars',
    prediction: 'आज का दिन आपके लिए शुभ रहेगा। नए कार्यों में सफलता मिलेगी। व्यापार में लाभ की संभावना है। परिवार के साथ समय बिताएं।',
    lucky: { color: 'Red', number: '9', day: 'Tuesday' },
    health: 'स्वास्थ्य सामान्य रहेगा। व्यायाम करते रहें।',
    career: 'करियर में नई संभावनाएं खुलेंगी।',
    love: 'प्रेम संबंध मजबूत होंगे।',
    score: 85,
  },
  {
    rashi: 'Taurus', rashiHindi: 'वृषभ', symbol: '♉', lord: 'Venus',
    prediction: 'आर्थिक मामलों में सावधानी बरतें। पारिवारिक माहौल खुशनुमा रहेगा। किसी पुराने मित्र से मुलाकात हो सकती है।',
    lucky: { color: 'Green', number: '6', day: 'Friday' },
    health: 'पाचन तंत्र पर ध्यान दें।',
    career: 'मेहनत का फल मिलेगा।',
    love: 'साथी के साथ समझौता करें।',
    score: 72,
  },
  {
    rashi: 'Gemini', rashiHindi: 'मिथुन', symbol: '♊', lord: 'Mercury',
    prediction: 'संचार और यात्रा के लिए अच्छा दिन है। बुद्धि का उपयोग करके समस्याओं का समाधान करें। नए संपर्क बनाएं।',
    lucky: { color: 'Yellow', number: '5', day: 'Wednesday' },
    health: 'मानसिक स्वास्थ्य पर ध्यान दें।',
    career: 'नई जानकारी प्राप्त होगी।',
    love: 'रोमांटिक पल आएंगे।',
    score: 78,
  },
  {
    rashi: 'Cancer', rashiHindi: 'कर्क', symbol: '♋', lord: 'Moon',
    prediction: 'घर और परिवार के मामलों में सुखद समाचार मिलेगा। भावनात्मक रूप से स्थिर रहें। माता की सेवा करें।',
    lucky: { color: 'White', number: '2', day: 'Monday' },
    health: 'छाती और पेट का ख्याल रखें।',
    career: 'घर से काम करना लाभदायक रहेगा।',
    love: 'परिवार में प्रेम और सहयोग बढ़ेगा।',
    score: 80,
  },
  {
    rashi: 'Leo', rashiHindi: 'सिंह', symbol: '♌', lord: 'Sun',
    prediction: 'नेतृत्व के अवसर मिलेंगे। आत्मविश्वास ऊंचा रहेगा। सरकारी कार्यों में सफलता मिलेगी। अहंकार से बचें।',
    lucky: { color: 'Orange', number: '1', day: 'Sunday' },
    health: 'हृदय स्वास्थ्य का ध्यान रखें।',
    career: 'पदोन्नति के योग हैं।',
    love: 'प्रेम में जोश और उत्साह रहेगा।',
    score: 88,
  },
  {
    rashi: 'Virgo', rashiHindi: 'कन्या', symbol: '♍', lord: 'Mercury',
    prediction: 'विश्लेषण और शोध में दिन अच्छा बीतेगा। स्वास्थ्य सेवाओं से जुड़े लोगों के लिए लाभकारी दिन है।',
    lucky: { color: 'Blue', number: '5', day: 'Wednesday' },
    health: 'आंत और पाचन का ध्यान रखें।',
    career: 'विस्तृत कार्य में सफलता मिलेगी।',
    love: 'शांत और स्थिर प्रेम जीवन रहेगा।',
    score: 74,
  },
  {
    rashi: 'Libra', rashiHindi: 'तुला', symbol: '♎', lord: 'Venus',
    prediction: 'साझेदारी और अनुबंध के लिए शुभ दिन है। सामाजिक संबंध मजबूत होंगे। कला और सौंदर्य में रुचि बढ़ेगी।',
    lucky: { color: 'Pink', number: '6', day: 'Friday' },
    health: 'गुर्दे का ख्याल रखें।',
    career: 'टीम वर्क में सफलता मिलेगी।',
    love: 'रोमांस और सौंदर्य का दिन।',
    score: 82,
  },
  {
    rashi: 'Scorpio', rashiHindi: 'वृश्चिक', symbol: '♏', lord: 'Mars',
    prediction: 'गहन अनुसंधान और रहस्यमय विषयों में रुचि बढ़ेगी। परिवर्तन और नवीनीकरण का समय है। शत्रुओं से सावधान रहें।',
    lucky: { color: 'Dark Red', number: '8', day: 'Tuesday' },
    health: 'प्रजनन तंत्र का ख्याल रखें।',
    career: 'जासूसी और शोध में सफलता।',
    love: 'गहरे और भावनात्मक संबंध।',
    score: 76,
  },
  {
    rashi: 'Sagittarius', rashiHindi: 'धनु', symbol: '♐', lord: 'Jupiter',
    prediction: 'ज्ञान और दर्शन में रुचि बढ़ेगी। लंबी यात्रा के योग हैं। शिक्षा और अध्यात्म में उन्नति होगी।',
    lucky: { color: 'Purple', number: '3', day: 'Thursday' },
    health: 'जांघ और लीवर का ध्यान रखें।',
    career: 'उच्च शिक्षा और प्रशिक्षण में सफलता।',
    love: 'स्वतंत्र और रोमांचक प्रेम जीवन।',
    score: 83,
  },
  {
    rashi: 'Capricorn', rashiHindi: 'मकर', symbol: '♑', lord: 'Saturn',
    prediction: 'व्यावसायिक लक्ष्यों की प्राप्ति के लिए कड़ी मेहनत करें। वरिष्ठों का सहयोग मिलेगा। अनुशासन बनाए रखें।',
    lucky: { color: 'Black', number: '8', day: 'Saturday' },
    health: 'हड्डियों और जोड़ों का ख्याल रखें।',
    career: 'धीमी लेकिन स्थिर प्रगति।',
    love: 'जिम्मेदार और प्रतिबद्ध प्रेम।',
    score: 71,
  },
  {
    rashi: 'Aquarius', rashiHindi: 'कुंभ', symbol: '♒', lord: 'Saturn',
    prediction: 'नवाचार और प्रौद्योगिकी में रुचि बढ़ेगी। मित्रों से सहयोग मिलेगा। सामाजिक कार्यों में भागीदारी लाभदायक रहेगी।',
    lucky: { color: 'Blue', number: '4', day: 'Saturday' },
    health: 'टखने और निचले पैर का ध्यान रखें।',
    career: 'तकनीकी क्षेत्र में सफलता।',
    love: 'मित्रता से प्रेम की ओर बढ़ें।',
    score: 77,
  },
  {
    rashi: 'Pisces', rashiHindi: 'मीन', symbol: '♓', lord: 'Jupiter',
    prediction: 'आध्यात्मिक उन्नति का समय है। कल्पनाशीलता और रचनात्मकता बढ़ेगी। दान और सेवा से पुण्य मिलेगा।',
    lucky: { color: 'Sea Green', number: '7', day: 'Thursday' },
    health: 'पैरों और मानसिक स्वास्थ्य का ध्यान रखें।',
    career: 'कला और अध्यात्म में सफलता।',
    love: 'कोमल और भावनात्मक प्रेम।',
    score: 79,
  },
];

// ===== API FETCH FUNCTIONS =====
// Replace with actual Prokerala/AstroSage API calls when you have keys

export async function fetchPanchang(): Promise<PanchangData> {
  // TODO: Replace with actual API call
  // const res = await fetch(`https://api.prokerala.com/v2/astrology/panchang?...`)
  return MOCK_PANCHANG;
}

export async function fetchSunTimings(): Promise<SunTimings> {
  // TODO: Replace with actual API call
  return MOCK_SUN_TIMINGS;
}

export async function fetchChogadhiya(): Promise<{ day: ChogadhiyaSlot[]; night: ChogadhiyaSlot[] }> {
  // TODO: Replace with actual API call
  return { day: MOCK_CHOGADHIYA_DAY, night: MOCK_CHOGADHIYA_NIGHT };
}

export async function fetchRahuKaal(): Promise<RahuKaal> {
  // TODO: Replace with actual API call
  return MOCK_RAHUKAAL;
}

export async function fetchMuhurta(): Promise<Muhurta> {
  // TODO: Replace with actual API call
  return MOCK_MUHURTA;
}
