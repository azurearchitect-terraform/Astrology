"""Main FastAPI application for Vedic Astrology Engine."""
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict, Any

from .models.schemas import (
    BirthDetailsInput, PanchangData, AvakhadaDetails,
    BasicBirthSummary, BasicDetailsResponse,
    HouseSignData, VargaChartsContainer, VargaChartsResponse,
    DashaPeriod, DashaCompleteResponse, DashaNarrativeResult,
    ManglikAnalysis, YogaCombination, AshtakavargaCompleteResponse
)
from .models import schemas
from .charts.chart import ChartCalculator
from .charts.avakhada import AvakhadaCalculator
from .charts.ashtakavarga import AshtakavargaCalculator

import swisseph as swe

swe.set_ephe(swe.EPH_HEM)
swe.set_sideral_mode(swe.SIDM_LAHIRI)

app = FastAPI(title="Vedic Astrology Engine", version="0.1.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Dependency: Get chart calculator ────────────────────────────────────────

def get_chart_calculator(
    lat: float = 21.2095, lon: float = 72.8317,
    dt=None, tz: float = 5.5
) -> ChartCalculator:
    """Get or create chart calculator instance."""
    if dt is None:
        from datetime import datetime
        dt = datetime.now()
    return ChartCalculator(lat, lon, dt, tz)


# ─── Input/Output Models ────────────────────────────────────────────────────

class PingResponse(BaseModel):
    status: str = "pong"


# ─── Routes ───────────────────────────────────────────────────────────────────

@app.get("/api/v1/ping", response_model=PingResponse)
async def ping():
    """Health check."""
    return {"status": "pong"}


@app.post("/api/v1/kundli", response_model=BasicDetailsResponse)
async def get_kundli(
    birth: BirthDetailsInput,
):
    """Get Kundli (natal chart) with Panchang and Avakhada details."""
    # Create birth datetime
    from datetime import datetime
    birth_dt = datetime(
        birth.year, birth.month, birth.day,
        birth.hour, birth.min, birth.sec
    )

    # Initialize calculator
    calc = ChartCalculator(birth.lat, birth.lon, birth_dt, birth.tzone)

    # Calculate chart
    chart_data = calc.calculate()

    # Get ascendant details
    asc_lon = chart_data.ascendant.longitude
    asc_sign_idx = chart_data.ascendant.sign
    asc_sign_name = chart_data.ascendant.sign_name

    # Get Moon position
    moon_lon = chart_data.planets["Moon"].longitude
    moon_sign_idx = chart_data.planets["Moon"].sign
    moon_sign_name = chart_data.planets["Moon"].sign_name

    # Get nakshatra and pada
    nakshatra_idx, pada, nakshatra_name = AvakhadaCalculator.get_nakshatra_and_pada(moon_lon)

    # Calculate Avakhada details
    # Moon house from Lagna (ascendant house = 1)
    moon_house_from_lagna = 1  # Simplified: need actual house calculation

    # Get moon sign
    moon_sign_name = chart_data.planets["Moon"].sign_name

    avakhada = AvakhadaCalculator.calculate(
        moon_lon, moon_sign_name, asc_lon,
        nakshatra_idx, pada, moon_house_from_lagna
    )

    # Get Panchang data
    tithi, karana, yoga = AvakhadaCalculator._calculate_tithi_karana_yoga(
        swe.julday(
            birth_dt.year, birth_dt.month, birth_dt.day,
            birth_dt.hour + birth_dt.minute / 60 + birth_dt.second / 3600
        )
    )

    # Get ascendant lord
    asc_lord = AvakhadaCalculator._get_sign_lord(asc_sign_name)

    # Basic summary
    basic_summary = BasicBirthSummary(
        name=birth.name,
        gender=birth.gender,
        date_of_birth=birth_dt.strftime("%d/%m/%Y"),
        time_of_birth=birth_dt.strftime("%H:%M:%S"),
        place_of_birth=birth.place,
        latitude=birth.lat,
        longitude=birth.lon,
        timezone=f"UTC{birth.tzone:+g}" if birth.tzone >= 0 else f"UTC{birth.tzone:+g}",
        accuracy=getattr(birth, 'accuracy', None),
    )

    # Panchang data
    panchang = PanchangData(
        tithi=tithi,
        karana=karana,
        yoga=yoga,
        nakshatra=nakshatra_name,
        nakshatra_lord=AvakhadaCalculator.NAKSHATRA_LORDS.get(nakshatra_name, ""),
        ascendant=asc_sign_name,
        ascendant_lord=asc_lord,
        sunrise="",  # Would need sunrise calculation
        sunset="",   # Would need sunset calculation
    )

    return BasicDetailsResponse(
        birth_details=basic_summary,
        panchang=panchang,
        avakhada_details=avakhada,
        moon=chart_data.planets["Moon"].dict(),
        ascendant=chart_data.ascendant.dict(),
    )


@app.post("/api/v1/kundli/varga", response_model=VargaChartsResponse)
async def get_varga_charts(
    birth: BirthDetailsInput,
):
    """Get divisional (Varga) charts."""
    from datetime import datetime
    birth_dt = datetime(
        birth.year, birth.month, birth.day,
        birth.hour, birth.min, birth.sec
    )

    # Calculate chart
    calc = ChartCalculator(birth.lat, birth.lon, birth_dt, birth.tzone)
    chart_data = calc.calculate()

    # Calculate all vargas
    varga_results = calc.calculate_all_vargas(
        chart_data.planets, chart_data.ascendant.dict()
    )

    # Convert to HouseSignData format
    # For each varga, we need to map planets to houses
    # This is simplified - full implementation would need house cusps

    # For now, return basic structure
    container = VargaChartsContainer(d1=[])

    # Process D1 (natal chart)
    d1_houses = []
    for house in range(1, 13):
        d1_entry = {
            "sign": house,
            "sign_name": ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
                         "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"][house - 1],
            "planet": [],
            "planet_small": [],
            "planet_small_deg": [],
            "planet_retro": []
        }

        # Find planets in this house
        for planet_name, pos in chart_data.planets.items():
            if pos.sign == house or (pos.sign_name in ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
                                                     "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"][house - 1] == pos.sign_name):
                d1_entry["planet"].append(planet_name)
                d1_entry["planet_small"].append(planet_name[:2].upper())
                d1_entry["planet_small_deg"].append(f"{int(pos.longitude)}°{int((pos.longitude % 1) * 60)}'")
                d1_entry["planet_retro"].append("R" if pos.is_retrograde else "")

        d1_houses.append(d1_entry)

    container.d1 = d1_houses

    return VargaChartsResponse(status="OK", data=container)


