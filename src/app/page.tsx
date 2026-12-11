
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

const features = [
  {
    number: "01",
    title: "Birth Kundali",
    subtitle: "Your cosmic identity",
    description:
      "Discover your Lagna, planetary placements, houses, yogas and the deeper structure of your birth chart.",
    href: "/birth-chart",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Vimshottari Dasha",
    subtitle: "The timing of your life",
    description:
      "Explore Mahadasha, Antardasha and Pratyantardasha to understand the planetary periods shaping your journey.",
    href: "/dasha",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "Divisional Charts",
    subtitle: "Beyond the birth chart",
    description:
      "Explore Navamsha, Dashamsha and the sixteen divisional charts of classical Vedic astrology.",
    href: "/kundali",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=85",
  },
];

const principles = [
  {
    symbol: "☉",
    title: "Planetary Wisdom",
    text: "Understand planetary dignity, strength, friendships and their influence in your chart.",
  },
  {
    symbol: "✧",
    title: "Ancient Knowledge",
    text: "Explore the foundations of Jyotish through classical Vedic astrological principles.",
  },
  {
    symbol: "☾",
    title: "Personal Timing",
    text: "Connect planetary periods with your birth chart to explore life's changing cycles.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F1E7] text-[#2D1820]">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[680px] items-center bg-[#260D19] lg:min-h-[760px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#210914] via-[#2B101D]/90 to-[#2B101D]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#210914]/70 via-transparent to-[#210914]/20" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div className="max-w-2xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#C49A52]" />
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#E3C58C]">
                The wisdom of Vedic astrology
              </span>
            </div>

            <h1 className="font-serif text-6xl leading-[1.05] tracking-tight text-[#FFF8EB] sm:text-7xl lg:text-[88px]">
              Your life.
              <br />
              Your stars.
              <br />
              <span className="italic text-[#D7B16D]">
                Your destiny.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#F1E4D8] sm:text-lg">
              Discover the ancient science of Jyotish. Explore your birth
              chart, understand planetary periods and uncover the cosmic
              patterns that make your journey unique.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="/birth-chart"
                className="inline-flex items-center gap-4 bg-[#C49A52] px-8 py-4 text-sm font-bold tracking-wide text-[#28111B] transition hover:bg-[#E2C184]"
              >
                Explore Your Kundali
                <span className="text-lg">↗</span>
              </Link>

              <Link
                href="/learn"
                className="border-b border-[#D7B16D]/70 pb-2 text-sm font-semibold text-[#FFF8EB] transition hover:text-[#D7B16D]"
              >
                Discover Jyotish
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap gap-10 border-t border-white/20 pt-7">
              <div>
                <p className="font-serif text-3xl text-[#E4C58E]">01</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#E9D9CB]">
                  Your birth chart
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#E4C58E]">16</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#E9D9CB]">
                  Divisional charts
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#E4C58E]">120</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#E9D9CB]">
                  Years of Dasha cycle
                </p>
              </div>
            </div>
          </div>

          {/* DECORATIVE CELESTIAL ARTWORK */}
          <div className="relative hidden h-[500px] items-center justify-center lg:flex">
            <div className="absolute h-[410px] w-[410px] rounded-full border border-[#D6B36F]/30" />
            <div className="absolute h-[350px] w-[350px] rounded-full border border-[#D6B36F]/20" />
            <div className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-[#D6B36F]/40" />

            <div className="relative flex h-[250px] w-[250px] items-center justify-center rounded-full border border-[#D8B36F]/60 bg-[#351422]/80 shadow-[0_0_100px_rgba(210,166,91,0.18)]">
              <div className="absolute inset-3 rounded-full border border-[#D8B36F]/30" />
              <div className="text-center">
                <div className="font-serif text-8xl text-[#E3C17D]">ॐ</div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.4em] text-[#E8D4AE]">
                  Jyotish
                </div>
              </div>
            </div>

            <span className="absolute left-16 top-20 text-3xl text-[#D8B36F]">✦</span>
            <span className="absolute right-16 top-28 text-xl text-[#D8B36F]">✧</span>
            <span className="absolute bottom-24 left-24 text-2xl text-[#D8B36F]">✧</span>
            <span className="absolute bottom-16 right-20 text-3xl text-[#D8B36F]">✦</span>

            <div className="absolute bottom-0 text-center">
              <p className="font-serif text-xl italic text-[#E8D4AE]">
                As above, so within.
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#C49A52] to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="relative px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#A47A39]">
              An ancient science. A personal journey.
            </p>

            <h2 className="mt-6 max-w-xl font-serif text-5xl leading-tight text-[#351824] sm:text-6xl">
              The universe has a language.
              <span className="italic text-[#A77C3F]">
                {" "}Learn to understand it.
              </span>
            </h2>

            <div className="mt-8 h-px w-20 bg-[#B88C4C]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#66534C]">
              Vedic astrology, or Jyotish, is a traditional system that
              studies the relationship between planetary positions, time
              and human life. Mero Vabishya brings its concepts together
              in one place, making your chart easier to explore and
              understand.
            </p>

            <Link
              href="/learn"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#7B293F] hover:text-[#A77C3F]"
            >
              Explore the foundations of Jyotish <span>→</span>
            </Link>
          </div>

          <div className="relative min-h-[440px] overflow-hidden bg-[#321522]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#210C17]/90 via-[#210C17]/15 to-transparent" />

            <div className="absolute bottom-0 left-0 p-9 sm:p-12">
              <p className="text-xs uppercase tracking-[0.3em] text-[#E4C58E]">
                Discover your cosmic map
              </p>
              <p className="mt-4 font-serif text-4xl text-white sm:text-5xl">
                Beyond the visible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ASTROLOGY FEATURES */}
      <section className="bg-[#EFE5D6] px-6 py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#A47A39]">
                Explore Mero Vabishya
              </p>
              <h2 className="mt-4 font-serif text-5xl text-[#351824] sm:text-6xl">
                Your journey begins here.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#705D53]">
              Explore the essential tools of Vedic astrology, from your
              birth chart to planetary periods and divisional charts.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link
                key={feature.number}
                href={feature.href}
                className="group block bg-[#FAF6EE] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(48,24,32,0.13)]"
              >
                <div className="relative h-[260px] overflow-hidden bg-[#351824]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${feature.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#210D17]/85 via-transparent to-[#210D17]/10" />
                  <span className="absolute left-6 top-6 font-serif text-3xl text-[#E5C58D]">
                    {feature.number}
                  </span>
                  <span className="absolute bottom-6 right-7 text-3xl text-[#E5C58D] transition group-hover:translate-x-2">
                    →
                  </span>
                </div>

                <div className="border-b border-[#C9A96D]/50 px-7 py-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A47A39]">
                    {feature.subtitle}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl text-[#351824]">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#705D53]">
                    {feature.description}
                  </p>
                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#7B293F]">
                    Explore more ↗
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-[#2A101C] px-6 py-24 text-[#F8F0E5] lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#D0AB6C]">
              The philosophy
            </p>
            <h2 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
              Ancient wisdom.
              <br />
              <span className="italic text-[#D8B778]">
                A modern perspective.
              </span>
            </h2>
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-3">
            {principles.map((item, index) => (
              <div
                key={item.title}
                className="border-t border-[#B99458]/50 pt-8"
              >
                <div className="font-serif text-5xl text-[#D6B16F]">
                  {item.symbol}
                </div>
                <p className="mt-8 text-xs tracking-[0.25em] text-[#B99458]">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-[#FFF5E6]">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-[#D4C4B7]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="relative overflow-hidden bg-[#E9DCC8] px-6 py-24 lg:px-12 lg:py-32">
        <div className="absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border border-[#B58B4B]/20" />
        <div className="absolute -right-5 -top-16 h-[300px] w-[300px] rounded-full border border-[#B58B4B]/20" />

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9A7139]">
            Begin your exploration
          </p>
          <h2 className="mt-6 font-serif text-5xl leading-tight text-[#351824] sm:text-7xl">
            What does your
            <br />
            <span className="italic text-[#8B3A4E]">Kundali reveal?</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#6C574D]">
            Enter your birth details and begin exploring your Vedic birth
            chart, planetary placements and Dasha cycles.
          </p>

          <Link
            href="/birth-chart"
            className="mt-10 inline-flex items-center gap-5 bg-[#6D233A] px-9 py-5 text-sm font-bold tracking-wide text-white transition hover:bg-[#8A304A]"
          >
            Generate My Birth Chart <span className="text-xl">↗</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1D0B13] px-6 py-12 text-[#EADBC6] lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-3xl text-[#E3C17D]">
              Mero Vabishya
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#BDA58B]">
              Your Cosmic Blueprint
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-[#D8C8B7]">
            <Link href="/" className="hover:text-[#E3C17D]">Home</Link>
            <Link href="/birth-chart" className="hover:text-[#E3C17D]">Birth Chart</Link>
            <Link href="/kundali" className="hover:text-[#E3C17D]">Kundali</Link>
            <Link href="/dasha" className="hover:text-[#E3C17D]">Dasha</Link>
            <Link href="/learn" className="hover:text-[#E3C17D]">Learn</Link>
          </div>
        </div>

        <div className="mx-auto max-w-7xl pt-7 text-xs text-[#A99482]">
          © {new Date().getFullYear()} Mero Vabishya. Explore the wisdom of Jyotish.
        </div>
      </footer>
    </main>
  );
}
