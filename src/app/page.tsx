
import Link from "next/link";
import {
  ArrowRight,
  Orbit,
  Sparkles,
  CalendarDays,
  BookOpen,
  Compass,
  ShieldCheck,
  Stars,
  Sun,
} from "lucide-react";

const features = [
  {
    icon: Orbit,
    title: "Birth Chart Analysis",
    description:
      "Explore your Lagna chart, planetary placements, houses, and essential yogas.",
    number: "01",
  },
  {
    icon: Compass,
    title: "Life Predictions",
    description:
      "Understand career, relationships, wealth, education, and important life themes.",
    number: "02",
  },
  {
    icon: CalendarDays,
    title: "Dasha & Transit",
    description:
      "Explore planetary periods and transits through the lens of Vedic astrology.",
    number: "03",
  },
  {
    icon: BookOpen,
    title: "Learn Jyotish",
    description:
      "Discover planets, signs, houses, nakshatras, and traditional astrological concepts.",
    number: "04",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F2E9] text-[#25202A]">
      {/* Navigation */}
      <header className="relative z-20 border-b border-[#E8DDCA]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4B192B] text-[#D9B875]">
              <Orbit size={25} />
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-[#4B192B]">
                मेरो भविष्य
              </p>
              <p className="text-[9px] font-semibold tracking-[0.28em] text-[#987344]">
                MERO VABISHYA
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-9 text-sm text-[#62564D] md:flex">
            <Link href="/" className="transition hover:text-[#9B713E]">
              Home
            </Link>
            <Link href="/birth-chart" className="transition hover:text-[#9B713E]">
              Birth Chart
            </Link>
            <Link href="/learn" className="transition hover:text-[#9B713E]">
              Learn Astrology
            </Link>
            <Link href="/about" className="transition hover:text-[#9B713E]">
              About
            </Link>
          </div>

          <Link
            href="/birth-chart"
            className="hidden items-center gap-2 rounded-full bg-[#4B192B] px-5 py-3 text-sm font-medium text-[#F7EBD4] transition hover:bg-[#64263B] sm:flex"
          >
            Get Your Chart <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#D8B875]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#682B42]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28 lg:px-10">
          <div className="max-w-xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D9C49E] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#916B3D]">
              <Sparkles size={14} />
              THE WISDOM OF VEDIC ASTROLOGY
            </div>

            <h1 className="font-serif text-5xl leading-[1.13] text-[#4B192B] sm:text-6xl lg:text-7xl">
              Discover the story written in your{" "}
              <span className="italic text-[#B18A4C]">stars.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#71675E]">
              Your birth holds a celestial map. Explore your planetary
              placements, understand your life themes, and discover the
              timeless wisdom of Vedic astrology.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/birth-chart"
                className="inline-flex items-center gap-3 rounded-full bg-[#4B192B] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#4B192B]/15 transition hover:-translate-y-1 hover:bg-[#64263B]"
              >
                Explore Your Birth Chart
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-[#69533C] transition hover:text-[#4B192B]"
              >
                Discover Jyotish <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-[#E5D9C6] pt-6">
              <ShieldCheck className="text-[#A17B43]" size={21} />
              <p className="text-xs leading-5 text-[#817568]">
                Traditional astrological knowledge supported by precise
                astronomical calculations.
              </p>
            </div>
          </div>

          {/* Decorative celestial chart */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[490px] items-center justify-center">
            <div className="absolute inset-3 rounded-full border border-[#C8A66C]/50" />
            <div className="absolute inset-8 rounded-full border border-dashed border-[#C8A66C]/60" />
            <div className="absolute inset-[18%] rounded-full border border-[#C8A66C]/70" />
            <div className="absolute inset-[27%] rounded-full border border-dashed border-[#C8A66C]/70" />

            <div className="absolute inset-3 rounded-full bg-[radial-gradient(circle,#D9B87522_0%,transparent_68%)]" />

            <div className="absolute left-1/2 top-3 -translate-x-1/2 text-[#A17B43]">
              <Sun size={22} />
            </div>
            <div className="absolute right-10 top-1/4 text-[#A17B43]">
              <Stars size={19} />
            </div>
            <div className="absolute bottom-12 left-14 text-[#A17B43]">
              <Sparkles size={20} />
            </div>
            <div className="absolute bottom-1/4 right-8 text-[#A17B43]">
              <Orbit size={21} />
            </div>

            <div className="relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full border border-[#B58A48] bg-[#F7F2E9] shadow-[0_0_70px_rgba(177,138,76,0.16)] sm:h-48 sm:w-48">
              <Orbit size={43} strokeWidth={1} className="text-[#8D6336]" />
              <p className="mt-3 font-serif text-2xl text-[#4B192B]">
                ज्योतिष
              </p>
              <p className="mt-1 text-[9px] tracking-[0.3em] text-[#987344]">
                YOUR COSMIC MAP
              </p>
            </div>

            <div className="absolute left-[17%] top-[23%] font-serif text-2xl text-[#A17B43]">☽</div>
            <div className="absolute right-[18%] top-[42%] font-serif text-2xl text-[#A17B43]">✧</div>
            <div className="absolute bottom-[19%] left-[42%] font-serif text-2xl text-[#A17B43]">ॐ</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-[#E8DDCA] bg-[#F1E9DB]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A17B43]">
              EXPLORE YOUR COSMIC BLUEPRINT
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#4B192B] sm:text-5xl">
              A deeper understanding of your life
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#786D61]">
              Discover the different dimensions of Vedic astrology through
              an integrated experience.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  className="group rounded-2xl border border-[#E2D4BD] bg-[#F9F5ED] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#B58A48] hover:shadow-xl hover:shadow-[#4B192B]/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4B192B] text-[#D9B875]">
                      <Icon size={23} />
                    </div>
                    <span className="font-serif text-sm text-[#B7A17E]">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif text-xl text-[#4B192B]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#786D61]">
                    {feature.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#A17B43]">
                    Explore <ArrowRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Birth chart CTA */}
      <section className="px-6 py-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#4B192B] px-7 py-16 text-center sm:px-14">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-[#D9B875]/20" />
          <div className="pointer-events-none absolute -right-10 -top-16 h-60 w-60 rounded-full border border-[#D9B875]/20" />

          <div className="relative mx-auto max-w-2xl">
            <Stars className="mx-auto mb-6 text-[#D9B875]" size={34} />
            <p className="text-xs font-semibold tracking-[0.25em] text-[#D9B875]">
              YOUR JOURNEY BEGINS HERE
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#F7F0E4] sm:text-5xl">
              The stars have a story. Discover yours.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#E2CFC0]">
              Begin with your birth details and explore your personal
              Vedic birth chart.
            </p>
            <Link
              href="/birth-chart"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D9B875] px-7 py-4 text-sm font-semibold text-[#351522] transition hover:bg-[#E8CB8B]"
            >
              Create My Birth Chart <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E8DDCA] px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="font-serif text-lg text-[#4B192B]">मेरो भविष्य</p>
            <p className="text-[9px] tracking-[0.25em] text-[#987344]">
              MERO VABISHYA
            </p>
          </div>
          <p className="text-center text-xs text-[#8B8074]">
            © 2026 Mero Vabishya. Ancient wisdom, thoughtfully explored.
          </p>
        </div>
      </footer>
    </main>
  );
}
