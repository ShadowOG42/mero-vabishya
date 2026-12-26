
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Sun,
  Moon,
  Orbit,
  Heart,
  BriefcaseBusiness,
  Wallet,
  Flower2,
  Star,
} from "lucide-react";
import { getRashi, rashis } from "@/data/rashis";
 
const COPYRIGHT_YEAR = new Date().getFullYear();
export function generateStaticParams() {
  return rashis.map((rashi) => ({
    sign: rashi.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sign: string }>;
}) {
  const { sign } = await params;
  const rashi = getRashi(sign);

  if (!rashi) return { title: "Rashi Not Found | Mero Vabishya" };

  return {
    title: `${rashi.name} (${rashi.sanskrit}) | Mero Vabishya`,
    description: `Explore ${rashi.name} Vedic astrology, characteristics, ruling planet, Nakshatras, career and relationship insights.`,
  };
}

export default async function RashiPage({
  params,
}: {
  params: Promise<{ sign: string }>;
}) {
  const { sign } = await params;
  const rashi = getRashi(sign);

  if (!rashi) notFound();

  const currentIndex = rashis.findIndex(
    (item) => item.slug === rashi.slug
  );
  const previous = rashis[(currentIndex + 11) % 12];
  const next = rashis[(currentIndex + 1) % 12];

  const sections = [
    {
      icon: BriefcaseBusiness,
      title: "Career & Profession",
      text: rashi.career,
    },
    {
      icon: Heart,
      title: "Love & Relationships",
      text: rashi.relationships,
    },
    {
      icon: Wallet,
      title: "Money & Finance",
      text: rashi.finance,
    },
    {
      icon: Flower2,
      title: "Wellbeing",
      text: rashi.wellbeing,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F4EC] text-[#321827]">
      <Navbar />

      <section className="relative overflow-hidden bg-[#260D19] px-6 py-24 text-[#FFF5E6] sm:py-32">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#D7B16D]/20" />
        <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border border-dashed border-[#D7B16D]/20" />

        <div className="relative mx-auto max-w-7xl">
          <div className="text-xs tracking-[3px] text-[#E8C987]">
            EXPLORE THE TWELVE RASHIS
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="text-8xl text-[#E8C987] sm:text-9xl">
                {rashi.symbol}
              </div>
              <h1 className="mt-6 font-serif text-5xl sm:text-7xl">
                {rashi.name}
              </h1>
              <div className="mt-3 font-serif text-2xl text-[#E8C987]">
                {rashi.nepali} · {rashi.sanskrit}
              </div>
              <p className="mt-7 max-w-2xl leading-8 text-[#D9C8CB]">
                {rashi.nature}. Discover the traditional Vedic symbolism,
                ruling planet, Nakshatras and characteristics of {rashi.sanskrit}.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:min-w-[300px]">
              {[
                ["Element", rashi.element],
                ["Modality", rashi.modality],
                ["Ruling Planet", rashi.ruler],
                ["Sanskrit", rashi.sanskrit],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border border-[#D7B16D]/30 bg-white/5 p-5"
                >
                  <div className="text-xs text-[#D7B16D]">{label}</div>
                  <div className="mt-2 font-serif text-xl text-[#FFF5E6]">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="text-xs tracking-[3px] text-[#A57A3D]">
              UNDERSTANDING THE SIGN
            </div>
            <h2 className="mt-4 font-serif text-4xl">
              About {rashi.sanskrit}
            </h2>
            <p className="mt-6 text-base leading-9 text-[#74636A]">
              {rashi.description}
            </p>

            <div className="mt-14 grid gap-8 sm:grid-cols-2">
              <div className="border border-[#E3D8C9] bg-white p-7">
                <div className="flex items-center gap-3">
                  <Star className="text-[#A57A3D]" />
                  <h3 className="font-serif text-2xl">Strengths</h3>
                </div>
                <ul className="mt-6 space-y-4">
                  {rashi.strengths.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-[#74636A]">
                      <span className="text-[#A57A3D]">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#E3D8C9] bg-white p-7">
                <div className="flex items-center gap-3">
                  <Orbit className="text-[#A57A3D]" />
                  <h3 className="font-serif text-2xl">Challenges</h3>
                </div>
                <ul className="mt-6 space-y-4">
                  {rashi.challenges.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-[#74636A]">
                      <span className="text-[#A57A3D]">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-16">
              <div className="text-xs tracking-[3px] text-[#A57A3D]">
                LIFE THEMES
              </div>
              <h2 className="mt-4 font-serif text-4xl">
                {rashi.name} in everyday life
              </h2>

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <div
                      key={section.title}
                      className="border border-[#E3D8C9] bg-white p-7"
                    >
                      <Icon className="text-[#A57A3D]" size={25} />
                      <h3 className="mt-5 font-serif text-2xl">
                        {section.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[#74636A]">
                        {section.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-16 border border-[#D9CBB8] bg-[#EFE8DC] p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[#A57A3D]">
                <Moon size={22} />
                <span className="text-xs tracking-[2px]">NAKSHATRA CONNECTION</span>
              </div>
              <h2 className="mt-5 font-serif text-3xl">
                Nakshatras in {rashi.name}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#74636A]">
                The following Nakshatra portions fall within this Rashi.
                Each Nakshatra occupies four padas, and a sign may contain
                portions of three different Nakshatras.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {rashi.nakshatras.map((nakshatra) => (
                <span key={nakshatra.name}>
                  {nakshatra.name}
                   <small> ({nakshatra.pada})</small>
                </span>
               ))}
              </div>
            </div>

            <div className="mt-12 border border-[#E3D8C9] bg-white p-8">
              <div className="flex items-center gap-3 text-[#A57A3D]">
                <Sparkles size={20} />
                <span className="text-xs tracking-[2px]">TRADITIONAL MANTRA</span>
              </div>
              <div className="mt-5 font-serif text-3xl text-[#321827]">
                {rashi.mantra}
              </div>
              <p className="mt-4 text-sm leading-7 text-[#74636A]">
                This is a traditional planetary mantra associated with the
                sign's ruler. Mantra practice is a matter of personal
                tradition and belief.
              </p>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="bg-[#321827] p-7 text-[#FFF5E6]">
              <Sun className="text-[#E8C987]" size={27} />
              <h3 className="mt-5 font-serif text-2xl">
                Today's {rashi.name} Horoscope
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#D9C8CB]">
                Explore the daily general Rashifal for this sign.
              </p>
              <Link
                href={`/horoscope?sign=${rashi.name.toLowerCase()}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E8C987]"
              >
                Read Horoscope <ArrowRight size={16} />
              </Link>
            </div>

            <div className="border border-[#E3D8C9] bg-white p-7">
              <h3 className="font-serif text-2xl">Your Personal Kundali</h3>
              <p className="mt-4 text-sm leading-7 text-[#74636A]">
                Your actual Moon sign, Lagna and planetary placements
                depend on your exact birth details. A general sign
                description cannot replace a complete birth chart.
              </p>
              <Link
                href="/birth-chart"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A57A3D]"
              >
                Create Your Chart <ArrowRight size={16} />
              </Link>
            </div>

            <div className="border border-[#E3D8C9] bg-white p-7">
              <h3 className="font-serif text-2xl">Explore Other Rashis</h3>
              <div className="mt-5 space-y-3">
                {rashis.map((item) => (
                  <Link
                    href={`/rashi/${item.slug}`}
                    key={item.slug}
                    className={`flex items-center justify-between border-b border-[#EEE6DB] pb-3 text-sm ${
                      item.slug === rashi.slug
                        ? "font-semibold text-[#A57A3D]"
                        : "text-[#74636A] hover:text-[#A57A3D]"
                    }`}
                  >
                    <span>{item.symbol} &nbsp; {item.name}</span>
                    <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-20 flex flex-wrap justify-between gap-4 border-t border-[#E3D8C9] pt-8">
          <Link
            href={`/rashi/${previous.slug}`}
            className="inline-flex items-center gap-3 text-sm text-[#8B622F]"
          >
            <ArrowLeft size={16} />
            {previous.name}
          </Link>
          <Link
            href="/horoscope"
            className="text-sm font-semibold text-[#8B622F]"
          >
            All Rashis
          </Link>
          <Link
            href={`/rashi/${next.slug}`}
            className="inline-flex items-center gap-3 text-sm text-[#8B622F]"
          >
            {next.name}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="bg-[#1D0A13] px-6 py-8 text-center text-xs text-[#B9A7A9]">
        © {COPYRIGHT_YEAR} Mero Vabishya · Your Cosmic Blueprint
      </footer>
    </main>
  );
}
