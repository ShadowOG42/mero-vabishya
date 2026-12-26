
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Heart,
  HeartHandshake,
  Users,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  MapPin,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ShieldCheck,
  Star,
  Compass,
  RefreshCw,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import { convertBsToAd } from "@/lib/nepaliDate";

type Mode = "marriage" | "love" | "friendship" | "business";
type DateSystem = "BS" | "AD";
type MatchingRole = "boy" | "girl" | "";

type Partner = {
  name: string;
  dateSystem: DateSystem;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  country: string;
  matchingRole: MatchingRole;
};

type CompatibilityResponse = {
  success?: boolean;
  personA?: { name?: string; date?: string; place?: string };
  personB?: { name?: string; date?: string; place?: string };
  result?: Record<string, unknown>;
  provider?: string;
  error?: string;
};

const initialPartner: Partner = {
  name: "",
  dateSystem: "BS",
  birthDate: "",
  birthTime: "",
  birthPlace: "",
  country: "Nepal",
  matchingRole: "",
};

const modes = [
  {
    id: "marriage" as const,
    title: "Marriage Matching",
    nepali: "विवाह मिलान",
    description: "Explore traditional Kundali matching and Guna Milan.",
    detail: "Ashtakoota · Nakshatra · Dosha",
    icon: Heart,
    available: true,
  },
  {
    id: "love" as const,
    title: "Love & Relationship",
    nepali: "प्रेम सम्बन्ध",
    description: "Explore emotional understanding and relationship dynamics.",
    detail: "Emotions · Attraction · Understanding",
    icon: HeartHandshake,
    available: false,
  },
  {
    id: "friendship" as const,
    title: "Friendship",
    nepali: "मित्रता",
    description: "Discover shared qualities and areas of mutual understanding.",
    detail: "Temperament · Trust · Communication",
    icon: Users,
    available: false,
  },
  {
    id: "business" as const,
    title: "Business Partnership",
    nepali: "व्यापार साझेदारी",
    description: "Explore professional strengths and partnership dynamics.",
    detail: "Teamwork · Leadership · Work styles",
    icon: BriefcaseBusiness,
    available: false,
  },
];

function getConvertedDate(partner: Partner): {
  date: string;
  error: string;
} {
  if (!partner.birthDate) return { date: "", error: "" };

  if (!/^\d{4}-\d{2}-\d{2}$/.test(partner.birthDate)) {
    return {
      date: "",
      error: "Please enter the date in YYYY-MM-DD format.",
    };
  }

  try {
    if (partner.dateSystem === "BS") {
      const converted = convertBsToAd(partner.birthDate);

      if (!converted || !/^\d{4}-\d{2}-\d{2}$/.test(converted)) {
        return { date: "", error: "Please enter a valid Bikram Sambat date." };
      }

      return { date: converted, error: "" };
    }

    const [year, month, day] = partner.birthDate.split("-").map(Number);
    const parsed = new Date(year, month - 1, day);

    if (
      parsed.getFullYear() !== year ||
      parsed.getMonth() !== month - 1 ||
      parsed.getDate() !== day
    ) {
      return { date: "", error: "Please enter a valid Gregorian date." };
    }

    return { date: partner.birthDate, error: "" };
  } catch {
    return {
      date: "",
      error: "This date could not be converted. Please check it.",
    };
  }
}

function FieldLabel({
  children,
  optional = false,
}: {
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label className="mb-2 block text-sm font-semibold text-[#432735]">
      {children}
      {optional && (
        <span className="ml-2 text-xs font-normal text-[#9A8580]">
          Optional
        </span>
      )}
    </label>
  );
}

