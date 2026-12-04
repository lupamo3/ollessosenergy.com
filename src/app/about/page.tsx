import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ol'Lessos Energy is a Kenyan renewable energy developer focused on grid-forming storage, solar and firm evening power.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Kenyan developer of firm, clean power."
        intro="Ol'Lessos Energy was founded to solve the problem that defines Kenya's next decade of power: plenty of clean energy, delivered at the wrong time."
      />
      <section className="container-x grid gap-14 py-24 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Our mission" title="Make every clean kilowatt-hour count." />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink-500">
          <p>
            Kenya has one of the cleanest electricity systems on earth, built on geothermal, hydro, wind and solar. But
            demand peaks after sunset, while surplus geothermal steam is vented overnight and solar fades just as homes
            and businesses need power most.
          </p>
          <p>
            We develop the infrastructure that bridges that gap: grid-forming battery energy storage at utility scale,
            solar PV and hybrid systems for business, and a platform that brings industrial captive generation to the
            national grid.
          </p>
          <p>
            Our projects are structured to lower the overall cost of power to Kenyan customers — benchmarked against
            the thermal generation they displace, competitively procured, and financed with concessional, blended and
            climate capital wherever possible.
          </p>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What we stand for" title="Our principles" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-white p-7 ring-1 ring-line">
                  <p className="font-display text-sm font-bold text-brand-600">0{i + 1}</p>
                  <h3 className="mt-3 text-lg font-bold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SectionHeading eyebrow="Technology" title="Tier-1 grid-forming platforms." />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {[
              ["≈ 92%", "Round-trip efficiency at the PCS AC side (0.25C)"],
              ["99%+", "Design availability with N+1 redundant components"],
              ["75%+", "State of health after 20 years at one cycle per day"],
              ["30%+", "Less construction and commissioning time with busbar architecture"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-navy-900 p-7 text-white">
                <p className="font-display text-4xl font-extrabold text-brand-400">{v}</p>
                <p className="mt-2 text-sm text-white/70">{l}</p>
              </div>
            ))}
            <p className="text-xs text-ink-500 sm:col-span-2">
              Indicative specifications of the liquid-cooled, smart-string grid-forming storage platforms under
              evaluation. Final equipment selection follows competitive EPC procurement.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