@app.post("/api/v1/kundli/ashtakavarga", response_model=AshtakavargaCompleteResponse)
async def get_ashtakavarga(
    birth: BirthDetailsInput,
):
    """Get Ashtakavarga calculations."""
    from datetime import datetime
    birth_dt = datetime(
        birth.year, birth.month, birth.day,
        birth.hour, birth.min, birth.sec
    )

    # Calculate chart
    calc = ChartCalculator(birth.lat, birth.lon, birth_dt, birth.tzone)
    chart_data = calc.calculate()

    # Calculate Bhinna Ashtakavarga
    bhinnas = AshtakavargaCalculator.calculate_full_ashtakavarga(chart_data.planets)

    # Calculate Sarvashtakavarga
    sav = AshtakavargaCalculator.calculate_sarvashtakavarga(bhinnas)
    total_sav = sum(sav.values())

    # Format the response
    response = AshtakavargaCompleteResponse(
        total_sav_points=total_sav
    )

    # Add each planet's matrix
    for planet_name in ["ASC", "SUN", "MOON", "MARS", "MERCURY", "JUPITER", "VENUS", "SATURN"]:
        if planet_name in bhinnas:
            response_data = {str(h): bhinnas[planet_name].get(h, 0) for h in range(1, 13)}
            setattr(response, planet_name.lower(), response_data)

    return response


