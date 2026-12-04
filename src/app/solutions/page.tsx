import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { SolutionIcon } from "@/components/SolutionIcon";
import { Reveal } from "@/components/Reveal";
import { privateSolutions, publicSolutions, type Solution } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Grid-forming BESS, firm solar + storage, industrial power aggregation and grid services for Kenya Power — and solar, hybrid storage and energy-as-a-service for private industry.",
};

function SolutionGrid({ items, dark = false }: { items: Solution[]; dark?: boolean }) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {items.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 2) * 0.08}>
          <article
            id={s.slug}
            className={`h-full scroll-mt-28 rounded-3xl p-8 sm:p-10 ${
              dark ? "bg-white/5 ring-1 ring-white/10" : "bg-white ring-1 ring-line"
            }`}
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                dark ? "bg-brand-600/20 text-brand-400" : "bg-mint text-brand-700"
              }`}
            >
              <SolutionIcon name={s.icon} />
            </span>
            <h3 className={`mt-6 text-2xl font-bold ${dark ? "text-white" : "text-navy-900"}`}>{s.title}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? "text-white/70" : "text-ink-500"}`}>{s.summary}</p>
            <ul className="mt-6 space-y-2.5">
              {s.points.map((p) => (
                <li key={p} className={`flex gap-2.5 text-sm ${dark ? "text-white/80" : "text-navy-700"}`}>
                  <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-brand-400" : "text-brand-600"}`} />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Renewable energy you can dispatch."
        intro="From 200 MW utility batteries to a factory rooftop, every Ol'Lessos solution is designed around one idea: clean power, available exactly when it is needed."
      >
        <nav aria-label="Solution groups" className="flex flex-wrap gap-3">
          <a href="#public" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-mint">
            Public & utility
          </a>
          <a href="#private" className="rounded-full px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">
            Private & industrial
          </a>
        </nav>
      </PageHero>

      <section id="public" className="scroll-mt-20 bg-navy-950 py-24 text-white">
        <div className="container-x">
          <SectionHeading
            inverted
            eyebrow="Public & utility"
            title="Infrastructure for Kenya Power and the national grid."
            intro="Procured competitively through Kenya Power and approved by EPRA, our utility solutions deliver firm capacity in the evening peak and stability services around the clock."
          />
          <SolutionGrid items={publicSolutions} dark />
        </div>
      </section>

      <section id="private" className="scroll-mt-20 bg-mist py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Private & industrial"
            title="Lower bills, fewer outages, new revenue."
            intro="For manufacturers, agribusiness, commercial property and institutions — on-site solar and storage, or a route to sell surplus generation into the grid."
          />
          <SolutionGrid items={privateSolutions} />
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHeading eyebrow="How we deliver" title="One partner from feasibility to decades of operation." />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Assess", "Load, resource and grid-integration studies"],
            ["Design", "Technology selection, sizing and financial modelling"],
            ["Finance", "Concessional, blended and climate finance structuring"],
            ["Build", "EPC delivery with tier-1 equipment partners"],
            ["Operate", "24/7 monitoring, dispatch and performance O&M"],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-2xl bg-mist p-6">
              <p className="font-display text-sm font-bold text-brand-600">0{i + 1}</p>
              <p className="mt-2 text-lg font-bold text-navy-900">{t}</p>
              <p className="mt-2 text-sm text-ink-500">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}
