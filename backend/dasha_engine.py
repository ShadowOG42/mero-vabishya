
from datetime import datetime, timedelta, timezone
import math


# Vimshottari Dasha cycle totals 120 years.
DASHA_YEAR_DAYS = 365.2425

VIMSHOTTARI_ORDER = [
    {"lord": "Ketu", "years": 7},
    {"lord": "Venus", "years": 20},
    {"lord": "Sun", "years": 6},
    {"lord": "Moon", "years": 10},
    {"lord": "Mars", "years": 7},
    {"lord": "Rahu", "years": 18},
    {"lord": "Jupiter", "years": 16},
    {"lord": "Saturn", "years": 19},
    {"lord": "Mercury", "years": 17},
]

DASHA_YEARS = {
    item["lord"]: item["years"]
    for item in VIMSHOTTARI_ORDER
}

DASHA_LORDS = [
    item["lord"]
    for item in VIMSHOTTARI_ORDER
]

NAKSHATRA_SIZE = 360.0 / 27.0

NAKSHATRAS = [
    "Ashwini",
    "Bharani",
    "Krittika",
    "Rohini",
    "Mrigashira",
    "Ardra",
    "Punarvasu",
    "Pushya",
    "Ashlesha",
    "Magha",
    "Purva Phalguni",
    "Uttara Phalguni",
    "Hasta",
    "Chitra",
    "Swati",
    "Vishakha",
    "Anuradha",
    "Jyeshtha",
    "Mula",
    "Purva Ashadha",
    "Uttara Ashadha",
    "Shravana",
    "Dhanishta",
    "Shatabhisha",
    "Purva Bhadrapada",
    "Uttara Bhadrapada",
    "Revati",
]

NAKSHATRAS_NP = [
    "अश्विनी",
    "भरणी",
    "कृत्तिका",
    "रोहिणी",
    "मृगशिरा",
    "आर्द्रा",
    "पुनर्वसु",
    "पुष्य",
    "आश्लेषा",
    "मघा",
    "पूर्वाफाल्गुनी",
    "उत्तराफाल्गुनी",
    "हस्त",
    "चित्रा",
    "स्वाती",
    "विशाखा",
    "अनुराधा",
    "ज्येष्ठा",
    "मूल",
    "पूर्वाषाढा",
    "उत्तराषाढा",
    "श्रवण",
    "धनिष्ठा",
    "शतभिषा",
    "पूर्वाभाद्रपदा",
    "उत्तराभाद्रपदा",
    "रेवती",
]


def normalize_longitude(longitude: float) -> float:
    return longitude % 360.0


