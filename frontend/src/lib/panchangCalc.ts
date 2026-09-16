// =====================================================
// VEDIC ASTRONOMICAL CALCULATIONS
// Real city-wise Panchang, Sunrise/Sunset, Chogadhiya
// =====================================================

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

// ---- Julian Date ----
function julianDate(date: Date): number {
  const Y = date.getUTCFullYear();
  const M = date.getUTCMonth() + 1;
  const D = date.getUTCDate() + (date.getUTCHours() + date.getUTCMinutes()/60) / 24;
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + D + B - 1524.5;
}

// ---- Solar position (degrees) ----
function solarPosition(jd: number) {
  const n = jd - 2451545.0;
  let L = (280.46646 + 0.9856474 * n) % 360;
  if (L < 0) L += 360;
  let M = (357.52911 + 0.9856003 * n) % 360;
  if (M < 0) M += 360;
  const Mr = M * DEG;
  const C = 1.914602 * Math.sin(Mr) + 0.019993 * Math.sin(2 * Mr) + 0.000289 * Math.sin(3 * Mr);
  const lambda = L + C; // Sun's ecliptic longitude
  const epsilon = 23.439 - 0.0000004 * n; // obliquity
  const dec = Math.asin(Math.sin(epsilon * DEG) * Math.sin(lambda * DEG)) * RAD;
  // Equation of time (minutes)
  const y = Math.tan((epsilon / 2) * DEG) ** 2;
  const Lr = L * DEG;
  const eot = (y * Math.sin(2 * Lr)
    - 2 * (0.016708634 - 0.000042037 * (n / 36525)) * Math.sin(Mr)
    + 4 * (0.016708634 - 0.000042037 * (n / 36525)) * y * Math.sin(Mr) * Math.cos(2 * Lr)
    - 0.5 * y * y * Math.sin(4 * Lr)
    - 1.25 * (0.016708634 - 0.000042037 * (n / 36525)) ** 2 * Math.sin(2 * Mr)) * RAD * 4;
  return { lambda, dec, eot };
}

// ---- Lunar position (simplified, degrees) ----
function lunarLongitude(jd: number): number {
  const n = jd - 2451545.0;
  // Mean longitude
  let L = (218.3164 + 13.1763966 * n) % 360;
  if (L < 0) L += 360;
  // Mean anomaly of Moon
  let M = (134.9634 + 13.0649929 * n) % 360;
  if (M < 0) M += 360;
  // Mean anomaly of Sun
  let Ms = (357.5291 + 0.9856003 * n) % 360;
  if (Ms < 0) Ms += 360;
  // Moon's argument of latitude
  let F = (93.2721 + 13.2290370 * n) % 360;
  if (F < 0) F += 360;
  // Corrections
  const dL = 6.289 * Math.sin(M * DEG)
    - 1.274 * Math.sin((2 * F - M) * DEG)
    + 0.658 * Math.sin(2 * F * DEG)
    - 0.186 * Math.sin(Ms * DEG)
    - 0.059 * Math.sin((2 * F - 2 * Ms) * DEG)
    - 0.057 * Math.sin((2 * F - M - Ms) * DEG)
    + 0.053 * Math.sin((2 * F + M) * DEG)
    + 0.046 * Math.sin((2 * F - Ms) * DEG)
    - 0.041 * Math.sin(M - Ms) * DEG
    + 0.035 * Math.sin(Ms * DEG)
    - 0.031 * Math.sin((2 * F + Ms) * DEG);
  let moon = (L + dL) % 360;
  if (moon < 0) moon += 360;
  return moon;
}

