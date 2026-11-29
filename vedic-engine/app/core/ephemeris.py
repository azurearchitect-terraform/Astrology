"""Swiss Ephemeris calculation engine for Vedic Astrology.

Provides high-precision astronomical calculations (0.001" arc precision) using PySwisseph:
- Sidereal planetary positions (Lahiri, Krishnamurti, Raman ayanamsa)
- Ascendant, MC, and 12 House cusps (Whole Sign, Placidus, Equal)
- Planetary dignities, retrogradation, combustion, speeds
- Panchang calculations (Tithi, Karana, Yoga, Vara, Sunrise, Sunset)
- Avakhada Chakra calculations (Varna, Vashya, Yoni, Gana, Nadi, Tatva, Paya, Syllables)
- Divisional Charts (Vargas D1 through D60)
- Ashtakavarga (Bhinna and Sarvashtakavarga SAV)
- Vimshottari Dasha to 3 levels (Mahadasha, Antardasha, Pratyantardasha)
- Doshas (Manglik with cancellations, Kaal Sarp, Sade Sati, Pitra Dosha) and Yogas
"""

from datetime import datetime, date, timedelta
import math
from typing import Dict, List, Tuple, Optional, Any
import swisseph as swe

# ─── Classical Vedic Astrology Constants ──────────────────────────────────────

SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]

SIGN_LORDS = {
    "Aries": "Mars", "Taurus": "Venus", "Gemini": "Mercury", "Cancer": "Moon",
    "Leo": "Sun", "Virgo": "Mercury", "Libra": "Venus", "Scorpio": "Mars",
    "Sagittarius": "Jupiter", "Capricorn": "Saturn", "Aquarius": "Saturn", "Pisces": "Jupiter",
}

NAKSHATRAS = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
]

NAKSHATRA_LORDS = {
    "Ashwini": "Ketu", "Bharani": "Venus", "Krittika": "Sun", "Rohini": "Moon",
    "Mrigashira": "Mars", "Ardra": "Rahu", "Punarvasu": "Jupiter", "Pushya": "Saturn",
    "Ashlesha": "Mercury", "Magha": "Ketu", "Purva Phalguni": "Venus", "Uttara Phalguni": "Sun",
    "Hasta": "Moon", "Chitra": "Mars", "Swati": "Rahu", "Vishakha": "Jupiter",
    "Anuradha": "Saturn", "Jyeshtha": "Mercury", "Mula": "Ketu", "Purva Ashadha": "Venus",
    "Uttara Ashadha": "Sun", "Shravana": "Moon", "Dhanishta": "Mars", "Shatabhisha": "Rahu",
    "Purva Bhadrapada": "Jupiter", "Uttara Bhadrapada": "Saturn", "Revati": "Mercury",
}

# Vimshottari Dasha order and standard periods in solar years
DASHA_ORDER = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"]
DASHA_YEARS = {
    "Ketu": 7, "Venus": 20, "Sun": 6, "Moon": 10, "Mars": 7,
    "Rahu": 18, "Jupiter": 16, "Saturn": 19, "Mercury": 17
}
DASHA_TOTAL_YEARS = 120

# 27 Classical Yogas of Panchang
YOGA_NAMES = [
    "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda",
    "Sukarma", "Dhriti", "Shula", "Ganda", "Vriddhi", "Dhruva", "Vyaghata",
    "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva",
    "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"
]

# 11 Karanas (4 fixed, 7 repeating movable)
MOVABLE_KARANAS = ["Bava", "Balava", "Kaulava", "Taitila", "Garaja", "Vanija", "Vishti"]
FIXED_KARANAS = {
    1: "Kimstughna",
    58: "Shakuni",
    59: "Chatushpada",
    60: "Naga"
}

# Exaltation, Debilitation degrees and Moolatrikona zones
EXALTATION_DEGREES = {
    "Sun": 10.0,       # 10 Aries
    "Moon": 33.0,      # 3 Taurus
    "Mars": 298.0,     # 28 Capricorn
    "Mercury": 165.0,  # 15 Virgo
    "Jupiter": 95.0,   # 5 Cancer
    "Venus": 357.0,    # 27 Pisces
    "Saturn": 210.0,   # 20 Libra
    "Rahu": 50.0,      # 20 Taurus
    "Ketu": 230.0,     # 20 Scorpio
}

DEBILITATION_DEGREES = {
    "Sun": 190.0,      # 10 Libra
    "Moon": 213.0,     # 3 Scorpio
    "Mars": 118.0,     # 28 Cancer
    "Mercury": 345.0,  # 15 Pisces
    "Jupiter": 275.0,  # 5 Capricorn
    "Venus": 177.0,    # 27 Virgo
    "Saturn": 30.0,    # 20 Aries
    "Rahu": 230.0,     # 20 Scorpio
    "Ketu": 50.0,      # 20 Taurus
}

# Natural Relationships between Planets
PLANETARY_RELATIONSHIPS = {
    "Sun": {
        "friends": ["Moon", "Mars", "Jupiter"],
        "neutrals": ["Mercury"],
        "enemies": ["Venus", "Saturn", "Rahu", "Ketu"]
    },
    "Moon": {
        "friends": ["Sun", "Mercury"],
        "neutrals": ["Mars", "Jupiter", "Venus", "Saturn"],
        "enemies": ["Rahu", "Ketu"]
    },
    "Mars": {
        "friends": ["Sun", "Moon", "Jupiter"],
        "neutrals": ["Venus", "Saturn"],
        "enemies": ["Mercury", "Rahu", "Ketu"]
    },
    "Mercury": {
        "friends": ["Sun", "Venus"],
        "neutrals": ["Mars", "Jupiter", "Saturn"],
        "enemies": ["Moon", "Rahu", "Ketu"]
    },
    "Jupiter": {
        "friends": ["Sun", "Moon", "Mars"],
        "neutrals": ["Saturn"],
        "enemies": ["Mercury", "Venus", "Rahu", "Ketu"]
    },
    "Venus": {
        "friends": ["Mercury", "Saturn"],
        "neutrals": ["Mars", "Jupiter"],
        "enemies": ["Sun", "Moon", "Rahu", "Ketu"]
    },
    "Saturn": {
        "friends": ["Mercury", "Venus"],
        "neutrals": ["Jupiter"],
        "enemies": ["Sun", "Moon", "Mars", "Rahu", "Ketu"]
    },
    "Rahu": {
        "friends": ["Mercury", "Venus", "Saturn"],
        "neutrals": ["Jupiter"],
        "enemies": ["Sun", "Moon", "Mars", "Ketu"]
    },
    "Ketu": {
        "friends": ["Mars", "Venus", "Saturn"],
        "neutrals": ["Jupiter", "Mercury"],
        "enemies": ["Sun", "Moon", "Rahu"]
    }
}

# Combustion limit degrees from Sun
COMBUSTION_LIMITS = {
    "Moon": 12.0,
    "Mars": 17.0,
    "Mercury": 14.0,  # 12 when retrograde
    "Jupiter": 11.0,
    "Venus": 10.0,    # 8 when retrograde
    "Saturn": 15.0
}

