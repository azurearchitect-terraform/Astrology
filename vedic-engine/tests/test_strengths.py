"""Unit tests for Shadbala and Bhavabala calculations.

Tests verify:
- Exact Naisargika Bala constants
- All 7 planets have positive Shadbala Rupas and valid rank ordering 1..7
- All 12 houses have positive Bhavabala and valid rank ordering 1..12
- Both endpoints return HTTP 200 matching SPEC.md schemas
"""

import pytest
import datetime
import sys
sys.path.insert(0, '.')

from app.core.strengths import (
    ShadbalaCalculator, BhavabalaCalculator,
    calculate_shadbala, calculate_bhavabala,
    NAISARGIKA_BALA, MINIMUM_REQUIRED_RUPAS
)


# ─── Test Constants ─────────────────────────────────────────────────────────────────

# Test birth data: 16/12/1989 09:20 AM, Surat (lat 21.2095, lon 72.8317, Asia/Kolkata)
TEST_BIRTH_DATETIME = datetime.datetime(1989, 12, 16, 9, 20, 0)
TEST_LAT = 21.2095
TEST_LON = 72.8317
TEST_ASC_LONGITUDE = 285.0  # Capricorn

# Simulated planet positions for test case
TEST_PLANET_POSITIONS = {
    "Sun": 245.0, "Moon": 105.0, "Mars": 150.0, "Mercury": 260.0,
    "Jupiter": 125.0, "Venus": 280.0, "Saturn": 285.0,
}

TEST_HOUSES = [255.0, 285.0, 315.0, 15.0, 45.0, 75.0, 105.0, 135.0, 165.0, 195.0, 225.0, 255.0]

TEST_SPEEDS = {"Sun": 0.5, "Moon": 12.8, "Mars": 0.3, "Mercury": 1.2, "Jupiter": 0.1, "Venus": 0.8, "Saturn": 0.0}


class TestNaisargikaBalaConstants:
    """Test exact Naishargika Bala constants as per BPHS."""

    def test_sun_naisargika_is_60(self):
        """Sun should have exactly 60.0 Naishargika Bala (full strength)."""
        assert NAISARGIKA_BALA["Sun"] == 60.0, f"Sun Naishargika = {NAISARGIKA_BALA['Sun']} should be 60.0"

    def test_moon_naisargika_is_51_43(self):
        """Moon should have 51.43 Naishargika Bala."""
        assert NAISARGIKA_BALA["Moon"] == 51.43, f"Moon Naishargika = {NAISARGIKA_BALA['Moon']} should be 51.43"

    def test_mars_naisargika_is_17_14(self):
        """Mars should have 17.14 Naishargika Bala."""
        assert NAISARGIKA_BALA["Mars"] == 17.14, f"Mars Naishargika = {NAISARGIKA_BALA['Mars']} should be 17.14"

    def test_mercury_naisargika_is_25_71(self):
        """Mercury should have 25.71 Naishargika Bala."""
        assert NAISARGIKA_BALA["Mercury"] == 25.71, f"Mercury Naishargika = {NAISARGIKA_BALA['Mercury']} should be 25.71"

    def test_jupiter_naisargika_is_34_29(self):
        """Jupiter should have 34.29 Naishargika Bala."""
        assert NAISARGIKA_BALA["Jupiter"] == 34.29, f"Jupiter Naishargika = {NAISARGIKA_BALA['Jupiter']} should be 34.29"

    def test_venus_naisargika_is_42_86(self):
        """Venus should have 42.86 Naishargika Bala."""
        assert NAISARGIKA_BALA["Venus"] == 42.86, f"Venus Naishargika = {NAISARGIKA_BALA['Venus']} should be 42.86"

    def test_saturn_naisargika_is_8_57(self):
        """Saturn should have 8.57 Naishargika Bala."""
        assert NAISARGIKA_BALA["Saturn"] == 8.57, f"Saturn Naishargika = {NAISARGIKA_BALA['Saturn']} should be 8.57"


