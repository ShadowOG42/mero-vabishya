
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Grid3X3, Orbit } from "lucide-react";

type ChartPlanet = {
  name: string;
  sign: string;
  sign_index: number;
  degree: number;
  house: number;
  retrograde: boolean;
};

type ChartHouse = {
  house: number;
  sign: string;
  sign_nepali: string;
  sign_index: number;
  planets: string[];
};

type DivisionalChart = {
  name: string;
  division: string;
  ascendant: {
    sign: string;
    sign_index: number;
    degree: number;
  };
  planets: ChartPlanet[];
  houses: ChartHouse[];
};

type Planet = {
  name: string;
  sign: string;
  sign_nepali: string;
  degree: number;
  house: number;
  nakshatra: {
    name: string;
    name_nepali: string;
    pada: number;
  };
  retrograde: boolean;
};

type ChartResponse = {
  person: {
    full_name: string;
    birth_place: string;
    country: string;
  };
  vedic_chart: {
    ascendant: {
      sign: string;
      degree: number;
    };
    planets: Planet[];
    charts: {
      lagna: DivisionalChart;
      navamsa: DivisionalChart;
    };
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
  };
};

const PLANET_NAMES: Record<string, string> = {
  Sun: "Su",
  Moon: "Mo",
  Mars: "Ma",
  Mercury: "Me",
  Jupiter: "Ju",
  Venus: "Ve",
  Saturn: "Sa",
  Rahu: "Ra",
  Ketu: "Ke",
};

const HOUSE_POSITIONS: Record<
  number,
  { x: number; y: number }
> = {
  1: { x: 200, y: 75 },
  2: { x: 105, y: 45 },
  3: { x: 45, y: 125 },
  4: { x: 105, y: 200 },
  5: { x: 45, y: 275 },
  6: { x: 105, y: 355 },
  7: { x: 200, y: 325 },
  8: { x: 295, y: 355 },
  9: { x: 355, y: 275 },
  10: { x: 295, y: 200 },
  11: { x: 355, y: 125 },
  12: { x: 295, y: 45 },
};

