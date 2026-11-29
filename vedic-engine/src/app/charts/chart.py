"""Core chart calculation using PySwisseph."""
import swisseph as swe
from datetime import datetime
from typing import Dict, List, Tuple, Optional
from pydantic import BaseModel


class PlanetPosition(BaseModel):
    name: str
    longitude: float  # in degrees
    latitude: float
    speed: float
    sign: int  # 1-12
    sign_name: str
    house: int  # 1-12
    is_retrograde: bool = False


class ChartData(BaseModel):
    planets: Dict[str, PlanetPosition]
    ascendant: PlanetPosition
    mc: float  # Midheaven
    ascendant_degree: float
    houses: List[float]  # cusp degrees for 12 houses
    tdt: str  # Tithi string
    karana: str
    yoga: str


class ChartCalculator:
    """Calculate natal chart positions."""

    SIGNS = [
        "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
        "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
    ]

    PLANET_NUMBERS = {
        "Sun": 0, "Moon": 1, "Mars": 2, "Mercury": 3,
        "Jupiter": 4, "Venus": 5, "Saturn": 6,
        "Rahu": 7, "Ketu": 8
    }

    SIGNS_290 = [
        "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
        "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
    ]

    def __init__(self, lat: float, lon: float, dt: datetime, tz: float = 0.0):
        self.lat = lat
        self.lon = lon
        self.dt = dt
        self.tz = tz
        self._setup_sidereal()

    def _setup_sidereal(self):
        """Set up sidereal mode with Lahiri ayanamsa."""
        swe.set_sideral_mode(swe.SIDM_LAHIRI)

    def _get_julian_day(self) -> float:
        """Get Julian day for the birth datetime."""
        jd = swe.julday(
            self.dt.year, self.dt.month, self.dt.day,
            self.dt.hour + self.dt.minute/60 + self.dt.second/3600
        )
        return jd

    def calculate_ascendant(self, jd: float) -> Tuple[float, float]:
        """Calculate ascendant and MC."""
        co_ord = [self.lat, self.lon]
        asc, mc = swe.houses(jd, self.lat, self.lon, co_ord)[0:2]
        return asc, mc

    def calculate_house_cusps(self, jd: float) -> Tuple[List[float], List[int], List[bool]]:
        """Calculate house cusps, signs, and retrograde status."""
        houses, signs, retros = swe.houses(jd, self.lat, self.lon,
                                          [self.lat, self.lon],
                                          flag=swe.STD_METHOD)
        return list(houses), list(signs), list(retros)

    def _get_planet_position(self, jd: float, planet: str, house: int) -> PlanetPosition:
        """Get position for a single planet."""
        flags = swe.FLGA_SPEED
        if planet in ["Rahu", "Ketu"]:
            flags |= swe.FLGA_TZ

        result = swe.calc(jd, self.PLANET_NUMBERS[planet], flags=flags)
        lon, lat, lon_vel, lat_vel = result[0][0], result[0][1], result[0][2], result[0][3]

        # Make longitude positive (0-360)
        if lon < 0:
            lon += 360

        sign = int(lon // 30) + 1
        if sign > 12:
            sign -= 12
        sign_name = self.SIGNS_290[sign - 1]

        is_retrograde = lon_vel < 0

        return PlanetPosition(
            name=planet,
            longitude=lon % 360,
            latitude=lat,
            speed=lon_vel,
            sign=sign,
            sign_name=sign_name,
            house=house,
            is_retrograde=is_retrograde
        )

    def _calculate_tithi_karana_yoga(self, jd: float) -> Tuple[str, str, str]:
        """Calculate tithi, karana, and yoga."""
        # Get Sun and Moon longitudes
        sun_res = swe.calc(jd, swe.SUN)
        moon_res = swe.calc(jd, swe.MOON)

        sun_lon = sun_res[0][0]
        moon_lon = moon_res[0][0]

        # Normalize to 0-360
        sun_lon = sun_lon % 360
        moon_lon = moon_lon % 360

        # Calculate tithi
        diff = moon_lon - sun_lon
        if diff < 0:
            diff += 360
        tithi_num = int(diff // 18) + 1  # 20 tithis
        if tithi_num > 15:
            paksha = "Krishna"
            tithi_num = tithi_num - 15
        else:
            paksha = "Shukla"

        tithi_names = ["Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
                       "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
                       "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima"]
        tithi = f"{tithi_names[tithi_num - 1]} {paksha}" if tithi_num <= 15 else f"{paksha}{tithi_names[tithi_num - 15]}"

        # Karana
        karana_names = ["Kimstughna", "Bava", "Balava", "Kaulava", "Taitila",
                       "Garaja", "Vanija", "Vishti", "Brahma", "Vidruma", "Guru", "Radhi", "Dhruva", "Puru", "Shaha", "Malini"]
        karana_idx = (tithi_num - 1) % 16
        karana = karana_names[karana_idx]

        # Yoga
        yoga_sum = sun_lon + moon_lon
        yoga_idx = int(yoga_sum // 13.333) % 27
        yogas = ["Indra", "Priya", "Ekaja", "Virodhaka", "Mitra", "Vasanta", "Sukarma",
                "Hamsha", "Ananda", "Jala", "Aparajita", "Siddha", "Sadhya", "Shubha",
                "Shukla", "Radha", "Rudra", "Raghu", "Ratinatha", "Parashurama", "Krodina",
                "Vakra", "Nirguna", "Vishvabhuti", "Mahaditya", "Hrta", "Gandhamva"]
        yoga = yogas[yoga_idx]

        return tithi, karana, yoga

    def calculate(self) -> ChartData:
        """Calculate the complete natal chart."""
        swe.set_ephe(swe.EPHHEP)
        swe.set_jpl_base(swe.JPLBASE)

        jd = self._get_julian_day()
        asc, mc = self.calculate_ascendant(jd)
        houses, signs, retros = self.calculate_house_cusps(jd)

        tdt, karana, yoga = self._calculate_tithi_karana_yoga(jd)

        planets = {}
        all_planet_names = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"]

        for planet in all_planet_names:
            pos = self._get_planet_position(jd, planet, 0)
            planets[planet] = pos

        # Update house positions based on ascendant
        asc_sign = int(asc // 30) + 1
        if asc_sign > 12:
            asc_sign -= 12
        asc_sign_name = self.SIGNS_290[asc_sign - 1]

        asc_pos = PlanetPosition(
            name="Ascendant",
            longitude=asc % 360,
            latitude=0,
            speed=0,
            sign=asc_sign,
            sign_name=asc_sign_name,
            house=1
        )

        return ChartData(
            planets=planets,
            ascendant=asc_pos,
            mc=mc,
            ascendant_degree=asc,
            houses=houses,
            tdt=tdt,
            karana=karana,
            yoga=yoga
        )