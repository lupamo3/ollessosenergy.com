import type { Metadata } from "next";
import { BatteryCharging, CalendarClock, CheckCircle2, Network } from "lucide-react";
import { ButtonLink, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { eoi, eoiAlignment, kplcNeed } from "@/lib/content";

export const metadata: Metadata = {
  title: "Evening Peak Programme",
  description:
    "Ol'Lessos Energy's two complementary responses to Kenya Power's request for firm evening peak power: grid-forming battery storage and industrial power aggregation.",
};

export default function EveningPeakPage() {
  return (
    <>
      <PageHero
        eyebrow="Evening Peak Programme"
        title="Two complementary answers to the 6 pm – 10 pm gap."
        intro={
          <>
            Kenya Power has invited expressions of interest for firm, dispatchable evening peak power (Ref.{" "}
            <span className="whitespace-nowrap font-semibold text-white">{eoi.ref}</span>). We are responding with
            long-duration storage for the medium term, and aggregated industrial generation for the immediate term.
          </>
        }
      >
        <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-white/80 ring-1 ring-white/15">
          <CalendarClock className="h-4 w-4 text-sun-400" /> EOI closes {eoi.closing}
        </p>
      </PageHero>

      <section className="container-x py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col rounded-3xl bg-navy-900 p-10 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/20 text-brand-400">
                <BatteryCharging />
              </span>
              <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-brand-400">STRATEGY I · ≈ 8-MONTH LEAD TIME</p>
              <h2 className="mt-2 text-3xl font-extrabold">Grid-forming battery storage</h2>
              <p className="mt-4 leading-relaxed text-white/70">
                Two 200 MW / 800 MWh grid-forming installations — at Ol&rsquo;Lessos, co-located with the Selenkei and
                Cedate solar sites, and at Suswa Substation.
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-white/80">
                {[
                  "Storage services: Kenya Power banks its own off-peak energy for peak dispatch",
                  "Firm supply: a second-phase PPA for new generation backed by the BESS",
                  "Separate STORAGE and ENERGY tariffs for full transparency",
                  "Minimum utilisation threshold in place of take-or-pay",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/projects/ol-lessos-grid-forming-bess">Ol&rsquo;Lessos BESS</ButtonLink>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="flex h-full flex-col rounded-3xl bg-mint p-10 ring-1 ring-brand-600/15">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-700">
                <Network />
              </span>
              <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-brand-700">STRATEGY II · IMMEDIATE</p>
              <h2 className="mt-2 text-3xl font-extrabold text-navy-900">Industrial power aggregation</h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                Power Aggregators Kenya consolidates surplus electricity from sugar, cement, clinker, steel and tea
                factories with bagasse, biomass and waste-heat generation — with potential to meet a large share of the
                load-shedding shortfall.
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-navy-800">
                {[
                  "Letters of No Objection and generator authorisations",
                  "Verified surplus capacity and generation-cost data",
                  "Back-to-back procurement and onward-supply agreements",
                  "Asset-light: uses infrastructure that already exists",
                ].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/projects/power-aggregators-kenya">The platform</ButtonLink>
                <ButtonLink href="/partners" variant="secondary">
                  Join as a generator
                </ButtonLink>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Requirement alignment"
            title="How our response maps to the EOI."
            intro="Each element of the programme is designed against Kenya Power's stated scope, technical and commercial requirements."
          />
          <div className="mt-12 overflow-hidden rounded-3xl bg-white ring-1 ring-line">
            <div className="hidden grid-cols-2 border-b border-line bg-navy-900 px-8 py-4 text-sm font-semibold text-white md:grid">
              <span>Kenya Power requirement</span>
              <span>Ol&rsquo;Lessos response</span>
            </div>
            <ul>
              {eoiAlignment.map((r) => (
                <li key={r.req} className="grid gap-2 border-b border-line px-8 py-5 last:border-0 md:grid-cols-2 md:gap-8">
                  <span className="font-semibold text-navy-900">{r.req}</span>
                  <span className="flex gap-2.5 text-ink-500">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {r.ours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Scale of the need"
            title="Additional firm evening capacity at key load centres."
            intro="Kenya Power estimates these needs over and above existing generation, without adding capacity outside the peak window — exactly the profile four-hour storage is built for."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {kplcNeed.map((k) => (
              <div key={k.year} className="rounded-3xl bg-navy-900 p-8 text-white">
                <p className="text-sm text-white/60">By {k.year}</p>
                <p className="mt-2 font-display text-5xl font-extrabold">{k.mw} MW</p>
                <p className="mt-1 text-brand-400">{k.mwh.toLocaleString()} MWh / day</p>
                <p className="mt-4 text-xs text-white/50">
                  Ol&rsquo;Lessos + Ol Suswa propose 400 MW / 1,600 MWh
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
