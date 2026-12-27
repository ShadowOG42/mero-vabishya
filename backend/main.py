
from datetime import date, datetime, time, timezone
from zoneinfo import ZoneInfo

import astronomy

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from geopy.geocoders import Nominatim
from pydantic import BaseModel, Field
from timezonefinder import TimezoneFinder

from vedic_engine import build_vedic_chart
from dasha_engine import build_vimshottari_dasha


# --------------------------------------------------
# APPLICATION CONFIGURATION
# --------------------------------------------------

app = FastAPI(
    title="Mero Vabishya API",
    description=(
        "Astronomical calculations and Vedic astrology "
        "services for Mero Vabishya."
    ),
    version="0.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://merovabishya.com",
        "https://www.merovabishya.com",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# SERVICES
# --------------------------------------------------

geolocator = Nominatim(
    user_agent="mero_vabishya_astrology_app"
)

timezone_finder = TimezoneFinder()


# --------------------------------------------------
# PLANET CONFIGURATION
# --------------------------------------------------

PLANETS = {
    "Mercury": astronomy.Body.Mercury,
    "Venus": astronomy.Body.Venus,
    "Mars": astronomy.Body.Mars,
    "Jupiter": astronomy.Body.Jupiter,
    "Saturn": astronomy.Body.Saturn,
}


# --------------------------------------------------
# REQUEST MODEL
# --------------------------------------------------

class BirthDetails(BaseModel):
    full_name: str = Field(
        min_length=1,
        max_length=100,
    )

    date_of_birth: date

    time_of_birth: time

    birth_place: str = Field(
        min_length=2,
        max_length=150,
    )

    country: str = Field(
        min_length=2,
        max_length=100,
    )


# --------------------------------------------------
# LOCATION AND TIMEZONE
# --------------------------------------------------

def get_location(place: str, country: str):

    try:
        location = geolocator.geocode(
            f"{place}, {country}",
            timeout=15,
        )

    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"Location service unavailable: {error}",
        )

    if not location:
        raise HTTPException(
            status_code=404,
            detail=(
                "Birthplace could not be found. "
                "Please check the location."
            ),
        )

    latitude = location.latitude
    longitude = location.longitude

    timezone_name = timezone_finder.timezone_at(
        lat=latitude,
        lng=longitude,
    )

    if not timezone_name:
        raise HTTPException(
            status_code=422,
            detail="Could not determine the birthplace timezone.",
        )

    return {
        "latitude": latitude,
        "longitude": longitude,
        "timezone": timezone_name,
        "resolved_address": location.address,
    }


def get_utc_datetime(
    birth_date: date,
    birth_time: time,
    timezone_name: str,
):

    try:
        local_timezone = ZoneInfo(timezone_name)

        local_datetime = datetime.combine(
            birth_date,
            birth_time,
        ).replace(tzinfo=local_timezone)

        return local_datetime.astimezone(timezone.utc)

    except Exception as error:
        raise HTTPException(
            status_code=422,
            detail=f"Could not convert birth time: {error}",
        )


# --------------------------------------------------
# ASTRONOMY ENGINE
# --------------------------------------------------

def get_astronomy_time(utc_datetime: datetime):

    return astronomy.Time.Make(
        utc_datetime.year,
        utc_datetime.month,
        utc_datetime.day,
        utc_datetime.hour,
        utc_datetime.minute,
        (
            utc_datetime.second
            + utc_datetime.microsecond / 1_000_000
        ),
    )


def get_tropical_positions(astro_time):

    positions = {}

    # Sun
    sun = astronomy.SunPosition(astro_time)

    positions["Sun"] = sun.elon

    # Moon
    moon = astronomy.EclipticGeoMoon(astro_time)

    positions["Moon"] = moon.lon

    # Other planets
    for planet_name, body in PLANETS.items():

        vector = astronomy.GeoVector(
            body,
            astro_time,
            True,
        )

        ecliptic = astronomy.Ecliptic(vector)

        positions[planet_name] = ecliptic.elon

    # Estimate retrograde motion using positions
    # one hour before and after birth.

    previous_time = astro_time.AddDays(-1 / 24)

    next_time = astro_time.AddDays(1 / 24)

    retrograde = {}

    for planet_name, body in PLANETS.items():

        previous = astronomy.Ecliptic(
            astronomy.GeoVector(
                body,
                previous_time,
                True,
            )
        ).elon

        following = astronomy.Ecliptic(
            astronomy.GeoVector(
                body,
                next_time,
                True,
            )
        ).elon

        movement = (
            following - previous + 180
        ) % 360 - 180

        retrograde[planet_name] = movement < 0

    return positions, retrograde


# --------------------------------------------------
# API ROUTES
# --------------------------------------------------

@app.get("/")
def root():

    return {
        "application": "Mero Vabishya",
        "message": "Welcome to the Mero Vabishya API.",
        "version": "0.2.0",
    }


@app.get("/health")
def health():

    return {
        "status": "healthy",
        "astronomy_engine": "available",
        "vedic_engine": "available",
        "dasha_engine": "available",
    }


# --------------------------------------------------
# BIRTH CHART AND DASHA GENERATION
# --------------------------------------------------

@app.post("/api/birth-chart")
def generate_birth_chart(details: BirthDetails):

    # 1. Resolve birthplace
    location = get_location(
        details.birth_place,
        details.country,
    )

    # 2. Convert local birth time to UTC
    utc_datetime = get_utc_datetime(
        details.date_of_birth,
        details.time_of_birth,
        location["timezone"],
    )

    # 3. Convert UTC datetime to Astronomy Engine time
    astro_time = get_astronomy_time(
        utc_datetime
    )

    # 4. Calculate tropical planetary positions
    tropical_positions, retrograde = get_tropical_positions(
        astro_time
    )

    # 5. Generate Vedic birth chart
    vedic_chart = build_vedic_chart(
        dt=utc_datetime,
        astro_time=astro_time,
        latitude=location["latitude"],
        longitude=location["longitude"],
        tropical_positions=tropical_positions,
        retrograde=retrograde,
    )

    # 6. Extract Moon's sidereal longitude
    moon_data = next(
        (
            planet
            for planet in vedic_chart["planets"]
            if planet["name"] == "Moon"
        ),
        None,
    )

    if moon_data is None:

        raise HTTPException(
            status_code=500,
            detail="Moon position could not be calculated.",
        )

    # 7. Calculate Vimshottari Dasha
    dasha = build_vimshottari_dasha(
        birth_datetime=utc_datetime,
        moon_sidereal_longitude=moon_data[
            "sidereal_longitude"
        ],
    )

    # 8. Return complete result
    return {
        "person": {
            "full_name": details.full_name,
            "date_of_birth": (
                details.date_of_birth.isoformat()
            ),
            "time_of_birth": (
                details.time_of_birth.isoformat()
            ),
            "birth_place": details.birth_place,
            "country": details.country,
        },

        "location": location,

        "calculation": {
            "engine": "Astronomy Engine",
            "zodiac": "Sidereal",
            "ayanamsa": "Lahiri",
            "coordinate_type": "Geocentric",
            "utc_datetime": utc_datetime.isoformat(),
        },

        "vedic_chart": vedic_chart,

        "dasha": dasha,
    }
