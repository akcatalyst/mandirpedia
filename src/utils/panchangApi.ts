// src/utils/panchangApi.ts
// Fetches from Rails backend /api/v1/panchang?city=...
// The backend returns EN + HI merged data (name_hi suffix fields)

export interface Tithi {
  name: string;
  name_hi: string;
  paksha: string;
  end_time: string;
}

export interface Nakshatra {
  name: string;
  name_hi: string;
  lord: string;
  lord_hi: string;
  end_time: string;
}

export interface Yoga {
  name: string;
  name_hi: string;
  end_time: string;
}

export interface Karana {
  name: string;
  name_hi: string;
  end_time: string;
}

export interface Panchang {
  vara: string;
  vara_hi: string;
  paksha: string;
  paksha_hi: string;
  tithi: Tithi;
  nakshatra: Nakshatra;
  yoga: Yoga;
  karana: Karana;
  sun_rashi: { name: string; name_hi: string };
  moon_rashi: { name: string; name_hi: string };
}

export interface SunTimings {
  sunrise: string;
  sunset: string;
  solar_noon?: string;
}

export interface ChogadhiyaSlot {
  name: string;
  name_hi: string;
  type: 'good' | 'bad' | 'neutral';
  start_time: string;
  end_time: string;
}

export interface RahuKaalTiming {
  start_time: string;
  end_time: string;
}

export interface RahuKaal {
  rahu_kaal: RahuKaalTiming;
  yamaganda: RahuKaalTiming;
  gulika: RahuKaalTiming;
}

export interface Muhurta {
  brahma_muhurta: RahuKaalTiming;
  abhijit_muhurta: RahuKaalTiming;
}

export interface PanchangResponse {
  panchang: Panchang;
  sun_timings: SunTimings;
  chogadiya: {
    day: ChogadhiyaSlot[];
    night: ChogadhiyaSlot[];
  };
  rahu_kaal: RahuKaal;
  muhurta: Muhurta;
}

const BACKEND_BASE = '/api/v1';

export async function fetchPanchang(city: string): Promise<PanchangResponse | null> {
  try {
    const res = await fetch(
      `${BACKEND_BASE}/panchang?city=${encodeURIComponent(city)}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data as PanchangResponse;
  } catch (e) {
    console.error('[panchangApi] fetch error:', e);
    return null;
  }
}

export async function fetchCities(): Promise<string[]> {
  try {
    const res = await fetch(`${BACKEND_BASE}/cities`, { cache: 'force-cache' });
    if (!res.ok) return [];
    const data = await res.json();
    // upstream returns array of city strings or objects
    return Array.isArray(data) ? data.map((c: any) => typeof c === 'string' ? c : c.name || c) : [];
  } catch (e) {
    console.error('[panchangApi] cities fetch error:', e);
    return [];
  }
}