function NorthIndianChart({
  chart,
  title,
}: {
  chart: DivisionalChart;
  title: string;
}) {
  return (
    <section className="rounded-2xl border border-[#E8DDCA] bg-[#FCF9F3] p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B43]">
            {chart.division}
          </p>
          <h2 className="font-serif text-2xl text-[#4B192B]">
            {title}
          </h2>
        </div>
        <span className="rounded-full border border-[#E5D9C6] px-3 py-1 text-xs text-[#806B58]">
          North Indian
        </span>
      </div>

      <svg
        viewBox="0 0 400 400"
        className="mx-auto block w-full max-w-[430px]"
        role="img"
        aria-label={`${title} North Indian Vedic chart`}
      >
        <rect
          x="10"
          y="10"
          width="380"
          height="380"
          fill="#FBF5E9"
          stroke="#8D673C"
          strokeWidth="2"
        />

        <path
          d="M 10 10 L 390 390 M 390 10 L 10 390
             M 200 10 L 390 200 L 200 390 L 10 200 Z"
          fill="none"
          stroke="#8D673C"
          strokeWidth="1.6"
        />

        {chart.houses.map((house) => {
          const position = HOUSE_POSITIONS[house.house];

          const occupants = chart.planets.filter(
            (planet) => planet.house === house.house
          );

          const isLagna = house.house === 1;

          return (
            <g key={house.house}>
              <text
                x={position.x}
                y={position.y - 19}
                textAnchor="middle"
                fontSize="12"
                fill="#A17B43"
              >
                {house.sign_index + 1}
              </text>

              <text
                x={position.x}
                y={position.y}
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill={isLagna ? "#8A3047" : "#4B192B"}
              >
                {isLagna ? "As" : ""}
                {occupants
                  .map((planet) => PLANET_NAMES[planet.name] || planet.name)
                  .join(" ")}
              </text>

              {isLagna && (
                <text
                  x={position.x}
                  y={position.y + 16}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#8A3047"
                >
                  Lagna
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <p className="mt-3 text-center text-xs text-[#928477]">
        As = Ascendant · Su = Sun · Mo = Moon · Ma = Mars ·
        Me = Mercury · Ju = Jupiter · Ve = Venus · Sa = Saturn ·
        Ra = Rahu · Ke = Ketu
      </p>
    </section>
  );
}

export default function KundaliPage() {
  const [data, setData] = useState<ChartResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("planets");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = sessionStorage.getItem(
        "meroVabishyaBirthChart"
      );

      if (saved) {
        try {
          setData(JSON.parse(saved) as ChartResponse);
        } catch {
          sessionStorage.removeItem("meroVabishyaBirthChart");
        }
      }

      setLoading(false);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F5EE] p-10 text-center text-[#4B192B]">
        Loading your Kundali...
      </main>
    );
  }

  if (!data?.vedic_chart?.charts) {
    return (
      <main className="min-h-screen bg-[#F7F5EE] px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#4B192B]">
          No birth chart found
        </h1>
        <p className="mt-3 text-sm text-[#806B58]">
          Please enter your birth details to generate your Kundali.
        </p>
        <Link
          href="/birth-chart"
          className="mt-6 inline-flex rounded-full bg-[#4B192B] px-6 py-3 text-sm text-white"
        >
          Generate Birth Chart
        </Link>
      </main>
    );
  }

  const { person, vedic_chart, dasha } = data;

  return (
    <main className="min-h-screen bg-[#F7F5EE] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/birth-chart"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#806B58] hover:text-[#4B192B]"
        >
          <ArrowLeft size={16} />
          Back to Birth Details
        </Link>

        <header className="mb-8 border-b border-[#E5D9C6] pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A17B43]">
            Mero Vabishya · Janma Kundali
          </p>

          <h1 className="mt-2 font-serif text-4xl text-[#4B192B] sm:text-5xl">
            {person.full_name}
          </h1>

          <p className="mt-2 text-sm text-[#806B58]">
            {person.birth_place}, {person.country}
          </p>

          <p className="mt-3 text-sm text-[#806B58]">
            Lagna:{" "}
            <strong className="text-[#4B192B]">
              {vedic_chart.ascendant.sign}
            </strong>
            {" · "}
            {vedic_chart.ascendant.degree.toFixed(2)}°
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <NorthIndianChart
            chart={vedic_chart.charts.lagna}
            title="Lagna Kundali"
          />

          <NorthIndianChart
            chart={vedic_chart.charts.navamsa}
            title="Navamsha Kundali"
          />
        </div>

        <section className="mt-10">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B43]">
              Chart Information
            </p>
            <h2 className="mt-1 font-serif text-3xl text-[#4B192B]">
              Kundali Details
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-[#E5D9C6] pb-4">
            <button
              onClick={() => setActiveTab("planets")}
              className={`rounded-full px-5 py-3 text-sm ${
                activeTab === "planets"
                  ? "bg-[#4B192B] text-white"
                  : "border border-[#E5D9C6] text-[#604B40]"
              }`}
            >
              <Orbit className="mr-2 inline" size={15} />
              Planetary Positions
            </button>

            <button
              onClick={() => setActiveTab("houses")}
              className={`rounded-full px-5 py-3 text-sm ${
                activeTab === "houses"
                  ? "bg-[#4B192B] text-white"
                  : "border border-[#E5D9C6] text-[#604B40]"
              }`}
            >
              <Grid3X3 className="mr-2 inline" size={15} />
              House Details
            </button>

            <button
              onClick={() => setActiveTab("dasha")}
              className={`rounded-full px-5 py-3 text-sm ${
                activeTab === "dasha"
                  ? "bg-[#4B192B] text-white"
                  : "border border-[#E5D9C6] text-[#604B40]"
              }`}
            >
              <BookOpen className="mr-2 inline" size={15} />
              Vimshottari Dasha
            </button>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-[#E8DDCA] bg-[#FCF9F3]">
            {activeTab === "planets" && (
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-[#F1E9DB] text-[#4B192B]">
                  <tr>
                    {["Planet", "Sign", "Degree", "House", "Nakshatra", "Pada", "Status"].map((heading) => (
                      <th key={heading} className="px-5 py-4 font-semibold">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vedic_chart.planets.map((planet) => (
                    <tr key={planet.name} className="border-t border-[#E8DDCA] text-[#604B40]">
                      <td className="px-5 py-4 font-semibold text-[#4B192B]">{planet.name}</td>
                      <td className="px-5 py-4">{planet.sign}</td>
                      <td className="px-5 py-4">{planet.degree.toFixed(2)}°</td>
                      <td className="px-5 py-4">{planet.house}</td>
                      <td className="px-5 py-4">{planet.nakshatra.name}</td>
                      <td className="px-5 py-4">{planet.nakshatra.pada}</td>
                      <td className="px-5 py-4">{planet.retrograde ? "Retrograde" : "Direct"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === "houses" && (
              <table className="w-full min-w-[500px] text-left text-sm">
                <thead className="bg-[#F1E9DB] text-[#4B192B]">
                  <tr>
                    <th className="px-5 py-4">House</th>
                    <th className="px-5 py-4">Sign</th>
                    <th className="px-5 py-4">Planets</th>
                  </tr>
                </thead>
                <tbody>
                  {vedic_chart.charts.lagna.houses.map((house) => (
                    <tr key={house.house} className="border-t border-[#E8DDCA] text-[#604B40]">
                      <td className="px-5 py-4 font-semibold text-[#4B192B]">{house.house}</td>
                      <td className="px-5 py-4">{house.sign}</td>
                      <td className="px-5 py-4">{house.planets.join(", ") || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === "dasha" && (
              <div className="grid gap-4 p-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A17B43]">
                    Current Mahadasha
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[#4B192B]">
                    {dasha.current_dasha.mahadasha}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A17B43]">
                    Current Antardasha
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[#4B192B]">
                    {dasha.current_dasha.antardasha}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A17B43]">
                    Current Pratyantardasha
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[#4B192B]">
                    {dasha.current_dasha.pratyantardasha}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A17B43]">
                    Mahadasha at Birth
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[#4B192B]">
                    {dasha.starting_mahadasha}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-[#928477]">
          Calculations use the Lahiri ayanamsha approximation and whole-sign houses.
          Planetary calculations are currently marked as a prototype.
        </p>
      </div>
    </main>
  );
}
