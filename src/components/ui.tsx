import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  inverted = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  inverted?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${inverted ? "text-brand-400" : ""}`}>{eyebrow}</p>}
      <h2
        className={`mt-3 text-3xl font-extrabold leading-tight sm:text-4xl ${
          inverted ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${inverted ? "text-white/70" : "text-ink-500"}`}>{intro}</p>
      )}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost-light";
}) {
  const styles = {
    primary: "bg-brand-600 text-white hover:bg-brand-700",
    secondary: "bg-white text-navy-900 ring-1 ring-line hover:ring-navy-900",
    "ghost-light": "text-white ring-1 ring-white/30 hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${styles}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative py-20 sm:py-24">
        <p className="eyebrow text-brand-400">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 px-8 py-14 text-white sm:px-14">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Let&rsquo;s keep Kenya&rsquo;s lights on after sunset.
            </h2>
            <p className="mt-4 max-w-xl text-white/85">
              Utilities, investors, industrial generators and businesses — talk to us about storage, solar and firm
              evening power.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition hover:bg-mint"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/partners"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10"
            >
              Join as a generator
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatCard({ value, label, note, tone = "light" }: { value: string; label: string; note?: string; tone?: "light" | "dark" }) {
  return (
    <div
      className={`rounded-2xl p-6 ${
        tone === "dark" ? "bg-white/5 ring-1 ring-white/10" : "bg-mist ring-1 ring-line/60"
      }`}
    >
      <p className={`font-display text-3xl font-extrabold ${tone === "dark" ? "text-white" : "text-navy-900"}`}>
        {value}
      </p>
      <p className={`mt-2 text-sm font-medium ${tone === "dark" ? "text-white/80" : "text-navy-700"}`}>{label}</p>
      {note && <p className={`mt-1 text-xs ${tone === "dark" ? "text-white/50" : "text-ink-500"}`}>{note}</p>}
    </div>
  );
}
