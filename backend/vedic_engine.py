
import math
from datetime import datetime, timezone

import astronomy


SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer",
    "Leo", "Virgo", "Libra", "Scorpio",
    "Sagittarius", "Capricorn", "Aquarius", "Pisces",
]

SIGNS_NP = [
    "मेष", "वृषभ", "मिथुन", "कर्कट",
    "सिंह", "कन्या", "तुला", "वृश्चिक",
    "धनु", "मकर", "कुम्भ", "मीन",
]

NAKSHATRAS = [
    "Ashwini", "Bharani", "Krittika", "Rohini",
    "Mrigashira", "Ardra", "Punarvasu", "Pushya",
    "Ashlesha", "Magha", "Purva Phalguni",
    "Uttara Phalguni", "Hasta", "Chitra",
    "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha",
    "Shravana", "Dhanishta", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
]

NAKSHATRAS_NP = [
    "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी",
    "मृगशिरा", "आर्द्रा", "पुनर्वसु", "पुष्य",
    "आश्लेषा", "मघा", "पूर्वाफाल्गुनी",
    "उत्तराफाल्गुनी", "हस्त", "चित्रा",
    "स्वाती", "विशाखा", "अनुराधा", "ज्येष्ठा",
    "मूल", "पूर्वाषाढा", "उत्तराषाढा",
    "श्रवण", "धनिष्ठा", "शतभिषा",
    "पूर्वभाद्रपदा", "उत्तरभाद्रपदा", "रेवती",
]

PADA_SIZE = 360 / (27 * 4)
NAKSHATRA_SIZE = 360 / 27


def normalize(degrees: float) -> float:
    return degrees % 360


def julian_day(dt: datetime) -> float:
    """Convert an aware UTC datetime into Julian Day."""
    if dt.tzinfo is None:
        raise ValueError("Datetime must be timezone-aware.")

    dt = dt.astimezone(timezone.utc)

    return (
        dt.timestamp() / 86400.0
        + 2440587.5
    )


def lahiri_ayanamsa(dt: datetime) -> float:
    """
    Approximate traditional Lahiri/Chitrapaksha ayanamsha.

    Uses the published Indian ephemeris polynomial.
    This is a prototype approximation, not a replacement
    for a full Swiss Ephemeris implementation.
    """
    jd = julian_day(dt)

    # Julian centuries from 1900 Jan 0.813 ET.
    t = (jd - 2415020.3135) / 36525.0

    arcseconds = (
        22 * 3600
        + 27 * 60
        + 37.69
        + 5025.64 * t
        + 1.11 * t * t
    )

    return arcseconds / 3600.0


