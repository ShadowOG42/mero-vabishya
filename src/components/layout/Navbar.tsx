
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Horoscope", href: "/horoscope" },
  { label: "Panchang", href: "/panchang" },
  { label: "Compatibility", href: "/compatibility" },
  { label: "Learn", href: "/learn" },
  { label: "AI Astrologer", href: "/astrologer" },
  { label: "Find a Jyotishi", href: "/jyotishi" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#B58B50]/20 bg-[#260D19] text-[#F5EBDD]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D7B16D] bg-[#3A1025] text-3xl text-[#E8C987]">
            ॐ
          </div>
          <div>
            <div className="font-serif text-2xl font-semibold tracking-wide text-[#FFF5E6]">
              Mero Vabishya
            </div>
            <div className="text-[9px] tracking-[3px] text-[#D7B16D]">
              YOUR COSMIC BLUEPRINT
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  active
                    ? "font-semibold text-[#E8C987]"
                    : "text-[#F5EBDD] hover:text-[#E8C987]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/birth-chart"
          className="hidden rounded-full bg-[#D7B16D] px-5 py-3 text-sm font-semibold text-[#260D19] transition hover:bg-[#E8C987] xl:block"
        >
          Create Your Chart →
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-[#D7B16D]/50 px-3 py-2 text-xl text-[#E8C987] xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-[#D7B16D]/20 bg-[#260D19] px-5 py-5 xl:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm ${
                  pathname === link.href
                    ? "font-semibold text-[#E8C987]"
                    : "text-[#F5EBDD]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/birth-chart"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#D7B16D] px-5 py-3 text-center font-semibold text-[#260D19]"
            >
              Create Your Chart →
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
