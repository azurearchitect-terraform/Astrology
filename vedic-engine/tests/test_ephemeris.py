"""Comprehensive unit and integration tests for Swiss Ephemeris Vedic Engine."""
import asyncio
import pytest
from datetime import datetime

from app.core.ephemeris import (
    SwissEphemerisEngine, SIGNS, SIGN_LORDS, NAKSHATRAS, NAKSHATRA_LORDS,
    EXALTATION_DEGREES, DEBILITATION_DEGREES
)
from app.models.schemas import BirthDetailsInput
from app.routes.kundli import (
    ping, get_kundli, get_shadbala_strengths, get_bhavabala_strengths,
    get_varga_charts, get_ashtakavarga, get_dasha, get_panchang
)


@pytest.fixture
def engine():
    """Return a SwissEphemerisEngine instance initialized with Lahiri ayanamsa."""
    return SwissEphemerisEngine(ayanamsa="Lahiri")


@pytest.fixture
def test_birth_kwargs():
    """Standard benchmark birth data: 16/12/1989 09:20:00 AM IST, Surat."""
    return {
        "year": 1989,
        "month": 12,
        "day": 16,
        "hour": 9,
        "minute": 20,
        "second": 0,
        "lat": 21.2095,
        "lon": 72.8317,
        "tzone": 5.5,
        "house_system": "Whole Sign",
        "ayanamsa": "Lahiri"
    }


@pytest.fixture
def birth_input():
    """Standard BirthDetailsInput model."""
    return BirthDetailsInput(
        name="Test Native",
        gender="Male",
        day=16,
        month=12,
        year=1989,
        hour=9,
        min=20,
        sec=0,
        lat=21.2095,
        lon=72.8317,
        tzone=5.5,
        place="Surat",
        ayanamsa="Lahiri"
    )


# ─── 1. Swiss Ephemeris Core Calculations ──────────────────────────────────────

class TestSwissEphemerisCore:
    """Validate core astronomical calculations."""

    def test_julian_day_calculation(self, engine):
        """Verify Julian day UT computation."""
        # 16/12/1989 09:20 AM IST (03:50 UT)
        jd = engine.get_julian_day(1989, 12, 16, 9, 20, 0, 5.5)
        # Expected JD ~ 2447876.65972
        assert 2447876.0 < jd < 2447877.0

    def test_calculate_chart_structure(self, engine, test_birth_kwargs):
        """Verify that calculate_chart returns all required top-level keys."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        required_keys = [
            "julian_day_ut", "ayanamsa_name", "ayanamsa_val", "ascendant",
            "midheaven", "planets", "planet_positions", "planet_speeds",
            "houses", "panchang", "avakhada", "ashtakavarga", "dasha", "doshas", "vargas"
        ]
        for key in required_keys:
            assert key in chart, f"Missing key '{key}' in calculate_chart response"

    def test_ascendant_is_capricorn(self, engine, test_birth_kwargs):
        """Ascendant for Surat 16/12/1989 09:20 AM must be Capricorn."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        asc = chart["ascendant"]
        assert asc["sign"] == "Capricorn"
        assert asc["sign_idx"] == 10
        assert asc["sign_lord"] == "Saturn"
        assert 270.0 <= asc["longitude"] < 300.0

    def test_moon_is_cancer_pushya(self, engine, test_birth_kwargs):
        """Moon must be in Cancer, Pushya nakshatra, Pada 4."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        moon = chart["planets"]["Moon"]
        assert moon["sign"] == "Cancer"
        assert moon["sign_num"] == 4
        assert moon["nakshatra"] == "Pushya"
        assert moon["pada"] == 4
        assert moon["house"] == 7
        assert moon["sign_lord"] == "Moon"
        assert moon["nakshatra_lord"] == "Saturn"
        assert moon["dignity"] == "Own Sign"

    def test_jupiter_retrograde(self, engine, test_birth_kwargs):
        """Jupiter on 16/12/1989 must be retrograde (negative speed)."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        jup = chart["planets"]["Jupiter"]
        assert jup["is_retrograde"] is True
        assert jup["speed"] < 0

    def test_all_nine_planets_present(self, engine, test_birth_kwargs):
        """Chart must contain all 9 classical planets (Navagraha)."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        planets = chart["planets"]
        expected = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"]
        for p in expected:
            assert p in planets
            assert 0.0 <= planets[p]["longitude"] < 360.0
            assert planets[p]["sign"] in SIGNS
            assert 1 <= planets[p]["house"] <= 12
            assert 1 <= planets[p]["pada"] <= 4

    def test_sun_times(self, engine):
        """Verify astronomical sunrise and sunset calculations."""
        sunrise, sunset = engine.calculate_sun_times(1989, 12, 16, 21.2095, 72.8317, 5.5)
        # In Surat in December, sunrise ~ 07:09, sunset ~ 17:58
        assert sunrise.startswith("07:09")
        assert sunset.startswith("17:58")


# ─── 2. Panchang & Avakhada Calculations ──────────────────────────────────────

class TestPanchangAvakhada:
    """Validate Panchang and Avakhada Chakra properties."""

    def test_panchang_elements(self, engine, test_birth_kwargs):
        """Verify accurate Tithi, Karana, Yoga, and Vara."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        panchang = chart["panchang"]
        assert panchang["tithi"] == "Krishna Chaturthi"
        assert panchang["tithi_num"] == 4
        assert panchang["paksha"] == "Krishna"
        assert panchang["nakshatra"] == "Pushya"
        assert panchang["yoga"] == "Indra"
        assert "Saturday" in panchang["vara"] or "Shanivara" in panchang["vara"]
        assert panchang["ascendant"] == "Capricorn"

    def test_avakhada_chakra(self, engine, test_birth_kwargs):
        """Verify Varna, Vashya, Yoni, Gana, Nadi, Tatva, Paya."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        av = chart["avakhada"]
        assert av["varna"] == "Brahmin"
        assert av["vashya"] == "Jalachara"
        assert av["gana"] == "Deva"
        assert av["nadi"] == "Madhya"
        assert "Water" in av["tatva"] or "Jala" in av["tatva"]
        assert av["name_alphabet"] == "Da"
        assert "Silver" in av["paya"]


# ─── 3. Ashtakavarga, Dasha, & Doshas ──────────────────────────────────────────

class TestAshtakavargaDashaDoshas:
    """Validate Ashtakavarga points, Vimshottari dasha, and Doshas."""

    def test_sarvashtakavarga_total_points(self, engine, test_birth_kwargs):
        """Sarvashtakavarga total points must sum to 337."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        sav = chart["ashtakavarga"]
        assert sav["total_points"] == 337
        assert sav["total_sav_points"] == 337
        # 12 signs must all have points
        assert len(sav["sarvashtakavarga"]) == 12
        assert sum(sav["sarvashtakavarga"].values()) == 337

    def test_vimshottari_dasha_balance(self, engine, test_birth_kwargs):
        """Moon in Pushya (Saturn's nakshatra) must begin with Saturn Mahadasha."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        dasha = chart["dasha"]
        v = dasha["vimshottari"]
        assert "Saturn" in v["birth_balance"]
        assert len(v["mahadashas"]) == 9
        # First Mahadasha is Saturn
        assert v["mahadashas"][0]["planet"] == "Saturn"

    def test_doshas_and_yogas(self, engine, test_birth_kwargs):
        """Verify Kuja Dosha, Kaal Sarp, Sade Sati, and Yoga detection."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        doshas = chart["doshas"]
        assert "manglik" in doshas
        assert "kaalsarp" in doshas
        assert "sadesati" in doshas
        assert "yogas" in doshas
        # Mars in Scorpio (11th house) has cancellations or is outside lagna/kendra
        assert "cancellation_reasons" in doshas["manglik"]
        # Budhaditya Yoga is present (Sun and Mercury both in Sagittarius)
        yoga_names = [y["name"] for y in doshas["yogas"]]
        assert "Budhaditya Yoga" in yoga_names


