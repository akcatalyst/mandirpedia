// =================================================================
// PANCHANG API — Calls Rails backend /api/v1/panchang
// Rails fetches EN + HI in parallel → merges → caches 1h per city
// Frontend gets ONE call with both languages — zero N+1
// =================================================================

import * as SunCalc from "suncalc";

const RAILS_API = process.env.NEXT_PUBLIC_API_URL
  ? `${process.env.NEXT_PUBLIC_API_URL}/api/v1`
  : "/api/v1";

// ===== TYPES =====

export interface PanchangData {
  tithi: { name: string; nameHi: string; paksha: string; endTime: string };
  nakshatra: { name: string; nameHi: string; lord: string; lordHi: string; endTime: string };
  yoga: { name: string; nameHi: string; endTime: string };
  karana: { name: string; nameHi: string; endTime: string };
  vara: { name: string; nameHi: string };
  paksha: { name: string; nameHi: string };
  sunRashi: { name: string; nameHi: string };
  moonRashi: { name: string; nameHi: string };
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
  nameHi: string;
  type: "good" | "bad" | "neutral";
  startTime: string;
  endTime: string;
}

export interface HoraSlot {
  name: string;
  nameHi: string;
  meta: "Day" | "Night";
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

export interface CityOption {
  name: string;
  region: string;
  lat: number;
  lon: number;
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

// ===== HELPERS =====

function fmtISO(iso: string | null | undefined): string {
  if (!iso) return "N/A";
  const d = new Date(iso);
  return d.toLocaleTimeString("en-IN", {
    hour: "2-digit", minute: "2-digit", hour12: true,
    timeZone: "Asia/Kolkata",
  });
}

function fmtDate(date: Date | undefined): string {
  if (!date || isNaN(date.getTime())) return "N/A";
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit", minute: "2-digit", hour12: true,
    timeZone: "Asia/Kolkata",
  });
}

function quality(q: string): "good" | "bad" | "neutral" {
  return q === "good" ? "good" : q === "bad" ? "bad" : "neutral";
}

// ===== MAIN FETCH: single call, bilingual response =====

