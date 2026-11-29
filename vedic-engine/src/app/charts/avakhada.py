"""Avakhada calculations: Varna, Vashya, Yoni, Gan, Nadi, Tatva, etc."""
from typing import Dict, Tuple, Optional


class AvakhadaCalculator:
    """Calculate Avakhada details from Moon nakshatra and ascendant."""

    SIGNS = [
        "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
        "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
    ]

    NAKSHATRAS = [
        "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
        "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
        "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
        "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
        "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
    ]

    # Varna based on Moon sign (water signs = Brahmin, fire = Kshatriya, etc.)
    VARNA_MAP = {
        "Cancer": "Brahmin", "Scorpio": "Brahmin", "Pisces": "Brahmin",
        "Aries": "Kshatriya", "Leo": "Kshatriya", "Sagittarius": "Kshatriya",
        "Taurus": "Vaishya", "Virgo": "Vaishya", "Capricorn": "Vaishya",
        "Gemini": "Shudra", "Libra": "Shudra", "Aquarius": "Shudra",
    }

    # Vashya based on Moon sign
    VASHYA_MAP = {
        "Aries": "Chatushpada", "Taurus": "Chatushpada", "Gemini": "Manava",
        "Cancer": "Jalachara", "Leo": "Vanachara", "Virgo": "Manava",
        "Libra": "Manava", "Scorpio": "Jalachara", "Sagittarius": "Chatushpada",
        "Capricorn": "Jalachara", "Aquarius": "Manava", "Pisces": "Jalachara",
    }

    # Yoni based on nakshatra
    NAKSHATRA_YONI = {
        "Ashwini": "Ashwa", "Bharani": "Gaja", "Krittika": "Mesha", "Rohini": "Sarpa",
        "Mrigashira": "Sarpa", "Ardra": "Shwan", "Punarvasu": "Marjar", "Pushya": "Mesha",
        "Ashlesha": "Marjar", "Magha": "Mooshak", "Purva Phalguni": "Mooshak", "Uttara Phalguni": "Gau",
        "Hasta": "Mahisha", "Chitra": "Vyaghra", "Swati": "Mahisha", "Vishakha": "Vyaghra",
        "Anuradha": "Mrig", "Jyeshtha": "Mrig", "Mula": "Shwan", "Purva Ashadha": "Vanar",
        "Uttara Ashadha": "Nakul", "Shravana": "Vanar", "Dhanishta": "Simha", "Shatabhisha": "Ashwa",
        "Purva Bhadrapada": "Simha", "Uttara Bhadrapada": "Gau", "Revati": "Gaja",
    }

    # Gana based on nakshatra
    NAKSHATRA_GANA = {
        "Ashwini": "Deva", "Bharani": "Manushya", "Krittika": "Rakshasa", "Rohini": "Manushya",
        "Mrigashira": "Deva", "Ardra": "Manushya", "Punarvasu": "Deva", "Pushya": "Deva",
        "Ashlesha": "Rakshasa", "Magha": "Rakshasa", "Purva Phalguni": "Manushya", "Uttara Phalguni": "Manushya",
        "Hasta": "Deva", "Chitra": "Rakshasa", "Swati": "Deva", "Vishakha": "Rakshasa",
        "Anuradha": "Deva", "Jyeshtha": "Rakshasa", "Mula": "Rakshasa", "Purva Ashadha": "Manushya",
        "Uttara Ashadha": "Manushya", "Shravana": "Deva", "Dhanishta": "Rakshasa", "Shatabhisha": "Rakshasa",
        "Purva Bhadrapada": "Manushya", "Uttara Bhadrapada": "Manushya", "Revati": "Deva",
    }

    # Nadi based on nakshatra
    NAKSHATRA_NADI = {
        "Ashwini": "Adi", "Bharani": "Madhya", "Krittika": "Antya", "Rohini": "Adi",
        "Mrigashira": "Madhya", "Ardra": "Antya", "Punarvasu": "Adi", "Pushya": "Madhya",
        "Ashlesha": "Antya", "Magha": "Adi", "Purva Phalguni": "Madhya", "Uttara Phalguni": "Antya",
        "Hasta": "Adi", "Chitra": "Madhya", "Swati": "Antya", "Vishakha": "Adi",
        "Anuradha": "Madhya", "Jyeshtha": "Antya", "Mula": "Adi", "Purva Ashadha": "Madhya",
        "Uttara Ashadha": "Antya", "Shravana": "Adi", "Dhanishta": "Madhya", "Shatabhisha": "Antya",
        "Purva Bhadrapada": "Adi", "Uttara Bhadrapada": "Madhya", "Revati": "Antya",
    }

    # Name alphabet (Svaras) based on nakshatra and pada
    # Pada 1 = 0°, Pada 2 = 3°20', Pada 3 = 6°40', Pada 4 = 10°0'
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
        "Revati": ["De", "Do", "Cha", "Chi"],
    }

    # Tatva (Element) based on Moon sign
    TATVA_MAP = {
        "Aries": "Fire", "Leo": "Fire", "Sagittarius": "Fire",
        "Taurus": "Earth", "Virgo": "Earth", "Capricorn": "Earth",
        "Gemini": "Air", "Libra": "Air", "Aquarius": "Air",
        "Cancer": "Water", "Scorpio": "Water", "Pisces": "Water",
    }

    # Paya (Metal) based on Moon's house from Lagna
    PAYA_MAP = {
        1: "Gold", 2: "Silver", 3: "Copper", 4: "Silver",
        5: "Gold", 6: "Iron", 7: "Silver", 8: "Iron",
        9: "Gold", 10: "Silver", 11: "Copper", 12: "Silver",
    }

    # Yunja based on nakshatra
    NAKSHATRA_YUNJA = {
        "Ashwini": "Poorva", "Bharani": "Poorva", "Krittika": "Poorva", "Rohini": "Poorva",
        "Mrigashira": "Poorva", "Ardra": "Poorva", "Punarvasu": "Poorva", "Pushya": "Madhya",
        "Ashlesha": "Madhya", "Magha": "Madhya", "Purva Phalguni": "Madhya", "Uttara Phalguni": "Madhya",
        "Hasta": "Madhya", "Chitra": "Madhya", "Swati": "Madhya", "Vishakha": "Uttara",
        "Anuradha": "Uttara", "Jyeshtha": "Uttara", "Mula": "Uttara", "Purva Ashadha": "Uttara",
        "Uttara Ashadha": "Uttara", "Shravana": "Uttara", "Dhanishta": "Uttara", "Shatabhisha": "Uttara",
        "Purva Bhadrapada": "Uttara", "Uttara Bhadrapada": "Uttara", "Revati": "Uttara",
    }

    @classmethod
    def calculate(cls, moon_lon: float, moon_sign: str, asc_lon: float,
                  nakshatra_idx: int, pada: int, moon_house_from_lagna: int) -> Dict:
        """
        Calculate all Avakhada values.

        Args:
            moon_lon: Moon's sidereal longitude in degrees
            moon_sign: Moon's sign name
            asc_lon: Ascendant longitude in degrees
            nakshatra_idx: Nakshatra index (0-26)
            pada: Pada number (1-4)
            moon_house_from_lagna: Moon's house number from Lagna

        Returns:
            Dictionary with all Avakhada values
        """
        nakshatra = cls.NAKSHATRAS[nakshatra_idx]

        # Calculate charan (sub-pada position within nakshatra)
        # Each nakshatra is 13°20' = 4 * 3°20' per pada
        nakshatra_start = nakshatra_idx * 13.333333  # 13°20' in degrees
        pos_in_nakshatra = moon_lon - nakshatra_start
        charan = int(pos_in_nakshatra // (3.333333)) + 1  # 3°20' per charan
        if charan > 4:
            charan = 4

        return {
            "varna": cls.VARNA_MAP.get(moon_sign, "Brahmin"),
            "vashya": cls.VASHYA_MAP.get(moon_sign, "Jalachara"),
            "sign": moon_sign,
            "sign_lord": cls._get_sign_lord(moon_sign),
            "charan": charan,
            "yoni": cls.NAKSHATRA_YONI.get(nakshatra, "Gaja"),
            "gan": cls.NAKSHATRA_GANA.get(nakshatra, "Deva"),
            "nadi": cls.NAKSHATRA_NADI.get(nakshatra, "Madhya"),
            "tatva": cls.TATVA_MAP.get(moon_sign, "Water"),
            "name_alphabet": cls.NAKSHATRA_SYLLABLES.get(nakshatra, ["Da", "De", "Di", "Du"])[pada - 1],
            "paya": cls.PAYA_MAP.get(moon_house_from_lagna, "Silver"),
            "yunja": cls.NAKSHATRA_YUNJA.get(nakshatra, "Madhya"),
        }

    @staticmethod
    def _get_sign_lord(sign: str) -> str:
        """Get the planet lord of a sign."""
        lords = {
            "Aries": "Mars", "Taurus": "Venus", "Gemini": "Mercury", "Cancer": "Moon",
            "Leo": "Sun", "Virgo": "Mercury", "Libra": "Venus", "Scorpio": "Mars",
            "Sagittarius": "Jupiter", "Capricorn": "Saturn", "Aquarius": "Saturn", "Pisces": "Jupiter",
        }
        return lords.get(sign, "")

    @classmethod
    def get_nakshatra_and_pada(cls, longitude: float) -> Tuple[int, int, str]:
        """Get nakshatra index, pada, and name from longitude."""
        # Normalize to 0-360
        lon = longitude % 360

        # Each nakshatra is 13°20' (13.333... degrees)
        nakshatra_width = 360.0 / 27  # 13.333...
        nakshatra_idx = int(lon / nakshatra_width)
        if nakshatra_idx >= 27:
            nakshatra_idx = 26

        # Calculate pada (4 padas per nakshatra, each 3°20')
        pada_width = nakshatra_width / 4  # 3.333... degrees
        nakshatra_start = nakshatra_idx * nakshatra_width
        pos_in_nakshatra = lon - nakshatra_start
        pada = int(pos_in_nakshatra // pada_width) + 1
        if pada > 4:
            pada = 4

        nakshatra = cls.NAKSHATRAS[nakshatra_idx]
        return nakshatra_idx, pada, nakshatra