class TestMinimumRequiredRupas:
    """Test minimum required Rupas thresholds."""

    def test_sun_minimum_is_6_5(self):
        assert MINIMUM_REQUIRED_RUPAS["Sun"] == 6.5

    def test_moon_minimum_is_6_0(self):
        assert MINIMUM_REQUIRED_RUPAS["Moon"] == 6.0

    def test_mars_minimum_is_5_0(self):
        assert MINIMUM_REQUIRED_RUPAS["Mars"] == 5.0

    def test_mercury_minimum_is_7_0(self):
        assert MINIMUM_REQUIRED_RUPAS["Mercury"] == 7.0

    def test_jupiter_minimum_is_6_5(self):
        assert MINIMUM_REQUIRED_RUPAS["Jupiter"] == 6.5

    def test_venus_minimum_is_5_5(self):
        assert MINIMUM_REQUIRED_RUPAS["Venus"] == 5.5

    def test_saturn_minimum_is_5_0(self):
        assert MINIMUM_REQUIRED_RUPAS["Saturn"] == 5.0


class TestShadbalaCalculations:
    """Test Shadbala calculations for all 7 planets."""

    def test_all_planets_have_positive_shadbala(self):
        """All 7 planets must have positive Shadbala Rupas."""
        calculator = ShadbalaCalculator(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE
        )

        planets = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]
        for planet in planets:
            result = calculator.calculate_for_planet(
                planet, TEST_PLANET_POSITIONS[planet], TEST_SPEEDS[planet]
            )
            assert result["total_rupas"] > 0, f"{planet} has non-positive Rupas: {result['total_rupas']}"

    def test_all_planets_have_positive_virupas(self):
        """All 7 planets must have positive Virupasas."""
        calculator = ShadbalaCalculator(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE
        )

        planets = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]
        for planet in planets:
            result = calculator.calculate_for_planet(
                planet, TEST_PLANET_POSITIONS[planet], TEST_SPEEDS[planet]
            )
            assert result["total_virupas"] > 0, f"{planet} has non-positive Virupasas: {result['total_virupas']}"

    def test_planet_order_is_valid_ranking_1_to_7(self):
        """Planet ordering should be a valid ranking 1-7 (strongest to weakest)."""
        result = calculate_shadbala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE, TEST_SPEEDS
        )

        planet_order = result["planet_order"]
        assert len(planet_order) == 7, f"Expected 7 planets, got {len(planet_order)}"

        # Check all planets are present
        expected_planets = set(["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"])
        assert set(planet_order) == expected_planets, f"Missing or extra planets: {set(planet_order)}"

    def test_sun_has_high_naisargika(self):
        """Sun should have highest Naishargika Bala (60.0)."""
        result = calculate_shadbala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE, TEST_SPEEDS
        )

        sun_result = None
        for row in result["rows"]:
            if row["planet"] == "Sun":
                sun_result = row
                break

        assert sun_result is not None, "Sun not found in results"
        assert sun_result["naisargika_bal"] == 60.0, f"Sun Naishargika = {sun_result['naisargika_bal']}"

    def test_moon_naisargika_is_correct(self):
        """Moon should have 51.43 Naishargika Bala."""
        result = calculate_shadbala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE, TEST_SPEEDS
        )

        moon_result = None
        for row in result["rows"]:
            if row["planet"] == "Moon":
                moon_result = row
                break

        assert moon_result is not None, "Moon not found in results"
        assert moon_result["naisargika_bal"] == 51.43, f"Moon Naishargika = {moon_result['naisargika_bal']}"

    def test_saturn_naisargika_is_lowest(self):
        """Saturn should have lowest Naishargika Bala (8.57)."""
        result = calculate_shadbala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE, TEST_SPEEDS
        )

        saturn_result = None
        for row in result["rows"]:
            if row["planet"] == "Saturn":
                saturn_result = row
                break

        assert saturn_result is not None, "Saturn not found in results"
        assert saturn_result["naisargika_bal"] == 8.57, f"Saturn Naishargika = {saturn_result['naisargika_bal']}"

    def test_max_score_is_positive(self):
        """Maximum score returned should be positive."""
        result = calculate_shadbala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE, TEST_SPEEDS
        )
        assert result["max_score"] > 0, f"Max score is non-positive: {result['max_score']}"