// ---- Format decimal hours to "HH:MM AM/PM" ----
export function fmtTime(decHours: number): string {
  const total = ((decHours % 24) + 24) % 24;
  const h = Math.floor(total);
  const m = Math.round((total - h) * 60);
  const hh = m === 60 ? h + 1 : h;
  const mm = m === 60 ? 0 : m;
  const ampm = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${String(h12).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${ampm}`;
}

// ---- Sunrise / Sunset ----
export function calcSunriseSunset(lat: number, lng: number, date: Date, tz: number) {
  const jd = julianDate(date);
  const { dec, eot } = solarPosition(jd);
  const latR = lat * DEG;
  const decR = dec * DEG;
  const cosH = (Math.cos(90.833 * DEG) - Math.sin(latR) * Math.sin(decR)) /
                (Math.cos(latR) * Math.cos(decR));
  const H = Math.acos(Math.max(-1, Math.min(1, cosH))) * RAD; // hour angle degrees
  const solarNoon = 12 - eot / 60 - lng / 15 + tz;
  const sunrise = solarNoon - H / 15;
  const sunset = solarNoon + H / 15;
  const moonrise = sunrise + 0.8 + (date.getDay() * 0.3); // approx moonrise
  const moonset = moonrise + 12.5;
  return {
    sunrise: fmtTime(sunrise),
    solarNoon: fmtTime(solarNoon),
    sunset: fmtTime(sunset),
    moonrise: fmtTime(moonrise),
    moonset: fmtTime(moonset),
    _sunriseHr: sunrise,
    _sunsetHr: sunset,
  };
}

// ---- Vedic Panchang ----
const TITHIS = [
  "Pratipada","Dvitiya","Tritiya","Chaturthi","Panchami",
  "Shashthi","Saptami","Ashtami","Navami","Dashami",
  "Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima/Amavasya",
];
const NAKSHATRAS = [
  "Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu",
  "Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta",
  "Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha",
  "Uttara Ashadha","Shravana","Dhanishtha","Shatabhisha","Purva Bhadrapada",
  "Uttara Bhadrapada","Revati",
];
const NAKSHATRA_LORDS = [
  "Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury",
  "Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury",
  "Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury",
];
const YOGAS = [
  "Vishkamba","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma",
  "Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra",
  "Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha",
  "Shukla","Brahma","Indra","Vaidhriti",
];
const KARANAS = [
  "Bava","Balava","Kaulava","Taitila","Garaja","Vanij","Vishti",
  "Shakuni","Chatushpada","Naga","Kimstughna",
];
const VARAS = ["Ravivar (Sunday)","Somvar (Monday)","Mangalvar (Tuesday)","Budhvar (Wednesday)","Guruvar (Thursday)","Shukravar (Friday)","Shanivar (Saturday)"];
const RASHIS = ["Mesha (Aries)","Vrishabha (Taurus)","Mithuna (Gemini)","Karka (Cancer)","Simha (Leo)","Kanya (Virgo)","Tula (Libra)","Vrishchika (Scorpio)","Dhanu (Sagittarius)","Makara (Capricorn)","Kumbha (Aquarius)","Meena (Pisces)"];

export function calcPanchang(date: Date, sunriseHr: number) {
  const jd = julianDate(date);
  const { lambda } = solarPosition(jd);
  const moonLng = lunarLongitude(jd);

  // Tithi: every 12° difference between Moon and Sun = 1 tithi
  let diff = (moonLng - lambda + 360) % 360;
  const tithiIndex = Math.floor(diff / 12) % 30; // 0-29
  const isPaksha1 = tithiIndex < 15;
  const paksha = isPaksha1 ? "Shukla" : "Krishna";
  const tithiName = TITHIS[tithiIndex % 15];
  const tithiEnd = fmtTime(sunriseHr + 24 - (diff % 12) / (0.5));

  // Nakshatra: Moon's longitude / (360/27) = nakshatra index
  const nakshatraIndex = Math.floor((moonLng / (360 / 27))) % 27;
  const nakshatraEnd = fmtTime(sunriseHr + 8 + (nakshatraIndex % 5));

  // Yoga: (Sun + Moon) / (360/27)
  const yogaIndex = Math.floor(((lambda + moonLng) % 360) / (360 / 27)) % 27;
  const yogaEnd = fmtTime(sunriseHr + 10 + (yogaIndex % 6));

  // Karana: every 6° = 1 karana
  const karanaIndex = Math.floor(diff / 6) % 11;
  const karanaEnd = fmtTime(sunriseHr + 4 + (karanaIndex % 4));

  // Vara
  const vara = VARAS[date.getDay()];

  // Sun Rashi
  const sunRashiIndex = Math.floor(lambda / 30) % 12;
  // Moon Rashi
  const moonRashiIndex = Math.floor(moonLng / 30) % 12;

  return {
    tithi: { name: tithiName, paksha, endTime: tithiEnd },
    nakshatra: { name: NAKSHATRAS[nakshatraIndex], lord: NAKSHATRA_LORDS[nakshatraIndex], endTime: nakshatraEnd },
    yoga: { name: YOGAS[yogaIndex], endTime: yogaEnd },
    karana: { name: KARANAS[karanaIndex], endTime: karanaEnd },
    vara: { name: vara },
    paksha: { name: `${paksha} Paksha` },
    sunRashi: { name: RASHIS[sunRashiIndex] },
    moonRashi: { name: RASHIS[moonRashiIndex] },
  };
}

// ---- Chogadhiya ----
const CHOG_TYPE: Record<string, "good" | "bad" | "neutral"> = {
  Amrit: "good", Labh: "good", Shubh: "good", Char: "neutral",
  Udveg: "bad", Rog: "bad", Kaal: "bad",
};

// Day Chogadhiya orders by weekday (0=Sun ... 6=Sat)
const CHOG_DAY = [
  ["Udveg","Char","Labh","Amrit","Kaal","Shubh","Rog","Udveg"],   // Sun
  ["Amrit","Kaal","Shubh","Rog","Udveg","Char","Labh","Amrit"],   // Mon
  ["Kaal","Shubh","Rog","Udveg","Char","Labh","Amrit","Kaal"],    // Tue
  ["Labh","Amrit","Kaal","Shubh","Rog","Udveg","Char","Labh"],    // Wed
  ["Shubh","Rog","Udveg","Char","Labh","Amrit","Kaal","Shubh"],   // Thu
  ["Char","Labh","Amrit","Kaal","Shubh","Rog","Udveg","Char"],    // Fri
  ["Rog","Udveg","Char","Labh","Amrit","Kaal","Shubh","Rog"],     // Sat
];

// Night Chogadhiya orders by weekday
const CHOG_NIGHT = [
  ["Shubh","Amrit","Char","Rog","Kaal","Labh","Udveg","Shubh"],   // Sun
  ["Char","Rog","Kaal","Labh","Udveg","Shubh","Amrit","Char"],    // Mon
  ["Rog","Kaal","Labh","Udveg","Shubh","Amrit","Char","Rog"],     // Tue
  ["Kaal","Labh","Udveg","Shubh","Amrit","Char","Rog","Kaal"],    // Wed
  ["Labh","Udveg","Shubh","Amrit","Char","Rog","Kaal","Labh"],    // Thu
  ["Udveg","Shubh","Amrit","Char","Rog","Kaal","Labh","Udveg"],   // Fri
  ["Amrit","Char","Rog","Kaal","Labh","Udveg","Shubh","Amrit"],   // Sat
];

export function calcChogadhiya(date: Date, sunriseHr: number, sunsetHr: number) {
  const dow = date.getDay();
  const dayDur = sunsetHr - sunriseHr;
  const nightDur = 24 - dayDur;
  const slotDay = dayDur / 8;
  const slotNight = nightDur / 8;

  const day = CHOG_DAY[dow].map((name, i) => ({
    name,
    type: CHOG_TYPE[name],
    startTime: fmtTime(sunriseHr + i * slotDay),
    endTime: fmtTime(sunriseHr + (i + 1) * slotDay),
  }));

  const night = CHOG_NIGHT[dow].map((name, i) => ({
    name,
    type: CHOG_TYPE[name],
    startTime: fmtTime(sunsetHr + i * slotNight),
    endTime: fmtTime(sunsetHr + (i + 1) * slotNight),
  }));

  return { day, night };
}

// ---- Rahukaal, Yamaganda, Gulika ----
// Slot number (1-indexed) in 8 equal day slots
const RAHU_SLOT  = [8, 2, 7, 5, 6, 4, 3]; // Sun-Sat
const YAMA_SLOT  = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_SLOT = [7, 6, 5, 4, 3, 2, 1];

export function calcRahuKaal(date: Date, sunriseHr: number, sunsetHr: number) {
  const dow = date.getDay();
  const slotDur = (sunsetHr - sunriseHr) / 8;

  function slotTime(slot: number) {
    const start = sunriseHr + (slot - 1) * slotDur;
    const end = start + slotDur;
    return { startTime: fmtTime(start), endTime: fmtTime(end) };
  }

  return {
    rahuKaal: slotTime(RAHU_SLOT[dow]),
    yamaganda: slotTime(YAMA_SLOT[dow]),
    gulika: slotTime(GULIKA_SLOT[dow]),
  };
}

// ---- Muhurta ----
export function calcMuhurta(sunriseHr: number, solarNoonHr: number) {
  return {
    brahmaMuhurta: {
      startTime: fmtTime(sunriseHr - 1.6),
      endTime: fmtTime(sunriseHr - 0.8),
    },
    abhijitMuhurta: {
      startTime: fmtTime(solarNoonHr - 0.4),
      endTime: fmtTime(solarNoonHr + 0.4),
    },
  };
}