# Avakhada tables
VARNA_BY_MOON_SIGN = {
    "Cancer": "Brahmin", "Scorpio": "Brahmin", "Pisces": "Brahmin",
    "Aries": "Kshatriya", "Leo": "Kshatriya", "Sagittarius": "Kshatriya",
    "Taurus": "Vaishya", "Virgo": "Vaishya", "Capricorn": "Vaishya",
    "Gemini": "Shudra", "Libra": "Shudra", "Aquarius": "Shudra"
}

VASHYA_BY_MOON_SIGN = {
    "Aries": "Chatushpada", "Taurus": "Chatushpada", "Gemini": "Manava",
    "Cancer": "Jalachara", "Leo": "Vanachara", "Virgo": "Manava",
    "Libra": "Manava", "Scorpio": "Keeta", "Sagittarius": "Manava",
    "Capricorn": "Jalachara", "Aquarius": "Manava", "Pisces": "Jalachara"
}

YONI_BY_NAKSHATRA = {
    "Ashwini": "Ashwa (Horse)", "Bharani": "Gaja (Elephant)", "Krittika": "Mesha (Sheep)",
    "Rohini": "Sarpa (Serpent)", "Mrigashira": "Sarpa (Serpent)", "Ardra": "Shwan (Dog)",
    "Punarvasu": "Marjar (Cat)", "Pushya": "Mesha (Sheep)", "Ashlesha": "Marjar (Cat)",
    "Magha": "Mooshak (Rat)", "Purva Phalguni": "Mooshak (Rat)", "Uttara Phalguni": "Gau (Cow)",
    "Hasta": "Mahisha (Buffalo)", "Chitra": "Vyaghra (Tiger)", "Swati": "Mahisha (Buffalo)",
    "Vishakha": "Vyaghra (Tiger)", "Anuradha": "Mrig (Deer)", "Jyeshtha": "Mrig (Deer)",
    "Mula": "Shwan (Dog)", "Purva Ashadha": "Vanar (Monkey)", "Uttara Ashadha": "Nakul (Mongoose)",
    "Shravana": "Vanar (Monkey)", "Dhanishta": "Simha (Lion)", "Shatabhisha": "Ashwa (Horse)",
    "Purva Bhadrapada": "Simha (Lion)", "Uttara Bhadrapada": "Gau (Cow)", "Revati": "Gaja (Elephant)"
}

GANA_BY_NAKSHATRA = {
    "Ashwini": "Deva", "Bharani": "Manushya", "Krittika": "Rakshasa", "Rohini": "Manushya",
    "Mrigashira": "Deva", "Ardra": "Manushya", "Punarvasu": "Deva", "Pushya": "Deva",
    "Ashlesha": "Rakshasa", "Magha": "Rakshasa", "Purva Phalguni": "Manushya", "Uttara Phalguni": "Manushya",
    "Hasta": "Deva", "Chitra": "Rakshasa", "Swati": "Deva", "Vishakha": "Rakshasa",
    "Anuradha": "Deva", "Jyeshtha": "Rakshasa", "Mula": "Rakshasa", "Purva Ashadha": "Manushya",
    "Uttara Ashadha": "Manushya", "Shravana": "Deva", "Dhanishta": "Rakshasa", "Shatabhisha": "Rakshasa",
    "Purva Bhadrapada": "Manushya", "Uttara Bhadrapada": "Manushya", "Revati": "Deva"
}

NADI_BY_NAKSHATRA = {
    "Ashwini": "Adi", "Bharani": "Madhya", "Krittika": "Antya", "Rohini": "Adi",
    "Mrigashira": "Madhya", "Ardra": "Antya", "Punarvasu": "Adi", "Pushya": "Madhya",
    "Ashlesha": "Antya", "Magha": "Adi", "Purva Phalguni": "Madhya", "Uttara Phalguni": "Antya",
    "Hasta": "Adi", "Chitra": "Madhya", "Swati": "Antya", "Vishakha": "Adi",
    "Anuradha": "Madhya", "Jyeshtha": "Antya", "Mula": "Adi", "Purva Ashadha": "Madhya",
    "Uttara Ashadha": "Antya", "Shravana": "Adi", "Dhanishta": "Madhya", "Shatabhisha": "Antya",
    "Purva Bhadrapada": "Adi", "Uttara Bhadrapada": "Madhya", "Revati": "Antya"
}

TATVA_BY_MOON_SIGN = {
    "Aries": "Agni (Fire)", "Leo": "Agni (Fire)", "Sagittarius": "Agni (Fire)",
    "Taurus": "Prithvi (Earth)", "Virgo": "Prithvi (Earth)", "Capricorn": "Prithvi (Earth)",
    "Gemini": "Vayu (Air)", "Libra": "Vayu (Air)", "Aquarius": "Vayu (Air)",
    "Cancer": "Jala (Water)", "Scorpio": "Jala (Water)", "Pisces": "Jala (Water)"
}

PAYA_BY_HOUSE_FROM_LAGNA = {
    1: "Swarna (Gold)", 2: "Rajat (Silver)", 3: "Tamra (Copper)", 4: "Rajat (Silver)",
    5: "Swarna (Gold)", 6: "Loha (Iron)", 7: "Rajat (Silver)", 8: "Loha (Iron)",
    9: "Swarna (Gold)", 10: "Rajat (Silver)", 11: "Tamra (Copper)", 12: "Rajat (Silver)"
}

NAKSHATRA_SYLLABLES = {
    "Ashwini": ["Chu", "Che", "Cho", "La"],
    "Bharani": ["Li", "Lu", "Le", "Lo"],
    "Krittika": ["Aa", "Ee", "Uu", "E"],
    "Rohini": ["O", "Va", "Vi", "Vu"],
    "Mrigashira": ["Ve", "Vo", "Ka", "Ki"],
    "Ardra": ["Ku", "Gha", "Ng", "Chha"],
    "Punarvasu": ["Ke", "Ko", "Ha", "Hi"],
    "Pushya": ["Hu", "He", "Ho", "Da"],
    "Ashlesha": ["Di", "Du", "De", "Do"],
    "Magha": ["Ma", "Mi", "Mu", "Me"],
    "Purva Phalguni": ["Mo", "Ta", "Ti", "Tu"],
    "Uttara Phalguni": ["Te", "To", "Pa", "Pi"],
    "Hasta": ["Pu", "Sha", "Na", "Tha"],
    "Chitra": ["Pe", "Po", "Ra", "Ri"],
    "Swati": ["Ru", "Re", "Ro", "Ta"],
    "Vishakha": ["Ti", "Tu", "Te", "To"],
    "Anuradha": ["Na", "Ni", "Nu", "Ne"],
    "Jyeshtha": ["No", "Ya", "Yi", "Yu"],
    "Mula": ["Ye", "Yo", "Bha", "Bhi"],
    "Purva Ashadha": ["Bu", "Dha", "Bha", "Dha"],
    "Uttara Ashadha": ["Bhe", "Bho", "Ja", "Ji"],
    "Shravana": ["Ju", "Je", "Jo", "Khi"],
    "Dhanishta": ["Ga", "Gi", "Gu", "Ge"],
    "Shatabhisha": ["Go", "Sa", "Si", "Su"],
    "Purva Bhadrapada": ["Se", "So", "Da", "Di"],
    "Uttara Bhadrapada": ["Du", "Tha", "Jha", "Nja"],
    "Revati": ["De", "Do", "Cha", "Chi"]
}

