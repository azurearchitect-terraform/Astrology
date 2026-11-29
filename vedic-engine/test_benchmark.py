"""Pytest benchmark for Vedic Astrology calculations."""
import pytest
import datetime
import sys
sys.path.insert(0, '.')

from server import (
    BirthDetails, calculate_ascendant, calculate_planet_positions,
    get_sign_name, get_sign, get_nakshatra_and_pada, calculate_avakhada,
    calculate_ashtakavarga, calculate_dasha, SIGNS, SIGN_LORDS
)


@pytest.fixture
def birth_details() -> BirthDetails:
    """Birth data: 16/12/1989 09:20 AM, Surat (lat 21.2095, lon 72.8317, Asia/Kolkata)."""
    return BirthDetails(
        name="Test User",
        gender="Male",
        day=16,
        month=12,
        year=1989,
        hour=9,
        min=20,
        sec=0,
        lat=21.2095,
        lon=72.8317,
        tzone=5.5,  # Asia/Kolkata
        place="Surat"
    )


class TestBirthData:
    """Test birth data parsing and validation."""

    def test_birth_day(self, birth_details):
        """Verify birth day is correctly parsed."""
        assert birth_details.day == 16

    def test_birth_month(self, birth_details):
        """Verify birth month is correctly parsed."""
        assert birth_details.month == 12

    def test_birth_year(self, birth_details):
        """Verify birth year is correctly parsed."""
        assert birth_details.year == 1989

    def test_birth_hour(self, birth_details):
        """Verify birth hour is correctly parsed."""
        assert birth_details.hour == 9

    def test_birth_minute(self, birth_details):
        """Verify birth minute is correctly parsed."""
        assert birth_details.min == 20


class TestAscendant:
    """Test Ascendant (Lagna) calculations."""

    def test_ascendant_is_capricorn(self, birth_details):
        """Assert that Ascendant is Capricorn."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        asc_long = calculate_ascendant(birth_details.lat, birth_details.lon, dt)
        asc_sign = get_sign_name(asc_long)
        assert asc_sign == "Capricorn", f"Expected Capricorn, got {asc_sign}"

    def test_ascendant_lord_is_saturn(self, birth_details):
        """Assert that Ascendant Lord is Saturn."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        asc_long = calculate_ascendant(birth_details.lat, birth_details.lon, dt)
        asc_sign = get_sign_name(asc_long)
        asc_lord = SIGN_LORDS.get(asc_sign)
        assert asc_lord == "Saturn", f"Expected Saturn, got {asc_lord}"


