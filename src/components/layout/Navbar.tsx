
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Birth Chart", href: "/birth-chart" },
  { label: "Kundali", href: "/kundali" },
  { label: "Dasha", href: "/dasha" },
  { label: "Learn", href: "/learn" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#C49A52]/30 bg-[#260D19] shadow-[0_5px_25px_rgba(0,0,0,0.18)]">
      <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 md:px-10">

        {/* BRAND */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#D7B16D]/70 transition duration-500 group-hover:rotate-12">
            <div className="absolute inset-1 rounded-full border border-[#D7B16D]/35" />
            <span className="font-serif text-3xl text-[#E5C17D]">
              ॐ
            </span>
            <span className="absolute -right-1 -top-1 text-xs text-[#E5C17D]">
              ✦
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-serif text-[25px] font-semibold leading-none tracking-wide text-[#FFF5E6]">
              Mero Vabishya
            </span>
            <span className="mt-2 text-[8px] font-medium uppercase tracking-[0.29em] text-[#D7B16D]">
              Your Cosmic Blueprint
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-3 text-[13px] font-medium transition duration-300 ${
                  active
                    ? "text-[#E7C37F]"
                    : "text-[#E8DCCB] hover:text-[#E7C37F]"
                }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-0 left-4 right-4 h-px bg-[#D7B16D] transition-transform duration-300 ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link
          href="/birth-chart"
          className="hidden items-center gap-2 bg-[#C49A52] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#260D19] transition duration-300 hover:bg-[#E1C183] md:inline-flex"
        >
          <Sparkles size={15} />
          Create Your Chart
          <ArrowUpRight size={15} />
        </Link>

        {/* MOBILE MENU */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-full border border-[#D7B16D]/50 p-2.5 text-[#E7C37F] transition hover:bg-white/10 lg:hidden"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <div className="border-t border-[#D7B16D]/25 bg-[#260D19] px-5 py-6 shadow-xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 text-sm transition ${
                    active
                      ? "border-l-2 border-[#D7B16D] bg-white/5 text-[#E7C37F]"
                      : "text-[#E8DCCB] hover:bg-white/5 hover:text-[#E7C37F]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/birth-chart"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 bg-[#C49A52] px-5 py-4 text-sm font-bold text-[#260D19]"
            >
              <Sparkles size={16} />
              Create Your Chart
              <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
