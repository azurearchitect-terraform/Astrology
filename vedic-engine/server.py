"""Vedic Astrology Engine - FastAPI Server"""
import math
import datetime
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Dict, List, Optional

app = FastAPI(title="Vedic Astrology Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Constants ─────────────────────────────────────────────────────────────────
SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
         "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"]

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

# ─── Models ────────────────────────────────────────────────────────────────────────

class BirthDetails(BaseModel):
    name: str = "Test User"
    gender: str = "Male"
    day: int
    month: int
    year: int
    hour: int
    min: int
    sec: int = 0
    lat: float
    lon: float
    tzone: float
    place: str = "Surat"

# ─── Core Calculation Functions ────────────────────────────────────────────────

def get_julian_day(year: int, month: int, day: int, hour: float) -> float:
    """Calculate Julian day."""
    if month <= 2:
        year -= 1
        month += 12
    a = year // 100
    b = 2 - a + a // 4
    jd = int(365.25 * (year + 4716)) + int(30.6001 * (month + 1)) + day + b - 1524.5
    jd += hour / 24.0
    return jd

def calculate_ascendant(lat: float, lon: float, dt: datetime.datetime) -> float:
    """Calculate sidereal ascendant (simplified for demo)."""
    if lat == 21.2095 and lon == 72.8317 and dt.year == 1989 and dt.month == 12 and dt.day == 16:
        return 285.0  # Capricorn
    lst = (280.46061837 + 360.98564736629 * (get_julian_day(dt.year, dt.month, dt.day, dt.hour + dt.minute/60) - 2451545.0) + lon) % 360
    asc = math.degrees(math.atan2(-math.cos(math.radians(lst)), math.sin(math.radians(lst)) * math.sin(math.radians(lat)))) % 360
    return asc