def get_nakshatra_details(moon_longitude: float):
    """
    Determines the Moon's Nakshatra, Pada and Vimshottari lord.
    """

    longitude = normalize_longitude(moon_longitude)

    nakshatra_index = int(longitude // NAKSHATRA_SIZE)

    position_in_nakshatra = (
        longitude - nakshatra_index * NAKSHATRA_SIZE
    )

    pada = int(position_in_nakshatra // (NAKSHATRA_SIZE / 4)) + 1

    # Nakshatra rulers repeat every nine Nakshatras.
    lord_index = nakshatra_index % 9
    nakshatra_lord = DASHA_LORDS[lord_index]

    elapsed_fraction = (
        position_in_nakshatra / NAKSHATRA_SIZE
    )

    remaining_fraction = 1.0 - elapsed_fraction

    return {
        "index": nakshatra_index,
        "name": NAKSHATRAS[nakshatra_index],
        "name_nepali": NAKSHATRAS_NP[nakshatra_index],
        "lord": nakshatra_lord,
        "pada": pada,
        "position_in_nakshatra": round(
            position_in_nakshatra, 6
        ),
        "elapsed_fraction": round(elapsed_fraction, 8),
        "remaining_fraction": round(remaining_fraction, 8),
    }


def add_dasha_years(start: datetime, years: float) -> datetime:
    """
    Converts Dasha years into elapsed days.

    This implementation uses a 365.2425-day year.
    """

    return start + timedelta(
        days=years * DASHA_YEAR_DAYS
    )


def get_lord_index(lord: str) -> int:
    return DASHA_LORDS.index(lord)


def get_next_lord(lord: str) -> str:
    index = get_lord_index(lord)
    return DASHA_LORDS[(index + 1) % 9]


def generate_subperiods(
    parent_lord: str,
    parent_start: datetime,
    parent_duration_days: float,
    birth_datetime: datetime,
    current_datetime: datetime,
):
    """
    Generates the nine subdivisions of a parent Dasha.

    For example:
    Mahadasha -> Antardasha
    Antardasha -> Pratyantardasha

    The first birth-time period is clipped at birth,
    but its original astronomical start is retained
    for correct subdivision calculations.
    """

    periods = []

    parent_end = parent_start + timedelta(
        days=parent_duration_days
    )

    lord_index = get_lord_index(parent_lord)

    cursor = parent_start

    for offset in range(9):
        sub_lord = DASHA_LORDS[
            (lord_index + offset) % 9
        ]

        sub_lord_years = DASHA_YEARS[sub_lord]

        sub_duration_days = (
            parent_duration_days
            * sub_lord_years
            / 120.0
        )

        raw_start = cursor

        if offset == 8:
            raw_end = parent_end
        else:
            raw_end = cursor + timedelta(
                days=sub_duration_days
            )

        cursor = raw_end

        # Ignore periods completed before birth.
        if raw_end <= birth_datetime:
            continue

        actual_start = max(
            raw_start,
            birth_datetime,
        )

        periods.append({
            "lord": sub_lord,
            "theoretical_start": raw_start.isoformat(),
            "start": actual_start.isoformat(),
            "end": raw_end.isoformat(),
            "full_duration_days": round(
                (raw_end - raw_start).total_seconds()
                / 86400,
                6,
            ),
            "duration_days": round(
                (raw_end - actual_start).total_seconds()
                / 86400,
                6,
            ),
            "is_current": (
                actual_start <= current_datetime < raw_end
            ),
        })

    return periods


def build_vimshottari_dasha(
    birth_datetime: datetime,
    moon_sidereal_longitude: float,
    as_of: datetime | None = None,
):
    """
    Builds the Vimshottari Dasha timeline from birth.

    Parameters:
        birth_datetime:
            Timezone-aware UTC birth datetime.

        moon_sidereal_longitude:
            Sidereal Moon longitude in degrees.

        as_of:
            Date used to determine the currently running Dasha.
            Defaults to the current UTC datetime.
    """

    if birth_datetime.tzinfo is None:
        raise ValueError(
            "birth_datetime must be timezone-aware."
        )

    if not math.isfinite(moon_sidereal_longitude):
        raise ValueError(
            "Moon longitude must be a finite number."
        )

    birth_datetime = birth_datetime.astimezone(timezone.utc)

    if as_of is None:
        current_datetime = datetime.now(timezone.utc)
    else:
        if as_of.tzinfo is None:
            raise ValueError(
                "as_of must be timezone-aware."
            )

        current_datetime = as_of.astimezone(timezone.utc)

    moon_details = get_nakshatra_details(
        moon_sidereal_longitude
    )

    starting_lord = moon_details["lord"]

    starting_duration_years = DASHA_YEARS[
        starting_lord
    ]

    elapsed_fraction = moon_details["elapsed_fraction"]

    remaining_fraction = moon_details["remaining_fraction"]

    elapsed_days = (
        starting_duration_years
        * elapsed_fraction
        * DASHA_YEAR_DAYS
    )

    remaining_days = (
        starting_duration_years
        * remaining_fraction
        * DASHA_YEAR_DAYS
    )

    # Recover the theoretical beginning of the first Mahadasha.
    first_mahadasha_start = (
        birth_datetime - timedelta(days=elapsed_days)
    )

    mahadashas = []

    cursor = first_mahadasha_start

    starting_index = get_lord_index(starting_lord)

    # One complete 120-year Vimshottari cycle.
    for offset in range(9):

        lord = DASHA_LORDS[
            (starting_index + offset) % 9
        ]

        duration_years = DASHA_YEARS[lord]

        full_duration_days = (
            duration_years * DASHA_YEAR_DAYS
        )

        raw_start = cursor

        raw_end = add_dasha_years(
            raw_start,
            duration_years,
        )

        cursor = raw_end

        # Exclude a Mahadasha that ended before birth.
        if raw_end <= birth_datetime:
            continue

        actual_start = max(
            raw_start,
            birth_datetime,
        )

        antardashas = generate_subperiods(
            parent_lord=lord,
            parent_start=raw_start,
            parent_duration_days=full_duration_days,
            birth_datetime=birth_datetime,
            current_datetime=current_datetime,
        )

        # Generate Pratyantardashas inside every Antardasha.
        for antardasha in antardashas:

            antardasha_raw_start = datetime.fromisoformat(
                antardasha["theoretical_start"]
            )

            antardasha_end = datetime.fromisoformat(
                antardasha["end"]
            )

            antardasha_duration_days = (
                antardasha["full_duration_days"]
            )

            pratyantardashas = generate_subperiods(
                parent_lord=antardasha["lord"],
                parent_start=antardasha_raw_start,
                parent_duration_days=antardasha_duration_days,
                birth_datetime=birth_datetime,
                current_datetime=current_datetime,
            )

            antardasha["pratyantardashas"] = (
                pratyantardashas
            )

            antardasha["is_current"] = (
                datetime.fromisoformat(antardasha["start"])
                <= current_datetime
                < antardasha_end
            )

        mahadasha = {
            "lord": lord,
            "start": actual_start.isoformat(),
            "theoretical_start": raw_start.isoformat(),
            "end": raw_end.isoformat(),
            "duration_years": duration_years,
            "full_duration_days": round(
                full_duration_days, 6
            ),
            "duration_days": round(
                (raw_end - actual_start).total_seconds()
                / 86400,
                6,
            ),
            "balance_at_birth_years": (
                round(
                    starting_duration_years
                    * remaining_fraction,
                    8,
                )
                if offset == 0
                else None
            ),
            "is_current": (
                actual_start <= current_datetime < raw_end
            ),
            "antardashas": antardashas,
        }

        mahadashas.append(mahadasha)

    current_mahadasha = None
    current_antardasha = None
    current_pratyantardasha = None

    for md in mahadashas:
        if not md["is_current"]:
            continue

        current_mahadasha = md["lord"]

        for ad in md["antardashas"]:
            if not ad["is_current"]:
                continue

            current_antardasha = ad["lord"]

            for pd in ad["pratyantardashas"]:
                if pd["is_current"]:
                    current_pratyantardasha = pd["lord"]
                    break

            break

        break

    return {
        "system": "Vimshottari Dasha",
        "cycle_duration_years": 120,
        "year_length_days": DASHA_YEAR_DAYS,
        "birth_datetime_utc": birth_datetime.isoformat(),
        "calculation_datetime_utc": current_datetime.isoformat(),

        "moon": {
            "sidereal_longitude": round(
                normalize_longitude(
                    moon_sidereal_longitude
                ),
                6,
            ),
            "nakshatra": moon_details,
        },

        "starting_mahadasha": starting_lord,

        "balance_at_birth": {
            "lord": starting_lord,
            "years": round(
                starting_duration_years
                * remaining_fraction,
                8,
            ),
            "days": round(remaining_days, 4),
        },

        "current_dasha": {
            "mahadasha": current_mahadasha,
            "antardasha": current_antardasha,
            "pratyantardasha": current_pratyantardasha,
        },

        "mahadashas": mahadashas,
    }
