
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Sun,
  Moon,
  Orbit,
  CalendarDays,
  Heart,
  BookOpen,
  MessageCircle,
  Star,
  Flower2,
} from "lucide-react";

// Keep this as a static value to avoid dynamic date access during prerendering.
const COPYRIGHT_YEAR = 2026;

const rashis = [
  ["मेष", "Aries", "♈", "Fire"],
  ["वृषभ", "Taurus", "♉", "Earth"],
  ["मिथुन", "Gemini", "♊", "Air"],
  ["कर्कट", "Cancer", "♋", "Water"],
  ["सिंह", "Leo", "♌", "Fire"],
  ["कन्या", "Virgo", "♍", "Earth"],
  ["तुला", "Libra", "♎", "Air"],
  ["वृश्चिक", "Scorpio", "♏", "Water"],
  ["धनु", "Sagittarius", "♐", "Fire"],
  ["मकर", "Capricorn", "♑", "Earth"],
  ["कुम्भ", "Aquarius", "♒", "Air"],
  ["मीन", "Pisces", "♓", "Water"],
];

const tools = [
  {
    icon: Orbit,
    number: "01",
    title: "Birth Kundali",
    description:
      "Discover your Lagna, planetary positions, houses and the unique blueprint of your life.",
    href: "/birth-chart",
  },
  {
    icon: CalendarDays,
    number: "02",
    title: "Panchang",
    description:
      "Explore Tithi, Nakshatra, Yoga, Karana and auspicious timings for the day.",
    href: "/panchang",
  },
  {
    icon: Heart,
    number: "03",
    title: "Kundali Matching",
    description:
      "Explore traditional Vedic compatibility and relationship considerations.",
    href: "/compatibility",
  },
  {
    icon: Moon,
    number: "04",
    title: "Nakshatra Guide",
    description:
      "Understand the 27 lunar mansions and their influence in Vedic astrology.",
    href: "/nakshatra",
  },
  {
    icon: Sun,
    number: "05",
    title: "Muhurta",
    description:
      "Explore traditional auspicious timings for important beginnings.",
    href: "/muhurta",
  },
  {
    icon: BookOpen,
    number: "06",
    title: "Learn Astrology",
    description:
      "Build your understanding of planets, houses, Rashis, yogas and dashas.",
    href: "/learn",
  },
];

