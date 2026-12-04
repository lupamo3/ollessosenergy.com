import type { Metadata } from "next";
import { Mail, MapPin, Factory } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to Ol'Lessos Energy about battery storage, solar, firm evening power and partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk power."
        intro="Utilities, investors, industrial generators, EPC partners and businesses — we'd like to hear from you."
      />
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
        <aside className="space-y-5">
          <div className="rounded-3xl bg-navy-900 p-8 text-white">
            <h2 className="text-lg font-bold">Ol&rsquo;Lessos Energy</h2>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={`mailto:${site.email}`} className="hover:text-brand-400">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-brand-400" /> {site.location}
              </li>
            </ul>
          </div>
          <Link href="/partners" className="flex gap-4 rounded-3xl bg-mint p-8 ring-1 ring-brand-600/15 transition hover:ring-brand-600/40">
            <Factory className="h-6 w-6 shrink-0 text-brand-700" />
            <span>
              <span className="block font-bold text-navy-900">Own a captive power plant?</span>
              <span className="mt-1 block text-sm text-ink-500">Register your plant for the aggregation programme →</span>
            </span>
          </Link>
        </aside>
        <div className="rounded-3xl bg-mist p-6 sm:p-10">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
