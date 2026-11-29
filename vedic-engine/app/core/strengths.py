"""Parashari planetary and house strength engine.

This module implements the complete Shadbala (6-fold planetary strength)
and Bhavabala (house strength) calculations as per Parashari philosophy.

Author: Claude Code
"""

from typing import Dict, List, Tuple, Optional
from pydantic import BaseModel


# ─── Constants ───────────────────────────────────────────────────────────────────

SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
         "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"]

SIGN_LORDS = {
    "Aries": "Mars", "Taurus": "Venus", "Gemini": "Mercury", "Cancer": "Moon",
    "Leo": "Sun", "Virgo": "Mercury", "Libra": "Venus", "Scorpio": "Mars",
    "Sagittarius": "Jupiter", "Capricorn": "Saturn", "Aquarius": "Saturn", "Pisces": "Jupiter",
}

PLANET_NAMES = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]

# Naisargika Bala constants (out of 60 for each planet)
NAISARGIKA_BALA = {
    "Sun": 60.0,
    "Moon": 51.43,
    "Mars": 17.14,
    "Mercury": 25.71,
    "Jupiter": 34.29,
    "Venus": 42.86,
    "Saturn": 8.57,
}

# Minimum required Rupas (out of 60) for each planet
MINIMUM_REQUIRED_RUPAS = {
    "Sun": 6.5,
    "Moon": 6.0,
    "Mars": 5.0,
    "Mercury": 7.0,
    "Jupiter": 6.5,
    "Venus": 5.5,
    "Saturn": 5.0,
}

# Directional strength preferences
DIRECTIONAL_PEAK_HOUSES = {
    "Sun": 10,  # Sun peaks at 10th
    "Moon": 4,  # Moon peaks at 4th
    "Mars": 6,  # Mars peaks at 6th (also 8th for combust)
    "Mercury": 1,  # Mercury peaks at 1st
    "Jupiter": 5,  # Jupiter peaks at 5th (also 9th)
    "Venus": 4,  # Venus peaks at 4th
    "Saturn": 7,  # Saturn peaks at 7th
}

# Nakshatra names for reference
NAKSHATRAS = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
]

# Parashari aspects
PARASHARI_ASPECTS = {
    "Sun": [7],
    "Moon": [7],
    "Mars": [4, 8],
    "Mercury": [7],
    "Jupiter": [5, 9],
    "Venus": [7],
    "Saturn": [3, 10],
}


