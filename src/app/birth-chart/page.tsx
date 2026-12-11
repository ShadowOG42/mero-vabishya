
import Navbar from "@/components/layout/Navbar";
import BirthDetailsForm from "./BirthDetailsForm";
import {
  Orbit,
  Sparkles,
  ShieldCheck,
  CalendarDays,
  MapPin,
  Clock,
} from "lucide-react";

const details = [
  {
    icon: CalendarDays,
    title: "Date of Birth",
    description: "Your birth date helps determine planetary positions.",
  },
  {
    icon: Clock,
    title: "Time of Birth",
    description: "An accurate birth time helps calculate your Ascendant.",
  },
  {
    icon: MapPin,
    title: "Place of Birth",
    description: "Your birthplace determines geographical coordinates.",
  },
];

export default function BirthChartPage() {
  return (
    <main className="min-h-screen bg-[#F7F2E9] text-[#25202A]">
      <Navbar />

      {/* Page heading */}
      <section className="relative overflow-hidden border-b border-[#E8DDCA] bg-[#F1E9DB]">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#B18A4C]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9C49E] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#916B3D]">
            <Sparkles size={14} />
            YOUR PERSONAL COSMIC BLUEPRINT
          </div>

          <h1 className="max-w-3xl font-serif text-5xl leading-tight text-[#4B192B] sm:text-6xl">
            Discover your <span className="italic text-[#B18A4C]">birth chart.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#71675E] sm:text-base">
            Every birth holds a unique celestial arrangement. Enter your birth
            details to begin exploring your Vedic horoscope, planetary
            placements, houses, and astrological influences.
          </p>
        </div>
      </section>

      {/* Form and information */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-20">
        <div>
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#A17B43]">
              STEP 01 — BIRTH INFORMATION
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#4B192B] sm:text-4xl">
              Tell us when and where you were born.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#786D61]">
              Provide your details as accurately as possible for a meaningful
              chart calculation.
            </p>
          </div>

          <BirthDetailsForm />
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl bg-[#4B192B] p-8 text-[#F7F0E4] shadow-xl shadow-[#4B192B]/10">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9B875]/40 bg-[#D9B875]/10 text-[#D9B875]">
              <Orbit size={25} />
            </div>

            <h3 className="mt-6 font-serif text-3xl">
              Your celestial journey begins here.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#E2CFC0]">
              Your Janma Kundali is a snapshot of the sky at the moment and
              location of your birth. It forms the foundation of traditional
              Vedic astrology.
            </p>

            <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6">
              <ShieldCheck className="shrink-0 text-[#D9B875]" size={21} />
              <p className="text-xs leading-6 text-[#E2CFC0]">
                Your birth information should be handled securely and used
                only for the services you request.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E8DDCA] bg-[#FCF9F3] p-8">
            <h3 className="font-serif text-2xl text-[#4B192B]">
              Why these details matter
            </h3>

            <div className="mt-7 space-y-7">
              {details.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1E9DB] text-[#A17B43]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#4B192B]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-6 text-[#786D61]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="px-2 text-center text-xs leading-6 text-[#928477]">
            Astrological interpretations are traditional belief-based
            interpretations, not scientifically established predictions.
          </p>
        </aside>
      </section>

      <footer className="border-t border-[#E8DDCA] px-6 py-8 text-center text-xs text-[#8B8074]">
        © 2026 Mero Vabishya. Ancient wisdom, thoughtfully explored.
      </footer>
    </main>
  );
}
