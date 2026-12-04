import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin } from "lucide-react";
import { CtaBand } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { pipeline, programme, projects } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== slug);
  const isAggregation = p.slug === "power-aggregators-kenya";

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-brand-600/25 blur-3xl" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-20">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-brand-600/20 px-3 py-1 font-semibold text-brand-400">{p.kicker}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-white/70 ring-1 ring-white/10">
              <span className="h-1.5 w-1.5 rounded-full bg-sun-500" /> {p.status}
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{p.name}</h1>
          <p className="mt-4 font-display text-2xl font-bold text-brand-400 sm:text-3xl">{p.headline}</p>
          <p className="mt-5 flex items-center gap-2 text-sm text-white/60">
            <MapPin className="h-4 w-4" /> {p.location}
          </p>
        </div>
      </section>

      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-xl leading-relaxed text-navy-800">{p.summary}</p>
          <div className="mt-8 space-y-5 leading-relaxed text-ink-500">
            {p.body.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>

          {p.phases && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-navy-900">Phasing</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {p.phases.map((ph) => (
                  <div key={ph.name} className="rounded-2xl bg-mist p-6 ring-1 ring-line/60">
                    <p className="text-xs font-semibold tracking-widest text-brand-600">
                      {ph.name.toUpperCase()} · {ph.window}
                    </p>
                    <p className="mt-2 font-display text-2xl font-extrabold text-navy-900">{ph.capacity}</p>
                    <p className="mt-2 text-sm text-ink-500">{ph.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isAggregation && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-navy-900">Prospective generation pipeline</h2>
              <p className="mt-2 text-sm text-ink-500">
                Category totals of identified captive generation. Inclusion is subject to eligibility, technical
                verification and generator authorisation.
              </p>
              <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-line">
                <table className="w-full text-left text-sm">
                  <thead className="bg-mist text-ink-500">
                    <tr>
                      <th className="px-5 py-3 font-medium">Category</th>
                      <th className="px-5 py-3 font-medium">Sites</th>
                      <th className="px-5 py-3 font-medium">Technology</th>
                      <th className="px-5 py-3 text-right font-medium">Capacity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pipeline.map((r) => (
                      <tr key={r.category} className="border-t border-line">
                        <td className="px-5 py-3 font-semibold text-navy-900">{r.category}</td>
                        <td className="px-5 py-3 tabular-nums">{r.sites}</td>
                        <td className="px-5 py-3 text-ink-500">{r.tech}</td>
                        <td className="px-5 py-3 text-right font-semibold tabular-nums">{r.mw} MW</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!isAggregation && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-navy-900">Delivery programme</h2>
              <ol className="mt-6 space-y-3">
                {programme.map((s) => (
                  <li key={s.weeks} className="flex gap-5 rounded-xl bg-mist px-5 py-4">
                    <span className="w-16 shrink-0 text-sm font-bold text-brand-600">{s.weeks}</span>
                    <span>
                      <span className="font-semibold text-navy-900">{s.title}</span>
                      <span className="text-ink-500"> — {s.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-navy-900 p-8 text-white">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-400">Key facts</h2>
            <dl className="mt-5 divide-y divide-white/10">
              {p.facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-white/60">{f.label}</dt>
                  <dd className="text-right font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-3xl bg-mint p-8 ring-1 ring-brand-600/15">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-700">Highlights</h2>
            <ul className="mt-5 space-y-3">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-navy-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {h}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs leading-relaxed text-ink-500">
            Figures are indicative and subject to grid-integration studies, regulatory approval and final contract terms.
          </p>
        </aside>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x">
          <h2 className="text-2xl font-bold text-navy-900">Other projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((o) => (
              <ProjectCard key={o.slug} p={o} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
