import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" className="fill-navy-900" />
      <path
        d="M6 26h7l3-6 4 12 4-18 3 8h7"
        fill="none"
        stroke="#2fc9a3"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="31" cy="11" r="3.2" fill="#f7b733" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Ol'Lessos Energy — home">
      <LogoMark />
      <span className="leading-none">
        <span
          className={`block font-display text-[17px] font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-navy-900"
          }`}
        >
          Ol&rsquo;Lessos
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.32em] text-brand-600">
          Energy
        </span>
      </span>
    </Link>
  );
}
