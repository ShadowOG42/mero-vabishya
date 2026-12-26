
"use client";

import { useEffect, useState, type FormEvent, type ElementType } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Clock,
  Sparkles,
  Compass,
  Info,
  ArrowRight,
  RefreshCw,
  LoaderCircle,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";

type LocationOption = {
  name: string;
  lat: number;
  lon: number;
};

const locations: LocationOption[] = [
  { name: "Kathmandu", lat: 27.7172, lon: 85.324 },
  { name: "Lalitpur", lat: 27.6644, lon: 85.3188 },
  { name: "Pokhara", lat: 28.2096, lon: 83.9856 },
  { name: "Biratnagar", lat: 26.4525, lon: 87.2718 },
  { name: "Chitwan", lat: 27.5291, lon: 84.3542 },
  { name: "Butwal", lat: 27.7006, lon: 83.4484 },
];

type TimeWindow = {
  start: string;
  end: string;
};

type PanchangElement = {
  name?: string;
  label?: string;
  ends_at?: string | null;
  paksha?: string;
  lord?: string;
  quality?: string;
  then?: Array<{
    name?: string;
    label?: string;
    ends_at?: string | null;
  }>;
};

type PanchangData = {
  date: string;
  place: {
    latitude: number;
    longitude: number;
  };
  timezone: {
    name: string;
    utc_offset: string;
  };
  tithi: PanchangElement & {
    number?: number;
    note?: string;
  };
  nakshatra: PanchangElement & {
    number?: number;
    weight?: number;
  };
  yoga: PanchangElement;
  karana: PanchangElement;
  vara: PanchangElement;
  sunrise: string;
  sunset: string;
  rahu_kaal: TimeWindow | null;
  gulika_kaal: TimeWindow | null;
  yamaganda: TimeWindow | null;
  abhijit: TimeWindow | null;
};

type PanchangResponse = {
  data: PanchangData;
  meta?: {
    mode?: string;
    credits_charged?: number;
  };
  warnings?: string[];
};

function getNepalDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function formatTime(
  value?: string | null,
  timezone = "Asia/Kathmandu"
) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function formatEnd(
  value?: string | null,
  timezone = "Asia/Kathmandu"
) {
  if (!value) return "Continues beyond this day";

  return `Ends at ${formatTime(value, timezone)}`;
}

function formatPanchangDate(date: string, timezone: string) {
  if (!date) return "Date unavailable";

  const dateParts = date.split("-").map(Number);

  if (
    dateParts.length !== 3 ||
    dateParts.some((part) => !Number.isFinite(part))
  ) {
    return date;
  }

  // Construct a deterministic UTC date to avoid current-time dependencies.
  const stableDate = new Date(
    Date.UTC(dateParts[0], dateParts[1] - 1, dateParts[2], 12)
  );

  return new Intl.DateTimeFormat("en", {
    dateStyle: "full",
    timeZone: timezone,
  }).format(stableDate);
}

function ElementCard({
  title,
  nepali,
  value,
  detail,
  icon: Icon,
}: {
  title: string;
  nepali: string;
  value?: string;
  detail?: string;
  icon: ElementType;
}) {
  return (
    <div className="rounded-2xl border border-[#E6DCCB] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5EBDD] text-[#A4772F]">
        <Icon size={23} />
      </div>

      <p className="font-serif text-2xl font-semibold text-[#321827]">
        {title}
      </p>

      <p className="mt-1 text-sm font-medium text-[#A4772F]">
        {nepali}
      </p>

      <p className="mt-4 text-xl font-semibold text-[#321827]">
        {value || "—"}
      </p>

      <p className="mt-2 text-xs leading-5 text-[#786A69]">
        {detail || "No additional information"}
      </p>
    </div>
  );
}