# ─── 4. Divisional Charts (Vargas) ────────────────────────────────────────────

class TestDivisionalCharts:
    """Validate harmonic divisional charts (D1 through D60)."""

    def test_divisional_charts_generated(self, engine, test_birth_kwargs):
        """Verify generation of all major Varga charts."""
        chart = engine.calculate_chart(**test_birth_kwargs)
        vargas = chart["vargas"]
        expected_vargas = ["d1", "d2", "d3", "d4", "d7", "d9", "d10", "d12", "d60"]
        for v in expected_vargas:
            assert v in vargas, f"Missing varga {v}"
            # 12 houses per varga
            assert len(vargas[v]) == 12


# ─── 5. FastAPI Endpoints Direct Execution Tests ──────────────────────────────

class TestApiEndpoints:
    """Validate all FastAPI route handler functions directly."""

    @pytest.mark.anyio
    async def test_ping_endpoint(self):
        """Test ping handler."""
        res = await ping()
        assert res["status"] == "pong"
        assert res["engine"] == "pyswisseph"

    @pytest.mark.anyio
    async def test_kundli_endpoint(self, birth_input):
        """Test get_kundli handler."""
        res = await get_kundli(birth_input)
        assert res.birth_details.name == "Test Native"
        assert res.panchang.nakshatra == "Pushya"
        assert res.ascendant.sign_name == "Capricorn"
        assert res.moon.sign_name == "Cancer"
        assert res.moon.pada == 4
        # Verify enriched fields for frontend
        assert res.planets is not None and len(res.planets) >= 7
        assert res.houses is not None and len(res.houses) == 12
        assert res.strengths is not None
        assert res.ashtakavarga is not None
        assert res.dasha is not None
        assert res.doshas is not None
        assert res.vargas is not None

    @pytest.mark.anyio
    async def test_shadbala_endpoint(self, birth_input):
        """Test get_shadbala_strengths handler."""
        res = await get_shadbala_strengths(birth_input)
        assert res.status == "OK"
        assert len(res.data.rows) == 7
        assert len(res.data.planet_order) == 7
        assert res.data.max_score > 0

    @pytest.mark.anyio
    async def test_bhavabala_endpoint(self, birth_input):
        """Test get_bhavabala_strengths handler."""
        res = await get_bhavabala_strengths(birth_input)
        assert res.status == "OK"
        assert len(res.data.rows) == 12
        assert len(res.data.house_order) == 12

    @pytest.mark.anyio
    async def test_varga_endpoint(self, birth_input):
        """Test get_varga_charts handler."""
        res = await get_varga_charts(birth_input)
        assert res.status == "OK"
        assert "d1" in res.data
        assert "d9" in res.data

    @pytest.mark.anyio
    async def test_ashtakavarga_endpoint(self, birth_input):
        """Test get_ashtakavarga handler."""
        res = await get_ashtakavarga(birth_input)
        assert res.total_sav_points == 337
        assert res.sun is not None and res.moon is not None

    @pytest.mark.anyio
    async def test_dasha_endpoint(self, birth_input):
        """Test get_dasha handler."""
        res = await get_dasha(birth_input)
        assert len(res.dashas) == 9

    @pytest.mark.anyio
    async def test_panchang_endpoint(self, birth_input):
        """Test get_panchang handler."""
        res = await get_panchang(birth_input)
        assert res["nakshatra"] == "Pushya"
        assert res["tithi"] == "Krishna Chaturthi"
