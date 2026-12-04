import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { programme, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Ol'Lessos and Ol Suswa 200 MW / 800 MWh grid-forming battery storage, and the Power Aggregators Kenya industrial generation platform.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="400 MW of four-hour storage, and a faster route to firm power."
        intro="Two grid-forming BESS installations and an industrial aggregation platform — complementary responses to Kenya's evening peak shortfall."
      />
      <section className="container-x py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProjectCard p={p} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-mist py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Delivery"
            title="An indicative 30-week BESS delivery programme."
            intro="Containerised, factory-tested storage and a trench-free busbar architecture keep construction and commissioning short."
          />
          <ol className="mt-12 grid gap-3 md:grid-cols-5">
            {programme.map((s, i) => (
              <li key={s.weeks} className="relative rounded-2xl bg-white p-6 ring-1 ring-line">
                <div className="mb-4 h-1.5 rounded-full bg-mint">
                  <div className="h-1.5 rounded-full bg-brand-600" style={{ width: `${((i + 1) / programme.length) * 100}%` }} />
                </div>
                <p className="text-xs font-semibold tracking-widest text-brand-600">{s.weeks}</p>
                <p className="mt-1 text-lg font-bold text-navy-900">{s.title}</p>
                <p className="mt-2 text-sm text-ink-500">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