const dailyReadings = [
  [
    "♈",
    "Aries",
    "A day to take initiative. Think carefully before making an important commitment.",
  ],
  [
    "♉",
    "Taurus",
    "Patience and consistency can help you make progress with practical matters.",
  ],
  [
    "♊",
    "Gemini",
    "Conversations may open new possibilities. Give attention to the details.",
  ],
  [
    "♋",
    "Cancer",
    "Balance personal responsibilities with the need for rest and reflection.",
  ],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4EC] text-[#261520]">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[690px] items-center overflow-hidden bg-[#260D19] text-[#FFF5E6]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#260D19] via-[#260D19]/90 to-[#260D19]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#260D19] via-transparent to-[#260D19]/30" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-28 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D7B16D]/40 bg-[#D7B16D]/10 px-5 py-2 text-xs tracking-[2px] text-[#E8C987]">
              <Sparkles size={14} />
              THE WISDOM OF VEDIC ASTROLOGY
            </div>

            <h1 className="font-serif text-5xl leading-[1.12] tracking-tight text-[#FFF5E6] sm:text-6xl lg:text-7xl">
              Your stars.
              <br />
              Your journey.
              <br />
              <span className="italic text-[#E8C987]">
                Your destiny.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#E8DCD0] sm:text-lg">
              Explore the ancient wisdom of Vedic astrology.
              Understand your birth chart, discover cosmic patterns
              and find a deeper perspective on the journey ahead.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/birth-chart"
                className="inline-flex items-center gap-3 rounded-full bg-[#D7B16D] px-7 py-4 font-semibold text-[#260D19] transition hover:bg-[#E8C987]"
              >
                Discover Your Kundali
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/horoscope"
                className="inline-flex items-center gap-3 rounded-full border border-[#E8C987]/60 px-7 py-4 font-medium text-[#FFF5E6] transition hover:bg-white/10"
              >
                Explore Horoscope
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-[#E8C987]/20 pt-7">
              <div>
                <div className="font-serif text-2xl text-[#E8C987]">
                  12
                </div>
                <div className="mt-1 text-xs tracking-wider text-[#D7C8B9]">
                  ZODIAC SIGNS
                </div>
              </div>

              <div>
                <div className="font-serif text-2xl text-[#E8C987]">
                  27
                </div>
                <div className="mt-1 text-xs tracking-wider text-[#D7C8B9]">
                  NAKSHATRAS
                </div>
              </div>

              <div>
                <div className="font-serif text-2xl text-[#E8C987]">
                  9
                </div>
                <div className="mt-1 text-xs tracking-wider text-[#D7C8B9]">
                  GRAHAS
                </div>
              </div>
            </div>
          </div>

          {/* Decorative celestial artwork */}
          <div className="relative hidden h-[480px] items-center justify-center lg:flex">
            <div className="absolute h-[390px] w-[390px] rounded-full border border-[#D7B16D]/30" />
            <div className="absolute h-[330px] w-[330px] rounded-full border border-dashed border-[#D7B16D]/40" />
            <div className="absolute h-[255px] w-[255px] rounded-full border border-[#D7B16D]/40" />

            <div className="absolute h-[390px] w-[390px] animate-[spin_90s_linear_infinite] rounded-full">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute left-1/2 top-1/2 text-2xl text-[#E8C987]"
                  style={{
                    transform: `rotate(${i * 30}deg) translateY(-180px) rotate(-${i * 30}deg)`,
                  }}
                >
                  ✦
                </div>
              ))}
            </div>

            <div className="relative flex h-52 w-52 flex-col items-center justify-center rounded-full border border-[#D7B16D]/60 bg-[#3A1025]/90 shadow-[0_0_100px_rgba(215,177,109,0.12)]">
              <Sun size={54} strokeWidth={1} className="text-[#E8C987]" />
              <div className="mt-4 font-serif text-3xl text-[#FFF5E6]">
                ॐ
              </div>
              <div className="mt-2 text-[9px] tracking-[4px] text-[#D7B16D]">
                COSMIC WISDOM
              </div>
            </div>

            <div className="absolute right-0 top-12 rounded-xl border border-[#D7B16D]/30 bg-[#3A1025]/80 p-4 backdrop-blur">
              <Moon className="text-[#E8C987]" size={24} />
              <div className="mt-2 text-xs text-[#F5EBDD]">
                Chandra
              </div>
            </div>

            <div className="absolute bottom-14 left-0 rounded-xl border border-[#D7B16D]/30 bg-[#3A1025]/80 p-4 backdrop-blur">
              <Star className="text-[#E8C987]" size={24} />
              <div className="mt-2 text-xs text-[#F5EBDD]">
                Nakshatra
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <div className="text-xs font-semibold tracking-[3px] text-[#A57A3D]">
            ANCIENT KNOWLEDGE · MODERN EXPERIENCE
          </div>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#321827] sm:text-5xl">
            The universe has a language.
            <span className="italic text-[#A57A3D]">
              {" "}Learn to understand it.
            </span>
          </h2>

          <p className="mt-7 leading-8 text-[#6F5B61]">
            Vedic astrology offers a traditional framework for exploring
            planetary placements, time cycles and the symbolism of your
            birth chart. Mero Vabishya brings these concepts together in
            one thoughtful digital experience.
          </p>

          <p className="mt-4 leading-8 text-[#6F5B61]">
            Whether you are beginning your journey or studying Jyotish
            in depth, explore the tradition at your own pace.
          </p>

          <Link
            href="/learn"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-[#8B622F] hover:text-[#B58B50]"
          >
            Discover Vedic Astrology
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="relative min-h-[380px] overflow-hidden rounded-[3px] bg-[#351527]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-65"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1200&q=85')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#260D19] via-[#260D19]/10 to-transparent" />

          <div className="absolute bottom-0 left-0 p-8 sm:p-10">
            <div className="text-xs tracking-[3px] text-[#E8C987]">
              THE COSMIC BLUEPRINT
            </div>

            <div className="mt-3 max-w-sm font-serif text-3xl text-[#FFF5E6]">
              Every chart tells a different story.
            </div>
          </div>
        </div>
      </section>

      {/* DAILY HOROSCOPE */}
      <section className="bg-[#EFE8DC] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold tracking-[3px] text-[#A57A3D]">
                YOUR DAILY COSMIC GUIDE
              </div>

              <h2 className="mt-4 font-serif text-4xl text-[#321827] sm:text-5xl">
                Today&apos;s Rashifal
              </h2>

              <p className="mt-4 max-w-xl text-[#74636A]">
                Explore general daily readings for all twelve Vedic Moon signs.
              </p>
            </div>

            <Link
              href="/horoscope"
              className="inline-flex items-center gap-2 font-semibold text-[#8B622F]"
            >
              View all Rashis
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dailyReadings.map(([symbol, sign, reading]) => (
              <Link
                href={`/horoscope?sign=${sign.toLowerCase()}`}
                key={sign}
                className="group border border-[#D9CBB8] bg-[#F8F4EC] p-7 transition hover:-translate-y-1 hover:border-[#B58B50]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl text-[#A57A3D]">
                    {symbol}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-[#A57A3D] transition group-hover:translate-x-1"
                  />
                </div>

                <h3 className="mt-6 font-serif text-2xl text-[#321827]">
                  {sign}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#74636A]">
                  {reading}
                </p>

                <div className="mt-6 border-t border-[#E5D9C9] pt-4 text-xs font-semibold tracking-wider text-[#A57A3D]">
                  READ HOROSCOPE →
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-7 text-xs leading-6 text-[#8B777B]">
            Illustrative preview content. Live daily readings will be connected
            to a verified horoscope source in the next development stage.
            General Rashifal is not the same as a personalized birth-chart reading.
          </p>
        </div>
      </section>

      {/* ALL 12 RASHIS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[3px] text-[#A57A3D]">
            EXPLORE YOUR ZODIAC
          </div>

          <h2 className="mt-4 font-serif text-4xl text-[#321827] sm:text-5xl">
            The Twelve Rashis
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#74636A]">
            Explore the twelve signs of Vedic astrology, their planetary
            rulers, elements and traditional characteristics.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {rashis.map(([nepali, english, symbol, element]) => (
            <Link
              key={english}
              href={`/rashi/${english.toLowerCase()}`}
              className="group flex min-h-[170px] flex-col items-center justify-center border border-[#E3D8C9] bg-white/60 p-5 text-center transition hover:border-[#B58B50] hover:bg-[#321827]"
            >
              <div className="font-serif text-4xl text-[#A57A3D] transition group-hover:text-[#E8C987]">
                {symbol}
              </div>

              <div className="mt-3 font-serif text-xl text-[#321827] group-hover:text-[#FFF5E6]">
                {english}
              </div>

              <div className="mt-1 text-sm text-[#8B777B] group-hover:text-[#E8DCD0]">
                {nepali}
              </div>

              <div className="mt-3 text-[10px] uppercase tracking-[2px] text-[#A57A3D] group-hover:text-[#E8C987]">
                {element}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ASTROLOGY TOOLS */}
      <section className="bg-[#321827] py-24 text-[#FFF5E6]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-[3px] text-[#E8C987]">
              EXPLORE THE TRADITION
            </div>

            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
              Astrology tools for every journey.
            </h2>

            <p className="mt-5 leading-8 text-[#D9C8CB]">
              From your birth chart to the daily Panchang, explore the
              important concepts and tools of Jyotish.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-[#D7B16D]/20 bg-[#D7B16D]/20 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  href={tool.href}
                  key={tool.title}
                  className="group bg-[#321827] p-8 transition hover:bg-[#401D32]"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={29}
                      strokeWidth={1.3}
                      className="text-[#E8C987]"
                    />

                    <span className="text-xs tracking-widest text-[#A98766]">
                      {tool.number}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl text-[#FFF5E6]">
                    {tool.title}
                  </h3>

                  <p className="mt-4 min-h-[75px] text-sm leading-7 text-[#D9C8CB]">
                    {tool.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#E8C987]">
                    Explore
                    <ArrowUpRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI ASTROLOGER */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#EDE2D2]">
          <div className="absolute h-72 w-72 rounded-full border border-[#B58B50]/40" />
          <div className="absolute h-56 w-56 rounded-full border border-dashed border-[#B58B50]/50" />

          <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-[#321827] shadow-xl">
            <MessageCircle
              size={52}
              strokeWidth={1}
              className="text-[#E8C987]"
            />
          </div>

          <Sparkles
            className="absolute right-[20%] top-[22%] text-[#A57A3D]"
            size={27}
          />

          <Star
            className="absolute bottom-[22%] left-[20%] text-[#A57A3D]"
            size={23}
          />
        </div>

        <div>
          <div className="text-xs font-semibold tracking-[3px] text-[#A57A3D]">
            A NEW WAY TO EXPLORE JYOTISH
          </div>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#321827] sm:text-5xl">
            Meet your AI Astrologer.
          </h2>

          <p className="mt-6 leading-8 text-[#74636A]">
            Ask questions about planets, houses, yogas, Nakshatras and
            traditional astrological interpretations. Once you create
            your birth chart, the astrologer can use your chart information
            to provide more relevant explanations.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-[#5F4B54]">
            <li className="flex items-center gap-3">
              <Sparkles size={16} className="text-[#A57A3D]" />
              Explore Vedic astrology concepts
            </li>

            <li className="flex items-center gap-3">
              <Sparkles size={16} className="text-[#A57A3D]" />
              Understand your planetary placements
            </li>

            <li className="flex items-center gap-3">
              <Sparkles size={16} className="text-[#A57A3D]" />
              Ask questions about your personal chart
            </li>
          </ul>

          <Link
            href="/astrologer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#321827] px-7 py-4 font-semibold text-[#FFF5E6] transition hover:bg-[#51263E]"
          >
            Talk to AI Astrologer
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* JYOTISHI */}
      <section className="bg-[#EFE8DC] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <div className="text-xs font-semibold tracking-[3px] text-[#A57A3D]">
              GUIDANCE FROM HUMAN EXPERTS
            </div>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#321827] sm:text-5xl">
              Connect with an experienced Jyotishi.
            </h2>

            <p className="mt-6 leading-8 text-[#74636A]">
              Find astrologers, explore their areas of expertise and
              connect for a personal consultation. The goal is to make
              traditional guidance easier to discover and access.
            </p>

            <Link
              href="/jyotishi"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#321827] px-7 py-4 font-semibold text-[#FFF5E6] transition hover:bg-[#51263E]"
            >
              Find a Jyotishi
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="border border-[#D9CBB8] bg-[#F8F4EC] p-8 sm:p-10">
            <Flower2
              size={36}
              strokeWidth={1.2}
              className="text-[#A57A3D]"
            />

            <h3 className="mt-7 font-serif text-3xl text-[#321827]">
              Wisdom. Perspective. Guidance.
            </h3>

            <p className="mt-5 leading-8 text-[#74636A]">
              Explore specialists in birth-chart interpretation,
              relationship compatibility, career astrology, Muhurta
              and traditional Vedic practices.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#E2D6C6] pt-6">
              <div>
                <div className="font-serif text-xl text-[#A57A3D]">
                  Verified
                </div>
                <div className="mt-1 text-xs text-[#8B777B]">
                  Astrologer profiles
                </div>
              </div>

              <div>
                <div className="font-serif text-xl text-[#A57A3D]">
                  Personal
                </div>
                <div className="mt-1 text-xs text-[#8B777B]">
                  Consultations
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#260D19] px-6 py-24 text-center text-[#FFF5E6]">
        <div className="absolute -left-24 -top-32 h-80 w-80 rounded-full border border-[#D7B16D]/15" />
        <div className="absolute -right-24 -bottom-32 h-80 w-80 rounded-full border border-[#D7B16D]/15" />

        <div className="relative mx-auto max-w-3xl">
          <Sparkles size={30} className="mx-auto text-[#E8C987]" />

          <div className="mt-6 text-xs tracking-[3px] text-[#D7B16D]">
            BEGIN YOUR JOURNEY
          </div>

          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">
            Discover the story written in your stars.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#D9C8CB]">
            Begin with your birth details and explore your personal
            Vedic birth chart.
          </p>

          <Link
            href="/birth-chart"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D7B16D] px-8 py-4 font-semibold text-[#260D19] transition hover:bg-[#E8C987]"
          >
            Create Your Birth Chart
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1D0A13] px-6 py-14 text-[#E8DCD0]">
        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-serif text-2xl text-[#FFF5E6]">
              Mero Vabishya
            </div>

            <div className="mt-2 text-[10px] tracking-[3px] text-[#D7B16D]">
              YOUR COSMIC BLUEPRINT
            </div>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#B9A7A9]">
              Explore Vedic astrology, understand your chart and discover
              traditional Jyotish wisdom.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#E8C987]">
              Explore
            </h4>

            <div className="mt-5 space-y-3 text-sm text-[#B9A7A9]">
              <Link className="block hover:text-[#E8C987]" href="/horoscope">
                Daily Horoscope
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/panchang">
                Panchang
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/compatibility">
                Compatibility
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/learn">
                Learn Astrology
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#E8C987]">
              Discover
            </h4>

            <div className="mt-5 space-y-3 text-sm text-[#B9A7A9]">
              <Link className="block hover:text-[#E8C987]" href="/birth-chart">
                Birth Chart
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/astrologer">
                AI Astrologer
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/jyotishi">
                Find a Jyotishi
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/nakshatra">
                Nakshatras
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#E8C987]">
              Mero Vabishya
            </h4>

            <div className="mt-5 space-y-3 text-sm text-[#B9A7A9]">
              <Link className="block hover:text-[#E8C987]" href="/about">
                About Us
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/contact">
                Contact
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/privacy">
                Privacy Policy
              </Link>
              <Link className="block hover:text-[#E8C987]" href="/terms">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-[#927E82]">
          © {COPYRIGHT_YEAR} Mero Vabishya. All rights reserved.

          <p className="mt-3">
            Astrology is a traditional interpretive practice and should not
            replace professional medical, legal or financial advice.
          </p>
        </div>
      </footer>
    </main>
  );
}
