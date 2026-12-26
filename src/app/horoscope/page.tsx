
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  
  Sparkles,
  Sun,
  Orbit,
} from "lucide-react";

const signs = [
  { name: "Aries", nepali: "मेष", symbol: "♈", element: "Fire", ruler: "Mars" },
  { name: "Taurus", nepali: "वृषभ", symbol: "♉", element: "Earth", ruler: "Venus" },
  { name: "Gemini", nepali: "मिथुन", symbol: "♊", element: "Air", ruler: "Mercury" },
  { name: "Cancer", nepali: "कर्कट", symbol: "♋", element: "Water", ruler: "Moon" },
  { name: "Leo", nepali: "सिंह", symbol: "♌", element: "Fire", ruler: "Sun" },
  { name: "Virgo", nepali: "कन्या", symbol: "♍", element: "Earth", ruler: "Mercury" },
  { name: "Libra", nepali: "तुला", symbol: "♎", element: "Air", ruler: "Venus" },
  { name: "Scorpio", nepali: "वृश्चिक", symbol: "♏", element: "Water", ruler: "Mars" },
  { name: "Sagittarius", nepali: "धनु", symbol: "♐", element: "Fire", ruler: "Jupiter" },
  { name: "Capricorn", nepali: "मकर", symbol: "♑", element: "Earth", ruler: "Saturn" },
  { name: "Aquarius", nepali: "कुम्भ", symbol: "♒", element: "Air", ruler: "Saturn" },
  { name: "Pisces", nepali: "मीन", symbol: "♓", element: "Water", ruler: "Jupiter" },
];

const readings: Record<
  string,
  {
    overview: string;
    career: string;
    relationships: string;
    finance: string;
    wellbeing: string;
  }
> = {
  Aries: {
    overview:
      "Use your energy constructively today. A thoughtful approach may help you make progress without rushing important decisions.",
    career:
      "Focus on priorities and complete pending work before taking on new responsibilities.",
    relationships:
      "Listen carefully and allow conversations to develop naturally.",
    finance:
      "Review your spending and avoid making decisions under pressure.",
    wellbeing:
      "Make time for movement, rest and a balanced routine.",
  },
  Taurus: {
    overview:
      "Consistency and patience are your themes today. Small, practical steps may prove more useful than dramatic changes.",
    career:
      "Steady work and attention to detail can strengthen your position.",
    relationships:
      "Show appreciation through simple and meaningful gestures.",
    finance:
      "Think about long-term stability before making purchases.",
    wellbeing:
      "Protect your routine and give yourself enough time to recharge.",
  },
  Gemini: {
    overview:
      "Communication and curiosity take centre stage. Stay open to new information, but verify details before acting.",
    career:
      "A discussion or exchange of ideas could help clarify your next step.",
    relationships:
      "Honest conversations can help resolve minor misunderstandings.",
    finance:
      "Read the details carefully before agreeing to financial commitments.",
    wellbeing:
      "Give your mind a break from constant information and distractions.",
  },
  Cancer: {
    overview:
      "A balanced approach to responsibilities and personal needs can make the day more manageable.",
    career:
      "Work patiently and avoid taking every disagreement personally.",
    relationships:
      "Be clear about your needs while respecting the feelings of others.",
    finance:
      "Prioritise essential expenses and keep future plans in perspective.",
    wellbeing:
      "Quiet time and a familiar routine may help you feel centred.",
  },
  Leo: {
    overview:
      "Confidence can be valuable when combined with humility. Let your work speak alongside your ambitions.",
    career:
      "Take initiative where appropriate and recognise the contributions of others.",
    relationships:
      "Warmth and generosity can strengthen important connections.",
    finance:
      "Consider the practical consequences of larger financial decisions.",
    wellbeing:
      "Balance activity with enough rest.",
  },
  Virgo: {
    overview:
      "Organisation and thoughtful planning can help you approach the day with greater clarity.",
    career:
      "Break complex tasks into smaller steps and avoid unnecessary perfectionism.",
    relationships:
      "Make room for understanding instead of focusing only on what needs fixing.",
    finance:
      "Review budgets, records and upcoming commitments.",
    wellbeing:
      "A simple routine can support your physical and mental balance.",
  },
  Libra: {
    overview:
      "Seek balance without avoiding necessary decisions. A calm and fair approach can help you move forward.",
    career:
      "Cooperation may be useful, but communicate your own priorities clearly.",
    relationships:
      "Give attention to mutual understanding and healthy boundaries.",
    finance:
      "Compare options carefully before making commitments.",
    wellbeing:
      "Create space for activities that restore your sense of balance.",
  },
  Scorpio: {
    overview:
      "Focus and determination can help you work through complicated matters. Avoid jumping to conclusions.",
    career:
      "Research thoroughly and handle sensitive conversations with care.",
    relationships:
      "Trust grows through openness, patience and consistency.",
    finance:
      "Take a measured approach to shared resources and investments.",
    wellbeing:
      "Make time to decompress rather than carrying every concern with you.",
  },
  Sagittarius: {
    overview:
      "Curiosity may inspire new plans. Keep your enthusiasm connected to realistic next steps.",
    career:
      "Explore opportunities while completing the commitments already in front of you.",
    relationships:
      "Share your ideas while making room for different perspectives.",
    finance:
      "Plan ahead before spending on travel, learning or experiences.",
    wellbeing:
      "Outdoor activity and a change of scenery may feel refreshing.",
  },
  Capricorn: {
    overview:
      "Discipline and patience can help you make meaningful progress. Do not underestimate gradual improvement.",
    career:
      "Prioritise important responsibilities and communicate realistic timelines.",
    relationships:
      "Show care through reliability as well as words.",
    finance:
      "Long-term planning deserves more attention than short-term excitement.",
    wellbeing:
      "Avoid letting work take up all your time and energy.",
  },
  Aquarius: {
    overview:
      "Fresh perspectives can be useful today. Combine original ideas with practical thinking.",
    career:
      "Consider a different approach to an old problem, but evaluate its feasibility.",
    relationships:
      "Respect individuality while staying emotionally present.",
    finance:
      "Think carefully about new plans before committing resources.",
    wellbeing:
      "A little variety in your routine may help refresh your perspective.",
  },
  Pisces: {
    overview:
      "Reflection and creativity may help you understand what deserves your attention. Keep expectations grounded.",
    career:
      "Use imagination constructively and clarify practical details.",
    relationships:
      "Empathy is valuable, but remember to communicate your own boundaries.",
    finance:
      "Avoid relying on assumptions when reviewing money matters.",
    wellbeing:
      "Rest, creative activities and a calm environment may be beneficial.",
  },
};