function PartnerForm({
  title,
  description,
  partner,
  onChange,
  mode,
  icon,
}: {
  title: string;
  description: string;
  partner: Partner;
  onChange: (next: Partner) => void;
  mode: Mode;
  icon: "you" | "other";
}) {
  const converted = useMemo(
    () => getConvertedDate(partner),
    [partner.birthDate, partner.dateSystem]
  );

  function update(field: keyof Partner, value: string) {
    onChange({ ...partner, [field]: value });
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-[#E8DCCB] bg-white shadow-[0_12px_40px_rgba(64,30,40,0.05)]">
      <div className="border-b border-[#EEE5D9] bg-[#FCF8F1] px-5 py-5 sm:px-7">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#4B192B] text-[#E8C987]">
            {icon === "you" ? <Star size={22} /> : <HeartHandshake size={22} />}
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#321827]">
              {title}
            </h2>
            <p className="mt-1 text-sm text-[#806C68]">{description}</p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-7">
        <div>
          <FieldLabel>Your name</FieldLabel>
          <input
            value={partner.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Enter full name"
            required
            autoComplete="name"
            className="w-full rounded-xl border border-[#DED1C1] bg-[#FFFCF7] px-4 py-3.5 text-[#321827] outline-none transition placeholder:text-[#AD9B91] focus:border-[#A77A43] focus:ring-2 focus:ring-[#D7B16D]/25"
          />
        </div>

        {mode === "marriage" && (
          <div>
            <FieldLabel>Traditional marriage role</FieldLabel>
            <select
              value={partner.matchingRole}
              onChange={(e) => update("matchingRole", e.target.value)}
              required
              className="w-full rounded-xl border border-[#DED1C1] bg-[#FFFCF7] px-4 py-3.5 text-[#321827] outline-none focus:border-[#A77A43]"
            >
              <option value="">Select role</option>
              <option value="boy">Boy / Groom</option>
              <option value="girl">Girl / Bride</option>
            </select>
            <p className="mt-2 text-xs leading-5 text-[#806C68]">
              This selection is used only for the traditional marriage
              matching calculation. It is not inferred from your name.
            </p>
          </div>
        )}

        <div>
          <FieldLabel>Date calendar</FieldLabel>
          <div className="grid grid-cols-2 gap-2">
            {(["BS", "AD"] as DateSystem[]).map((system) => (
              <button
                key={system}
                type="button"
                onClick={() => update("dateSystem", system)}
                className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  partner.dateSystem === system
                    ? "border-[#4B192B] bg-[#4B192B] text-[#FFF5E6]"
                    : "border-[#DED1C1] bg-[#FFFCF7] text-[#513A40] hover:border-[#A77A43]"
                }`}
              >
                {system === "BS" ? "वि.सं. · Bikram Sambat" : "AD · Gregorian"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <FieldLabel>
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} />
              Date of birth
            </span>
          </FieldLabel>
          <input
            type={partner.dateSystem === "AD" ? "date" : "text"}
            value={partner.birthDate}
            onChange={(e) => update("birthDate", e.target.value)}
            placeholder={
              partner.dateSystem === "BS"
                ? "e.g. 2060-02-26"
                : undefined
            }
            required
            className="w-full rounded-xl border border-[#DED1C1] bg-[#FFFCF7] px-4 py-3.5 text-[#321827] outline-none focus:border-[#A77A43] focus:ring-2 focus:ring-[#D7B16D]/25"
          />

          {partner.dateSystem === "BS" && (
            <p className="mt-2 text-xs text-[#806C68]">
              Enter your Bikram Sambat date using YYYY-MM-DD format.
            </p>
          )}

          {converted.date && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#D8E5D1] bg-[#F3F7EF] px-3 py-2.5 text-sm text-[#345B3C]">
              <CheckCircle2 size={16} />
              <span>
                Converted date: <strong>{converted.date}</strong>
              </span>
            </div>
          )}

          {converted.error && (
            <p className="mt-2 flex items-center gap-2 text-xs text-red-700">
              <AlertCircle size={14} />
              {converted.error}
            </p>
          )}
        </div>

        <div>
          <FieldLabel>
            <span className="inline-flex items-center gap-2">
              <Clock3 size={15} />
              Time of birth
            </span>
          </FieldLabel>
          <input
            type="time"
            value={partner.birthTime}
            onChange={(e) => update("birthTime", e.target.value)}
            required
            className="w-full rounded-xl border border-[#DED1C1] bg-[#FFFCF7] px-4 py-3.5 text-[#321827] outline-none focus:border-[#A77A43]"
          />
          <p className="mt-2 text-xs leading-5 text-[#806C68]">
            Please use the local time recorded at the place of birth.
            An accurate time helps improve chart calculations.
          </p>
        </div>

        <div>
          <FieldLabel>
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} />
              Place of birth
            </span>
          </FieldLabel>
          <input
            value={partner.birthPlace}
            onChange={(e) => update("birthPlace", e.target.value)}
            placeholder="City, district or town"
            required
            className="w-full rounded-xl border border-[#DED1C1] bg-[#FFFCF7] px-4 py-3.5 text-[#321827] outline-none focus:border-[#A77A43]"
          />
        </div>

        <div>
          <FieldLabel>Country</FieldLabel>
          <input
            value={partner.country}
            onChange={(e) => update("country", e.target.value)}
            placeholder="Country"
            required
            className="w-full rounded-xl border border-[#DED1C1] bg-[#FFFCF7] px-4 py-3.5 text-[#321827] outline-none focus:border-[#A77A43]"
          />
        </div>
      </div>
    </section>
  );
}

function findScore(value: unknown, depth = 0): string | number | null {
  if (!value || typeof value !== "object" || depth > 3) return null;

  const obj = value as Record<string, unknown>;
  const keys = [
    "total_score",
    "total_points",
    "guna_score",
    "guna_milan_score",
    "score",
    "total",
  ];

  for (const key of keys) {
    const candidate = obj[key];
    if (typeof candidate === "number" || typeof candidate === "string") {
      if (candidate !== "") return candidate;
    }
  }

  for (const child of Object.values(obj)) {
    const found = findScore(child, depth + 1);
    if (found !== null) return found;
  }

  return null;
}

export default function CompatibilityPage() {
  const [mode, setMode] = useState<Mode>("marriage");
  const [partnerA, setPartnerA] = useState<Partner>(initialPartner);
  const [partnerB, setPartnerB] = useState<Partner>(initialPartner);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CompatibilityResponse | null>(null);
  const [report, setReport] = useState<Record<string, unknown> | null>(null);
 
  const convertedA = useMemo(
    () => getConvertedDate(partnerA),
    [partnerA.birthDate, partnerA.dateSystem]
  );

  const convertedB = useMemo(
    () => getConvertedDate(partnerB),
    [partnerB.birthDate, partnerB.dateSystem]
  );

  const selectedMode = modes.find((item) => item.id === mode)!;

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    setMessage("");
    setResult(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setResult(null);

    if (!selectedMode.available) {
      setMessage(
        "This compatibility experience is being prepared. Marriage matching is currently available."
      );
      return;
    }

    if (!convertedA.date || !convertedB.date) {
      setMessage("Please enter valid birth dates for both people.");
      return;
    }

    if (!partnerA.birthTime || !partnerB.birthTime) {
      setMessage("Please enter the birth time for both people.");
      return;
    }

    if (!partnerA.birthPlace.trim() || !partnerB.birthPlace.trim()) {
      setMessage("Please enter the birthplace for both people.");
      return;
    }

    if (!partnerA.country.trim() || !partnerB.country.trim()) {
      setMessage("Please enter the country for both birthplaces.");
      return;
    }

    if (
      !partnerA.matchingRole ||
      !partnerB.matchingRole ||
      partnerA.matchingRole === partnerB.matchingRole
    ) {
      setMessage(
        "For traditional marriage matching, select one Groom and one Bride."
      );
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    if (convertedA.date > today || convertedB.date > today) {
      setMessage("Birth dates cannot be in the future.");
      return;
    }

    const details = {
      mode,
      partnerA: {
        name: partnerA.name,
        dateSystem: partnerA.dateSystem,
        birthDateAD: convertedA.date,
        birthTime: partnerA.birthTime,
        birthPlace: partnerA.birthPlace.trim(),
        country: partnerA.country.trim(),
        matchingRole: partnerA.matchingRole,
      },
      partnerB: {
        name: partnerB.name,
        dateSystem: partnerB.dateSystem,
        birthDateAD: convertedB.date,
        birthTime: partnerB.birthTime,
        birthPlace: partnerB.birthPlace.trim(),
        country: partnerB.country.trim(),
        matchingRole: partnerB.matchingRole,
      },
    };

    sessionStorage.setItem(
      "meroVabishyaCompatibility",
      JSON.stringify(details)
    );

    setLoading(true);

    try {
      const response = await fetch("/api/compatibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(details),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "We could not complete the matching calculation. Please try again."
        );
      }

      setResult(data as CompatibilityResponse);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const score = result ? findScore(result.result) : null;

  return (
    <main className="min-h-screen bg-[#F8F4EC]">
      <Navbar />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#260D19] px-5 py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full border border-[#D7B16D]/15" />
          <div className="absolute -left-20 top-12 h-72 w-72 rounded-full border border-[#D7B16D]/15" />
          <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full border border-[#D7B16D]/15" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,91,77,0.18),transparent_65%)]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D7B16D]/35 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C987]">
            <Sparkles size={14} />
            Vedic Astrology · सम्बन्ध र मिलान
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-tight text-[#FFF5E6] sm:text-6xl">
            Two Journeys.
            <span className="block text-[#E8C987]">
              A Deeper Understanding.
            </span>
          </h1>

          <p className="mt-5 font-serif text-2xl text-[#F3E6D9]">
            कुण्डली मिलान
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#F3E6D9]/80 sm:text-base">
            Discover what traditional Vedic astrology says about the
            connection between two people. Explore marriage matching,
            relationships, friendship and partnerships through birth-chart
            insights.
          </p>

          <a
            href="#begin"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D7B16D] px-7 py-3.5 text-sm font-bold text-[#321827] shadow-lg transition hover:bg-[#E8C987]"
          >
            Begin Compatibility Reading
            <ArrowRight size={17} />
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-xs text-[#F3E6D9]/65">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={15} className="text-[#E8C987]" />
              Traditional Vedic methods
            </span>
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} className="text-[#E8C987]" />
              BS and AD dates supported
            </span>
            <span className="inline-flex items-center gap-2">
              <Compass size={15} className="text-[#E8C987]" />
              Birth-chart based insights
            </span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-5 pb-5 pt-14">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A7442]">
            Find your reading
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#321827] sm:text-4xl">
            What would you like to explore?
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#806C68]">
            Choose the kind of connection you want to understand. Each
            reading has a different purpose and interpretation.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modes.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => changeMode(item.id)}
                className={`group relative rounded-2xl border p-5 text-left transition duration-200 ${
                  active
                    ? "border-[#6B3042] bg-[#4B192B] shadow-[0_12px_30px_rgba(75,25,43,0.16)]"
                    : "border-[#E6D9C5] bg-white hover:-translate-y-1 hover:border-[#B18A4C] hover:shadow-md"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      active
                        ? "bg-white/10 text-[#E8C987]"
                        : "bg-[#F5EBDD] text-[#7B3447]"
                    }`}
                  >
                    <Icon size={23} />
                  </div>

                  {item.available ? (
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                        active
                          ? "bg-[#D7B16D]/20 text-[#E8C987]"
                          : "bg-[#EDF3E9] text-[#456B43]"
                      }`}
                    >
                      Available
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#F4EEE6] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#8A7169]">
                      Coming soon
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-5 font-serif text-xl font-semibold ${
                    active ? "text-[#FFF5E6]" : "text-[#321827]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-1 text-sm ${
                    active ? "text-[#E8C987]" : "text-[#8B6D70]"
                  }`}
                >
                  {item.nepali}
                </p>

                <p
                  className={`mt-3 min-h-[60px] text-xs leading-6 ${
                    active ? "text-[#F3E6D9]/75" : "text-[#806C68]"
                  }`}
                >
                  {item.description}
                </p>

                <div
                  className={`mt-4 border-t pt-3 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                    active
                      ? "border-white/15 text-[#E8C987]"
                      : "border-[#EEE5D9] text-[#967C72]"
                  }`}
                >
                  {item.detail}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected reading explanation */}
      <section className="mx-auto max-w-6xl px-5 pt-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-[#E8D8BE] bg-[#F1E8D9] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#4B192B] text-[#E8C987]">
            <Sparkles size={22} />
          </div>

          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#987346]">
              Your selected reading
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-[#432735]">
              {selectedMode.title}
            </h3>
            <p className="mt-1 text-sm leading-6 text-[#725D57]">
              {mode === "marriage"
                ? "Traditional Ashtakoota Guna Milan, Nakshatra matching and relevant Dosha considerations. Your report will be based on both birth details."
                : mode === "love"
                ? "A future relationship reading exploring emotional connection, attraction, communication and relationship dynamics."
                : mode === "friendship"
                ? "A future friendship reading exploring temperament, mutual understanding, trust and communication."
                : "A future partnership reading exploring professional cooperation, leadership, decision-making and working styles."}
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="begin" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-12">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7442]">
            Your birth information
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#321827] sm:text-4xl">
            Tell us about both of you
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#806C68]">
            Enter the birth information as accurately as possible.
            Birth time and birthplace are important for calculating
            planetary positions.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-2">
            <PartnerForm
              title="Your Details"
              description="The person requesting this reading"
              partner={partnerA}
              onChange={setPartnerA}
              mode={mode}
              icon="you"
            />

            <PartnerForm
              title="Their Details"
              description="The person you want to compare with"
              partner={partnerB}
              onChange={setPartnerB}
              mode={mode}
              icon="other"
            />
          </div>

          {message && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E9C8C3] bg-[#FFF4F1] p-4 text-sm leading-6 text-[#8B302D]"
            >
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <p>{message}</p>
            </div>
          )}

          <div className="mt-8 rounded-3xl border border-[#E8DCCB] bg-white p-6 text-center shadow-sm sm:p-9">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5EBDD] text-[#8B5A39]">
              <Sparkles size={25} />
            </div>

            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#321827]">
              Ready to explore your connection?
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#806C68]">
              Review both birth details before continuing. Your
              information will be used to prepare the selected
              astrological reading.
            </p>

            <button
              type="submit"
              disabled={loading || !selectedMode.available}
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#4B192B] px-8 py-4 font-semibold text-[#FFF5E6] shadow-lg transition hover:bg-[#63263B] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  Preparing your reading...
                </>
              ) : (
                <>
                  Calculate Compatibility
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            {!selectedMode.available && (
              <p className="mt-3 text-xs text-[#8A7169]">
                This reading is not available yet. Marriage matching
                is currently available.
              </p>
            )}

            <div className="mx-auto mt-6 max-w-2xl border-t border-[#EEE5D9] pt-5">
              <div className="flex items-start justify-center gap-2 text-left text-xs leading-5 text-[#806C68]">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#8B7655]" />
                <p>
                  Your birth information is used to calculate the
                  selected reading. Astrological interpretations
                  represent traditional beliefs and are not guarantees
                  about relationships, marriage or business outcomes.
                </p>
              </div>
            </div>
          </div>
        </form>

        {/* Results */}
        {result && (
          <section
            aria-live="polite"
            className="mt-10 overflow-hidden rounded-3xl border border-[#E5D6BE] bg-white shadow-[0_15px_45px_rgba(64,30,40,0.07)]"
          >
            <div className="bg-[#260D19] px-6 py-8 text-center sm:px-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D7B16D]/40 bg-white/5 text-[#E8C987]">
                <CheckCircle2 size={27} />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E8C987]">
                Your reading
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FFF5E6]">
                Marriage Matching Report
              </h2>
              <p className="mt-2 text-sm text-[#F3E6D9]/75">
                Your birth information has been processed.
              </p>
            </div>

            <div className="p-5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F8F4EC] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#987346]">
                    {partnerA.matchingRole === "boy" ? "Groom" : "Bride"}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#321827]">
                    {partnerA.name || "You"}
                  </h3>
                  <p className="mt-1 text-sm text-[#806C68]">
                    {convertedA.date} · {partnerA.birthPlace}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8F4EC] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#987346]">
                    {partnerB.matchingRole === "boy" ? "Groom" : "Bride"}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#321827]">
                    {partnerB.name || "Their details"}
                  </h3>
                  <p className="mt-1 text-sm text-[#806C68]">
                    {convertedB.date} · {partnerB.birthPlace}
                  </p>
                </div>
              </div>

              {score !== null && (
                <div className="mt-6 rounded-2xl border border-[#E5D6BE] bg-[#FCF8F1] p-6 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#987346]">
                    Matching score
                  </p>
                  <p className="mt-2 font-serif text-5xl font-semibold text-[#4B192B]">
                    {score}
                    <span className="ml-2 text-xl text-[#806C68]">points</span>
                  </p>
                  <p className="mt-2 text-xs text-[#806C68]">
                    The score is displayed as returned by the calculation service.
                  </p>
                </div>
              )}

              <div className="mt-6 rounded-2xl border border-[#E8DCCB] p-5">
                <h3 className="font-serif text-xl font-semibold text-[#321827]">
                  Your calculation is ready
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#806C68]">
                  The matching service has returned your birth-chart
                  compatibility data. The detailed report presentation
                  will be expanded to show the individual Kootas,
                  Nakshatra analysis and Dosha considerations.
                </p>
              </div>

              <p className="mt-5 text-center text-xs text-[#806C68]">
                Vedic calculation service: Kundli Studio.
                Traditional astrology is interpretive, not deterministic.
              </p>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setMessage("");
                    document.getElementById("begin")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D9C8B3] px-6 py-3 text-sm font-semibold text-[#4B192B] transition hover:bg-[#F8F4EC]"
                >
                  <RefreshCw size={15} />
                  Start another reading
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Additional information */}
        <section className="mt-14 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E8DCCB] bg-white p-6">
            <CalendarDays className="text-[#946C3E]" size={23} />
            <h3 className="mt-4 font-serif text-lg font-semibold text-[#321827]">
              Accurate birth details
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#806C68]">
              Birth date, time and place help establish the planetary
              positions used in traditional chart calculations.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8DCCB] bg-white p-6">
            <Compass className="text-[#946C3E]" size={23} />
            <h3 className="mt-4 font-serif text-lg font-semibold text-[#321827]">
              Traditional Vedic methods
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#806C68]">
              Marriage matching draws on classical concepts such as
              Rashi, Nakshatra, Guna Milan and Dosha analysis.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8DCCB] bg-white p-6">
            <HeartHandshake className="text-[#946C3E]" size={23} />
            <h3 className="mt-4 font-serif text-lg font-semibold text-[#321827]">
              A broader perspective
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#806C68]">
              Use astrological insights as a point of reflection,
              alongside communication, mutual respect and personal choice.
            </p>
          </div>
        </section>

        {/* Personal chart CTA */}
        <section className="mt-12 overflow-hidden rounded-3xl bg-[#321827] p-7 text-center sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D7B16D]">
            Continue your journey
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FFF5E6]">
            Discover your own Kundali
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#F3E6D9]/75">
            Explore your Lagna, planetary placements, Nakshatras,
            divisional charts and Vimshottari Dasha.
          </p>
          <Link
            href="/birth-chart"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D7B16D] px-7 py-3.5 text-sm font-bold text-[#321827] transition hover:bg-[#E8C987]"
          >
            Create Your Birth Chart
            <ArrowRight size={17} />
          </Link>
        </section>
      </section>
    </main>
  );
}