export async function fetchAllPanchangData(cityName: string = "Indore") {
  const url = `${RAILS_API}/panchang?city=${encodeURIComponent(cityName)}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Panchang API error ${res.status}`);
  const d = await res.json();

  const p = d.panchang ?? {};

  const panchang: PanchangData = {
    tithi: {
      name:   p.tithi?.name_en  ?? p.tithi?.name ?? "—",
      nameHi: p.tithi?.name_hi  ?? p.tithi?.name ?? "—",
      paksha: p.paksha_en ?? p.paksha ?? "—",
      endTime: fmtISO(p.tithi?.ends_at),
    },
    nakshatra: {
      name:    p.nakshatra?.name_en  ?? p.nakshatra?.name ?? "—",
      nameHi:  p.nakshatra?.name_hi  ?? p.nakshatra?.name ?? "—",
      lord:    p.nakshatra?.lord_en  ?? p.nakshatra?.lord ?? "—",
      lordHi:  p.nakshatra?.lord_hi  ?? p.nakshatra?.lord ?? "—",
      endTime: fmtISO(p.nakshatra?.ends_at),
    },
    yoga: {
      name:    p.yoga?.name_en ?? p.yoga?.name ?? "—",
      nameHi:  p.yoga?.name_hi ?? p.yoga?.name ?? "—",
      endTime: fmtISO(p.yoga?.ends_at),
    },
    karana: {
      name:    p.karana?.name_en ?? p.karana?.name ?? "—",
      nameHi:  p.karana?.name_hi ?? p.karana?.name ?? "—",
      endTime: fmtISO(p.karana?.ends_at),
    },
    vara: {
      name:   p.vara_en ?? p.vara ?? "—",
      nameHi: p.vara_hi ?? p.vara ?? "—",
    },
    paksha: {
      name:   `${p.paksha_en ?? p.paksha ?? ""} Paksha`,
      nameHi: `${p.paksha_hi ?? p.paksha ?? ""} पक्ष`,
    },
    sunRashi: {
      name:   p.sun_rashi?.name_en ?? p.sun_rashi?.name ?? "—",
      nameHi: p.sun_rashi?.name_hi ?? p.sun_rashi?.name ?? "—",
    },
    moonRashi: {
      name:   p.moon_rashi?.name_en ?? p.moon_rashi?.name ?? "—",
      nameHi: p.moon_rashi?.name_hi ?? p.moon_rashi?.name ?? "—",
    },
  };

  // Compute moonrise/moonset using suncalc with city coordinates from the API.
  // suncalc works in UTC; on some lunar days the moon rises just after midnight IST
  // (technically the next UTC day), so we search ±2 days and fall back to
  // the nearest upcoming moonrise/moonset if none found in today's IST window.
  const lat = d.request?.location?.lat ?? 22.7196;
  const lon = d.request?.location?.lon ?? 75.8577;

  function getMoonTimingForToday(latVal: number, lonVal: number): { moonrise: string; moonset: string } {
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000;
    const todayISTMidnight = new Date(now.getTime() + istOffset);
    todayISTMidnight.setUTCHours(0, 0, 0, 0);
    const startOfTodayUTC = new Date(todayISTMidnight.getTime() - istOffset);
    const startOfTomorrowUTC = new Date(startOfTodayUTC.getTime() + 86400000);

    let foundRise: Date | null = null;
    let foundSet: Date | null = null;
    let nextMoonrise: Date | null = null;

    for (let offset = -1; offset <= 2; offset++) {
      const checkDate = new Date(now);
      checkDate.setDate(checkDate.getDate() + offset);
      const mt = SunCalc.getMoonTimes(checkDate, latVal, lonVal);

      if (mt.rise) {
        if (mt.rise >= startOfTodayUTC && mt.rise < startOfTomorrowUTC) {
          foundRise = mt.rise;
        }
        if (mt.rise >= now && (!nextMoonrise || mt.rise < nextMoonrise)) {
          nextMoonrise = mt.rise;
        }
      }
      if (mt.set && mt.set >= startOfTodayUTC && mt.set < startOfTomorrowUTC) {
        foundSet = mt.set;
      }
    }

    // If no moonrise within today's IST window, use the next upcoming one
    if (!foundRise && nextMoonrise) foundRise = nextMoonrise;

    return {
      moonrise: fmtDate(foundRise ?? undefined),
      moonset:  fmtDate(foundSet ?? undefined),
    };
  }

  const { moonrise, moonset } = getMoonTimingForToday(lat, lon);

  const sunTimings: SunTimings = {
    sunrise:   fmtISO(d.sun?.sunrise),
    solarNoon: fmtISO(d.sun?.solar_noon),
    sunset:    fmtISO(d.sun?.sunset),
    moonrise,
    moonset,
  };

  const mapSlot = (s: Record<string, string>): ChogadhiyaSlot => ({
    name:      s.name_en ?? s.name,
    nameHi:    s.name_hi ?? s.name,
    type:      quality(s.quality),
    startTime: fmtISO(s.start),
    endTime:   fmtISO(s.end),
  });
  const chogadhiya = {
    day:   (d.chogadiya?.day   ?? []).map(mapSlot),
    night: (d.chogadiya?.night ?? []).map(mapSlot),
  };

  const ina = d.inauspicious ?? {};
  const rahuKaal: RahuKaal = {
    rahuKaal:  { startTime: fmtISO(ina.rahukaal?.start),  endTime: fmtISO(ina.rahukaal?.end)  },
    yamaganda: { startTime: fmtISO(ina.yamaganda?.start), endTime: fmtISO(ina.yamaganda?.end) },
    gulika:    { startTime: fmtISO(ina.gulika?.start),    endTime: fmtISO(ina.gulika?.end)    },
  };

  const aus = d.auspicious ?? {};
  const muhurta: Muhurta = {
    brahmaMuhurta:  { startTime: fmtISO(aus.brahma_muhurta?.start),  endTime: fmtISO(aus.brahma_muhurta?.end)  },
    abhijitMuhurta: { startTime: fmtISO(aus.abhijit_muhurta?.start), endTime: fmtISO(aus.abhijit_muhurta?.end) },
  };

  const mapHora = (s: Record<string, string>): HoraSlot => ({
    name:      s.name_en ?? s.name,
    nameHi:    s.name_hi ?? s.name,
    meta:      (s.meta as "Day" | "Night") || "Day",
    startTime: fmtISO(s.start),
    endTime:   fmtISO(s.end),
  });
  const hora: HoraSlot[] = (d.hora ?? []).map(mapHora);

  return { panchang, sunTimings, chogadhiya, rahuKaal, muhurta, hora };
}

