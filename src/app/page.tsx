import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EnergyCycle } from "@/components/EnergyCycle";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, CtaBand, SectionHeading, StatCard } from "@/components/ui";
import { SolutionIcon } from "@/components/SolutionIcon";
import { ProjectCard } from "@/components/ProjectCard";
import { LoadProfileChart } from "@/components/charts";
import { curtailment, gridStats, kplcNeed, privateSolutions, projects, publicSolutions, values } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
              Responding to Kenya Power&rsquo;s evening peak EOI · Dec 2026
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-[64px]">
              Bank the surplus.
              <br />
              <span className="bg-gradient-to-r from-brand-400 to-sun-400 bg-clip-text text-transparent">
                Power the peak.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Ol&rsquo;Lessos Energy develops grid-forming battery storage, solar PV and aggregated industrial generation
              that turn Kenya&rsquo;s surplus off-peak energy into firm, clean power between 6 pm and 10 pm.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/projects">Explore our projects</ButtonLink>
              <ButtonLink href="/solutions" variant="ghost-light">
                Our solutions
              </ButtonLink>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                ["400 MW", "storage in development"],
                ["1.6 GWh", "four-hour capacity"],
                ["266 MW", "captive generation addressable"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-2xl font-extrabold text-white sm:text-3xl">{v}</dd>
                  <dd className="mt-1 text-xs leading-snug text-white/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Reveal delay={0.15}>
            <EnergyCycle />
          </Reveal>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <SectionHeading
            eyebrow="The national opportunity"
            title="Kenya has a timing problem, not just a capacity problem."
            intro="Overnight, geothermal steam is vented for lack of demand. Every evening, as solar fades and homes light up, the grid turns to expensive thermal plant — or sheds load."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {gridStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <StatCard {...s} />
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-12">
          <div className="grid gap-6 rounded-3xl bg-mint p-8 ring-1 ring-brand-600/15 sm:p-10 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <p className="eyebrow">{curtailment.period}</p>
              <p className="mt-3 font-display text-2xl font-bold leading-snug text-navy-900">
                Clean energy wasted while dirty energy was bought.
              </p>
            </div>
            <div className="space-y-5 lg:col-span-2">
              {[
                { label: "Geothermal curtailed", v: curtailment.geothermalCurtailedGWh, c: "bg-brand-600" },
                { label: "Thermal purchased", v: curtailment.thermalPurchasedGWh, c: "bg-navy-900" },
              ].map((r) => (
                <div key={r.label}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-navy-800">{r.label}</span>
                    <span className="font-semibold tabular-nums text-navy-900">{r.v} GWh</span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-white">
                    <div className={`h-3 rounded-full ${r.c}`} style={{ width: `${(r.v / 360) * 100}%` }} />
                  </div>
                </div>
              ))}
              <p className="text-sm text-ink-500">
                Storage closes this gap: charge with the energy we waste, discharge in place of the fuel we import.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-mist py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="How it works"
            title="Charge at night. Support all day. Deliver at peak."
            intro="A 200 MW / 800 MWh grid-forming battery shifts energy from the hours Kenya doesn't need it to the hours it does."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { n: "01", t: "Charge", v: "889 MWh", w: "00:00 – 05:00", d: "Average 178 MW drawn over five hours from surplus geothermal and off-peak generation." },
              { n: "02", t: "Support", v: "Grid-forming", w: "All day", d: "Synthetic inertia, frequency and voltage support, fast reserves and restoration readiness." },
              { n: "03", t: "Discharge", v: "800 MWh", w: "18:00 – 22:00", d: "200 MW of firm capacity for the full four-hour evening peak, on System Operator instruction." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white p-8 ring-1 ring-line">
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-600">
                    {s.n} / {s.t.toUpperCase()}
                  </p>
                  <p className="mt-5 font-display text-3xl font-extrabold text-navy-900">{s.v}</p>
                  <p className="mt-1 text-sm font-semibold text-navy-700">{s.w}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-500">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-navy-900">A typical day on Kenya&rsquo;s grid</h3>
                  <p className="text-sm text-ink-500">
                    Illustrative profile shaped to the Jul–Oct 2026 envelope. Hover to inspect each hour.
                  </p>
                </div>
                <Link href="/grid" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
                  More grid data <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <LoadProfileChart />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="container-x py-24">
        <SectionHeading
          eyebrow="Solutions"
          title="For the national grid — and for the businesses that run on it."
          intro="We deliver at two scales: utility infrastructure procured by Kenya Power, and on-site solar and storage for private industry."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {[
            { t: "Public & utility", items: publicSolutions, href: "/solutions#public", dark: true },
            { t: "Private & industrial", items: privateSolutions, href: "/solutions#private", dark: false },
          ].map((g) => (
            <Reveal key={g.t}>
              <div className={`flex h-full flex-col rounded-3xl p-8 sm:p-10 ${g.dark ? "bg-navy-900 text-white" : "bg-mint ring-1 ring-brand-600/15"}`}>
                <p className={`eyebrow ${g.dark ? "text-brand-400" : ""}`}>{g.t}</p>
                <ul className="mt-6 flex-1 space-y-5">
                  {g.items.map((s) => (
                    <li key={s.slug} className="flex gap-4">
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${g.dark ? "bg-white/10 text-brand-400" : "bg-white text-brand-700"}`}>
                        <SolutionIcon name={s.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className={`font-bold ${g.dark ? "text-white" : "text-navy-900"}`}>{s.title}</h3>
                        <p className={`mt-1 text-sm leading-relaxed ${g.dark ? "text-white/65" : "text-ink-500"}`}>{s.summary}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link href={g.href} className={`mt-8 inline-flex items-center gap-1.5 text-sm font-semibold ${g.dark ? "text-brand-400" : "text-brand-700"} hover:underline`}>
                  See {g.t.toLowerCase()} solutions <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-mist py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Project pipeline" title="Infrastructure Kenya can dispatch." />
            <ButtonLink href="/projects" variant="secondary">
              All projects
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProjectCard p={p} featured={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EOI */}
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              inverted
              eyebrow="Evening Peak Programme"
              title="Built for Kenya Power's call for firm evening capacity."
              intro="Kenya Power estimates the grid needs additional firm evening capacity at key load centres — without adding energy outside the peak window."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/evening-peak">Our response</ButtonLink>
              <ButtonLink href="/partners" variant="ghost-light">
                Generators: join our bid
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {kplcNeed.map((k) => (
              <div key={k.year} className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
                <p className="text-sm text-white/60">Needed by {k.year}</p>
                <p className="mt-3 font-display text-5xl font-extrabold">{k.mw} MW</p>
                <p className="mt-1 text-brand-400">{k.mwh.toLocaleString()} MWh per day</p>
              </div>
            ))}
            <ul className="space-y-2 rounded-3xl bg-white/5 p-8 text-sm text-white/80 ring-1 ring-white/10 sm:col-span-2">
              {["Full capacity 6 pm – 10 pm, every day", "≥ 1 MW per connection point", "Supply within 12 months of award", "Storage charged from green energy"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-400" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="container-x py-24">
        <SectionHeading align="center" eyebrow="Why Ol'Lessos" title="Power that shows up when it's needed." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border-t-4 border-brand-600 bg-mist p-7">
                <h3 className="text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
