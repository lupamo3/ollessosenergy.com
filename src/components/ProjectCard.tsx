import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/lib/content";

export function ProjectCard({ p, featured = false }: { p: Project; featured?: boolean }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-8 transition ${
        featured
          ? "bg-navy-900 text-white hover:bg-navy-800"
          : "bg-white ring-1 ring-line hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy-900/5"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            featured ? "bg-brand-600/20 text-brand-400" : "bg-mint text-brand-700"
          }`}
        >
          {p.kicker}
        </span>
        <ArrowUpRight
          className={`h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
            featured ? "text-white/60" : "text-ink-500"
          }`}
        />
      </div>
      <p className={`mt-8 font-display text-4xl font-extrabold ${featured ? "text-white" : "text-navy-900"}`}>
        {p.headline}
      </p>
      <h3 className={`mt-2 text-xl font-bold ${featured ? "text-white" : "text-navy-900"}`}>{p.name}</h3>
      <p className={`mt-3 flex-1 text-sm leading-relaxed ${featured ? "text-white/70" : "text-ink-500"}`}>
        {p.summary}
      </p>
      <div
        className={`mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-5 text-xs ${
          featured ? "border-white/10 text-white/60" : "border-line text-ink-500"
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" /> {p.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-sun-500" /> {p.status}
        </span>
      </div>
    </Link>
  );
}
