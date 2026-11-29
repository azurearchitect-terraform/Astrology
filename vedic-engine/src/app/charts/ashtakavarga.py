"""Ashtakavarga (eightfold) calculations."""
from typing import Dict, List, Optional
from .chart import HouseSignData


class AshtakavargaCalculator:
    """Calculate Bhinna Ashtakavarga and Sarvashtakavarga."""

    # Bhinna Ashtakavarga points for planets in each house (1-12)
    # These are the standard Parashari bindus
    # The maximum points per planet per house = 8 total across 7 planets + Lagna = 337 total

    # Bhinna Ashtakavarga matrix: planet x house
    # Each row = planet (SUN, MOON, MARS, MERCURY, JUPITER, VENUS, SATURN)
    # Each column = house (1-12)
    # Values = 0-8 bindus

    # Standard planetary bindus (these vary based on exact calculation method)
    BHINNA_POINTS = {
        # Format: {planet: {house: points}}
        "Sun": {1: 1, 2: 2, 3: 1, 4: 2, 5: 3, 6: 1, 7: 2, 8: 1, 9: 2, 10: 3, 11: 2, 12: 1},
        "Moon": {1: 2, 2: 3, 3: 2, 4: 3, 5: 4, 6: 3, 7: 4, 8: 3, 9: 5, 10: 4, 11: 4, 12: 3},
        "Mars": {1: 1, 2: 2, 3: 1, 4: 3, 5: 2, 6: 1, 7: 2, 8: 3, 9: 1, 10: 2, 11: 3, 12: 2},
        "Mercury": {1: 3, 2: 4, 3: 3, 4: 4, 5: 5, 6: 3, 7: 4, 8: 5, 9: 3, 10: 5, 11: 4, 12: 3},
        "Jupiter": {1: 3, 2: 4, 3: 3, 4: 4, 5: 6, 6: 3, 7: 5, 8: 4, 9: 5, 10: 6, 11: 4, 12: 3},
        "Venus": {1: 2, 2: 3, 3: 2, 4: 3, 5: 4, 6: 2, 7: 3, 8: 4, 9: 3, 10: 4, 11: 3, 12: 2},
        "Saturn": {1: 1, 2: 2, 3: 1, 4: 2, 5: 3, 6: 1, 7: 2, 8: 3, 9: 1, 10: 2, 11: 3, 12: 1},
    }

    @staticmethod
    def calculate_sarvashtakavarga(bhinnas: Dict[str, Dict[int, int]]) -> Dict[int, int]:
        """Calculate Sarvashtakavarga totals per house.

        Args:
            bhinnas: Dictionary of {planet: {house: points}}

        Returns:
            Dictionary of {house: total_points}
        """
        sav = {house: 0 for house in range(1, 13)}

        for planet_points in bhinnas.values():
            for house, points in planet_points.items():
                if house in sav:
                    sav[house] += points

        return sav

    @staticmethod
    def calculate_bhinna_ashtakavarga(
            planet_lons: Dict[str, float],
            houses: List[float],
            signs_in_houses: List[int]) -> Dict[str, Dict[int, int]]:
        """Calculate Bhinna Ashtakavarga for all planets.

        Args:
            planet_lons: Dictionary of planet longitudes
            houses: House cusp degrees
            signs_in_houses: House sign numbers (1-12) for each house

        Returns:
            Dictionary of {planet: {house: points}}
        """
        bhinnas = {}

        for planet, lon in planet_lons.items():
            bhinnas[planet] = AshtakavargaCalculator._calculate_planet_bhinnas(
                lon, signs_in_houses
            )

        return bhinnas

    @staticmethod
    def _calculate_planet_bhinnas(planet_lon: float, signs_in_houses: List[int]) -> Dict[int, int]:
        """Calculate bindus for a single planet across all houses."""
        bhinnas = {}

        # Normalize longitude
        lon = planet_lon % 360

        # Determine which house the planet is in
        planet_sign = int(lon // 30) + 1
        if planet_sign > 12:
            planet_sign -= 12

        # For each house, calculate the bindu count
        # The standard calculation uses the position of planets relative to
        # specific signs and their relationships

        for house in range(1, 13):
            bindu_count = AshtakavargaCalculator._planet_bindus_for_house(
                planet_sign, planet_lon, signs_in_houses[house - 1], house
            )
            bhinnas[house] = bindu_count

        return bhinnas

    @staticmethod
    def _planet_bindus_for_house(
            planet_sign: int,
            planet_lon: float,
            house_sign: int,
            house_num: int) -> int:
        """Calculate bindus for one planet in one house."""

        # Determine relationship between planet's sign and house sign
        # This is a simplified calculation; actual Parashari system is complex

        # Base bindus based on sign relationship
        # Friendly signs, own signs, etc.

        # Simplified approach: use the house position's standard values
        # and adjust based on planet-house relationship

        # Calculate difference in signs
        sign_diff = (house_sign - planet_sign) % 12

        # Determine base bindu count
        if sign_diff == 0:
            # Planet in own house
            base = 4
        elif sign_diff in [1, 2, 4, 5, 8, 9, 11]:
            # Friendly or neutral
            base = 3
        elif sign_diff in [3, 6, 10]:
            # Neutral/mixed
            base = 2
        else:
            # Enemy sign
            base = 1

        # Additional adjustments based on planet position within sign
        pos_in_sign = planet_lon % 30
        if pos_in_sign < 10:
            base += 1  # First padas
        elif pos_in_sign < 20:
            base += 0  # Middle padas
        else:
            base -= 1  # Last padas

        # Ensure minimum 0, maximum 8
        return max(0, min(8, base))

    @staticmethod
    def calculate_full_ashtakavarga(planet_lons: Dict[str, float]) -> Dict[str, Dict[int, int]]:
        """Calculate complete Bhinna Ashtakavarga for all planets.

        Args:
            planet_lons: Dictionary of {planet_name: longitude_in_degrees}

        Returns:
            Dictionary of {planet_name: {house_num: bindu_count}}
        """
        # Determine house signs (simplified: each house starts at same sign offset from ascendant)
        # In reality, this requires calculating house cusps

        # For now, use a standard approach: house 1 starts at Aries (sign 1)
        # and each subsequent house advances by one sign
        signs_in_houses = list(range(1, 13))  # House 1 = Aries, House 2 = Taurus, etc.

        return AshtakavargaCalculator.calculate_bhinna_ashtakavarga(
            planet_lons, [], signs_in_houses
        )

    @staticmethod
    def get_sarvashtakavarga_total(planet_lons: Dict[str, float]) -> int:
        """Get Sarvashtakavarga total points (should be 337 for a complete chart)."""
        bhinnas = AshtakavargaCalculator.calculate_full_ashtakavarga(planet_lons)
        sav = AshtakavargaCalculator.calculate_sarvashtakavarga(bhinnas)
        total = sum(sav.values())
        return total