const topics = [
  { key: "career", label: "Career & Work", icon: "✧" },
  { key: "relationships", label: "Love & Relationships", icon: "♡" },
  { key: "finance", label: "Money & Finance", icon: "◇" },
  { key: "wellbeing", label: "Health & Wellbeing", icon: "☼" },
] as const;

export default function HoroscopePage() {
  const [selected, setSelected] = useState("Aries");
  const [today, setToday] = useState("");
  const [copyrightYear, setCopyrightYear] = useState("");

  // Calculate the current date only in the browser after mounting.
  useEffect(() => {
    const now = new Date();

    const formattedDate = new Intl.DateTimeFormat("en-NP", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kathmandu",
    }).format(now);

    const formattedYear = new Intl.DateTimeFormat("en", {
      year: "numeric",
      timeZone: "Asia/Kathmandu",
    }).format(now);

    setToday(formattedDate);
    setCopyrightYear(formattedYear);
  }, []);

  const sign = signs.find((item) => item.name === selected) ?? signs[0];
  const reading = readings[selected];

  return (
    <main className="min-h-screen bg-[#F8F4EC] text-[#321827]">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#260D19] px-6 py-20 text-center text-[#FFF5E6] sm:py-28">
        <div className="absolute -left-24 -top-32 h-80 w-80 rounded-full border border-[#D7B16D]/20" />
        <div className="absolute -right-24 -bottom-32 h-96 w-96 rounded-full border border-[#D7B16D]/20" />

        <div className="relative mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs tracking-[3px] text-[#E8C987]">
            <Sparkles size={15} />
            VEDIC DAILY RASHIFAL
          </div>

          <h1 className="mt-6 font-serif text-5xl sm:text-6xl">
            Today&apos;s Horoscope
          </h1>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#D9C8CB]">
            Explore the traditional Vedic interpretation of the twelve
            Rashis and discover the themes associated with your day.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 text-sm text-[#E8C987]">
            <CalendarDays size={16} />
            {today || "Loading date..."} · Nepal Time
          </div>
        </div>
      </section>

      {/* RASHI SELECTOR */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="text-center">
          <div className="text-xs tracking-[3px] text-[#A57A3D]">
            CHOOSE YOUR RASHI
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
            Explore all twelve signs
          </h2>

          <p className="mt-3 text-sm text-[#806D73]">
            Select a sign to explore its daily reading.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12">
          {signs.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelected(item.name)}
              aria-pressed={selected === item.name}
              className={`flex flex-col items-center justify-center rounded-sm border p-3 transition ${
                selected === item.name
                  ? "border-[#A57A3D] bg-[#321827] text-[#FFF5E6]"
                  : "border-[#E3D8C9] bg-white/70 text-[#321827] hover:border-[#A57A3D]"
              }`}
            >
              <span
                className={`font-serif text-3xl ${
                  selected === item.name
                    ? "text-[#E8C987]"
                    : "text-[#A57A3D]"
                }`}
              >
                {item.symbol}
              </span>

              <span className="mt-2 text-xs font-semibold">
                {item.name}
              </span>

              <span
                className={`mt-1 text-[11px] ${
                  selected === item.name
                    ? "text-[#E8C987]"
                    : "text-[#8B777B]"
                }`}
              >
                {item.nepali}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* SELECTED HOROSCOPE */}
      <section className="mx-auto max-w-5xl px-6 pb-24 lg:px-8">
        <div className="overflow-hidden border border-[#D9CBB8] bg-white">
          {/* SIGN HEADER */}
          <div className="bg-[#321827] px-7 py-9 text-[#FFF5E6] sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <div className="text-xs tracking-[3px] text-[#E8C987]">
                  DAILY RASHIFAL
                </div>

                <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                  {sign.name}
                </h2>

                <p className="mt-2 text-[#D9C8CB]">
                  {sign.nepali} · {sign.element} Sign · Ruled by {sign.ruler}
                </p>
              </div>

              <div className="font-serif text-7xl text-[#E8C987]">
                {sign.symbol}
              </div>
            </div>
          </div>

          {/* READING CONTENT */}
          <div className="p-7 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[2px] text-[#A57A3D]">
              <Sun size={16} />
              TODAY&apos;S OVERVIEW
            </div>

            <p className="mt-5 font-serif text-2xl leading-relaxed text-[#321827]">
              {reading.overview}
            </p>

            {/* TOPICS */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {topics.map((topic) => (
                <div
                  key={topic.key}
                  className="border border-[#E9DFD2] bg-[#FBF8F2] p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-[#A57A3D]">
                      {topic.icon}
                    </span>

                    <h3 className="font-serif text-xl text-[#321827]">
                      {topic.label}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#74636A]">
                    {reading[topic.key]}
                  </p>
                </div>
              ))}
            </div>

            {/* PERSONAL CHART CTA */}
            <div className="mt-10 border-t border-[#E9DFD2] pt-7">
              <div className="flex items-center gap-2 text-xs tracking-[2px] text-[#A57A3D]">
                <Orbit size={16} />
                EXPLORE YOUR PERSONAL HOROSCOPE
              </div>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#74636A]">
                A general Rashi reading is not a substitute for analysing
                your personal birth chart. Your Moon sign, Lagna, planetary
                placements and current Dasha can provide a more individual
                astrological interpretation.
              </p>

              <Link
                href="/birth-chart"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#321827] px-6 py-3 text-sm font-semibold text-[#FFF5E6] transition hover:bg-[#51263E]"
              >
                Generate My Birth Chart
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#8B622F] hover:text-[#A57A3D]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <Link
            href={`/rashi/${selected.toLowerCase()}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B622F]"
          >
            Explore {sign.name} in detail
            <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1D0A13] px-6 py-8 text-center text-xs text-[#B9A7A9]">
        © {copyrightYear || "2026"} Mero Vabishya · Your Cosmic Blueprint
      </footer>
    </main>
  );
}
