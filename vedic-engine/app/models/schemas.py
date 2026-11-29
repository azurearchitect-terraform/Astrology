"""Pydantic models for Vedic Astrology API responses."""
from pydantic import BaseModel, Field
from typing import Dict, List, Optional, Any


# ─── Input Models ───────────────────────────────────────────────────────────────────

class BirthDetailsInput(BaseModel):
    """Birth details for chart calculation, supporting standard and aliased field names."""
    name: str = "Test User"
    gender: str = "Male"
    day: int
    month: int
    year: int
    hour: int
    min: Optional[int] = None
    minute: Optional[int] = None
    sec: int = 0
    lat: Optional[float] = None
    latitude: Optional[float] = None
    lon: Optional[float] = None
    longitude: Optional[float] = None
    tzone: Optional[float] = None
    timezone: Optional[Any] = None
    place: Optional[str] = None
    city: Optional[str] = None
    accuracy: Optional[str] = None
    ayanamsa: Optional[str] = "Lahiri"
    house_system: Optional[str] = "Whole Sign"

    def model_post_init(self, __context: Any) -> None:
        if self.min is None:
            self.min = self.minute if self.minute is not None else 0
        if self.lat is None:
            self.lat = self.latitude if self.latitude is not None else 21.2095
        if self.lon is None:
            self.lon = self.longitude if self.longitude is not None else 72.8317
        if self.place is None:
            self.place = self.city if self.city is not None else "Surat"
        if self.tzone is None:
            if isinstance(self.timezone, (int, float)):
                self.tzone = float(self.timezone)
            else:
                self.tzone = 5.5


# ─── Basic Response Models ───────────────────────────────────────────────────────

class PingResponse(BaseModel):
    status: str = "pong"


class BasicBirthSummary(BaseModel):
    name: str
    gender: str
    date_of_birth: str
    time_of_birth: str
    place_of_birth: str
    latitude: float
    longitude: float
    timezone: str
    accuracy: Optional[str] = None


class PanchangData(BaseModel):
    model_config = {"extra": "allow"}
    tithi: str
    karana: str
    yoga: str
    nakshatra: str
    nakshatra_lord: str
    ascendant: str
    ascendant_lord: str
    sunrise: str
    sunset: str
    vara: Optional[str] = None
    paksha: Optional[str] = None
    tithi_num: Optional[int] = None
    ayanamsha_name: Optional[str] = None
    ayanamsha_val: Optional[float] = None


class AvakhadaDetails(BaseModel):
    model_config = {"extra": "allow"}
    varna: str
    vashya: str
    yoni: str
    gan: str
    gana: Optional[str] = None
    nadi: str
    sign: str
    sign_lord: str
    charan: int
    tatva: str
    name_alphabet: str
    paya: str
    yunja: str
    sign_rashi: Optional[str] = None
    rashi_lord: Optional[str] = None
    nakshatra_charan: Optional[str] = None


class PlanetResponse(BaseModel):
    model_config = {"extra": "allow"}
    longitude: float
    sign: int
    sign_name: str
    nakshatra: str
    pada: int


class AscendantResponse(BaseModel):
    model_config = {"extra": "allow"}
    longitude: float
    sign: int
    sign_name: str


class BasicDetailsResponse(BaseModel):
    model_config = {"extra": "allow"}
    status: Optional[str] = "success"
    birth_details: BasicBirthSummary
    panchang: PanchangData
    avakhada_details: AvakhadaDetails
    moon: PlanetResponse
    ascendant: AscendantResponse
    planets: Optional[List[Dict[str, Any]]] = None
    houses: Optional[List[Dict[str, Any]]] = None
    avakhada: Optional[Dict[str, Any]] = None
    strengths: Optional[Dict[str, Any]] = None
    ashtakavarga: Optional[Dict[str, Any]] = None
    dasha: Optional[Dict[str, Any]] = None
    doshas: Optional[Dict[str, Any]] = None
    vargas: Optional[Dict[str, Any]] = None


# ─── Varga Models ────────────────────────────────────────────────────────────────

class HouseSignData(BaseModel):
    sign: int
    sign_name: str
    planet: List[str]
    planet_small: List[str]
    planet_small_deg: List[str]
    planet_retro: List[str]


class VargaChartsContainer(BaseModel):
    model_config = {"extra": "allow"}
    d1: List[HouseSignData]


class VargaChartsResponse(BaseModel):
    model_config = {"extra": "allow"}
    status: str
    data: Any


# ─── Dasha Models ───────────────────────────────────────────────────────────────

class DashaPeriod(BaseModel):
    planet_sequence: str
    planet_small: str
    planet_num: int
    planet: str
    start: str
    end: str


class DashaCompleteResponse(BaseModel):
    dashas: List[DashaPeriod]
    start: str
    end: str


class DashaNarrativeResult(BaseModel):
    periods: List[Dict[str, Any]]
    current_dasha: str
    years_remaining: int


# ─── Compatibility & Yoga Models ────────────────────────────────────────────────

class ManglikAnalysis(BaseModel):
    mars_in_aspect_houses: List[int]
    manglik_status: str
    manglik_dasha: Optional[str] = None
    remedy: str


class YogaCombination(BaseModel):
    yoga_name: str
    planets_involved: List[str]
    strength: str
    effect: str


class AshtakavargaCompleteResponse(BaseModel):
    model_config = {"extra": "allow"}
    status: str = "OK"
    total_sav_points: int = 337
    total_points: Optional[int] = 337
    sarvashtakavarga: Optional[Dict[str, int]] = None
    bhinna: Optional[Dict[str, Dict[str, int]]] = None
    bhinna_by_house: Optional[Dict[str, Dict[str, int]]] = None
    asc: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})
    sun: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})
    moon: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})
    mars: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})
    mercury: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})
    jupiter: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})
    venus: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})
    saturn: Dict[str, int] = Field(default_factory=lambda: {str(i): 0 for i in range(1, 13)})


# ─── Shadbala Models ─────────────────────────────────────────────────────────────

class ShadbalaRow(BaseModel):
    planet: str
    sthana_bal: float
    dig_bal: float
    kala_bal: float
    chesta_bal: float
    naisargika_bal: float
    drik_bal: float
    total_virupas: float
    total_rupas: float
    minimum_required_rupas: float
    strength_ratio: float


class ShadbalaData(BaseModel):
    rows: List[ShadbalaRow]
    planet_order: List[str]
    max_score: float


class ShadbalaResponse(BaseModel):
    status: str
    data: ShadbalaData


# ─── Bhavabala Models ───────────────────────────────────────────────────────────

class BhavabalaRow(BaseModel):
    house: int
    bhavadhipati_bal: float
    bhava_digbala: float
    bhava_dristi_bal: float
    total_virupas: float
    total_rupas: float
    strength_ratio: float


class BhavabalaData(BaseModel):
    rows: List[BhavabalaRow]
    house_order: List[int]
    max_score: float


class BhavabalaResponse(BaseModel):
    status: str
    data: BhavabalaData


# ─── Strengths Block ────────────────────────────────────────────────────────────

class StrengthsBlock(BaseModel):
    """Strengths block to be included in kundli response."""
    shadbala: Optional[Dict[str, Any]] = None
    bhavabala: Optional[Dict[str, Any]] = None