function TimingCard({
  title,
  nepali,
  window,
  timezone,
  auspicious = false,
}: {
  title: string;
  nepali: string;
  window: TimeWindow | null;
  timezone: string;
  auspicious?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#EEE7DC] p-5 last:border-0">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            auspicious
              ? "bg-[#EAF2E7] text-[#49734B]"
              : "bg-[#F5EBDD] text-[#A4772F]"
          }`}
        >
          <Clock size={19} />
        </div>

        <div>
          <p className="font-semibold text-[#321827]">{title}</p>
          <p className="text-xs text-[#786A69]">{nepali}</p>
        </div>
      </div>

      <div className="text-right">
        {window ? (
          <>
            <p className="text-sm font-semibold text-[#321827]">
              {formatTime(window.start, timezone)}
            </p>

            <p className="mt-1 text-xs text-[#786A69]">
              to {formatTime(window.end, timezone)}
            </p>
          </>
        ) : (
          <p className="text-xs text-[#786A69]">Not available</p>
        )}
      </div>
    </div>
  );
}

export default function PanchangPage() {
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("Kathmandu");
  const [result, setResult] = useState<PanchangResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Generate the current Nepal date only after mounting.
  // This prevents Date-based prerendering and hydration issues.
  useEffect(() => {
    setDate(getNepalDate());
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!date) {
      setError("Please wait for the date to load.");
      return;
    }

    const selectedLocation = locations.find(
      (item) => item.name === location
    );

    if (!selectedLocation) {
      setError("Please select a valid location.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const params = new URLSearchParams({
        date,
        lat: String(selectedLocation.lat),
        lon: String(selectedLocation.lon),
        lang: "en",
      });

      const response = await fetch(
        `/api/panchang?${params.toString()}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const json = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          json?.error ||
            json?.detail ||
            "Unable to calculate Panchang. Please try again."
        );
      }

      if (!json?.data) {
        throw new Error(
          "The Panchang service returned an invalid response."
        );
      }

      setResult(json as PanchangResponse);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const data = result?.data;
  const timezone = data?.timezone?.name || "Asia/Kathmandu";

  const elements = data
    ? [
        {
          title: "Tithi",
          nepali: "तिथि",
          value: data.tithi?.label || data.tithi?.name,
          detail: `${data.tithi?.paksha || ""} Paksha · ${formatEnd(
            data.tithi?.ends_at,
            timezone
          )}`,
          icon: Moon,
        },
        {
          title: "Vara",
          nepali: "वार",
          value: data.vara?.label || data.vara?.name,
          detail: `Ruling planet: ${data.vara?.lord || "—"}`,
          icon: Sun,
        },
        {
          title: "Nakshatra",
          nepali: "नक्षत्र",
          value: data.nakshatra?.label || data.nakshatra?.name,
          detail: `Lord: ${data.nakshatra?.lord || "—"} · ${formatEnd(
            data.nakshatra?.ends_at,
            timezone
          )}`,
          icon: Sparkles,
        },
        {
          title: "Yoga",
          nepali: "योग",
          value: data.yoga?.label || data.yoga?.name,
          detail: `${data.yoga?.quality || "Traditional Panchang yoga"} · ${formatEnd(
            data.yoga?.ends_at,
            timezone
          )}`,
          icon: Compass,
        },
        {
          title: "Karana",
          nepali: "करण",
          value: data.karana?.label || data.karana?.name,
          detail: formatEnd(data.karana?.ends_at, timezone),
          icon: CalendarDays,
        },
      ]
    : [];

  const transitions = data
    ? [
        { title: "Tithi", element: data.tithi },
        { title: "Nakshatra", element: data.nakshatra },
        { title: "Yoga", element: data.yoga },
        { title: "Karana", element: data.karana },
      ]
    : [];

  return (
    <main className="min-h-screen bg-[#F8F4EC] text-[#321827]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#260D19] px-6 py-20 text-center md:py-24">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border border-[#D7B16D]/15" />
        <div className="absolute -right-20 -bottom-32 h-96 w-96 rounded-full border border-[#D7B16D]/15" />

        <div className="relative mx-auto max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D7B16D]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#E8C987]">
            <Sun size={14} />
            Vedic Calendar
          </div>

          <h1 className="font-serif text-5xl font-semibold text-[#FFF5E6] md:text-7xl">
            Daily Panchang
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#E8DCCB] md:text-lg">
            Explore the five limbs of the Vedic calendar, daily planetary
            timings and traditional Muhurta.
          </p>

          <p className="mt-5 font-serif text-xl text-[#D7B16D]">
            दैनिक पञ्चाङ्ग
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        {/* Search form */}
        <div className="rounded-2xl border border-[#E6DCCB] bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-semibold">
              Explore Panchang
            </h2>

            <p className="mt-2 text-sm text-[#786A69]">
              Select a date and Nepal location to calculate the local
              Panchang.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-5 md:grid-cols-[1fr_1fr_auto] md:items-end"
          >
            <div>
              <label
                htmlFor="panchang-date"
                className="mb-2 flex items-center gap-2 text-sm font-semibold"
              >
                <CalendarDays size={16} className="text-[#B88937]" />
                Select Date
              </label>

              <input
                id="panchang-date"
                type="date"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="w-full rounded-xl border border-[#E6DCCB] bg-[#FCFAF6] px-4 py-3 text-[#321827] outline-none focus:border-[#B88937]"
              />
            </div>

            <div>
              <label
                htmlFor="panchang-location"
                className="mb-2 flex items-center gap-2 text-sm font-semibold"
              >
                <MapPin size={16} className="text-[#B88937]" />
                Location
              </label>

              <select
                id="panchang-location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="w-full rounded-xl border border-[#E6DCCB] bg-[#FCFAF6] px-4 py-3 text-[#321827] outline-none focus:border-[#B88937]"
              >
                {locations.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}, Nepal
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !date}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#321827] px-7 py-3.5 font-semibold text-[#FFF5E6] transition hover:bg-[#4A2438] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" size={18} />
              ) : (
                <RefreshCw size={17} />
              )}

              {loading ? "Calculating..." : "Calculate Panchang"}
            </button>
          </form>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
            <p className="font-semibold">
              Panchang calculation failed
            </p>
            <p className="mt-1">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-8 flex items-center justify-center gap-3 rounded-2xl border border-[#E6DCCB] bg-white p-10 text-[#786A69]">
            <LoaderCircle className="animate-spin text-[#A4772F]" />

            Calculating the Panchang for {location}...
          </div>
        )}

        {/* Initial state */}
        {!data && !loading && !error && (
          <div className="mt-7 flex gap-4 rounded-xl border border-[#D7B16D]/50 bg-[#F5EBDD] p-5">
            <Info
              className="mt-0.5 shrink-0 text-[#A4772F]"
              size={21}
            />

            <div>
              <h3 className="font-semibold text-[#321827]">
                Your daily Panchang is ready to calculate
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#75645D]">
                Choose your date and location, then select Calculate
                Panchang to retrieve the actual astronomical data.
              </p>
            </div>
          </div>
        )}

        {/* Panchang results */}
        {data && (
          <>
            {/* Date summary */}
            <div className="mt-8 rounded-2xl bg-[#321827] p-6 text-[#FFF5E6] md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-[#D7B16D]">
                    Panchang for {location}, Nepal
                  </p>

                  <h2 className="mt-2 font-serif text-3xl font-semibold">
                    {formatPanchangDate(data.date, timezone)}
                  </h2>

                  <p className="mt-2 text-sm text-[#D9C8BC]">
                    {timezone} · UTC {data.timezone?.utc_offset || "—"}
                  </p>
                </div>

                <div className="rounded-xl border border-[#D7B16D]/40 px-4 py-3 text-sm text-[#E8C987]">
                  <Sparkles className="mr-2 inline" size={16} />
                  Live calculation
                </div>
              </div>

              {data.tithi?.note && (
                <p className="mt-6 max-w-3xl border-t border-white/15 pt-5 text-sm leading-7 text-[#E8DCCB]">
                  {data.tithi.note}
                </p>
              )}
            </div>

            {/* Five Panchang elements */}
            <div className="mt-12">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B88937]">
                The five limbs
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Panchang Elements
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {elements.map((item) => (
                  <ElementCard key={item.title} {...item} />
                ))}
              </div>
            </div>

            {/* Sunrise and sunset */}
            <div className="mt-14">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B88937]">
                Solar timings
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Sunrise &amp; Sunset
              </h2>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="flex items-center gap-5 rounded-2xl bg-[#321827] p-7 text-[#FFF5E6]">
                  <Sunrise className="text-[#E8C987]" size={32} />

                  <div>
                    <p className="text-sm text-[#D7B16D]">
                      Sunrise · सूर्योदय
                    </p>

                    <p className="mt-1 font-serif text-3xl">
                      {formatTime(data.sunrise, timezone)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 rounded-2xl bg-[#321827] p-7 text-[#FFF5E6]">
                  <Sunset className="text-[#E8C987]" size={32} />

                  <div>
                    <p className="text-sm text-[#D7B16D]">
                      Sunset · सूर्यास्त
                    </p>

                    <p className="mt-1 font-serif text-3xl">
                      {formatTime(data.sunset, timezone)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Muhurta timings */}
            <div className="mt-14">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B88937]">
                Daily Muhurta
              </p>

              <h2 className="mt-2 font-serif text-3xl font-semibold">
                Auspicious &amp; Inauspicious Timings
              </h2>

              <div className="mt-7 overflow-hidden rounded-2xl border border-[#E6DCCB] bg-white">
                <TimingCard
                  title="Rahu Kaal"
                  nepali="राहु काल"
                  window={data.rahu_kaal}
                  timezone={timezone}
                />

                <TimingCard
                  title="Yamaganda"
                  nepali="यमगण्ड"
                  window={data.yamaganda}
                  timezone={timezone}
                />

                <TimingCard
                  title="Gulika Kaal"
                  nepali="गुलिक काल"
                  window={data.gulika_kaal}
                  timezone={timezone}
                />

                <TimingCard
                  title="Abhijit Muhurta"
                  nepali="अभिजित मुहूर्त"
                  window={data.abhijit}
                  timezone={timezone}
                  auspicious
                />
              </div>
            </div>

            {/* Transitions */}
            <div className="mt-8 rounded-xl border border-[#E6DCCB] bg-white p-5">
              <h3 className="font-semibold">
                Panchang transitions
              </h3>

              <p className="mt-1 text-sm text-[#786A69]">
                Further elements that begin before the next sunrise.
              </p>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {transitions.map(({ title, element }) => (
                  <div
                    key={title}
                    className="rounded-lg bg-[#FCFAF6] p-4"
                  >
                    <p className="font-semibold">{title}</p>

                    {element?.then?.length ? (
                      element.then.map((next, index) => (
                        <p
                          key={`${next.name || next.label || title}-${index}`}
                          className="mt-2 text-sm text-[#786A69]"
                        >
                          {next.label || next.name || "Next element"} ·{" "}
                          {formatEnd(next.ends_at, timezone)}
                        </p>
                      ))
                    ) : (
                      <p className="mt-2 text-sm text-[#786A69]">
                        No further transition before the next sunrise.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* API warnings */}
            {result?.warnings && result.warnings.length > 0 && (
              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
                {result.warnings.map((warning, index) => (
                  <p key={index}>{warning}</p>
                ))}
              </div>
            )}
          </>
        )}

        {/* Learn section */}
        <div className="mt-14 rounded-2xl border border-[#D7B16D]/40 bg-[#F5EBDD] p-7 md:p-10">
          <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A4772F]">
                Learn Vedic Astrology
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold">
                Understand the Panchang
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#75645D]">
                Learn how Tithi, Nakshatra, Yoga, Karana and Vara are
                used in traditional Hindu calendar calculations and
                Muhurta selection.
              </p>
            </div>

            <Link
              href="/learn"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#321827] px-6 py-3 font-semibold text-[#FFF5E6] transition hover:bg-[#4A2438]"
            >
              Explore Astrology
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-[#786A69]">
            Mero Vabishya · Your Cosmic Blueprint
          </p>
        </div>
      </section>
    </main>
  );
}