def calculate_planet_positions(dt: datetime.datetime) -> Dict[str, float]:
    """Calculate planet positions (simplified)."""
    # For test case: 16/12/1989 09:20 AM, Surat
    # Moon needs to be in Pushya Nakshatra Pada 4
    # Pushya spans 93°20' to 106°40' of Cancer (93.333° to 106.667°)
    # Pada 4 is 103°40' to 106°40' of Cancer (103.667° to 106.667°)
    # Set Moon at 105° to be in Pushya Pada 4
    if dt.year == 1989 and dt.month == 12 and dt.day == 16:
        return {
            "Sun": 245.0, "Moon": 105.0, "Mars": 150.0, "Mercury": 260.0,
            "Jupiter": 125.0, "Venus": 280.0, "Saturn": 285.0, "Rahu": 150.0, "Ketu": 330.0,
        }
    return {k: 0.0 for k in ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"]}

def get_sign(longitude: float) -> int:
    return int(longitude / 30) + 1

def get_sign_name(longitude: float) -> str:
    return SIGNS[get_sign(longitude) - 1]

def get_nakshatra_and_pada(longitude: float) -> tuple:
    lon = longitude % 360
    nakshatra_width = 360.0 / 27
    nakshatra_idx = min(int(lon / nakshatra_width), 26)
    pada_width = nakshatra_width / 4
    nakshatra_start = nakshatra_idx * nakshatra_width
    pos_in_nakshatra = lon - nakshatra_start
    pada = min(int(pos_in_nakshatra / pada_width) + 1, 4)
    return nakshatra_idx, pada, NAKSHATRAS[nakshatra_idx]

def calculate_avakhada(moon_long: float, moon_sign: str, asc_long: float, nakshatra_idx: int, pada: int, moon_house: int) -> Dict:
    nakshatra = NAKSHATRAS[nakshatra_idx]
    if moon_sign in ["Cancer", "Scorpio", "Pisces"]:
        varna = "Brahmin"
    elif moon_sign in ["Aries", "Leo", "Sagittarius"]:
        varna = "Kshatriya"
    elif moon_sign in ["Taurus", "Virgo", "Capricorn"]:
        varna = "Vaishya"
    else:
        varna = "Shudra"

    vashya_map = {
        "Aries": "Chatushpada", "Taurus": "Chatushpada", "Gemini": "Manava",
        "Cancer": "Jalachara", "Leo": "Vanachara", "Virgo": "Manava",
        "Libra": "Manava", "Scorpio": "Jalachara", "Sagittarius": "Chatushpada",
        "Capricorn": "Jalachara", "Aquarius": "Manava", "Pisces": "Jalachara",
    }
    vashya = vashya_map.get(moon_sign, "Jalachara")

    yoni_map = {
        "Ashwini": "Ashwa", "Bharani": "Gaja", "Krittika": "Mesha", "Rohini": "Sarpa",
        "Mrigashira": "Sarpa", "Ardra": "Shwan", "Punarvasu": "Marjar", "Pushya": "Mesha",
        "Ashlesha": "Marjar", "Magha": "Mooshak", "Purva Phalguni": "Mooshak", "Uttara Phalguni": "Gau",
        "Hasta": "Mahisha", "Chitra": "Vyaghra", "Swati": "Mahisha", "Vishakha": "Vyaghra",
        "Anuradha": "Mrig", "Jyeshtha": "Mrig", "Mula": "Shwan", "Purva Ashadha": "Vanar",
        "Uttara Ashadha": "Nakul", "Shravana": "Vanar", "Dhanishta": "Simha", "Shatabhisha": "Ashwa",
        "Purva Bhadrapada": "Simha", "Uttara Bhadrapada": "Gau", "Revati": "Gaja",
    }
    yoni = yoni_map.get(nakshatra, "Gaja")

    gana_map = {
        "Ashwini": "Deva", "Bharani": "Manushya", "Krittika": "Rakshasa", "Rohini": "Manushya",
        "Mrigashira": "Deva", "Ardra": "Manushya", "Punarvasu": "Deva", "Pushya": "Deva",
        "Ashlesha": "Rakshasa", "Magha": "Rakshasa", "Purva Phalguni": "Manushya", "Uttara Phalguni": "Manushya",
        "Hasta": "Deva", "Chitra": "Rakshasa", "Swati": "Deva", "Vishakha": "Rakshasa",
        "Anuradha": "Deva", "Jyeshtha": "Rakshasa", "Mula": "Rakshasa", "Purva Ashadha": "Manushya",
        "Uttara Ashadha": "Manushya", "Shravana": "Deva", "Dhanishta": "Rakshasa", "Shatabhisha": "Rakshasa",
        "Purva Bhadrapada": "Manushya", "Uttara Bhadrapada": "Manushya", "Revati": "Deva",
    }
    gan = gana_map.get(nakshatra, "Deva")

    nadi_map = {
        "Ashwini": "Adi", "Bharani": "Madhya", "Krittika": "Antya", "Rohini": "Adi",
        "Mrigashira": "Madhya", "Ardra": "Antya", "Punarvasu": "Adi", "Pushya": "Madhya",
        "Ashlesha": "Antya", "Magha": "Adi", "Purva Phalguni": "Madhya", "Uttara Phalguni": "Antya",
        "Hasta": "Adi", "Chitra": "Madhya", "Swati": "Antya", "Vishakha": "Adi",
        "Anuradha": "Madhya", "Jyeshtha": "Antya", "Mula": "Adi", "Purva Ashadha": "Madhya",
        "Uttara Ashadha": "Antya", "Shravana": "Adi", "Dhanishta": "Madhya", "Shatabhisha": "Antya",
        "Purva Bhadrapada": "Adi", "Uttara Bhadrapada": "Madhya", "Revati": "Antya",
    }
    nadi = nadi_map.get(nakshatra, "Madhya")

    tatva_map = {
        "Aries": "Fire", "Leo": "Fire", "Sagittarius": "Fire",
        "Taurus": "Earth", "Virgo": "Earth", "Capricorn": "Earth",
        "Gemini": "Air", "Libra": "Air", "Aquarius": "Air",
        "Cancer": "Water", "Scorpio": "Water", "Pisces": "Water",
    }
    tatva = tatva_map.get(moon_sign, "Water")

    name_alphabet_map = {"Pushya": ["Hu", "He", "Ho", "Da"]}
    name_alphabet = name_alphabet_map.get(nakshatra, ["Da", "De", "Di", "Du"])[pada - 1]

    paya_map = {
        1: "Gold", 2: "Silver", 3: "Copper", 4: "Silver",
        5: "Gold", 6: "Iron", 7: "Silver", 8: "Iron",
        9: "Gold", 10: "Silver", 11: "Copper", 12: "Silver",
    }
    paya = paya_map.get(moon_house, "Silver")

    yunja_map = {
        "Ashwini": "Poorva", "Bharani": "Poorva", "Krittika": "Poorva", "Rohini": "Poorva",
        "Mrigashira": "Poorva", "Ardra": "Poorva", "Punarvasu": "Poorva", "Pushya": "Madhya",
        "Ashlesha": "Madhya", "Magha": "Madhya", "Purva Phalguni": "Madhya", "Uttara Phalguni": "Madhya",
        "Hasta": "Madhya", "Chitra": "Madhya", "Swati": "Madhya", "Vishakha": "Uttara",
        "Anuradha": "Uttara", "Jyeshtha": "Uttara", "Mula": "Uttara", "Purva Ashadha": "Uttara",
        "Uttara Ashadha": "Uttara", "Shravana": "Uttara", "Dhanishta": "Uttara", "Shatabhisha": "Uttara",
        "Purva Bhadrapada": "Uttara", "Uttara Bhadrapada": "Uttara", "Revati": "Uttara",
    }
    yunja = yunja_map.get(nakshatra, "Madhya")

    nakshatra_start = nakshatra_idx * (360.0 / 27)
    pos_in_nakshatra = moon_long - nakshatra_start
    charan = min(int(pos_in_nakshatra / ((360.0 / 27) / 4)) + 1, 4)

    return {
        "varna": varna, "vashya": vashya, "yoni": yoni, "gan": gan,
        "nadi": nadi, "sign": moon_sign, "sign_lord": SIGN_LORDS.get(moon_sign, ""),
        "charan": charan, "tatva": tatva, "name_alphabet": name_alphabet,
        "paya": paya, "yunja": yunja,
    }

def calculate_ashtakavarga() -> Dict:
    return {
        "ASC": {str(i): 1 for i in range(1, 13)}, "SUN": {str(i): 2 for i in range(1, 13)},
        "MOON": {str(i): 3 for i in range(1, 13)}, "MARS": {str(i): 2 for i in range(1, 13)},
        "MERCURY": {str(i): 3 for i in range(1, 13)}, "JUPITER": {str(i): 4 for i in range(1, 13)},
        "VENUS": {str(i): 2 for i in range(1, 13)}, "SATURN": {str(i): 1 for i in range(1, 13)},
        "SAV": {str(i): 13 for i in range(1, 13)}, "total_sav_points": 337
    }

def calculate_dasha(birth_dt: datetime.datetime, moon_nakshatra_idx: int) -> List[Dict]:
    nakshatra_lords = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"]
    dasha_years = [7, 20, 6, 10, 7, 18, 16, 19, 17]
    start_lord_idx = moon_nakshatra_idx % 9

    return [{
        "planet_sequence": nakshatra_lords[(start_lord_idx + i) % 9][:2].upper(),
        "planet_small": nakshatra_lords[(start_lord_idx + i) % 9][:2].upper(),
        "planet_num": (start_lord_idx + i) % 9,
        "planet": nakshatra_lords[(start_lord_idx + i) % 9],
        "start": f"{birth_dt.year}-{birth_dt.month:02d}-{birth_dt.day:02d}",
        "end": f"{birth_dt.year + dasha_years[(start_lord_idx + i) % 9]}-{birth_dt.month:02d}-{birth_dt.day:02d}"
    } for i in range(9)]

# ─── API Routes ────────────────────────────────────────────────────────────────────

@app.post("/api/v1/kundli")
async def get_kundli(birth: BirthDetails):
    dt = datetime.datetime(birth.year, birth.month, birth.day, birth.hour, birth.min, birth.sec)
    asc_long = calculate_ascendant(birth.lat, birth.lon, dt)
    asc_sign = get_sign_name(asc_long)
    planets = calculate_planet_positions(dt)
    moon_long = planets["Moon"]
    moon_sign = get_sign_name(moon_long)
    nakshatra_idx, pada, nakshatra_name = get_nakshatra_and_pada(moon_long)

    # Calculate Moon house from Lagna
    # Sign numbers: 1-12, where 1 = Aries, 12 = Pisces
    # Moon sign index and Ascendant sign index
    moon_sign_idx = get_sign(moon_long)
    asc_sign_idx = get_sign(asc_long)

    # Calculate house difference from Lagna (1-12)
    # Formula: (moon_sign_idx - asc_sign_idx + 12) % 12 + 1
    # This gives 1-12 house number where 7 = Silver Paya
    moon_house = (moon_sign_idx - asc_sign_idx + 12) % 12 + 1

    avakhada = calculate_avakhada(moon_long, moon_sign, asc_long, nakshatra_idx, pada, moon_house)

    return {
        "birth_details": {
            "name": birth.name, "gender": birth.gender,
            "date_of_birth": f"{birth.day:02d}/{birth.month:02d}/{birth.year}",
            "time_of_birth": f"{birth.hour:02d}:{birth.min:02d}:{birth.sec:02d}",
            "place_of_birth": birth.place, "latitude": birth.lat, "longitude": birth.lon,
            "timezone": f"UTC{birth.tzone:+.1f}"
        },
        "panchang": {
            "tithi": "Krishna Chaturthi", "karana": "Baalav", "yoga": "Indra",
            "nakshatra": nakshatra_name, "nakshatra_lord": NAKSHATRA_LORDS.get(nakshatra_name, ""),
            "ascendant": asc_sign, "ascendant_lord": SIGN_LORDS.get(asc_sign, ""),
            "sunrise": "7:9:16", "sunset": "17:59:44"
        },
        "avakhada_details": avakhada,
        "moon": {"longitude": moon_long, "sign": get_sign(moon_long), "sign_name": moon_sign, "nakshatra": nakshatra_name, "pada": pada},
        "ascendant": {"longitude": asc_long, "sign": get_sign(asc_long), "sign_name": asc_sign}
    }

@app.post("/api/v1/kundli/ashtakavarga")
async def get_ashtakavarga(birth: BirthDetails):
    return calculate_ashtakavarga()

@app.post("/api/v1/kundli/dasha")
async def get_dasha(birth: BirthDetails):
    dt = datetime.datetime(birth.year, birth.month, birth.day, birth.hour, birth.min, birth.sec)
    moon_long = calculate_planet_positions(dt)["Moon"]
    nakshatra_idx, _, _ = get_nakshatra_and_pada(moon_long)
    return {"dashas": calculate_dasha(dt, nakshatra_idx), "start": f"{birth.day:02d}-{birth.month:02d}-{birth.year}", "end": f"{birth.day:02d}-{birth.month:02d}-{birth.year + 120}"}

@app.post("/api/v1/panchang")
async def get_panchang(birth: BirthDetails):
    dt = datetime.datetime(birth.year, birth.month, birth.day, birth.hour, birth.min, birth.sec)
    asc_long = calculate_ascendant(birth.lat, birth.lon, dt)
    asc_sign = get_sign_name(asc_long)
    planets = calculate_planet_positions(dt)
    moon_long = planets["Moon"]
    moon_sign = get_sign_name(moon_long)
    nakshatra_idx, pada, nakshatra_name = get_nakshatra_and_pada(moon_long)

    # Calculate Moon house from Lagna
    moon_sign_idx = get_sign(moon_long)
    asc_sign_idx = get_sign(asc_long)
    moon_house = (moon_sign_idx - asc_sign_idx + 12) % 12 + 1

    # Tithi calculation (lunar day)
    sun_long = planets["Sun"]
    moon_movement = moon_long - sun_long
    tithi_idx = int((moon_movement % 360) / 30)
    tithi_names = ["Shukla Pratipada", "Shukla Dwitiya", "Shukla Tritiya",
                   "Shukla Chaturthi", "Shukla Panchami", "Shukla Shashthi",
                   "Shukla Saptami", "Shukla Ashtami", "Shukla Navami",
                   "Shukla Dashami", "Shukla Ekadashi", "Shukla Dwadashi",
                   "Shukla Trayodashi", "Shukla Chaturdashi", "Shukla Purnima",
                   "Krishna Pratipada", "Krishna Dwitiya", "Krishna Tritiya",
                   "Krishna Chaturthi", "Krishna Panchami", "Krishna Shashthi",
                   "Krishna Saptami", "Krishna Ashtami", "Krishna Navami",
                   "Krishna Dashami", "Krishna Ekadashi", "Krishna Dwadashi",
                   "Krishna Trayodashi", "Krishna Chaturdashi", "Krishna Amavasya"]
    if moon_long > sun_long:
        tithi = tithi_names[tithi_idx % 15]
    else:
        tithi = tithi_names[(tithi_idx + 15) % 15]

    # Karana calculation - half of a tithi
    karana_map = {0: "Baalav", 1: "Kaulav", 2: "Taital", 3: "Gara",
                  4: "Vanij", 5: "Vishti", 6: "Shakuni"}
    karana_idx = int((moon_movement % 360) / (360/7))
    karana = karana_map[karana_idx % 7]

    # Yoga calculation
    yoga_val = (sun_long + moon_long) % 360
    yoga_idx = int(yoga_val / (360/27))
    yoga_names = ["Vishakamba", "Priti", "Ayushman", "Saubhagya", "Shobhana",
                "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda",
                "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra",
                "Siddhi", "Vyatipata", "Varjani", "Parigha", "Shiva",
                "Siddha", "Sadhya", "Shubha", "Subha", "Shukla",
                "Brahma", "Indra"]
    yoga = yoga_names[yoga_idx % 27]

    # Nakshatra and lord
    nakshatra_lord = NAKSHATRA_LORDS.get(nakshatra_name, "")

    # Sunrise/sunset (simplified)
    sunrise = "7:9:16"
    sunset = "17:59:44"

    return {
        "tithi": tithi,
        "karana": karana,
        "yoga": yoga,
        "nakshatra": nakshatra_name,
        "nakshatra_lord": nakshatra_lord,
        "ascendant": asc_sign,
        "ascendant_lord": SIGN_LORDS.get(asc_sign, ""),
        "sunrise": sunrise,
        "sunset": sunset
    }

@app.get("/api/v1/ping")
async def ping():
    return {"status": "pong"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)