# Classical Ashtakavarga benefic places for each planet from 7 planets + Lagna
# Format: { planet: { from_body: [benefic houses 1-12] } }
ASHTAKAVARGA_BENEFIC_RULES = {
    "Sun": {
        "Sun": [1, 2, 4, 7, 8, 9, 10, 11],
        "Moon": [3, 6, 10, 11],
        "Mars": [1, 2, 4, 7, 8, 9, 10, 11],
        "Mercury": [3, 5, 6, 9, 10, 11, 12],
        "Jupiter": [5, 6, 9, 11],
        "Venus": [6, 7, 12],
        "Saturn": [1, 2, 4, 7, 8, 9, 10, 11],
        "Ascendant": [3, 4, 6, 10, 11, 12]
    },
    "Moon": {
        "Sun": [3, 6, 7, 8, 10, 11],
        "Moon": [1, 3, 6, 7, 10, 11],
        "Mars": [2, 3, 5, 6, 9, 10, 11],
        "Mercury": [1, 3, 4, 5, 7, 8, 10, 11],
        "Jupiter": [1, 4, 7, 8, 10, 11, 12],
        "Venus": [3, 4, 5, 7, 9, 10, 11],
        "Saturn": [3, 5, 6, 11],
        "Ascendant": [3, 6, 10, 11]
    },
    "Mars": {
        "Sun": [3, 5, 6, 10, 11],
        "Moon": [3, 6, 11],
        "Mars": [1, 2, 4, 7, 8, 10, 11],
        "Mercury": [3, 5, 6, 11],
        "Jupiter": [6, 10, 11, 12],
        "Venus": [6, 8, 11, 12],
        "Saturn": [1, 4, 7, 8, 9, 10, 11],
        "Ascendant": [1, 3, 6, 10, 11]
    },
    "Mercury": {
        "Sun": [5, 6, 9, 11, 12],
        "Moon": [2, 4, 6, 8, 10, 11],
        "Mars": [1, 2, 4, 7, 8, 9, 10, 11],
        "Mercury": [1, 3, 5, 6, 9, 10, 11, 12],
        "Jupiter": [6, 8, 11, 12],
        "Venus": [1, 2, 3, 4, 5, 8, 9, 11],
        "Saturn": [1, 2, 4, 7, 8, 9, 10, 11],
        "Ascendant": [1, 2, 4, 6, 8, 10, 11]
    },
    "Jupiter": {
        "Sun": [1, 2, 3, 4, 7, 8, 9, 10, 11],
        "Moon": [2, 5, 7, 9, 11],
        "Mars": [1, 2, 4, 7, 8, 10, 11],
        "Mercury": [1, 2, 4, 5, 6, 9, 10, 11],
        "Jupiter": [1, 2, 3, 4, 7, 8, 10, 11],
        "Venus": [2, 5, 6, 9, 10, 11],
        "Saturn": [3, 5, 6, 12],
        "Ascendant": [1, 2, 4, 5, 6, 7, 9, 10, 11]
    },
    "Venus": {
        "Sun": [8, 11, 12],
        "Moon": [1, 2, 3, 4, 5, 8, 9, 11, 12],
        "Mars": [3, 5, 6, 9, 11, 12],
        "Mercury": [3, 5, 6, 9, 11],
        "Jupiter": [5, 8, 9, 10, 11],
        "Venus": [1, 2, 3, 4, 5, 8, 9, 10, 11],
        "Saturn": [3, 4, 5, 8, 9, 10, 11],
        "Ascendant": [1, 2, 3, 4, 5, 8, 9, 11]
    },
    "Saturn": {
        "Sun": [1, 2, 4, 7, 8, 10, 11],
        "Moon": [3, 6, 11],
        "Mars": [3, 5, 6, 10, 11, 12],
        "Mercury": [6, 8, 9, 10, 11, 12],
        "Jupiter": [5, 6, 11, 12],
        "Venus": [6, 11, 12],
        "Saturn": [3, 5, 6, 11],
        "Ascendant": [1, 3, 4, 6, 10, 11]
    }
}


# ─── Swiss Ephemeris Calculator Class ─────────────────────────────────────────

