export interface PlanetPosition {
  name: string;
  longitude: number;
  sign: string;
  sign_num?: number;
  degree: number;
  formatted_degree?: string;
  house: number;
  nakshatra: string;
  pada: number;
  nakshatra_lord: string;
  sign_lord: string;
  is_retrograde: boolean;
  is_combust?: boolean;
  dignity?: string;
  speed?: number;
}

export interface HouseCusp {
  house: number;
  longitude: number;
  sign: string;
  sign_lord: string;
  degree: number;
  formatted_degree?: string;
  star_lord?: string;
  sub_lord?: string;
  sub_sub_lord?: string;
}

export interface PanchangInfo {
  tithi: string;
  vara: string;
  nakshatra: string;
  yoga: string;
  karana: string;
  sunrise?: string;
  sunset?: string;
  ayanamsha_name?: string;
  ayanamsha_val?: number;
}

export interface AvakhadaInfo {
  varna: string;
  vashya: string;
  yoni: string;
  gana: string;
  nadi: string;
  sign_rashi: string;
  rashi_lord: string;
  nakshatra_charan: string;
  tatva?: string;
  paya?: string;
}

export interface ShadbalaRow {
  planet: string;
  sthana_bal: number;
  dig_bal: number;
  kala_bal: number;
  chesta_bal: number;
  naisargika_bal: number;
  drik_bal: number;
  total_virupas: number;
  total_rupas: number;
  minimum_required_rupas: number;
  strength_ratio: number;
  house: number;
}

export interface ShadbalaData {
  rows: ShadbalaRow[];
  planet_order: string[];
  max_score: number;
}

export interface BhavabalaRow {
  house: number;
  bhavadhipati_bal: number;
  bhava_digbala: number;
  bhava_dristi_bal: number;
  total_virupas: number;
  total_rupas: number;
  strength_ratio: number;
}

export interface BhavabalaData {
  rows: BhavabalaRow[];
  house_order: number[];
  max_score: number;
}

export interface AshtakavargaData {
  sarvashtakavarga: Record<string, number>;
  bhinna?: Record<string, Record<string, number>>;
  total_points: number;
}

export interface DashaPeriod {
  planet: string;
  start_date: string;
  end_date: string;
  duration_years?: number;
  antardashas?: {
    planet: string;
    start_date: string;
    end_date: string;
    pratyantardashas?: {
      planet: string;
      start_date: string;
      end_date: string;
    }[];
  }[];
}

export interface DashaData {
  vimshottari: {
    birth_balance?: string;
    mahadashas: DashaPeriod[];
    active_mahadasha?: string;
    active_antardasha?: string;
    active_pratyantardasha?: string;
  };
}

export interface DoshaAnalysis {
  manglik: {
    is_manglik: boolean;
    cancellation: boolean;
    cancellation_reasons: string[];
    percentage?: number;
    severity?: string;
  };
  kaalsarp: {
    present: boolean;
    type: string;
    description?: string;
  };
  sadesati: {
    is_active: boolean;
    phase: string;
    saturn_sign?: string;
    moon_sign?: string;
  };
  pitradosha: {
    present: boolean;
    reason?: string;
  };
  yogas?: {
    name: string;
    type: 'raja' | 'dhana' | 'benefic' | 'malefic';
    description: string;
    planets_involved: string[];
  }[];
}

export interface KundliResponseData {
  status: string;
  birth_details: {
    name: string;
    date: string;
    time: string;
    latitude: number;
    longitude: number;
    timezone: string;
    city: string;
    gender: string;
    ayanamsa: string;
  };
  planets: PlanetPosition[];
  houses: HouseCusp[];
  ascendant: {
    longitude: number;
    sign: string;
    degree: number;
    nakshatra: string;
    pada: number;
  };
  panchang: PanchangInfo;
  avakhada: AvakhadaInfo;
  strengths?: {
    shadbala?: ShadbalaData;
    bhavabala?: BhavabalaData;
  };
  ashtakavarga?: AshtakavargaData;
  dasha?: DashaData;
  doshas?: DoshaAnalysis;
  vargas?: Record<string, { planets: PlanetPosition[]; ascendant: any }>;
}
