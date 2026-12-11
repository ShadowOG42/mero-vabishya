
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Orbit, ArrowRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Birth Chart", href: "/birth-chart" },
  { label: "Kundali", href: "/kundali" },
  { label: "Planets", href: "/planets" },
  { label: "Dasha", href: "/dasha" },
  { label: "Learn", href: "/learn" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8DDCA] bg-[#FCF9F3] shadow-sm">
      <nav className="mx-auto flex min-h-[82px] max-w-7xl items-center justify-between gap-5 px-5 lg:px-10">

        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B18A4C] bg-[#4B192B] text-[#E8C985]">
            <Orbit size={25} strokeWidth={1.5} />
          </div>

          <div>
            <p className="font-serif text-2xl font-semibold leading-tight text-[#4B192B]">
              मेरो भविष्य
            </p>
            <p className="mt-1 text-[9px] font-bold tracking-[0.28em] text-[#987344]">
              MERO VABISHYA
            </p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 xl:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#F1E9DB] text-[#4B192B]"
                    : "text-[#62564D] hover:bg-[#F7F2E9] hover:text-[#4B192B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/birth-chart"
          className="hidden shrink-0 items-center gap-2 rounded-full border border-[#B18A4C] bg-white px-5 py-3 text-sm font-bold text-[#4B192B] shadow-sm transition hover:bg-[#F1E9DB] lg:inline-flex"
        >
          Get Your Chart
          <ArrowRight size={16} className="text-[#987344]" />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8DDCA] bg-white text-[#4B192B] transition hover:bg-[#F1E9DB] xl:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-t border-[#E8DDCA] bg-[#FCF9F3] px-5 py-5 shadow-lg xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-[#F1E9DB] text-[#4B192B]"
                      : "text-[#62564D] hover:bg-[#F1E9DB]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/birth-chart"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full border border-[#B18A4C] bg-white px-5 py-3 font-bold text-[#4B192B]"
            >
              Get Your Chart
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