@app.post("/api/v1/kundli/dasha", response_model=DashaCompleteResponse)
async def get_dasha(
    birth: BirthDetailsInput,
):
    """Get Vimshottari Dasha calculations."""
    from datetime import datetime

    # Calculate chart
    birth_dt = datetime(
        birth.year, birth.month, birth.day,
        birth.hour, birth.min, birth.sec
    )
    calc = ChartCalculator(birth.lat, birth.lon, birth_dt, birth.tzone)
    chart_data = calc.calculate()

    # Moon sign for dasha calculation
    moon_sign_name = chart_data.planets["Moon"].sign_name

    # Get nakshatra lord for starting dasha
    # In Vimshottari, dasha starts from the nakshatra lord at birth
    nakshatra_lords = {
        "Ashwini": "Ketu", "Bharani": "Venus", "Krittika": "Sun", "Rohini": "Moon",
        "Mrigashira": "Mars", "Ardra": "Rahu", "Punarvasu": "Jupiter", "Pushya": "Saturn",
        "Ashlesha": "Mercury", "Magha": "Ketu", "Purva Phalguni": "Venus", "Uttara Phalguni": "Sun",
        "Hasta": "Moon", "Chitra": "Mars", "Swati": "Rahu", "Vishakha": "Jupiter",
        "Anuradha": "Saturn", "Jyeshtha": "Mercury", "Mula": "Ketu", "Purva Ashadha": "Venus",
        "Uttara Ashadha": "Sun", "Shravana": "Moon", "Dhanishta": "Mars", "Shatabhisha": "Rahu",
        "Purva Bhadrapada": "Jupiter", "Uttara Bhadrapada": "Saturn", "Revati": "Mercury",
    }

    # Moon nakshatra
    moon_nakshatra = chart_data.planets["Moon"].sign_name

    # Get starting planet sequence
    start_planet_code = nakshatra_lords.get(moon_nakshatra, "Ketu")
    start_idx = DASHA_PLANETS_DIC.get(start_planet_code, 0)

    # Calculate dasha periods
    # Vimshottari: 120 years total, starting from birth balance
    # Each planet has specific years: Ketu(7), Venus(20), Sun(6), Moon(10), Mars(7), Rahu(18), Jupiter(16), Saturn(19), Mercury(17)

    dasha_years = [7, 20, 6, 10, 7, 18, 16, 19, 17]
    dasha_planets = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"]
    dasha_codes = ["Ke", "Ve", "Su", "Mo", "Ma", "Ra", "Ju", "Sa", "Me"]

    dashas = []
    current_year = birth_dt.year
    remaining_years = 120

    # Calculate birth balance (time from birth to next dasha start)
    # Simplified: assume dasha starts immediately at birth for demo
    # Full implementation would calculate the exact balance based on Moon's degree in nakshatra

    elapsed = 0
    for i, (planet_name, years) in enumerate(zip(dasha_planets, dasha_years)):
        dasha_start_year = current_year + elapsed
        dasha_end_year = dasha_start_year + years

        dasha_period = DashaPeriod(
            planet_sequence=dasha_codes[i],
            planet_small=start_planet_code if i == 0 else dasha_codes[i],
            planet_num=i,
            planet=planet_name,
            start=f"{dasha_start_day}-{dasha_start_month}-{dasha_start_year}",
            end=f"{dasha_end_day}-{dasha_end_month}-{dasha_end_year}"
        )
        dashas.append(dasha_period)
        elapsed += years
        if elapsed >= 120:
            break

    return DashaCompleteResponse(
        dashas=dashas[:9],  # Only 9 main dashas
        start=birth_dt.strftime("%d-%b-%Y"),
        end=f"{120 + birth_dt.year}-{birth_dt.month}-{birth_dt.day}"
    )


# ─── Run ─────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)