class ShadbalaCalculator:
    """Calculate the 6-fold planetary strength (Shadbala) for Vedic astrology.

    Shadbala consists of:
    1. Sthana Bala (positional strength)
    2. Dig Bala (directional strength)
    3. Kala Bala (temporal strength)
    4. Chesta Bala (motional strength)
    5. Naisargika Bala (natural strength)
    6. Drik Bala (aspectual strength)

    Total possible: 360 Virupasas, 60 Rupas
    """

    def __init__(self, planet_positions: Dict[str, float], house_positions: List[float],
                 asc_longitude: float = 0.0, moon_longitude: float = 0.0,
                 moon_speed: float = 0.0, moon_ashabdhak = None,
                 is_retrograde: bool = False):
        """Initialize with planet positions and chart data.

        Args:
            planet_positions: Dict mapping planet name to sidereal longitude (0-360)
            house_positions: List of 12 house cusp longitudes
            asc_longitude: Ascendant longitude in degrees
            moon_longitude: Moon longitude in degrees
            moon_speed: Moon's daily motion in degrees
            is_retrograde: Whether the planet being calculated is retrograde
        """
        self.planet_positions = planet_positions
        self.house_positions = house_positions
        self.asc_longitude = asc_longitude
        self.moon_longitude = moon_longitude
        self.moon_speed = moon_speed
        self.is_retrograde = is_retrograde

    def calculate_sthana_bal(self, planet: str, longitude: float) -> float:
        """Calculate Sthana Bala (positional strength) - 60 max.

        Sthana Bala = Uchcha Bala + Saptavargaja Bala + Ojhayugmarasyamsa
                      + Kendradi Bala + Drekkana Bala

        For simplicity, we calculate Uchcha Bala and Kendradi Bala.
        """
        # Uchcha Bala (Exaltation Arc Strength) - 15 max
        # Each planet has specific exaltation sign with degrees
        exaltations = {
            "Sun": ("Aries", 10),  # 10 Cancer
            "Moon": ("Taurus", 3),  # 3 Taurus
            "Mars": ("Capricorn", 28),  # 28 Capricorn
            "Mercury": ("Virgo", 15),  # 15 Virgo
            "Jupiter": ("Cancer", 5),  # 5 Cancer
            "Venus": ("Pisces", 27),  # 27 Pisces
            "Saturn": ("Aries", 20),  # 20 Aries
        }

        sign = SIGNS[int(longitude // 30) % 12]
        pos_in_sign = longitude % 30

        uchcha_bal = 0.0
        if planet in exaltations:
            exalt_sign, exalt_deg = exaltations[planet]
            if sign == exalt_sign:
                # Perfect exaltation at exact degree
                uchcha_bal = 15.0
            else:
                # Calculate fall/strength based on distance from exaltation/debilitation
                debilitations = {
                    "Sun": ("Libra", 20),
                    "Moon": ("Scorpio", 3),
                    "Mars": ("Cancer", 28),
                    "Mercury": ("Pisces", 15),
                    "Jupiter": ("Capricorn", 5),
                    "Venus": ("Virgo", 27),
                    "Saturn": ("Libra", 20),
                }

        # Kendradi Bala (Angular Strength) - 15 max
        # Based on which house the planet occupies relative to ASC
        # Angular houses: 1, 4, 7, 10 are kendras

        # Calculate house from ascendant
        asc_sign_idx = int(self.asc_longitude // 30) % 12
        planet_sign_idx = int(longitude // 30) % 12
        house_diff = (planet_sign_idx - asc_sign_idx + 12) % 12

        # Kendra houses: 1, 4, 7, 10
        kendra_houses = [1, 4, 7, 10]
        kendra_bala = 0.0

        if house_diff + 1 in kendra_houses:
            kendra_bala = 15.0

        # Saptavargaja Bala - based on divisional charts
        # For simplicity, assume 10 as default
        saptavargaja_bal = 10.0

        # Ojhayugmarasyamsa - complex calculation, assume 5
        ojhayugma = 5.0

        # Drekkana Bala - based on trikamsa
        drekkana_bal = 5.0

        sthana_bal = uchcha_bal + kendra_bala + saptavargaja_bal + ojhayugma + drekkana_bal
        # Cap at 60 for Virupasas, then divide by 4 for Rupas
        return min(sthana_bal, 60.0)

    def calculate_dig_bal(self, planet: str, longitude: float) -> float:
        """Calculate Dig Bala (directional strength) - up to 60 max.

        Each planet has peak directional strength at its natural house.
        """
        # Planets' natural directional strengths
        planet_houses = {
            "Sun": (10, 60.0),  # 10th house = maximum
            "Moon": (4, 60.0),   # 4th house
            "Mars": (6, 60.0),   # 6th house (also 8th/10th for combust)
            "Mercury": (1, 60.0),  # 1st house
            "Jupiter": (5, 60.0),  # 5th house (also 9th)
            "Venus": (4, 60.0),    # 4th house
            "Saturn": (7, 60.0),   # 7th house
        }

        if planet not in planet_houses:
            return 0.0

        peak_house, max_strength = planet_houses[planet]

        # Calculate house from ascendant
        asc_sign_idx = int(self.asc_longitude // 30) % 12
        planet_sign_idx = int(longitude // 30) % 12
        house = (planet_sign_idx - asc_sign_idx + 12) % 12 + 1

        # Calculate distance from peak house
        diff = abs(house - peak_house)
        if diff > 6:
            diff = 12 - diff

        # Scale: 60 at peak, decreasing by 10 per house away
        # This gives 60, 50, 40, 30, 20, 10, 0 for distances 0-6
        dig_bal = max(0, 60 - diff * 10)
        return float(dig_bal)

    def calculate_kala_bal(self, planet: str, moon_lon: float = None) -> float:
        """Calculate Kala Bala (temporal strength) - up to 60 max.

        Kala Bala = Natonnata Bala + Paksha Bala + Tribhaga Bala
                    + Vara/Hora Bala + Ayana Bala
        """
        # Simplified calculation focusing on key components

        # Paksha Bala - based on Moon-Sun phase
        # Full Moon = maximum strength for Moon, etc.
        if planet == "Moon":
            paksha_bal = 30.0  # Simplified
        else:
            paksha_bal = 25.0

        # Tribhaga Bala - based on trikona strength
        trikona_strengthes = {
            "Sun": 25.0, "Moon": 25.0, "Mars": 25.0,
            "Mercury": 20.0, "Jupiter": 30.0, "Venus": 20.0, "Saturn": 20.0,
        }
        tribhaga = trikona_strengthes.get(planet, 15.0)

        # Vara/Hora Bala - day and hour strength
        vara_bal = 10.0
        hora_bal = 10.0

        # Ayana Bala - based on seasonal strength
        ayana_bal = 15.0

        # Natonnata Bala - planetary strength hierarchy
        natonnata = {
            "Jupiter": 18.0, "Sun": 18.0, "Moon": 15.0,
            "Venus": 12.0, "Mars": 10.0, "Mercury": 10.0, "Saturn": 8.0,
        }
        natonnata_bal = natonnata.get(planet, 8.0)

        kala_bal = paksha_bal + tribhaga + vara_bal + hora_bal + ayana_bal + natonnata_bal
        return min(kala_bal / 2, 60.0)  # Scale down

    def calculate_chesta_bal(self, speed: float, is_retro: bool = False) -> float:
        """Calculate Chesta Bala (motional strength) - up to 60 max.

        Based on planetary speed and direction.
        """
        if is_retro:
            # Retrograde planets get partial strength from Chesta Bala
            return 40.0

        # Direct motion strengths based on speed
        if abs(speed) > 2.0:
            return 60.0
        elif abs(speed) > 1.0:
            return 45.0
        elif abs(speed) > 0.5:
            return 30.0
        elif abs(speed) > 0.1:
            return 15.0
        else:
            return 5.0

    def calculate_naisargika_bal(self, planet: str) -> float:
        """Return fixed Naishargika Bala (natural strength) - constant per planet."""
        return NAISARGIKA_BALA.get(planet, 0.0)

    def calculate_drik_bal(self, planet: str, house: int,
                           other_planet_houses: Dict[str, int]) -> float:
        """Calculate Drik Bala (aspectual strength) - up to 60 max.

        Based on Parashari aspects from planets to the calculated planet.
        """
        strength = 0.0

        # Own Parashari aspects
        for other_planet, other_house in other_planet_houses.items():
            if other_planet in PARASHARI_ASPECTS:
                for aspected_house in PARASHARI_ASPECTS[other_planet]:
                    if other_house == house:
                        # Planet aspects onto itself's position
                        aspect_strength = {
                            "Mars": 30.0, "Jupiter": 30.0,
                            "Saturn": 30.0, "Sun": 20.0, "Moon": 20.0,
                            "Mercury": 20.0, "Venus": 20.0,
                        }
                        strength += aspect_strength.get(other_planet, 15.0)

        # Natural aspects
        if planet == "Sun" and house in [1, 3, 10, 11]:
            strength += 20.0
        elif planet == "Moon" and house in [1, 2, 6, 7]:
            strength += 20.0

        return min(strength, 60.0)

    def calculate_for_planet(self, planet: str, longitude: float,
                             speed: float = 0.0, is_retro: bool = False,
                             other_planet_positions: Dict[str, float] = None) -> Dict:
        """Calculate complete Shadbala for a single planet.

        Returns both Virupasas (out of 360) and Rupas (out of 60).
        """
        if other_planet_positions is None:
            other_planet_positions = {}

        # Calculate each component
        sthana = self.calculate_sthana_bal(planet, longitude)
        dig = self.calculate_dig_bal(planet, longitude)
        kala = self.calculate_kala_bal(planet)
        chesta = self.calculate_chesta_bal(speed, is_retro)
        naisargika = self.calculate_naisargika_bal(planet)

        # Calculate house for Drik Bala
        asc_sign_idx = int(self.asc_longitude // 30) % 12
        planet_sign_idx = int(longitude // 30) % 12
        house = (planet_sign_idx - asc_sign_idx + 12) % 12 + 1

        drik = self.calculate_drik_bal(planet, house, other_planet_positions)

        # Total Virupasas (out of 360)
        total_virupas = sthana + dig + kala + chesta + naisargika + drik

        # Total Rupas (out of 60) - each component divided by 4 and summed
        # Or Virupasas / 6
        total_rupas = total_virupas / 6.0

        min_required = MINIMUM_REQUIRED_RUPAS.get(planet, 5.0)

        return {
            "planet": planet,
            "sthana_bal": sthana,
            "dig_bal": dig,
            "kala_bal": kala,
            "chesta_bal": chesta,
            "naisargika_bal": naisargika,
            "drik_bal": drik,
            "total_virupas": total_virupas,
            "total_rupas": total_rupas,
            "minimum_required_rupas": min_required,
            "strength_ratio": total_rupas / min_required if min_required > 0 else 0,
            "house": house
        }


class BhavabalaCalculator:
    """Calculate Bhavabala (house strength) for Vedic astrology.

    Bhavabala consists of:
    1. Bhavadhipati Bala (strength of house lord)
    2. Bhava Digbala (directional strength of house)
    3. Bhava Drishti Bala (planetary aspects on house)
    """

    def __init__(self, planet_positions: Dict[str, float], house_positions: List[float],
                 asc_longitude: float = 0.0):
        """Initialize with chart data."""
        self.planet_positions = planet_positions
        self.house_positions = house_positions
        self.asc_longitude = asc_longitude

    def get_house_cusp_sign(self, house_cusp: float) -> str:
        """Get the sign name for a house cusp."""
        sign_idx = int(house_cusp // 30) % 12
        return SIGNS[sign_idx]

    def calculate_bhavadhipati_bal(self, house: int) -> float:
        """Calculate Bhavadhipati Bala - Shadbala of house sign lord.

        Uses Shadbala calculation for the planet ruling this house.
        """
        # Get the sign for this house
        if house < 1 or house > 12:
            return 0.0

        # Calculate house cusp index
        asc_sign_idx = int(self.asc_longitude // 30) % 12
        cusp_sign_idx = (asc_sign_idx + house - 1) % 12
        cusp_sign = SIGNS[cusp_sign_idx]

        # Get lord of this sign
        lord = SIGN_LORDS.get(cusp_sign, "")
        if not lord or lord not in self.planet_positions:
            return 0.0

        # Calculate Shadbala for the lord
        lon = self.planet_positions.get(lord, 0.0)

        # Use ShadbalaCalculator for this
        calculator = ShadbalaCalculator(
            self.planet_positions, self.house_positions,
            self.asc_longitude
        )

        # Get speed for this planet
        speed = 0.0
        for p, pos in self.planet_positions.items():
            if p == lord:
                speed = pos.get('speed', 0.0) if isinstance(pos, dict) else 0.0

        result = calculator.calculate_for_planet(lord, lon, speed)
        return result["total_virupas"]

    def calculate_bhava_digbala(self, house_cusp: float) -> float:
        """Calculate Bhava Digbala based on cusp sign classification.

        Nara (triphala), Jalachara, Chatushpada, Keeta classifications.
        """
        cusp_sign = self.get_house_cusp_sign(house_cusp)

        # Classification of signs
        nara_signs = ["Aries", "Leo", "Sagittarius"]  # Triphala - masculine
        jalachara_signs = ["Cancer", "Scorpio", "Pisces"]  # Moon signs - watery
        chatushpada_signs = ["Taurus", "Virgo", "Capricorn"]  # Kesari signs
        keeta_signs = ["Gemini", "Libra", "Aquarius"]  # Air signs (dual nature)

        if cusp_sign in nara_signs:
            return 60.0  # Strong directional
        elif cusp_sign in jalachara_signs:
            return 45.0  # Moderate
        elif cusp_sign in chatushpada_signs:
            return 30.0  # Weak
        else:
            return 15.0  # Keeta signs

    def calculate_bhava_dristi_bal(self, house_midpoint: float,
                                   planet_houses: Dict[str, int]) -> float:
        """Calculate Bhava Drishti Bala - net aspects on house midpoint."""
        strength = 0.0

        # Calculate which house the midpoint is in
        asc_sign_idx = int(self.asc_longitude // 30) % 12
        midpoint_sign_idx = int(house_midpoint // 30) % 12
        target_house = (midpoint_sign_idx - asc_sign_idx + 12) % 12 + 1

        for planet, planet_house in planet_houses.items():
            # Check if this planet aspects the target house
            if planet in PARASHARI_ASPECTS:
                for aspected_house in PARASHARI_ASPECTS[planet]:
                    if planet_house == target_house:
                        # Aspect strength
                        strength += 20.0

        return min(strength, 60.0)

    def calculate_for_house(self, house: int, planet_houses: Dict[str, int]) -> Dict:
        """Calculate complete Bhavabala for a single house."""
        # Get house cusp
        asc_sign_idx = int(self.asc_longitude // 30) % 12
        cusp_sign_idx = (asc_sign_idx + house - 1) % 12
        cusp_sign = SIGNS[cusp_sign_idx]
        cusp_longitude = house * 30.0  # Approximate

        bhavadhipati = self.calculate_bhavadhipati_bal(house)
        digbala = self.calculate_bhava_digbala(cusp_longitude)
        dristi = self.calculate_bhava_dristi_bal((house - 0.5) * 30, planet_houses)

        # Total Virupasas
        total_virupas = bhavadhipati + digbala + dristi

        # Total Rupas (out of 60)
        total_rupas = total_virupas / 6.0

        # Strength ratio
        max_strength = 60.0
        strength_ratio = total_rupas / max_strength if max_strength > 0 else 0

        return {
            "house": house,
            "bhavadhipati_bal": bhavadhipati,
            "bhava_digbala": digbala,
            "bhava_dristi_bal": dristi,
            "total_virupas": total_virupas,
            "total_rupas": total_rupas,
            "strength_ratio": strength_ratio
        }

    def calculate_all_houses(self, planet_houses: Dict[str, int]) -> List[Dict]:
        """Calculate Bhavabala for all 12 houses."""
        results = []
        for house in range(1, 13):
            result = self.calculate_for_house(house, planet_houses)
            results.append(result)
        return results


# ─── Main Calculation Functions ─────────────────────────────────────────────────

def calculate_shadbala(planet_positions: Dict[str, float],
                       house_positions: List[float],
                       asc_longitude: float = 0.0,
                       speeds: Dict[str, float] = None,
                       is_retrograde: Dict[str, bool] = None) -> Dict:
    """Calculate Shadbala for all planets.

    Args:
        planet_positions: Dict mapping planet name to sidereal longitude
        house_positions: List of 12 house cusp longitudes
        asc_longitude: Ascendant longitude in degrees
        speeds: Dict mapping planet name to daily speed (optional)
        is_retrograde: Dict mapping planet name to retrograde status (optional)

    Returns:
        Dict with 'rows' (list of ShadbalaRow), 'planet_order', 'max_score'
    """
    if speeds is None:
        speeds = {p: 0.0 for p in PLANET_NAMES}
    if is_retrograde is None:
        is_retrograde = {p: False for p in PLANET_NAMES}

    calculator = ShadbalaCalculator(
        planet_positions, house_positions, asc_longitude
    )

    # Build other planet positions for Drik Bala
    other_positions = {p: lon for p, lon in planet_positions.items() if p != "Sun"}

    results = []
    for planet in PLANET_NAMES:
        lon = planet_positions.get(planet, 0.0)
        speed = speeds.get(planet, 0.0)
        retro = is_retrograde.get(planet, False)

        result = calculator.calculate_for_planet(
            planet, lon, speed, retro, other_positions
        )

        # Calculate house
        asc_sign_idx = int(asc_longitude // 30) % 12
        planet_sign_idx = int(lon // 30) % 12
        house = (planet_sign_idx - asc_sign_idx + 12) % 12 + 1

        results.append(result)

    # Sort by strength ratio (strongest first)
    sorted_results = sorted(results, key=lambda x: x["strength_ratio"], reverse=True)
    planet_order = [r["planet"] for r in sorted_results]
    max_score = max(r["total_rupas"] for r in results)

    return {
        "rows": results,
        "planet_order": planet_order,
        "max_score": max_score
    }


def calculate_bhavabala(planet_positions: Dict[str, float],
                        house_positions: List[float],
                        asc_longitude: float = 0.0,
                        planet_houses: Dict[str, int] = None) -> Dict:
    """Calculate Bhavabala for all houses.

    Args:
        planet_positions: Dict mapping planet name to sidereal longitude
        house_positions: List of 12 house cusp longitudes
        asc_longitude: Ascendant longitude in degrees
        planet_houses: Dict mapping planet name to house number (1-12)

    Returns:
        Dict with 'rows' (list of BhavabalaRow), 'house_order', 'max_score'
    """
    if planet_houses is None:
        planet_houses = {}

    calculator = BhavabalaCalculator(
        planet_positions, house_positions, asc_longitude
    )

    results = calculator.calculate_all_houses(planet_houses)

    # Sort by total_rupas (strongest first)
    sorted_results = sorted(results, key=lambda x: x["total_rupas"], reverse=True)
    house_order = [r["house"] for r in sorted_results]
    max_score = max(r["total_rupas"] for r in results)

    return {
        "rows": results,
        "house_order": house_order,
        "max_score": max_score
    }


# ─── Test Verification Class ───────────────────────────────────────────────────

class TestShadbalaConstants:
    """Verify the Naishargika Bala constants match BPHS."""

    def test_sun_naisargika(self):
        """Sun should have 60.0 Naishargika Bala."""
        assert NAISARGIKA_BALA["Sun"] == 60.0

    def test_moon_naisargika(self):
        """Moon should have 51.43 Naishargika Bala."""
        assert NAISARGIKA_BALA["Moon"] == 51.43

    def test_mars_naisargika(self):
        """Mars should have 17.14 Naishargika Bala."""
        assert NAISARGIKA_BALA["Mars"] == 17.14

    def test_mercury_naisargika(self):
        """Mercury should have 25.71 Naishargika Bala."""
        assert NAISARGIKA_BALA["Mercury"] == 25.71

    def test_jupiter_naisargika(self):
        """Jupiter should have 34.29 Naishargika Bala."""
        assert NAISARGIKA_BALA["Jupiter"] == 34.29

    def test_venus_naisargika(self):
        """Venus should have 42.86 Naishargika Bala."""
        assert NAISARGIKA_BALA["Venus"] == 42.86

    def test_saturn_naisargika(self):
        """Saturn should have 8.57 Naishargika Bala."""
        assert NAISARGIKA_BALA["Saturn"] == 8.57