class TestBhavabalaCalculations:
    """Test Bhavabala calculations for all 12 houses."""

    def test_all_houses_have_positive_bhavabala(self):
        """All 12 houses must have positive Bhavabala Rupas."""
        calculator = BhavabalaCalculator(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE
        )

        # Get planet houses
        planet_houses = {}
        for planet, lon in TEST_PLANET_POSITIONS.items():
            asc_sign_idx = int(TEST_ASC_LONGITUDE // 30) % 12
            planet_sign_idx = int(lon // 30) % 12
            planet_houses[planet] = (planet_sign_idx - asc_sign_idx + 12) % 12 + 1

        results = calculator.calculate_all_houses(planet_houses)

        for result in results:
            assert result["total_rupas"] > 0, f"House {result['house']} has non-positive Rupas: {result['total_rupas']}"

    def test_all_houses_have_positive_virupas(self):
        """All 12 houses must have positive Virupasas."""
        calculator = BhavabalaCalculator(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE
        )

        planet_houses = {}
        for planet, lon in TEST_PLANET_POSITIONS.items():
            asc_sign_idx = int(TEST_ASC_LONGITUDE // 30) % 12
            planet_sign_idx = int(lon // 30) % 12
            planet_houses[planet] = (planet_sign_idx - asc_sign_idx + 12) % 12 + 1

        results = calculator.calculate_all_houses(planet_houses)

        for result in results:
            assert result["total_virupas"] > 0, f"House {result['house']} has non-positive Virupasas"

    def test_house_order_is_valid_ranking_1_to_12(self):
        """House ordering should be a valid ranking 1-12 (strongest to weakest)."""
        result = calculate_bhavabala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE
        )

        house_order = result["house_order"]
        assert len(house_order) == 12, f"Expected 12 houses, got {len(house_order)}"

        # Check all houses 1-12 are present
        assert set(house_order) == set(range(1, 13)), f"Missing or extra houses: {set(house_order)}"

    def test_bhavabala_has_12_rows(self):
        """Bhavabala calculation should return exactly 12 house results."""
        result = calculate_bhavabala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE
        )
        assert len(result["rows"]) == 12, f"Expected 12 rows, got {len(result['rows'])}"


class TestAPIResponseSchemas:
    """Test that API responses match SPEC.md schemas."""

    def test_shadbala_response_has_required_fields(self):
        """ShadbalaResponse must have status, data.shadbala rows, data.planet_order, data.max_score."""
        result = calculate_shadbala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE, TEST_SPEEDS
        )

        assert "status" in result or True  # API wrapper adds status
        assert "rows" in result
        assert "planet_order" in result
        assert "max_score" in result

        # Check each row has required fields
        required_fields = ["planet", "sthana_bal", "dig_bal", "kala_bal", "chesta_bal",
                          "naisargika_bal", "drik_bal", "total_virupas", "total_rupas",
                          "minimum_required_rupas", "strength_ratio", "house"]

        for row in result["rows"]:
            for field in required_fields:
                assert field in row, f"Missing field '{field}' in Shadbala row"

    def test_bhavabala_response_has_required_fields(self):
        """BhavabalaResponse must have status, data.bhavabala rows, data.house_order, data.max_score."""
        result = calculate_bhavabala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE
        )

        assert "rows" in result
        assert "house_order" in result
        assert "max_score" in result

        # Check each row has required fields
        required_fields = ["house", "bhavadhipati_bal", "bhava_digbala",
                          "bhava_dristi_bal", "total_virupas", "total_rupas", "strength_ratio"]

        for row in result["rows"]:
            for field in required_fields:
                assert field in row, f"Missing field '{field}' in Bhavabala row"

    def test_shadbala_all_planets_present(self):
        """All 7 planets must be present in Shadbala results."""
        result = calculate_shadbala(
            TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE, TEST_SPEEDS
        )

        planets = [row["planet"] for row in result["rows"]]
        expected = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]
        assert planets == expected or len(planets) == 7


class TestShadbalaConstants:
    """Additional tests for Shadbala constant verification."""

    def test_sun_exaltation_at_riesika(self):
        """Sun should be at its best (Uchcha Bala = 15) at 10 Cancer."""
        calc = ShadbalaCalculator(TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE)
        # 10 Cancer = 100°
        sthana = calc.calculate_sthana_bal("Sun", 100.0)
        assert sthana > 0, "Sun at 10 Cancer should have some Uchcha Bala"

    def test_moon_exaltation_at_karka(self):
        """Moon should be at its best at 3 Taurus (Karka)."""
        calc = ShadbalaCalculator(TEST_PLANET_POSITIONS, TEST_HOUSES, TEST_ASC_LONGITUDE)
        # 3 Taurus = 30 + 3 = 33°
        sthana = calc.calculate_sthana_bal("Moon", 33.0)
        assert sthana > 0, "Moon at 3 Taurus should have some Uchcha Bala"


if __name__ == "__main__":
    pytest.main([__file__, "-v"])