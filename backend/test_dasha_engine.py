
import unittest
from datetime import datetime, timezone

from dasha_engine import (
    DASHA_YEAR_DAYS,
    DASHA_YEARS,
    DASHA_LORDS,
    get_nakshatra_details,
    build_vimshottari_dasha,
)


class TestVimshottariDasha(unittest.TestCase):

    def setUp(self):
        self.birth_datetime = datetime(
            2003, 6, 9, 9, 30,
            tzinfo=timezone.utc,
        )

        self.moon_longitude = 164.337593

        self.as_of = datetime(
            2026, 12, 11, 0, 0,
            tzinfo=timezone.utc,
        )

    def test_total_dasha_cycle_is_120_years(self):
        total = sum(DASHA_YEARS.values())

        self.assertEqual(total, 120)

    def test_nakshatra_and_lord(self):
        result = get_nakshatra_details(
            self.moon_longitude
        )

        self.assertEqual(result["name"], "Hasta")
        self.assertEqual(result["name_nepali"], "हस्त")
        self.assertEqual(result["lord"], "Moon")
        self.assertEqual(result["pada"], 2)

    def test_starting_mahadasha(self):
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=self.moon_longitude,
            as_of=self.as_of,
        )

        self.assertEqual(
            result["starting_mahadasha"],
            "Moon",
        )

    def test_birth_balance_is_positive(self):
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=self.moon_longitude,
            as_of=self.as_of,
        )

        balance = result["balance_at_birth"]["years"]

        self.assertGreater(balance, 0)
        self.assertLessEqual(balance, 10)

    def test_nine_mahadasha_periods_are_generated(self):
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=self.moon_longitude,
            as_of=self.as_of,
        )

        self.assertEqual(len(result["mahadashas"]), 9)

    def test_mahadasha_order(self):
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=self.moon_longitude,
            as_of=self.as_of,
        )

        expected = [
            "Moon",
            "Mars",
            "Rahu",
            "Jupiter",
            "Saturn",
            "Mercury",
            "Ketu",
            "Venus",
            "Sun",
        ]

        actual = [
            item["lord"]
            for item in result["mahadashas"]
        ]

        self.assertEqual(actual, expected)

    def test_mahadasha_dates_are_continuous(self):
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=self.moon_longitude,
            as_of=self.as_of,
        )

        periods = result["mahadashas"]

        for index in range(len(periods) - 1):
            current_end = datetime.fromisoformat(
                periods[index]["end"]
            )

            next_start = datetime.fromisoformat(
                periods[index + 1]["theoretical_start"]
            )

            self.assertEqual(current_end, next_start)

    def test_antardasha_and_pratyantardasha_exist(self):
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=self.moon_longitude,
            as_of=self.as_of,
        )

        for mahadasha in result["mahadashas"]:
            self.assertGreater(
                len(mahadasha["antardashas"]),
                0,
            )

            for antardasha in mahadasha["antardashas"]:
                self.assertGreater(
                    len(antardasha["pratyantardashas"]),
                    0,
                )

    def test_full_cycle_duration(self):
        # Ashwini starts at 0 degrees and is ruled by Ketu.
        # This makes the first Mahadasha begin exactly at birth.
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=0,
            as_of=self.birth_datetime,
        )

        periods = result["mahadashas"]

        total_days = sum(
            period["full_duration_days"]
            for period in periods
        )

        expected_days = 120 * DASHA_YEAR_DAYS

        self.assertAlmostEqual(
            total_days,
            expected_days,
            places=4,
        )

    def test_full_first_mahadasha_subperiods(self):
        # At 0 degrees, Ketu Mahadasha starts at birth.
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=0,
            as_of=self.birth_datetime,
        )

        first_md = result["mahadashas"][0]

        self.assertEqual(first_md["lord"], "Ketu")

        antardasha_days = sum(
            item["full_duration_days"]
            for item in first_md["antardashas"]
        )

        self.assertAlmostEqual(
            antardasha_days,
            first_md["full_duration_days"],
            places=4,
        )

        for antardasha in first_md["antardashas"]:
            pratyantardasha_days = sum(
                item["full_duration_days"]
                for item in antardasha["pratyantardashas"]
            )

            self.assertAlmostEqual(
                pratyantardasha_days,
                antardasha["full_duration_days"],
                places=4,
            )

    def test_current_dasha_is_returned(self):
        result = build_vimshottari_dasha(
            birth_datetime=self.birth_datetime,
            moon_sidereal_longitude=self.moon_longitude,
            as_of=self.as_of,
        )

        current = result["current_dasha"]

        self.assertIn("mahadasha", current)
        self.assertIn("antardasha", current)
        self.assertIn("pratyantardasha", current)


if __name__ == "__main__":
    unittest.main(verbosity=2)
