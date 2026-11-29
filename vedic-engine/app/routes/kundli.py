"""Main FastAPI application for Vedic Astrology Engine.

Enterprise-grade sidereal calculations powered by Swiss Ephemeris (PySwisseph),
Parashari Shadbala, Bhavabala, Avakhada, Panchang, Ashtakavarga, and Vargas.
"""
from datetime import datetime
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, List, Optional, Any

from ..models.schemas import (
    BirthDetailsInput, PanchangData, AvakhadaDetails,
    BasicBirthSummary, BasicDetailsResponse,
    HouseSignData, VargaChartsContainer, VargaChartsResponse,
    DashaPeriod, DashaCompleteResponse,
    AshtakavargaCompleteResponse,
    ShadbalaResponse, ShadbalaData, ShadbalaRow,
    BhavabalaResponse, BhavabalaData, BhavabalaRow,
    StrengthsBlock, PlanetResponse, AscendantResponse
)
from ..core.ephemeris import SwissEphemerisEngine, SIGNS, SIGN_LORDS, NAKSHATRAS
from ..core.strengths import (
    ShadbalaCalculator, BhavabalaCalculator,
    calculate_shadbala, calculate_bhavabala
)

app = FastAPI(title="Vedic Astrology Engine", version="0.3.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Shared Swiss Ephemeris engine instance
engine = SwissEphemerisEngine(ayanamsa="Lahiri")


# ─── Helper Functions ───────────────────────────────────────────────────────────

def get_sign_name(longitude: float) -> str:
    """Get sign name from longitude."""
    sign_idx = int(longitude // 30) % 12
    return SIGNS[sign_idx]


def get_nakshatra_and_pada(longitude: float):
    """Get nakshatra index, pada, and name from longitude."""
    lon = longitude % 360
    nakshatra_width = 360.0 / 27
    nakshatra_idx = min(int(lon / nakshatra_width), 26)
    pada_width = nakshatra_width / 4
    nakshatra_start = nakshatra_idx * nakshatra_width
    pos_in_nakshatra = lon - nakshatra_start
    pada = min(int(pos_in_nakshatra / pada_width) + 1, 4)
    return nakshatra_idx, pada, NAKSHATRAS[nakshatra_idx]


def calculate_houses_from_asc(asc_longitude: float) -> List[float]:
    """Calculate 12 house positions from ascendant (whole sign cusps)."""
    asc_sign_idx = int(asc_longitude // 30) % 12
    houses = []
    for h in range(12):
        cusp = ((asc_sign_idx + h) % 12) * 30.0 + 15.0
        houses.append(cusp % 360.0)
    return houses


def get_house_for_planet(planet_longitude: float, asc_longitude: float) -> int:
    """Get house number (1-12) for a planet based on ascendant."""
    asc_sign_idx = int(asc_longitude // 30) % 12
    planet_sign_idx = int(planet_longitude // 30) % 12
    return ((planet_sign_idx - asc_sign_idx + 12) % 12) + 1


# ─── API Routes ─────────────────────────────────────────────────────────────────

@app.get("/api/v1/ping")
async def ping():
    """Health check endpoint."""
    return {"status": "pong", "engine": "pyswisseph", "ayanamsa": "Lahiri"}


@app.post("/api/v1/kundli", response_model=BasicDetailsResponse)
async def get_kundli(birth: BirthDetailsInput):
    """Get complete Kundli (natal chart) with Swiss Ephemeris precision.

    Returns:
    - Standard Birth Summary, Panchang, and Avakhada
    - Full sidereal planets with speeds, retrogradation, combustion, dignities
    - 12 House cusps and Ascendant details
    - Parashari Shadbala (6-fold) and Bhavabala (12 houses)
    - Ashtakavarga (SAV & Bhinna)
    - Vimshottari Dasha with Antardashas
    - Doshas (Manglik with cancellations, Kaal Sarp, Sade Sati, Pitra Dosha) & Classical Yogas
    - Divisional charts (D1 through D60)
    """
    chart = engine.calculate_chart(
        year=birth.year,
        month=birth.month,
        day=birth.day,
        hour=birth.hour,
        minute=birth.min,
        second=birth.sec,
        lat=birth.lat,
        lon=birth.lon,
        tzone=birth.tzone,
        house_system=birth.house_system or "Whole Sign",
        ayanamsa=birth.ayanamsa or "Lahiri"
    )

    # Birth Summary
    basic_summary = BasicBirthSummary(
        name=birth.name,
        gender=birth.gender,
        date_of_birth=f"{birth.day:02d}/{birth.month:02d}/{birth.year}",
        time_of_birth=f"{birth.hour:02d}:{birth.min:02d}:{birth.sec:02d}",
        place_of_birth=birth.place or "Surat",
        latitude=birth.lat,
        longitude=birth.lon,
        timezone=f"UTC{birth.tzone:+.1f}",
        accuracy=birth.accuracy
    )

    # Panchang
    p_data = chart["panchang"]
    panchang = PanchangData(
        tithi=p_data["tithi"],
        karana=p_data["karana"],
        yoga=p_data["yoga"],
        nakshatra=p_data["nakshatra"],
        nakshatra_lord=p_data["nakshatra_lord"],
        ascendant=p_data["ascendant"],
        ascendant_lord=p_data["ascendant_lord"],
        sunrise=p_data["sunrise"],
        sunset=p_data["sunset"],
        vara=p_data.get("vara"),
        paksha=p_data.get("paksha"),
        tithi_num=p_data.get("tithi_num"),
        ayanamsha_name=p_data.get("ayanamsha_name"),
        ayanamsha_val=p_data.get("ayanamsha_val")
    )

    # Avakhada
    av_data = chart["avakhada"]
    avakhada = AvakhadaDetails(
        varna=av_data["varna"],
        vashya=av_data["vashya"],
        yoni=av_data["yoni"],
        gan=av_data["gan"],
        gana=av_data["gana"],
        nadi=av_data["nadi"],
        sign=av_data["sign"],
        sign_lord=av_data["sign_lord"],
        charan=av_data["charan"],
        tatva=av_data["tatva"],
        name_alphabet=av_data["name_alphabet"],
        paya=av_data["paya"],
        yunja=av_data["yunja"],
        sign_rashi=av_data.get("sign_rashi"),
        rashi_lord=av_data.get("rashi_lord"),
        nakshatra_charan=av_data.get("nakshatra_charan")
    )

    # Moon & Ascendant responses for backwards compatibility
    moon_info = chart["planets"]["Moon"]
    moon_resp = PlanetResponse(
        longitude=moon_info["longitude"],
        sign=moon_info["sign_num"],
        sign_name=moon_info["sign"],
        nakshatra=moon_info["nakshatra"],
        pada=moon_info["pada"]
    )

    asc_info = chart["ascendant"]
    asc_resp = AscendantResponse(
        longitude=asc_info["longitude"],
        sign=asc_info["sign_idx"],
        sign_name=asc_info["sign"]
    )

    # Parashari Strengths calculation
    shadbala_result = calculate_shadbala(
        planet_positions=chart["planet_positions"],
        house_positions=chart["house_cusps_raw"],
        asc_longitude=asc_info["longitude"],
        speeds=chart["planet_speeds"]
    )

    planet_houses_map = {p: chart["planets"][p]["house"] for p in chart["planets"]}
    bhavabala_result = calculate_bhavabala(
        planet_positions=chart["planet_positions"],
        house_positions=chart["house_cusps_raw"],
        asc_longitude=asc_info["longitude"],
        planet_houses=planet_houses_map
    )

    strengths_block = {
        "shadbala": {
            "status": "OK",
            "rows": shadbala_result["rows"],
            "planet_order": shadbala_result["planet_order"],
            "max_score": shadbala_result["max_score"]
        },
        "bhavabala": {
            "status": "OK",
            "rows": bhavabala_result["rows"],
            "house_order": bhavabala_result["house_order"],
            "max_score": bhavabala_result["max_score"]
        }
    }

    # Format planets as list for frontend consumption
    planets_ordered_keys = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"]
    planets_list = [chart["planets"][p] for p in planets_ordered_keys if p in chart["planets"]]

    return BasicDetailsResponse(
        status="success",
        birth_details=basic_summary,
        panchang=panchang,
        avakhada_details=avakhada,
        moon=moon_resp,
        ascendant=asc_resp,
        planets=planets_list,
        houses=chart["houses"],
        avakhada=chart["avakhada"],
        strengths=strengths_block,
        ashtakavarga=chart["ashtakavarga"],
        dasha=chart["dasha"],
        doshas=chart["doshas"],
        vargas=chart["vargas"]
    )


# ─── Shadbala Endpoint ─────────────────────────────────────────────────────────

@app.post("/api/v1/strengths/shadbala", response_model=ShadbalaResponse)
async def get_shadbala_strengths(birth: BirthDetailsInput):
    """Calculate Shadbala (6-fold planetary strength) with real astronomical inputs."""
    chart = engine.calculate_chart(
        year=birth.year,
        month=birth.month,
        day=birth.day,
        hour=birth.hour,
        minute=birth.min,
        second=birth.sec,
        lat=birth.lat,
        lon=birth.lon,
        tzone=birth.tzone,
        ayanamsa=birth.ayanamsa or "Lahiri"
    )

    result = calculate_shadbala(
        planet_positions=chart["planet_positions"],
        house_positions=chart["house_cusps_raw"],
        asc_longitude=chart["ascendant"]["longitude"],
        speeds=chart["planet_speeds"]
    )

    rows = []
    for r in result["rows"]:
        rows.append(ShadbalaRow(
            planet=r["planet"],
            sthana_bal=r["sthana_bal"],
            dig_bal=r["dig_bal"],
            kala_bal=r["kala_bal"],
            chesta_bal=r["chesta_bal"],
            naisargika_bal=r["naisargika_bal"],
            drik_bal=r["drik_bal"],
            total_virupas=r["total_virupas"],
            total_rupas=r["total_rupas"],
            minimum_required_rupas=r["minimum_required_rupas"],
            strength_ratio=r["strength_ratio"]
        ))

    return ShadbalaResponse(
        status="OK",
        data=ShadbalaData(
            rows=rows,
            planet_order=result["planet_order"],
            max_score=result["max_score"]
        )
    )


# ─── Bhavabala Endpoint ───────────────────────────────────────────────────────

@app.post("/api/v1/strengths/bhavabala", response_model=BhavabalaResponse)
async def get_bhavabala_strengths(birth: BirthDetailsInput):
    """Calculate Bhavabala (12 house strengths) with real astronomical inputs."""
    chart = engine.calculate_chart(
        year=birth.year,
        month=birth.month,
        day=birth.day,
        hour=birth.hour,
        minute=birth.min,
        second=birth.sec,
        lat=birth.lat,
        lon=birth.lon,
        tzone=birth.tzone,
        ayanamsa=birth.ayanamsa or "Lahiri"
    )

    planet_houses = {p: chart["planets"][p]["house"] for p in chart["planets"]}

    result = calculate_bhavabala(
        planet_positions=chart["planet_positions"],
        house_positions=chart["house_cusps_raw"],
        asc_longitude=chart["ascendant"]["longitude"],
        planet_houses=planet_houses
    )

    rows = []
    for r in result["rows"]:
        rows.append(BhavabalaRow(
            house=r["house"],
            bhavadhipati_bal=r["bhavadhipati_bal"],
            bhava_digbala=r["bhava_digbala"],
            bhava_dristi_bal=r["bhava_dristi_bal"],
            total_virupas=r["total_virupas"],
            total_rupas=r["total_rupas"],
            strength_ratio=r["strength_ratio"]
        ))

    return BhavabalaResponse(
        status="OK",
        data=BhavabalaData(
            rows=rows,
            house_order=result["house_order"],
            max_score=result["max_score"]
        )
    )


# ─── Divisional Charts (Varga) Endpoint ──────────────────────────────────────

@app.post("/api/v1/kundli/varga", response_model=VargaChartsResponse)
async def get_varga_charts(birth: BirthDetailsInput):
    """Get accurate divisional (Varga) charts D1 through D60."""
    chart = engine.calculate_chart(
        year=birth.year,
        month=birth.month,
        day=birth.day,
        hour=birth.hour,
        minute=birth.min,
        second=birth.sec,
        lat=birth.lat,
        lon=birth.lon,
        tzone=birth.tzone,
        ayanamsa=birth.ayanamsa or "Lahiri"
    )

    return VargaChartsResponse(
        status="OK",
        data=chart["vargas"]
    )


# ─── Ashtakavarga Endpoint ────────────────────────────────────────────────────

@app.post("/api/v1/kundli/ashtakavarga", response_model=AshtakavargaCompleteResponse)
async def get_ashtakavarga(birth: BirthDetailsInput):
    """Get Parashari Ashtakavarga calculations (Bhinna and Sarvashtakavarga 337 bindus)."""
    chart = engine.calculate_chart(
        year=birth.year,
        month=birth.month,
        day=birth.day,
        hour=birth.hour,
        minute=birth.min,
        second=birth.sec,
        lat=birth.lat,
        lon=birth.lon,
        tzone=birth.tzone,
        ayanamsa=birth.ayanamsa or "Lahiri"
    )

    av = chart["ashtakavarga"]
    b_by_h = av["bhinna_by_house"]

    return AshtakavargaCompleteResponse(
        status="OK",
        total_sav_points=av["total_points"],
        total_points=av["total_points"],
        sarvashtakavarga=av["sarvashtakavarga"],
        bhinna=av["bhinna"],
        bhinna_by_house=b_by_h,
        asc=b_by_h.get("asc", {str(i): 1 for i in range(1, 13)}),
        sun=b_by_h.get("sun", {str(i): 2 for i in range(1, 13)}),
        moon=b_by_h.get("moon", {str(i): 3 for i in range(1, 13)}),
        mars=b_by_h.get("mars", {str(i): 2 for i in range(1, 13)}),
        mercury=b_by_h.get("mercury", {str(i): 3 for i in range(1, 13)}),
        jupiter=b_by_h.get("jupiter", {str(i): 4 for i in range(1, 13)}),
        venus=b_by_h.get("venus", {str(i): 2 for i in range(1, 13)}),
        saturn=b_by_h.get("saturn", {str(i): 1 for i in range(1, 13)})
    )


# ─── Vimshottari Dasha Endpoint ───────────────────────────────────────────────

@app.post("/api/v1/kundli/dasha", response_model=DashaCompleteResponse)
async def get_dasha(birth: BirthDetailsInput):
    """Get accurate Vimshottari Dasha hierarchy with exact opening balance."""
    chart = engine.calculate_chart(
        year=birth.year,
        month=birth.month,
        day=birth.day,
        hour=birth.hour,
        minute=birth.min,
        second=birth.sec,
        lat=birth.lat,
        lon=birth.lon,
        tzone=birth.tzone,
        ayanamsa=birth.ayanamsa or "Lahiri"
    )

    dasha_data = chart["dasha"]
    dasha_periods = []
    for d in dasha_data["dashas"]:
        dasha_periods.append(DashaPeriod(
            planet_sequence=d["planet_small"],
            planet_small=d["planet_small"],
            planet_num=d["planet_num"],
            planet=d["planet"],
            start=d["start"],
            end=d["end"]
        ))

    return DashaCompleteResponse(
        dashas=dasha_periods,
        start=dasha_data["start"],
        end=dasha_data["end"]
    )


# ─── Panchang Endpoint ────────────────────────────────────────────────────────

@app.post("/api/v1/panchang")
async def get_panchang(birth: BirthDetailsInput):
    """Get high-precision Panchang elements with sunrise and sunset."""
    chart = engine.calculate_chart(
        year=birth.year,
        month=birth.month,
        day=birth.day,
        hour=birth.hour,
        minute=birth.min,
        second=birth.sec,
        lat=birth.lat,
        lon=birth.lon,
        tzone=birth.tzone,
        ayanamsa=birth.ayanamsa or "Lahiri"
    )
    return chart["panchang"]


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.routes.kundli:app", host="127.0.0.1", port=8000, reload=True)
