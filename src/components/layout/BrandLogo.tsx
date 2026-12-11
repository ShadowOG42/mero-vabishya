
import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
  light?: boolean;
}

export default function BrandLogo({
  compact = false,
  light = false,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Mero Vabishya Home"
      className="inline-flex items-center gap-3"
    >
      <Image
        src="/images/Mero Vabishya Cosmic Emblem.png"
        alt="Mero Vabishya"
        width={300}
        height={200}
        priority
        className={
          compact
            ? "h-7 w-auto object-contain"
            : "h-8 w-auto max-w-[230px] object-contain"
        }
      />

      {!compact && (
        <span className="flex flex-col">
          <span
            className={`font-serif text-xl font-semibold ${
              light ? "text-[#F8EBD2]" : "text-[#4B192B]"
            }`}
          >
            Mero Vabishya
          </span>

          <span className="text-[9px] tracking-[0.22em] text-[#C39B59]">
            YOUR COSMIC BLUEPRINT
          </span>
        </span>
      )}
    </Link>
  );
}