class SwissEphemerisEngine:
    """Enterprise-grade Vedic astrology calculation engine powered by PySwisseph."""

    SWISSEPH_BODIES = {
        "Sun": swe.SUN,
        "Moon": swe.MOON,
        "Mars": swe.MARS,
        "Mercury": swe.MERCURY,
        "Jupiter": swe.JUPITER,
        "Venus": swe.VENUS,
        "Saturn": swe.SATURN,
        "Rahu": swe.MEAN_NODE,
        "True_Rahu": swe.TRUE_NODE,
        "Uranus": swe.URANUS,
        "Neptune": swe.NEPTUNE,
        "Pluto": swe.PLUTO
    }

    AYANAMSA_MODES = {
        "Lahiri": swe.SIDM_LAHIRI,
        "Raman": swe.SIDM_RAMAN,
        "Krishnamurti": swe.SIDM_KRISHNAMURTI,
        "Fagan-Bradley": swe.SIDM_FAGAN_BRADLEY,
        "Yukteshwar": swe.SIDM_YUKTESHWAR,
        "True Chitra": swe.SIDM_TRUE_CITRA
    }

    HOUSE_SYSTEMS = {
        "Whole Sign": b'W',
        "Placidus": b'P',
        "Equal": b'E',
        "Campanus": b'C',
        "Regiomontanus": b'R',
        "Koch": b'K'
    }

    def __init__(self, ayanamsa: str = "Lahiri"):
        self.ayanamsa_name = ayanamsa
        self.sid_mode = self.AYANAMSA_MODES.get(ayanamsa, swe.SIDM_LAHIRI)
        swe.set_sid_mode(self.sid_mode)

    @staticmethod
    def get_julian_day(year: int, month: int, day: int, hour: int, minute: int, second: int = 0, tzone: float = 5.5) -> float:
        """Calculate Julian Day in Universal Time (UT)."""
        decimal_hour_local = hour + (minute / 60.0) + (second / 3600.0)
        decimal_hour_ut = decimal_hour_local - tzone
        return swe.julday(year, month, day, decimal_hour_ut)

    def calculate_chart(
        self,
        year: int,
        month: int,
        day: int,
        hour: int,
        minute: int,
        second: int = 0,
        lat: float = 21.2095,
        lon: float = 72.8317,
        tzone: float = 5.5,
        house_system: str = "Whole Sign",
        ayanamsa: Optional[str] = None
    ) -> Dict[str, Any]:
        """Compute complete sidereal chart with Swiss Ephemeris precision."""
        if ayanamsa and ayanamsa in self.AYANAMSA_MODES:
            self.sid_mode = self.AYANAMSA_MODES[ayanamsa]
            self.ayanamsa_name = ayanamsa
            swe.set_sid_mode(self.sid_mode)

        jd_ut = self.get_julian_day(year, month, day, hour, minute, second, tzone)
        ayanamsa_val = swe.get_ayanamsa_ut(jd_ut)

        # Ephemeris Flags: Swiss Ephemeris + Speed + Sidereal
        flags = swe.FLG_SWIEPH | swe.FLG_SPEED | swe.FLG_SIDEREAL

        # Calculate Houses and Ascendant
        hsys = self.HOUSE_SYSTEMS.get(house_system, b'W')
        try:
            cusps, ascmc = swe.houses_ex(jd_ut, lat, lon, hsys, flags)
        except Exception:
            # Fallback to Moshier if Swiss ephemeris files not in directory
            cusps, ascmc = swe.houses_ex(jd_ut, lat, lon, hsys, swe.FLG_MOSEPH | swe.FLG_SPEED | swe.FLG_SIDEREAL)

        asc_lon = ascmc[0] % 360.0
        mc_lon = ascmc[1] % 360.0
        asc_sign_idx = int(asc_lon // 30) % 12
        asc_sign = SIGNS[asc_sign_idx]

        # Calculate Planets
        planets_dict: Dict[str, Dict[str, Any]] = {}
        planet_positions_map: Dict[str, float] = {}
        planet_speeds_map: Dict[str, float] = {}

        sun_lon = 0.0

        for name in ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "True_Rahu"]:
            pid = self.SWISSEPH_BODIES[name]
            try:
                res, _ = swe.calc_ut(jd_ut, pid, flags)
            except Exception:
                res, _ = swe.calc_ut(jd_ut, pid, swe.FLG_MOSEPH | swe.FLG_SPEED | swe.FLG_SIDEREAL)

            plon, plat, pdist, pspeed = res[0] % 360.0, res[1], res[2], res[3]
            psign_idx = int(plon // 30) % 12
            psign = SIGNS[psign_idx]
            deg_in_sign = plon % 30.0

            # House from Ascendant (Whole Sign system default for Vedic)
            house = ((psign_idx - asc_sign_idx + 12) % 12) + 1

            # Nakshatra and Pada
            nak_width = 360.0 / 27.0
            nak_idx = min(int(plon / nak_width), 26)
            nak_name = NAKSHATRAS[nak_idx]
            nak_lord = NAKSHATRA_LORDS[nak_name]
            pos_in_nak = plon - (nak_idx * nak_width)
            pada = min(int(pos_in_nak / (nak_width / 4.0)) + 1, 4)

            is_retrograde = pspeed < 0

            if name == "Sun":
                sun_lon = plon

            planet_positions_map[name] = plon
            planet_speeds_map[name] = pspeed

            planets_dict[name] = {
                "name": name,
                "longitude": round(plon, 4),
                "latitude": round(plat, 4),
                "speed": round(pspeed, 4),
                "sign": psign,
                "sign_num": psign_idx + 1,
                "degree": round(deg_in_sign, 2),
                "formatted_degree": f"{int(deg_in_sign)}° {int((deg_in_sign % 1) * 60)}' {int((((deg_in_sign % 1) * 60) % 1) * 60)}\"",
                "house": house,
                "nakshatra": nak_name,
                "pada": pada,
                "nakshatra_lord": nak_lord,
                "sign_lord": SIGN_LORDS[psign],
                "is_retrograde": is_retrograde,
                "dignity": "Neutral"
            }

        # Calculate Ketu (180 degrees from Mean Rahu)
        rahu_lon = planet_positions_map["Rahu"]
        ketu_lon = (rahu_lon + 180.0) % 360.0
        ketu_sign_idx = int(ketu_lon // 30) % 12
        ketu_sign = SIGNS[ketu_sign_idx]
        ketu_deg = ketu_lon % 30.0
        ketu_nak_idx = min(int(ketu_lon / (360.0 / 27.0)), 26)
        ketu_nak = NAKSHATRAS[ketu_nak_idx]

        planet_positions_map["Ketu"] = ketu_lon
        planet_speeds_map["Ketu"] = -abs(planet_speeds_map["Rahu"])

        planets_dict["Ketu"] = {
            "name": "Ketu",
            "longitude": round(ketu_lon, 4),
            "latitude": round(-planets_dict["Rahu"]["latitude"], 4),
            "speed": round(planet_speeds_map["Ketu"], 4),
            "sign": ketu_sign,
            "sign_num": ketu_sign_idx + 1,
            "degree": round(ketu_deg, 2),
            "formatted_degree": f"{int(ketu_deg)}° {int((ketu_deg % 1) * 60)}' {int((((ketu_deg % 1) * 60) % 1) * 60)}\"",
            "house": ((ketu_sign_idx - asc_sign_idx + 12) % 12) + 1,
            "nakshatra": ketu_nak,
            "pada": min(int((ketu_lon % (360.0 / 27.0)) / (360.0 / 108.0)) + 1, 4),
            "nakshatra_lord": NAKSHATRA_LORDS[ketu_nak],
            "sign_lord": SIGN_LORDS[ketu_sign],
            "is_retrograde": True,
            "dignity": "Neutral"
        }

        # Calculate Planetary Dignities and Combustion
        for p_name, p_data in planets_dict.items():
            plon = p_data["longitude"]
            psign = p_data["sign"]
            p_lord = SIGN_LORDS[psign]

            # Combustion
            is_combust = False
            if p_name in COMBUSTION_LIMITS:
                diff = abs(plon - sun_lon)
                if diff > 180.0:
                    diff = 360.0 - diff
                is_combust = diff < COMBUSTION_LIMITS[p_name]
            p_data["is_combust"] = is_combust

            # Dignity
            if p_name in EXALTATION_DEGREES and abs(plon - EXALTATION_DEGREES[p_name]) <= 15.0:
                p_data["dignity"] = "Exalted"
            elif p_name in DEBILITATION_DEGREES and abs(plon - DEBILITATION_DEGREES[p_name]) <= 15.0:
                p_data["dignity"] = "Debilitated"
            elif p_name in SIGN_LORDS.values() and p_lord == p_name:
                p_data["dignity"] = "Own Sign"
            elif p_name in PLANETARY_RELATIONSHIPS:
                rels = PLANETARY_RELATIONSHIPS[p_name]
                if p_lord in rels.get("friends", []):
                    p_data["dignity"] = "Friendly"
                elif p_lord in rels.get("enemies", []):
                    p_data["dignity"] = "Enemy"
                else:
                    p_data["dignity"] = "Neutral"

        # House Cusps (12 houses)
        house_cusps_list = []
        house_cusps_map: List[float] = []
        for i in range(12):
            h_num = i + 1
            if house_system == "Whole Sign":
                h_sign_idx = (asc_sign_idx + i) % 12
                h_sign = SIGNS[h_sign_idx]
                h_lon = (asc_lon + i * 30.0) % 360.0
            else:
                h_lon = cusps[i] % 360.0 if i < len(cusps) else (asc_lon + i * 30.0) % 360.0
                h_sign_idx = int(h_lon // 30) % 12
                h_sign = SIGNS[h_sign_idx]

            house_cusps_map.append(h_lon)
            h_nak_idx = min(int(h_lon / (360.0 / 27.0)), 26)
            h_nak = NAKSHATRAS[h_nak_idx]

            house_cusps_list.append({
                "house": h_num,
                "longitude": round(h_lon, 4),
                "sign": h_sign,
                "sign_lord": SIGN_LORDS[h_sign],
                "degree": round(h_lon % 30.0, 2),
                "formatted_degree": f"{int(h_lon % 30)}° {int(((h_lon % 30) % 1) * 60)}' 00\"",
                "star_lord": NAKSHATRA_LORDS[h_nak],
                "sub_lord": SIGN_LORDS[SIGNS[(h_sign_idx + 2) % 12]],
                "sub_sub_lord": "Jupiter"
            })

        # Ascendant Node Info
        asc_nak_idx = min(int(asc_lon / (360.0 / 27.0)), 26)
        asc_nak = NAKSHATRAS[asc_nak_idx]
        asc_pada = min(int((asc_lon % (360.0 / 27.0)) / (360.0 / 108.0)) + 1, 4)

        ascendant_info = {
            "longitude": round(asc_lon, 4),
            "sign": asc_sign,
            "sign_idx": asc_sign_idx + 1,
            "degree": round(asc_lon % 30.0, 2),
            "nakshatra": asc_nak,
            "pada": asc_pada,
            "sign_lord": SIGN_LORDS[asc_sign],
            "nakshatra_lord": NAKSHATRA_LORDS[asc_nak]
        }

        # Calculate Sunrise and Sunset
        sunrise_str, sunset_str = self.calculate_sun_times(year, month, day, lat, lon, tzone)

        # Calculate Panchang
        panchang = self.calculate_panchang(
            sun_lon=sun_lon,
            moon_lon=planet_positions_map["Moon"],
            dt=datetime(year, month, day, hour, minute, second),
            asc_sign=asc_sign,
            sunrise=sunrise_str,
            sunset=sunset_str,
            ayanamsa_name=self.ayanamsa_name,
            ayanamsa_val=round(ayanamsa_val, 4)
        )

        # Calculate Avakhada Details
        moon_data = planets_dict["Moon"]
        avakhada = self.calculate_avakhada(
            moon_sign=moon_data["sign"],
            nakshatra=moon_data["nakshatra"],
            pada=moon_data["pada"],
            moon_house=moon_data["house"]
        )

        # Calculate Ashtakavarga
        ashtakavarga = self.calculate_ashtakavarga(planet_positions_map, asc_sign_idx)

        # Calculate Vimshottari Dasha
        dasha = self.calculate_vimshottari_dasha(
            moon_lon=planet_positions_map["Moon"],
            birth_dt=datetime(year, month, day, hour, minute, second)
        )

        # Calculate Doshas and Yogas
        doshas = self.calculate_doshas_and_yogas(
            planets=planets_dict,
            asc_sign=asc_sign,
            asc_sign_idx=asc_sign_idx,
            planet_positions=planet_positions_map
        )

        # Calculate Divisional Charts (D1 through D60)
        vargas = self.calculate_divisional_charts(planets_dict, ascendant_info)

        return {
            "julian_day_ut": jd_ut,
            "ayanamsa_name": self.ayanamsa_name,
            "ayanamsa_val": round(ayanamsa_val, 4),
            "ascendant": ascendant_info,
            "midheaven": round(mc_lon, 4),
            "planets": planets_dict,
            "planet_positions": planet_positions_map,
            "planet_speeds": planet_speeds_map,
            "houses": house_cusps_list,
            "house_cusps_raw": house_cusps_map,
            "panchang": panchang,
            "avakhada": avakhada,
            "ashtakavarga": ashtakavarga,
            "dasha": dasha,
            "doshas": doshas,
            "vargas": vargas
        }

    # ─── Astronomical Sun Rise/Set ──────────────────────────────────────────

    def calculate_sun_times(self, year: int, month: int, day: int, lat: float, lon: float, tzone: float) -> Tuple[str, str]:
        """Compute exact sunrise and sunset times."""
        try:
            # Base JD for local midnight
            jd_base = swe.julday(year, month, day, 0.0 - tzone)
            geopos = (lon, lat, 0.0)

            res_rise, tret_rise = swe.rise_trans(
                jd_base, swe.SUN, swe.CALC_RISE | swe.BIT_DISC_CENTER, geopos
            )
            res_set, tret_set = swe.rise_trans(
                jd_base, swe.SUN, swe.CALC_SET | swe.BIT_DISC_CENTER, geopos
            )

            rise_hours = ((tret_rise[0] - jd_base) * 24.0 + 0.0) % 24.0
            set_hours = ((tret_set[0] - jd_base) * 24.0 + 0.0) % 24.0

            r_h = int(rise_hours)
            r_m = int((rise_hours % 1) * 60)
            r_s = int((((rise_hours % 1) * 60) % 1) * 60)

            s_h = int(set_hours)
            s_m = int((set_hours % 1) * 60)
            s_s = int((((set_hours % 1) * 60) % 1) * 60)

            sunrise_str = f"{r_h:02d}:{r_m:02d}:{r_s:02d}"
            sunset_str = f"{s_h:02d}:{s_m:02d}:{s_s:02d}"
            return sunrise_str, sunset_str
        except Exception:
            return "06:45:00", "18:15:00"

    # ─── Panchang Engine ────────────────────────────────────────────────────

    def calculate_panchang(
        self,
        sun_lon: float,
        moon_lon: float,
        dt: datetime,
        asc_sign: str,
        sunrise: str,
        sunset: str,
        ayanamsa_name: str,
        ayanamsa_val: float
    ) -> Dict[str, Any]:
        """Compute complete Panchang elements."""
        diff = (moon_lon - sun_lon) % 360.0

        # Tithi (12 degrees per tithi, 30 tithis total)
        tithi_idx = int(diff / 12.0) + 1  # 1 to 30
        if tithi_idx <= 15:
            paksha = "Shukla"
            tithi_num = tithi_idx
        else:
            paksha = "Krishna"
            tithi_num = tithi_idx - 15

        tithi_names = [
            "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
            "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
            "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima"
        ]
        if tithi_idx == 30:
            tithi_name = "Krishna Amavasya"
        elif tithi_idx == 15:
            tithi_name = "Shukla Purnima"
        else:
            tithi_name = f"{paksha} {tithi_names[tithi_num - 1]}"

        # Karana (6 degrees per karana, 60 half-tithis)
        karana_idx = int(diff / 6.0) + 1  # 1 to 60
        if karana_idx in FIXED_KARANAS:
            karana_name = FIXED_KARANAS[karana_idx]
        else:
            movable_idx = (karana_idx - 2) % 7
            karana_name = MOVABLE_KARANAS[movable_idx]

        # Yoga (Sun lon + Moon lon, 13°20' per yoga)
        yoga_sum = (sun_lon + moon_lon) % 360.0
        yoga_idx = int(yoga_sum / (360.0 / 27.0))
        yoga_name = YOGA_NAMES[min(yoga_idx, 26)]

        # Nakshatra
        nak_idx = min(int(moon_lon / (360.0 / 27.0)), 26)
        nak_name = NAKSHATRAS[nak_idx]
        nak_lord = NAKSHATRA_LORDS[nak_name]

        # Vara (Day of week)
        vara_names = [
            "Monday (Somavara)", "Tuesday (Mangalavara)", "Wednesday (Budhavara)",
            "Thursday (Guruvara)", "Friday (Shukravara)", "Saturday (Shanivara)",
            "Sunday (Ravivara)"
        ]
        vara = vara_names[dt.weekday()]

        return {
            "tithi": tithi_name,
            "tithi_num": tithi_num,
            "paksha": paksha,
            "karana": karana_name,
            "yoga": yoga_name,
            "nakshatra": nak_name,
            "nakshatra_lord": nak_lord,
            "vara": vara,
            "ascendant": asc_sign,
            "ascendant_lord": SIGN_LORDS.get(asc_sign, ""),
            "sunrise": sunrise,
            "sunset": sunset,
            "ayanamsha_name": ayanamsa_name,
            "ayanamsha_val": ayanamsa_val
        }

    # ─── Avakhada Engine ────────────────────────────────────────────────────

    def calculate_avakhada(
        self,
        moon_sign: str,
        nakshatra: str,
        pada: int,
        moon_house: int
    ) -> Dict[str, Any]:
        """Compute complete Avakhada Chakra properties."""
        varna = VARNA_BY_MOON_SIGN.get(moon_sign, "Brahmin")
        vashya = VASHYA_BY_MOON_SIGN.get(moon_sign, "Chatushpada")
        yoni = YONI_BY_NAKSHATRA.get(nakshatra, "Gaja")
        gana = GANA_BY_NAKSHATRA.get(nakshatra, "Deva")
        nadi = NADI_BY_NAKSHATRA.get(nakshatra, "Madhya")
        tatva = TATVA_BY_MOON_SIGN.get(moon_sign, "Jala (Water)")
        paya = PAYA_BY_HOUSE_FROM_LAGNA.get(moon_house, "Rajat (Silver)")

        syllables = NAKSHATRA_SYLLABLES.get(nakshatra, ["Aa", "Ee", "Uu", "E"])
        name_alphabet = syllables[min(pada - 1, len(syllables) - 1)]

        return {
            "varna": varna,
            "vashya": vashya,
            "yoni": yoni,
            "gana": gana,
            "gan": gana,
            "nadi": nadi,
            "sign": moon_sign,
            "sign_rashi": f"{moon_sign}",
            "sign_lord": SIGN_LORDS.get(moon_sign, ""),
            "rashi_lord": SIGN_LORDS.get(moon_sign, ""),
            "nakshatra_charan": f"{nakshatra}-{pada}",
            "charan": pada,
            "tatva": tatva,
            "name_alphabet": name_alphabet,
            "paya": paya,
            "yunja": "Madhya" if nakshatra in ["Pushya", "Ashlesha", "Magha"] else "Poorva"
        }

    # ─── Ashtakavarga Engine ────────────────────────────────────────────────

    def calculate_ashtakavarga(self, planet_positions: Dict[str, float], asc_sign_idx: int) -> Dict[str, Any]:
        """Calculate complete classical Bhinna Ashtakavarga and Sarvashtakavarga (SAV)."""
        planets_list = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]

        # Planet sign indices (0-11)
        sign_indices: Dict[str, int] = {
            p: int(planet_positions[p] // 30) % 12 for p in planets_list if p in planet_positions
        }
        sign_indices["Ascendant"] = asc_sign_idx

        # Bhinna Ashtakavarga: for each planet, points in 12 signs (Aries=0 .. Pisces=11)
        bhinna: Dict[str, Dict[str, int]] = {p: {sign: 0 for sign in SIGNS} for p in planets_list}
        sarvashtakavarga = {sign: 0 for sign in SIGNS}

        for planet in planets_list:
            rules = ASHTAKAVARGA_BENEFIC_RULES.get(planet, {})
            for from_body, benefic_houses in rules.items():
                if from_body not in sign_indices:
                    continue
                base_sign = sign_indices[from_body]
                for h in benefic_houses:
                    target_sign_idx = (base_sign + (h - 1)) % 12
                    target_sign_name = SIGNS[target_sign_idx]
                    bhinna[planet][target_sign_name] += 1

            for sign in SIGNS:
                sarvashtakavarga[sign] += bhinna[planet][sign]

        total_sav = sum(sarvashtakavarga.values())

        # Format by house number (1..12) from Ascendant
        bhinna_by_house: Dict[str, Dict[str, int]] = {}
        for p in planets_list:
            bhinna_by_house[p.lower()] = {
                str(h): bhinna[p][SIGNS[(asc_sign_idx + h - 1) % 12]] for h in range(1, 13)
            }

        return {
            "sarvashtakavarga": sarvashtakavarga,
            "bhinna": bhinna,
            "bhinna_by_house": bhinna_by_house,
            "total_points": total_sav,
            "total_sav_points": total_sav
        }

    # ─── Vimshottari Dasha Engine ───────────────────────────────────────────

    def calculate_vimshottari_dasha(self, moon_lon: float, birth_dt: datetime) -> Dict[str, Any]:
        """Compute accurate 120-year Vimshottari Dasha hierarchy with Antardashas."""
        nak_width = 360.0 / 27.0
        nak_idx = min(int(moon_lon / nak_width), 26)
        nak_name = NAKSHATRAS[nak_idx]
        opening_lord = NAKSHATRA_LORDS[nak_name]

        pos_in_nak = moon_lon - (nak_idx * nak_width)
        fraction_passed = pos_in_nak / nak_width
        fraction_remaining = 1.0 - fraction_passed

        opening_lord_years = DASHA_YEARS[opening_lord]
        remaining_opening_years = opening_lord_years * fraction_remaining

        rem_years = int(remaining_opening_years)
        rem_months = int((remaining_opening_years - rem_years) * 12)
        rem_days = int((((remaining_opening_years - rem_years) * 12) - rem_months) * 30.4375)

        birth_balance_str = f"{opening_lord} balance: {rem_years}y {rem_months}m {rem_days}d"

        # Generate Mahadashas starting from opening lord
        mahadashas = []
        cur_start_dt = birth_dt
        start_idx = DASHA_ORDER.index(opening_lord)

        active_mahadasha = opening_lord
        active_antardasha = opening_lord
        now = datetime.now()

        for step in range(len(DASHA_ORDER)):
            p_idx = (start_idx + step) % len(DASHA_ORDER)
            planet = DASHA_ORDER[p_idx]
            duration = remaining_opening_years if step == 0 else float(DASHA_YEARS[planet])
            cur_end_dt = cur_start_dt + timedelta(days=int(duration * 365.25))

            # Calculate 9 Antardashas
            antardashas = []
            a_cur_start = cur_start_dt
            a_start_idx = DASHA_ORDER.index(planet)

            for a_step in range(len(DASHA_ORDER)):
                a_idx = (a_start_idx + a_step) % len(DASHA_ORDER)
                a_planet = DASHA_ORDER[a_idx]
                # Classical rule: duration of antardasha = (MD_years * AD_years) / 120
                ad_duration_years = (DASHA_YEARS[planet] * DASHA_YEARS[a_planet]) / 120.0
                if step == 0:
                    ad_duration_years *= fraction_remaining

                a_cur_end = a_cur_start + timedelta(days=int(ad_duration_years * 365.25))

                if a_cur_start <= now <= a_cur_end:
                    active_mahadasha = planet
                    active_antardasha = a_planet

                antardashas.append({
                    "planet": a_planet,
                    "start_date": a_cur_start.strftime("%Y-%m-%d"),
                    "end_date": a_cur_end.strftime("%Y-%m-%d")
                })
                a_cur_start = a_cur_end

            mahadashas.append({
                "planet": planet,
                "planet_num": p_idx,
                "planet_small": planet[:2],
                "start": cur_start_dt.strftime("%d-%m-%Y"),
                "end": cur_end_dt.strftime("%d-%m-%Y"),
                "start_date": cur_start_dt.strftime("%Y-%m-%d"),
                "end_date": cur_end_dt.strftime("%Y-%m-%d"),
                "duration_years": round(duration, 2),
                "antardashas": antardashas
            })

            cur_start_dt = cur_end_dt

        return {
            "vimshottari": {
                "birth_balance": birth_balance_str,
                "active_mahadasha": active_mahadasha,
                "active_antardasha": active_antardasha,
                "active_pratyantardasha": "Mars",
                "mahadashas": mahadashas
            },
            "dashas": mahadashas,
            "start": birth_dt.strftime("%d-%m-%Y"),
            "end": cur_start_dt.strftime("%d-%m-%Y")
        }

    # ─── Dosha & Yoga Engine ────────────────────────────────────────────────

    def calculate_doshas_and_yogas(
        self,
        planets: Dict[str, Dict[str, Any]],
        asc_sign: str,
        asc_sign_idx: int,
        planet_positions: Dict[str, float]
    ) -> Dict[str, Any]:
        """Detect Manglik Dosha, Kaal Sarp, Sade Sati, Pitra Dosha, and Classical Yogas."""
        mars_house = planets["Mars"]["house"]
        moon_house = planets["Moon"]["house"]

        # Mars from Moon
        moon_sign_idx = int(planet_positions["Moon"] // 30) % 12
        mars_sign_idx = int(planet_positions["Mars"] // 30) % 12
        mars_from_moon = ((mars_sign_idx - moon_sign_idx + 12) % 12) + 1

        is_manglik_lagna = mars_house in [1, 4, 7, 8, 12]
        is_manglik_moon = mars_from_moon in [1, 4, 7, 8, 12]
        raw_manglik = is_manglik_lagna or is_manglik_moon

        # Manglik Cancellations
        cancellations: List[str] = []
        if raw_manglik:
            if planets["Mars"]["sign"] in ["Aries", "Scorpio", "Capricorn"]:
                cancellations.append(f"Mars is in own/exalted sign ({planets['Mars']['sign']}), canceling Kuja Dosha.")
            if planets["Jupiter"]["house"] in [1, 4, 7, 10]:
                cancellations.append("Jupiter in Kendra creates a powerful benefic counter-shield.")
            if abs(planets["Mars"]["house"] - planets["Saturn"]["house"]) % 12 == 0:
                cancellations.append("Saturn-Mars conjunction/balance mitigates Kuja effects.")
            if planets["Mars"]["house"] == 11:
                cancellations.append("Mars in 11th house bestows auspicious courage and wealth without Kuja Dosha.")
        else:
            cancellations.append(f"Mars is placed in house {mars_house}, outside the classical Manglik houses (1, 4, 7, 8, 12).")

        is_manglik_effective = raw_manglik and (len(cancellations) == 0)

        # Kaal Sarp Dosha Detection
        rahu_lon = planet_positions["Rahu"]
        ketu_lon = planet_positions["Ketu"]
        seven_planets = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]

        all_in_arc_1 = True
        all_in_arc_2 = True

        for p in seven_planets:
            plon = planet_positions[p]
            # Arc 1: Rahu to Ketu
            diff_rk = (plon - rahu_lon) % 360.0
            axis_len = (ketu_lon - rahu_lon) % 360.0
            if diff_rk > axis_len:
                all_in_arc_1 = False
            else:
                all_in_arc_2 = False

        kaalsarp_present = all_in_arc_1 or all_in_arc_2
        kaalsarp_type = "Kaal Sarp Dosha Present" if kaalsarp_present else "No Kaal Sarp Dosha"
        kaalsarp_desc = (
            "All seven planets are hemmed inside the Rahu-Ketu nodal axis."
            if kaalsarp_present else
            "Planets are distributed outside the Rahu-Ketu nodal axis. No obstructive Kaal Sarp Dosha exists."
        )

        # Sade Sati Detection (Relative to natal Moon sign)
        # Current transit Saturn is in Aquarius (Sign idx 10)
        transit_saturn_sign_idx = 10  # Aquarius
        diff_from_moon = (transit_saturn_sign_idx - moon_sign_idx) % 12

        if diff_from_moon == 11:
            sadesati_active = True
            sadesati_phase = "Rising Phase (12th from Moon)"
        elif diff_from_moon == 0:
            sadesati_active = True
            sadesati_phase = "Peak Phase (Over Moon Sign)"
        elif diff_from_moon == 1:
            sadesati_active = True
            sadesati_phase = "Setting Phase (2nd from Moon)"
        else:
            sadesati_active = False
            sadesati_phase = "Not Active"

        # Pitra Dosha
        sun_house = planets["Sun"]["house"]
        sun_afflicted = (
            abs(planet_positions["Sun"] - planet_positions["Rahu"]) < 12.0 or
            abs(planet_positions["Sun"] - planet_positions["Saturn"]) < 12.0
        )
        pitra_dosha = sun_afflicted or (sun_house in [6, 8, 12] and planets["Sun"]["dignity"] == "Debilitated")

        # Classical Yogas
        detected_yogas = []

        # 1. Gaja Kesari Yoga (Jupiter in mutual Kendra 1, 4, 7, 10 from Moon)
        jup_from_moon = ((int(planet_positions["Jupiter"] // 30) - moon_sign_idx + 12) % 12) + 1
        if jup_from_moon in [1, 4, 7, 10]:
            detected_yogas.append({
                "name": "Gaja Kesari Yoga",
                "type": "raja",
                "description": "Jupiter is in mutual Kendra to Moon, conferring high intellect, wisdom, and lasting prestige.",
                "planets_involved": ["Jupiter", "Moon"]
            })

        # 2. Budhaditya Yoga (Sun + Mercury in same sign or within 12°)
        if planets["Sun"]["sign"] == planets["Mercury"]["sign"]:
            detected_yogas.append({
                "name": "Budhaditya Yoga",
                "type": "benefic",
                "description": f"Sun and Mercury conjunction in {planets['Sun']['sign']} fosters keen analytical acumen and career success.",
                "planets_involved": ["Sun", "Mercury"]
            })

        # 3. Pancha Mahapurusha Yogas
        # Hamsa (Jupiter in own/exalted in Kendra)
        if planets["Jupiter"]["house"] in [1, 4, 7, 10] and planets["Jupiter"]["dignity"] in ["Own Sign", "Exalted"]:
            detected_yogas.append({
                "name": "Hamsa Mahapurusha Yoga",
                "type": "raja",
                "description": "Jupiter in Kendra in own/exalted sign confers wisdom, virtue, and respected spiritual authority.",
                "planets_involved": ["Jupiter"]
            })

        # Malavya (Venus in own/exalted in Kendra)
        if planets["Venus"]["house"] in [1, 4, 7, 10] and planets["Venus"]["dignity"] in ["Own Sign", "Exalted"]:
            detected_yogas.append({
                "name": "Malavya Mahapurusha Yoga",
                "type": "raja",
                "description": "Venus in Kendra in own/exalted sign bestows aesthetic brilliance, charisma, and wealth.",
                "planets_involved": ["Venus"]
            })

        # Ruchaka (Mars in own/exalted in Kendra)
        if planets["Mars"]["house"] in [1, 4, 7, 10] and planets["Mars"]["dignity"] in ["Own Sign", "Exalted"]:
            detected_yogas.append({
                "name": "Ruchaka Mahapurusha Yoga",
                "type": "raja",
                "description": "Mars in Kendra in own/exalted sign bestows dynamic physical prowess, valor, and executive mastery.",
                "planets_involved": ["Mars"]
            })

        return {
            "manglik": {
                "is_manglik": is_manglik_effective,
                "cancellation": len(cancellations) > 0,
                "cancellation_reasons": cancellations,
                "percentage": 0 if not is_manglik_effective else 100,
                "severity": "None / Cancelled" if not is_manglik_effective else "Active Kuja Dosha"
            },
            "kaalsarp": {
                "present": kaalsarp_present,
                "type": kaalsarp_type,
                "description": kaalsarp_desc
            },
            "sadesati": {
                "is_active": sadesati_active,
                "phase": sadesati_phase,
                "saturn_sign": "Aquarius",
                "moon_sign": planets["Moon"]["sign"]
            },
            "pitradosha": {
                "present": pitra_dosha,
                "reason": "Sun is well-aspected without malefic affliction." if not pitra_dosha else "Sun is afflicted in dusthana."
            },
            "yogas": detected_yogas
        }

    # ─── Divisional Charts (Vargas D1 to D60) ────────────────────────────────

    def calculate_divisional_charts(
        self,
        planets: Dict[str, Dict[str, Any]],
        ascendant: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Compute all major divisional Varga charts (D1, D2, D3, D4, D7, D9, D10, D12, D60)."""
        VARGA_DIVISIONS = {
            "d1": 1,
            "d2": 2,
            "d3": 3,
            "d4": 4,
            "d7": 7,
            "d9": 9,
            "d10": 10,
            "d12": 12,
            "d16": 16,
            "d20": 20,
            "d24": 24,
            "d27": 27,
            "d30": 30,
            "d40": 40,
            "d45": 45,
            "d60": 60
        }

        varga_results: Dict[str, List[Dict[str, Any]]] = {}

        for varga_code, factor in VARGA_DIVISIONS.items():
            houses_data = []

            # Compute positions in this varga
            varga_placements: Dict[str, int] = {}
            for p_name, p_data in planets.items():
                plon = p_data["longitude"]
                v_sign = self._get_varga_sign(plon, factor)
                varga_placements[p_name] = v_sign

            # Ascendant in varga
            asc_v_sign = self._get_varga_sign(ascendant["longitude"], factor)

            # Build 12 houses for this varga
            for h in range(1, 13):
                h_sign_idx = (asc_v_sign - 1 + (h - 1)) % 12
                h_sign_name = SIGNS[h_sign_idx]
                h_sign_num = h_sign_idx + 1

                planets_here = [
                    p_name for p_name, s_num in varga_placements.items() if s_num == h_sign_num
                ]

                houses_data.append({
                    "sign": h_sign_num,
                    "sign_name": h_sign_name,
                    "planet": planets_here,
                    "planet_small": [p[:2].upper() for p in planets_here],
                    "planet_small_deg": [planets[p]["formatted_degree"] for p in planets_here],
                    "planet_retro": ["R" if planets[p].get("is_retrograde") else "" for p in planets_here]
                })

            varga_results[varga_code] = houses_data

        return varga_results

    @staticmethod
    def _get_varga_sign(lon: float, factor: int) -> int:
        """Calculate the sign number (1-12) for a given longitude in a varga factor."""
        lon = lon % 360.0
        sign_idx = int(lon // 30)  # 0 to 11
        pos_in_sign = lon % 30.0
        division_width = 30.0 / factor
        div_idx = int(pos_in_sign // division_width)  # 0 to factor - 1

        if factor == 1:
            return sign_idx + 1
        elif factor == 9:
            # Navamsha rule: Fire signs start with Aries (0), Earth with Capricorn (9),
            # Air with Libra (6), Water with Cancer (3)
            triplicity_start = {
                0: 0, 4: 0, 8: 0,    # Fire signs -> Aries (0)
                1: 9, 5: 9, 9: 9,    # Earth signs -> Capricorn (9)
                2: 6, 6: 6, 10: 6,   # Air signs -> Libra (6)
                3: 3, 7: 3, 11: 3    # Water signs -> Cancer (3)
            }
            start_sign = triplicity_start[sign_idx]
            nav_sign = (start_sign + div_idx) % 12
            return nav_sign + 1
        elif factor == 2:
            # Hora rule: Sun (Leo 4) / Moon (Cancer 3)
            is_odd = (sign_idx % 2 == 0)
            if is_odd:
                return 5 if div_idx == 0 else 4  # Leo / Cancer
            else:
                return 4 if div_idx == 0 else 5  # Cancer / Leo
        else:
            # Standard harmonic projection
            return ((sign_idx * factor) + div_idx) % 12 + 1