// ===== CITIES LIST from Rails (cached 24h upstream) =====
export async function fetchCities(): Promise<CityOption[]> {
  const url = `${RAILS_API}/cities`;
  const res = await fetch(url, {
    next: { revalidate: 86400 }, // Next.js cache 24h
  });
  if (!res.ok) return [];
  const d = await res.json();
  return (d.cities ?? []) as CityOption[];
}

// ===== RASHIFAL (static — same for all cities) =====
export const RASHIFAL_DATA: RashifalData[] = [
  { rashi: "Aries",       rashiHindi: "मेष",    symbol: "♈", lord: "Mars",    prediction: "आज का दिन आपके लिए शुभ रहेगा। नए कार्यों में सफलता मिलेगी। व्यापार में लाभ की संभावना है।",  lucky: { color: "Red",       number: "9", day: "Tuesday"   }, health: "स्वास्थ्य सामान्य रहेगा।",           career: "करियर में नई संभावनाएं खुलेंगी।", love: "प्रेम संबंध मजबूत होंगे।",           score: 85 },
  { rashi: "Taurus",      rashiHindi: "वृषभ",   symbol: "♉", lord: "Venus",   prediction: "आर्थिक मामलों में सावधानी बरतें। पारिवारिक माहौल खुशनुमा रहेगा।",                             lucky: { color: "Green",     number: "6", day: "Friday"    }, health: "पाचन तंत्र पर ध्यान दें।",          career: "मेहनत का फल मिलेगा।",             love: "साथी के साथ समझौता करें।",           score: 72 },
  { rashi: "Gemini",      rashiHindi: "मिथुन",  symbol: "♊", lord: "Mercury", prediction: "संचार और यात्रा के लिए अच्छा दिन है। बुद्धि का उपयोग करके समस्याओं का समाधान करें।",         lucky: { color: "Yellow",    number: "5", day: "Wednesday" }, health: "मानसिक स्वास्थ्य पर ध्यान दें।", career: "नई जानकारी प्राप्त होगी।",         love: "रोमांटिक पल आएंगे।",               score: 78 },
  { rashi: "Cancer",      rashiHindi: "कर्क",   symbol: "♋", lord: "Moon",    prediction: "घर और परिवार के मामलों में सुखद समाचार मिलेगा। भावनात्मक रूप से स्थिर रहें।",                lucky: { color: "White",     number: "2", day: "Monday"    }, health: "छाती और पेट का ख्याल रखें।",       career: "घर से काम करना लाभदायक रहेगा।",  love: "परिवार में प्रेम और सहयोग बढ़ेगा।", score: 80 },
  { rashi: "Leo",         rashiHindi: "सिंह",   symbol: "♌", lord: "Sun",     prediction: "नेतृत्व के अवसर मिलेंगे। आत्मविश्वास ऊंचा रहेगा। सरकारी कार्यों में सफलता मिलेगी।",           lucky: { color: "Orange",    number: "1", day: "Sunday"    }, health: "हृदय स्वास्थ्य का ध्यान रखें।",   career: "पदोन्नति के योग हैं।",             love: "प्रेम में जोश और उत्साह रहेगा।",   score: 88 },
  { rashi: "Virgo",       rashiHindi: "कन्या",  symbol: "♍", lord: "Mercury", prediction: "विश्लेषण और शोध में दिन अच्छा बीतेगा। स्वास्थ्य सेवाओं से जुड़े लोगों के लिए लाभकारी।",       lucky: { color: "Blue",      number: "5", day: "Wednesday" }, health: "आंत और पाचन का ध्यान रखें।",       career: "विस्तृत कार्य में सफलता मिलेगी।", love: "शांत और स्थिर प्रेम जीवन रहेगा।",  score: 74 },
  { rashi: "Libra",       rashiHindi: "तुला",   symbol: "♎", lord: "Venus",   prediction: "साझेदारी और अनुबंध के लिए शुभ दिन है। सामाजिक संबंध मजबूत होंगे।",                            lucky: { color: "Pink",      number: "6", day: "Friday"    }, health: "गुर्दे का ख्याल रखें।",             career: "टीम वर्क में सफलता मिलेगी।",      love: "रोमांस और सौंदर्य का दिन।",         score: 82 },
  { rashi: "Scorpio",     rashiHindi: "वृश्चिक",symbol: "♏", lord: "Mars",    prediction: "गहन अनुसंधान में रुचि बढ़ेगी। परिवर्तन और नवीनीकरण का समय है।",                               lucky: { color: "Dark Red",  number: "8", day: "Tuesday"   }, health: "प्रजनन तंत्र का ख्याल रखें।",      career: "शोध में सफलता।",                  love: "गहरे और भावनात्मक संबंध।",          score: 76 },
  { rashi: "Sagittarius", rashiHindi: "धनु",    symbol: "♐", lord: "Jupiter", prediction: "ज्ञान और दर्शन में रुचि बढ़ेगी। लंबी यात्रा के योग हैं।",                                     lucky: { color: "Purple",    number: "3", day: "Thursday"  }, health: "जांघ और लीवर का ध्यान रखें।",     career: "उच्च शिक्षा में सफलता।",           love: "स्वतंत्र और रोमांचक प्रेम जीवन।",  score: 83 },
  { rashi: "Capricorn",   rashiHindi: "मकर",    symbol: "♑", lord: "Saturn",  prediction: "व्यावसायिक लक्ष्यों के लिए कड़ी मेहनत करें। वरिष्ठों का सहयोग मिलेगा।",                       lucky: { color: "Black",     number: "8", day: "Saturday"  }, health: "हड्डियों और जोड़ों का ख्याल रखें।",career: "धीमी लेकिन स्थिर प्रगति।",        love: "जिम्मेदार और प्रतिबद्ध प्रेम।",     score: 71 },
  { rashi: "Aquarius",    rashiHindi: "कुंभ",   symbol: "♒", lord: "Saturn",  prediction: "नवाचार में रुचि बढ़ेगी। मित्रों से सहयोग मिलेगा।",                                              lucky: { color: "Blue",      number: "4", day: "Saturday"  }, health: "टखने का ध्यान रखें।",              career: "तकनीकी क्षेत्र में सफलता।",        love: "मित्रता से प्रेम की ओर बढ़ें।",    score: 77 },
  { rashi: "Pisces",      rashiHindi: "मीन",    symbol: "♓", lord: "Jupiter", prediction: "आध्यात्मिक उन्नति का समय है। दान और सेवा से पुण्य मिलेगा।",                                    lucky: { color: "Sea Green", number: "7", day: "Thursday"  }, health: "पैरों का ध्यान रखें।",              career: "कला और अध्यात्म में सफलता।",       love: "कोमल और भावनात्मक प्रेम।",          score: 79 },
];
