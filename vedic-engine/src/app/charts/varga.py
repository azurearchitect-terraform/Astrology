"""Divisional Varga (harmonic chart) calculations."""
from typing import List, Dict
from .chart import HouseSignData


class VargaCalculator:
    """Calculate divisional charts (Vargas)."""

    # Divisional chart factors
    VARGAS = {
        1: {"name": "Rashi", "factor": 1, "houses": True},
        2: {"name": "Hora", "factor": 2, "houses": True},
        3: {"name": "Drekkana", "factor": 3, "houses": True},
        4: {"name": "Chaturthamsha", "factor": 4, "houses": True},
        7: {"name": "Saptamsha", "factor": 7, "houses": True},
        9: {"name": "Navamsha", "factor": 9, "houses": True},
        10: {"name": "Dashamsha", "factor": 10, "houses": True},
        12: {"name": "Dwadashamsha", "factor": 12, "houses": True},
        16: {"name": "Shodashamsha", "factor": 16, "houses": True},
        20: {"name": "Vimshamsha", "factor": 20, "houses": True},
        24: {"name": "Chaturvimshamsha", "factor": 24, "houses": True},
        27: {"name": "Saptavimshamsha", "factor": 27, "houses": True},
        30: {"name": "Trimshamsha", "factor": 30, "houses": True},
        40: {"name": "Chaturlashvini", "factor": 40, "houses": True},
        45: {"name": "Pancashashti", "factor": 45, "houses": True},
        60: {"name": "Shashtiamsha", "factor": 60, "houses": True},
    }

    SIGNS = [
        "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
        "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
    ]

    @staticmethod
    def calculate_varga(planet_longitude: float, factor: int) -> tuple[float, int]:
        """
        Calculate a position in a divisional chart.

        Args:
            planet_longitude: Sidereal longitude in degrees (0-360)
            factor: Divisional factor (e.g., 2 for Hora, 9 for Navamsha)

        Returns:
            Tuple of (longitude in divisional chart, sign number 1-12)
        """
        # Normalize to 0-360
        lon = planet_longitude % 360

        # Each sign in base has factor subdivisions
        # In Navamsha (factor 9): each Rashi sign is divided into 9 parts = 3°20' each
        # In Hora (factor 2): each sign divided into 2 parts = 15° each

        # Calculate position within the sign
        sign_number = int(lon // 30) + 1
        if sign_number > 12:
            sign_number -= 12

        # Position within the sign (0-30 degrees)
        pos_in_sign = lon % 30

        # Sub-division position
        division_size = 30.0 / factor  # degrees per division
        division_number = int(pos_in_sign // division_size) + 1

        # The sign in divisional chart
        varga_sign = ((sign_number - 1) * factor + (division_number - 1)) // factor + 1

        # New longitude in divisional chart
        varga_lon = ((sign_number - 1) * factor + (division_number - 1)) * division_size

        return varga_lon % 360, varga_sign

    def calculate_all_vargas(self, planets: Dict, asc: dict) -> Dict[int, List[Dict]]:
        """Calculate all divisional charts."""
        results = {}

        # Get all planet positions
        all_planets = dict(planets)
        all_planets["Ascendant"] = asc

        for varga_num, varga_info in self.VARGAS.items():
            varga_planets = {}
            factor = varga_info["factor"]

            for planet_name, pos in all_planets.items():
                varga_lon, varga_sign = self.calculate_varga(pos.longitude, factor)

                varga_planets[planet_name] = {
                    "longitude": varga_lon,
                    "sign": varga_sign,
                    "sign_name": self.SIGNS[varga_sign - 1] if varga_sign <= 12 else "Unknown",
                    "original_lon": pos.longitude,
                }

            results[varga_num] = varga_planets

        return results

    def to_house_sign_data(self, varga_planets: Dict, houses: List[float]) -> List[Dict]:
        """Convert varga planets to HouseSignData format for API response."""
        # Create 12 houses worth of data
        house_data = []

        for house in range(1, 13):
            house_entry = {
                "sign": house,
                "sign_name": self.SIGNS[house - 1],
                "planet": [],
                "planet_small": [],
                "planet_small_deg": [],
                "planet_retro": []
            }

            # Find planets in this house
            for planet_name, pos in varga_planets.items():
                if pos["sign"] == house:
                    house_entry["planet"].append(planet_name)
                    house_entry["planet_small"].append(planet_name[:2].upper())

                    # Format degree
                    deg = int(pos["longitude"])
                    mins = int((pos["longitude"] % 1) * 60)
                    house_entry["planet_small_deg"].append(f"{deg}°{mins}'")

            house_data.append(house_entry)

        return house_data