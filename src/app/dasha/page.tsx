
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, ChevronDown, Clock3 } from "lucide-react";

type Period = {
  lord: string;
  start: string;
  end: string;
  duration_years?: number;
  duration_days?: number;
  antardashas?: Period[];
  pratyantardashas?: Period[];
};

type ChartData = {
  person: {
    full_name: string;
    birth_place: string;
    country: string;
  };
  dasha: {
    starting_mahadasha: string;
    current_dasha: {
      mahadasha: string;
      antardasha: string;
      pratyantardasha: string;
    };
    balance_at_birth: {
      years: number;
      days: number;
    };
    mahadashas: Period[];
  };
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  });
}

function PeriodDetails({ period }: { period: Period }) {
  return (
    <details className="group border-t border-[#E8DDCA] py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-[#4B192B]">{period.lord}</p>
          <p className="mt-1 text-xs text-[#928477]">
            {formatDate(period.start)} – {formatDate(period.end)}
          </p>
        </div>
        <ChevronDown
          size={18}
          className="shrink-0 text-[#A17B43] transition group-open:rotate-180"
        />
      </summary>

      {period.antardashas && (
        <div className="ml-4 mt-4 border-l-2 border-[#D9C49E] pl-4">
          {period.antardashas.map((antardasha, index) => (
            <div key={`${antardasha.lord}-${index}`}>
              <PeriodDetails period={antardasha} />
            </div>
          ))}
        </div>
      )}

      {period.pratyantardashas && (
        <div className="ml-4 mt-3 space-y-3 border-l-2 border-[#D9C49E] pl-4">
          {period.pratyantardashas.map((subperiod, index) => (
            <div key={`${subperiod.lord}-${index}`}>
              <p className="text-sm font-medium text-[#4B192B]">
                {subperiod.lord}
              </p>
              <p className="mt-1 text-xs text-[#928477]">
                {formatDate(subperiod.start)} – {formatDate(subperiod.end)}
              </p>
            </div>
          ))}
        </div>
      )}
    </details>
  );
}

export default function DashaPage() {
  const [chart] = useState<ChartData | null>(() => {
  if (typeof window === "undefined") return null;

  const saved = sessionStorage.getItem("meroVabishyaBirthChart");

  if (!saved) return null;

  try {
    return JSON.parse(saved) as ChartData;
  } catch {
    sessionStorage.removeItem("meroVabishyaBirthChart");
    return null;
  }
});

  if (!chart) {
    return (
      <main className="min-h-screen bg-[#F7F5EE] px-6 py-24">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#E8DDCA] bg-[#FCF9F3] p-10 text-center">
          <CalendarDays className="mx-auto mb-4 text-[#A17B43]" size={36} />
          <h1 className="font-serif text-3xl text-[#4B192B]">
            Your Dasha Report
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#928477]">
            Generate your birth chart first to see your personal Vimshottari
            Dasha timeline.
          </p>
          <Link
            href="/birth-chart"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#4B192B] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Enter Birth Details
          </Link>
        </div>
      </main>
    );
  }

  const { dasha, person } = chart;
  const current = dasha.current_dasha;

  return (
    <main className="min-h-screen bg-[#F7F5EE] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/birth-chart"
          className="inline-flex items-center gap-2 text-sm text-[#8D725B] transition hover:text-[#4B192B]"
        >
          <ArrowLeft size={16} />
          Back to Birth Chart
        </Link>

        <header className="mb-10 mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A17B43]">
            Mero Vabishya · Vedic Astrology
          </p>
          <h1 className="mt-3 font-serif text-4xl text-[#4B192B] sm:text-5xl">
            Vimshottari Dasha
          </h1>
          <p className="mt-3 text-sm text-[#928477]">
            Dasha report for {person.full_name} · {person.birth_place},{" "}
            {person.country}
          </p>
        </header>

        <section className="mb-8 rounded-3xl bg-[#4B192B] p-7 text-white shadow-lg sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D3A7]">
            Your current planetary periods
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              ["Mahadasha", current.mahadasha],
              ["Antardasha", current.antardasha],
              ["Pratyantardasha", current.pratyantardasha],
            ].map(([label, planet]) => (
              <div key={label}>
                <p className="text-xs text-[#D9C4B0]">{label}</p>
                <p className="mt-2 font-serif text-3xl text-[#F0D99E]">
                  {planet}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-2 border-t border-white/15 pt-5 text-xs text-[#E8D3A7]">
            <Clock3 size={15} />
            Starting Mahadasha: {dasha.starting_mahadasha}
          </div>
        </section>

        <section className="mb-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E8DDCA] bg-[#FCF9F3] p-6">
            <p className="text-xs uppercase tracking-wider text-[#928477]">
              Birth Mahadasha
            </p>
            <p className="mt-2 font-serif text-3xl text-[#4B192B]">
              {dasha.starting_mahadasha}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8DDCA] bg-[#FCF9F3] p-6">
            <p className="text-xs uppercase tracking-wider text-[#928477]">
              Balance at birth
            </p>
            <p className="mt-2 font-serif text-3xl text-[#4B192B]">
              {dasha.balance_at_birth.years.toFixed(2)} years
            </p>
            <p className="mt-1 text-xs text-[#928477]">
              Approximately {Math.round(dasha.balance_at_birth.days)} days
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-[#E8DDCA] bg-[#FCF9F3] p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B43]">
              120-year planetary cycle
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#4B192B]">
              Mahadasha Timeline
            </h2>
            <p className="mt-2 text-sm text-[#928477]">
              Select a Mahadasha to explore its Antardasha and Pratyantardasha
              periods.
            </p>
          </div>

          <div className="mb-7 flex h-3 overflow-hidden rounded-full bg-[#E8DDCA]">
            {dasha.mahadashas.map((period, index) => (
              <div
                key={`${period.lord}-${index}`}
                title={period.lord}
                style={{ flexGrow: period.duration_years || 1 }}
                className={
                  period.lord === current.mahadasha
                    ? "bg-[#4B192B]"
                    : "bg-[#B18A4C]"
                }
              />
            ))}
          </div>

          {dasha.mahadashas.map((period, index) => (
            <div
              key={`${period.lord}-${index}`}
              className={
                period.lord === current.mahadasha
                  ? "mb-3 rounded-xl border border-[#B18A4C] bg-[#F5EEDF] px-4"
                  : "mb-3 rounded-xl border border-[#E8DDCA] px-4"
              }
            >
              <PeriodDetails period={period} />
            </div>
          ))}
        </section>

        <p className="mt-6 text-center text-xs leading-6 text-[#928477]">
          Dasha periods are calculated using the Vimshottari system and the
          Moons sidereal Nakshatra position. Interpretations follow traditional
          Vedic astrology.
        </p>
      </div>
    </main>
  );
}