def get_sign(longitude: float) -> dict:
    longitude = normalize(longitude)

    sign_index = int(longitude // 30)
    degree = longitude % 30

    return {
        "sign_index": sign_index,
        "sign": SIGNS[sign_index],
        "sign_nepali": SIGNS_NP[sign_index],
        "degree": round(degree, 6),
    }


def get_nakshatra(longitude: float) -> dict:
    longitude = normalize(longitude)

    nakshatra_index = int(longitude // NAKSHATRA_SIZE)

    position_in_nakshatra = (
        longitude % NAKSHATRA_SIZE
    )

    pada = int(position_in_nakshatra // PADA_SIZE) + 1

    return {
        "index": nakshatra_index,
        "name": NAKSHATRAS[nakshatra_index],
        "name_nepali": NAKSHATRAS_NP[nakshatra_index],
        "pada": pada,
        "position_in_nakshatra": round(
            position_in_nakshatra, 6
        ),
    }


def get_planet_data(
    name: str,
    tropical_longitude: float,
    ayanamsa: float,
    retrograde: bool = False,
) -> dict:

    sidereal_longitude = normalize(
        tropical_longitude - ayanamsa
    )

    return {
        "name": name,
        "tropical_longitude": round(
            normalize(tropical_longitude), 6
        ),
        "sidereal_longitude": round(
            sidereal_longitude, 6
        ),
        **get_sign(sidereal_longitude),
        "nakshatra": get_nakshatra(
            sidereal_longitude
        ),
        "retrograde": retrograde,
    }


def calculate_mean_node(dt: datetime) -> float:
    """
    Approximate mean ascending lunar node longitude.
    Polynomial is expressed in the mean ecliptic of date.
    """
    jd = julian_day(dt)

    t = (jd - 2451545.0) / 36525.0

    omega = (
        125.04452
        - 1934.136261 * t
        + 0.0020708 * t * t
        + (t * t * t) / 450000.0
    )

    return normalize(omega)


def calculate_obliquity(dt: datetime) -> float:
    """Approximate mean obliquity of the ecliptic."""
    jd = julian_day(dt)
    t = (jd - 2451545.0) / 36525.0

    arcseconds = (
        84381.448
        - 46.8150 * t
        - 0.00059 * t * t
        + 0.001813 * t * t * t
    )

    return arcseconds / 3600.0


def calculate_ascendant(
    astro_time,
    dt: datetime,
    latitude: float,
    longitude: float,
    ayanamsa: float,
) -> dict:
    """
    Calculate an approximate sidereal Ascendant.

    Uses Greenwich sidereal time, geographic longitude,
    latitude and mean obliquity.
    """

    gst_hours = astronomy.SiderealTime(astro_time)

    local_sidereal_degrees = normalize(
        gst_hours * 15.0 + longitude
    )

    theta = math.radians(local_sidereal_degrees)
    phi = math.radians(latitude)
    epsilon = math.radians(calculate_obliquity(dt))

    numerator = math.cos(theta)

    denominator = -(
        math.cos(epsilon) * math.sin(theta)
        + math.tan(phi) * math.sin(epsilon)
    )

    tropical_ascendant = normalize(
        math.degrees(math.atan2(
            numerator,
            denominator,
        ))
    )

    sidereal_ascendant = normalize(
        tropical_ascendant - ayanamsa
    )

    return {
        "tropical_longitude": round(
            tropical_ascendant, 6
        ),
        "sidereal_longitude": round(
            sidereal_ascendant, 6
        ),
        **get_sign(sidereal_ascendant),
        "nakshatra": get_nakshatra(
            sidereal_ascendant
        ),
        "local_sidereal_time_degrees": round(
            local_sidereal_degrees, 6
        ),
    }


def calculate_navamsa(longitude: float) -> dict:
    """
    Calculate the Navamsha (D9) sign and degree
    from a sidereal longitude.
    Each Navamsha division is 3 degrees 20 minutes.
    """
    longitude = normalize(longitude)

    sign_index = int(longitude // 30)
    degree_in_sign = longitude % 30

    navamsa_size = 30 / 9
    navamsa_part = min(
        int(degree_in_sign // navamsa_size), 8
    )

    navamsa_sign_index = (
        sign_index * 9 + navamsa_part
    ) % 12

    navamsa_degree = (
        degree_in_sign - navamsa_part * navamsa_size
    ) * 9

    return {
        "sign_index": navamsa_sign_index,
        "sign": SIGNS[navamsa_sign_index],
        "sign_nepali": SIGNS_NP[navamsa_sign_index],
        "degree": round(navamsa_degree, 6),
        "division": navamsa_part + 1,
    }


def build_divisional_houses(
    ascendant_sign_index: int,
    planets: list,
    division: str,
) -> list:
    """Build whole-sign houses for a divisional chart."""
    houses = []

    for house_number in range(1, 13):
        sign_index = (
            ascendant_sign_index + house_number - 1
        ) % 12

        if division == "D1":
            occupants = [
                p["name"] for p in planets
                if p["sign_index"] == sign_index
            ]
        else:
            occupants = [
                p["name"] for p in planets
                if p["navamsa"]["sign_index"] == sign_index
            ]

        houses.append({
            "house": house_number,
            "sign": SIGNS[sign_index],
            "sign_nepali": SIGNS_NP[sign_index],
            "sign_index": sign_index,
            "planets": occupants,
        })

    return houses

def build_houses(ascendant_sign_index: int) -> list:
    houses = []

    for house_number in range(1, 13):
        sign_index = (
            ascendant_sign_index + house_number - 1
        ) % 12

        houses.append({
            "house": house_number,
            "sign": SIGNS[sign_index],
            "sign_nepali": SIGNS_NP[sign_index],
            "sign_index": sign_index,
        })

    return houses


def build_vedic_chart(
    dt: datetime,
    astro_time,
    latitude: float,
    longitude: float,
    tropical_positions: dict,
    retrograde: dict,
) -> dict:

    ayanamsa = lahiri_ayanamsa(dt)

    ascendant = calculate_ascendant(
        astro_time,
        dt,
        latitude,
        longitude,
        ayanamsa,
    )

    planets = []

    for name, tropical_longitude in tropical_positions.items():
        planet = get_planet_data(
            name,
            tropical_longitude,
            ayanamsa,
            retrograde.get(name, False),
        )

        planet["navamsa"] = calculate_navamsa(
            planet["sidereal_longitude"]
        )

        planets.append(planet)

    # Mean Rahu and opposite Ketu.
    rahu_tropical = calculate_mean_node(dt)
    ketu_tropical = normalize(rahu_tropical + 180)

    for name, tropical_longitude in [
        ("Rahu", rahu_tropical),
        ("Ketu", ketu_tropical),
    ]:
        planet = get_planet_data(
            name,
            tropical_longitude,
            ayanamsa,
            True,
        )

        planet["navamsa"] = calculate_navamsa(
            planet["sidereal_longitude"]
        )

        planets.append(planet)

    # D1: Lagna chart
    lagna_sign_index = ascendant["sign_index"]

    for planet in planets:
        planet["house"] = (
            (planet["sign_index"] - lagna_sign_index) % 12
        ) + 1

    lagna_houses = build_divisional_houses(
        lagna_sign_index, planets, "D1"
    )

    # D9: Navamsha chart
    navamsa_ascendant = calculate_navamsa(
        ascendant["sidereal_longitude"]
    )

    navamsa_sign_index = navamsa_ascendant["sign_index"]

    navamsa_planets = []

    for planet in planets:
        nav = planet["navamsa"]

        navamsa_planets.append({
            "name": planet["name"],
            "sign_index": nav["sign_index"],
            "sign": nav["sign"],
            "sign_nepali": nav["sign_nepali"],
            "degree": nav["degree"],
            "retrograde": planet["retrograde"],
            "house": (
                (nav["sign_index"] - navamsa_sign_index) % 12
            ) + 1,
        })

    navamsa_houses = build_divisional_houses(
        navamsa_sign_index, planets, "D9"
    )

    return {
        "ayanamsa": {
            "name": "Lahiri / Chitrapaksha",
            "degrees": round(ayanamsa, 6),
            "method": "Traditional Indian ephemeris polynomial approximation",
        },
        "ascendant": {
            **ascendant,
            "name": "Lagna",
            "name_nepali": "लग्न",
        },
        "planets": planets,
        "houses": lagna_houses,
        "house_system": "Whole Sign",
        "nodes": "Mean lunar node",
        "charts": {
            "lagna": {
                "name": "Rashi Chart",
                "division": "D1",
                "ascendant": ascendant,
                "planets": [
                    {
                        "name": p["name"],
                        "sign": p["sign"],
                        "sign_index": p["sign_index"],
                        "degree": p["degree"],
                        "house": p["house"],
                        "retrograde": p["retrograde"],
                    }
                    for p in planets
                ],
                "houses": lagna_houses,
            },
            "navamsa": {
                "name": "Navamsha Chart",
                "division": "D9",
                "ascendant": navamsa_ascendant,
                "planets": navamsa_planets,
                "houses": navamsa_houses,
            },
        },
        "calculation_status": "Prototype - requires ephemeris validation",
    }

    return {
        "ayanamsa": {
            "name": "Lahiri / Chitrapaksha",
            "degrees": round(ayanamsa, 6),
            "method": "Traditional Indian ephemeris polynomial approximation",
        },
        "ascendant": {
            **ascendant,
            "name": "Lagna",
            "name_nepali": "लग्न",
        },
        "planets": planets,
        "houses": houses,
        "house_system": "Whole Sign",
        "nodes": "Mean lunar node",
        "calculation_status": "Prototype - requires ephemeris validation",
    }
