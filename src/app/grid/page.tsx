import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHeading, StatCard } from "@/components/ui";
import { LoadProfileChart, ResourceChart, SupplyGapChart } from "@/components/charts";
import { Reveal } from "@/components/Reveal";
import { curtailment, gridStats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kenya's Grid",
  description:
    "Why Kenya needs firm evening capacity: peak demand, the supply-demand gap, curtailed geothermal versus thermal purchases, and untapped renewable potential.",
};

export default function GridPage() {
  return (
    <>
      <PageHero
        eyebrow="Kenya's grid"
        title="The data behind the evening peak."
        intro="Kenya's grid runs predominantly on geothermal, hydro, wind and solar — yet it still burns fuel every evening. Here is why, and what storage changes."
      />
      <section className="container-x py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gridStats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <Reveal>
          <div className="rounded-3xl p-6 ring-1 ring-line sm:p-10">
            <SectionHeading
              eyebrow="Daily profile"
              title="Demand swings by over 1,100 MW in a day."
              intro="Demand bottoms out before dawn and peaks after sunset, when solar output is zero. A 200 MW battery charging overnight and discharging 6 pm – 10 pm flattens the load that other generation must meet."
            />
            <div className="mt-10">
              <LoadProfileChart />
            </div>
            <p className="mt-4 text-xs text-ink-500">
              Illustrative hourly profile scaled to the recorded Jul–Oct 2026 minimum (1,395 MW) and peak (2,549 MW).
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10">
              <h2 className="text-2xl font-bold text-navy-900">Firm capacity versus peak demand + reserve</h2>
              <p className="mt-2 text-sm text-ink-500">
                MW, reference scenario. Deficits persist until committed projects arrive from 2027.
              </p>
              <div className="mt-8">
                <SupplyGapChart />
              </div>
              <p className="mt-4 text-xs text-ink-500">Source: Least Cost Power Development Plan, MTP 2025–2029.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10">
              <h2 className="text-2xl font-bold text-navy-900">Renewable potential barely tapped</h2>
              <p className="mt-2 text-sm text-ink-500">Installed capacity against estimated potential, MW (2024).</p>
              <div className="mt-8">
                <ResourceChart />
              </div>
              <p className="mt-4 text-xs text-ink-500">Source: LCPDP MTP 2025–2029, Table 2-1.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-10 rounded-3xl bg-navy-900 p-8 text-white sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow text-brand-400">{curtailment.period}</p>
            <h2 className="mt-3 text-3xl font-extrabold">The storage opportunity in one picture.</h2>
            <p className="mt-4 text-white/70">
              Over four months, Kenya curtailed {curtailment.geothermalCurtailedGWh} GWh of clean geothermal energy while
              purchasing {curtailment.thermalPurchasedGWh} GWh of thermal power. Storage moves the first into the
              hours of the second.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard tone="dark" value={`${curtailment.geothermalCurtailedGWh} GWh`} label="Geothermal curtailed" />
            <StatCard tone="dark" value={`${curtailment.thermalPurchasedGWh} GWh`} label="Thermal purchased" />
            <StatCard tone="dark" value="KES 42.04B" label="Annual thermal procurement" note="FY 2024/25" />
            <StatCard tone="dark" value="KES 87.69B" label="Potential annual economic loss" note="550 MW load-shedding stress scenario" />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