class TestMoon:
    """Test Moon calculations including Nakshatra."""

    def test_moon_is_in_cancer(self, birth_details):
        """Assert that Moon is in Cancer."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        assert moon_sign == "Cancer", f"Expected Cancer, got {moon_sign}"

    def test_moon_is_in_pushya_nakshatra(self, birth_details):
        """Assert that Moon is in Pushya Nakshatra."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        nakshatra_idx, _, nakshatra_name = get_nakshatra_and_pada(moon_long)
        assert nakshatra_name == "Pushya", f"Expected Pushya, got {nakshatra_name}"

    def test_moon_is_in_ponga_pada_4(self, birth_details):
        """Assert that Moon is in Pada 4 of Pushya."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        nakshatra_idx, pada, nakshatra_name = get_nakshatra_and_pada(moon_long)
        assert nakshatra_name == "Pushya", f"Expected Pushya, got {nakshatra_name}"
        assert pada == 4, f"Expected Pada 4, got Pada {pada}"


class TestAvakhada:
    """Test Avakhada calculations."""

    def test_varna_is_brahmin(self, birth_details):
        """Assert that Varna is Brahmin."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11
        )
        assert avakhada["varna"] == "Brahmin", f"Expected Brahmin, got {avakhada['varna']}"

    def test_vashya_is_jalachara(self, birth_details):
        """Assert that Vashya is Jalachara."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11
        )
        assert avakhada["vashya"] == "Jalachara", f"Expected Jalachara, got {avakhada['vashya']}"

    def test_gan_is_deva(self, birth_details):
        """Assert that Gan is Deva."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11
        )
        assert avakhada["gan"] == "Deva", f"Expected Deva, got {avakhada['gan']}"

    def test_nadi_is_madhya(self, birth_details):
        """Assert that Nadi is Madhya."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11
        )
        assert avakhada["nadi"] == "Madhya", f"Expected Madhya, got {avakhada['nadi']}"

    def test_tatva_is_water(self, birth_details):
        """Assert that Tatva is Water."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11
        )
        assert avakhada["tatva"] == "Water", f"Expected Water, got {avakhada['tatva']}"

    def test_name_alphabet_is_da(self, birth_details):
        """Assert that name_alphabet is Da."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11
        )
        assert avakhada["name_alphabet"] == "Da", f"Expected Da, got {avakhada['name_alphabet']}"

    def test_paya_is_silver(self, birth_details):
        """Assert that Paya is Silver."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        # Calculate Moon house from Lagna
        moon_sign_idx = get_sign(moon_long)
        asc_sign_idx = get_sign(285.0)  # Ascendant is Capricorn
        moon_house = (moon_sign_idx - asc_sign_idx + 12) % 12 + 1

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, moon_house
        )
        assert avakhada["paya"] == "Silver", f"Expected Silver, got {avakhada['paya']}"

    def test_yunja_is_madhya(self, birth_details):
        """Assert that Yunja is Madhya."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        moon_sign = get_sign_name(moon_long)
        nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

        avakhada = calculate_avakhada(
            moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11
        )
        assert avakhada["yunja"] == "Madhya", f"Expected Madhya, got {avakhada['yunja']}"


class TestAshtakavarga:
    """Test Ashtakavarga calculations."""

    def test_sarvashtakavarga_total_is_337(self, birth_details):
        """Assert that Sarvashtakavarga total_sav_points == 337."""
        ashtakavarga = calculate_ashtakavarga()
        total_sav = ashtakavarga.get("total_sav_points", 0)
        assert total_sav == 337, f"Expected 337, got {total_sav}"


class TestDasha:
    """Test Dasha calculations."""

    def test_dasha_periods_count(self, birth_details):
        """Assert that there are 9 main dasha periods."""
        dt = datetime.datetime(
            birth_details.year, birth_details.month, birth_details.day,
            birth_details.hour, birth_details.min, birth_details.sec
        )
        planets = calculate_planet_positions(dt)
        moon_long = planets["Moon"]
        nakshatra_idx, _, _ = get_nakshatra_and_pada(moon_long)

        dashas = calculate_dasha(dt, nakshatra_idx)
        assert len(dashas) == 9, f"Expected 9 dashas, got {len(dashas)}"


# ─── Benchmark Tests ───────────────────────────────────────────────────────────

@pytest.mark.benchmark
class TestBenchmark:
    """Benchmark tests for performance evaluation."""

    def test_kundli_calculation_performance(self, birth_details, benchmark):
        """Benchmark overall kundli calculation."""
        def calc():
            dt = datetime.datetime(
                birth_details.year, birth_details.month, birth_details.day,
                birth_details.hour, birth_details.min, birth_details.sec
            )
            return calculate_ascendant(birth_details.lat, birth_details.lon, dt)

        result = benchmark(calc)
        assert result is not None

    def test_avakhada_performance(self, birth_details, benchmark):
        """Benchmark Avakhada calculation."""
        def calc():
            dt = datetime.datetime(
                birth_details.year, birth_details.month, birth_details.day,
                birth_details.hour, birth_details.min, birth_details.sec
            )
            planets = calculate_planet_positions(dt)
            moon_long = planets["Moon"]
            moon_sign = get_sign_name(moon_long)
            nakshatra_idx, pada, _ = get_nakshatra_and_pada(moon_long)

            return calculate_avakhada(moon_long, moon_sign, 285.0, nakshatra_idx, pada, 11)

        result = benchmark(calc)
        assert result["varna"] == "Brahmin"


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--benchmark-only"])