import type { Metadata } from "next";
import { CheckCircle2, Coins, Factory, FileCheck2, Gauge, Handshake, Wrench } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { pipeline, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "For Generators",
  description:
    "Sugar, cement, steel, tea and other industrial captive generators: earn new revenue by selling surplus evening power to Kenya Power through Power Aggregators Kenya.",
};

const benefits = [
  { icon: Coins, t: "A new revenue stream", d: "Offset your own electricity spend and improve manufacturing margins." },
  { icon: Gauge, t: "Monetise surplus", d: "Sell generation you don't need — especially when internal demand is low." },
  { icon: Factory, t: "Value from waste", d: "Turn bagasse, biomass and kiln waste heat into supplementary income." },
  { icon: Wrench, t: "Fund modernisation", d: "A dedicated revenue channel to finance maintenance and plant expansion." },
  { icon: Handshake, t: "One counterparty", d: "We negotiate with Kenya Power so you don't have to — one consolidated contract." },
  { icon: FileCheck2, t: "We handle compliance", d: "Licensing, EPRA approvals, metering, telemetry and Grid Code compliance." },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="For industrial generators"
        title="Your captive plant can help power Kenya's evening peak."
        intro="Power Aggregators Kenya combines surplus electricity from factories across the country into a single, guaranteed supply to Kenya Power. Your assets and feedstock are already paid for — let them earn."
      />

      <section className="container-x py-24">
        <SectionHeading eyebrow="Why partner with us" title="Asset-light for you. Firm power for the grid." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.t} delay={(i % 3) * 0.06}>
              <div className="h-full rounded-2xl bg-mist p-7">
                <b.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-navy-900">{b.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy-900 py-24 text-white">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              inverted
              eyebrow="Who we're looking for"
              title="Plants with dependable evening surplus."
              intro="Kenya Power requires at least 1 MW per connection point — aggregators may combine several sites to meet it, provided total delivery is guaranteed for the full four hours."
            />
            <ul className="mt-8 space-y-3 text-white/80">
              {[
                "Sugar factories with bagasse cogeneration",
                "Cement and clinker plants with kiln waste-heat recovery",
                "Steel mills with waste-heat or steam generation",
                "Tea factories and agro-processors with biomass boilers",
                "Small hydro and captive solar + storage",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            {pipeline.map((p) => (
              <div key={p.category} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold">{p.category}</h3>
                  <p className="font-display text-2xl font-extrabold text-brand-400">{p.mw}+ MW</p>
                </div>
                <p className="mt-1 text-sm text-white/60">
                  {p.sites} sites identified · {p.tech}
                </p>
              </div>
            ))}
            <p className="text-xs text-white/50">
              Identified captive capacity; participation subject to eligibility, verification and authorisation.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading
              eyebrow="Register interest"
              title="Tell us about your plant."
              intro="We'll follow up to discuss a Letter of No Objection, surplus-capacity verification and indicative procurement terms."
            />
            <ol className="mt-8 space-y-4">
              {["Share plant details", "Technical & commercial verification", "Authorisation & agreement", "Joint submission to Kenya Power"].map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint font-bold text-brand-700">{i + 1}</span>
                  <span className="font-medium text-navy-800">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl bg-mist p-6 sm:p-10">
            <ContactForm defaultInterest="Industrial generator (aggregation)" to={site.partnersEmail} extraFields />
          </div>
        </div>
      </section>
    </>
  );
}
