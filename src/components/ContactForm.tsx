"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/content";

const interests = [
  "Utility / Kenya Power",
  "Investor or financier",
  "Industrial generator (aggregation)",
  "Business solar & storage",
  "Technology / EPC partner",
  "Media",
  "Other",
];

const field =
  "mt-1.5 w-full rounded-xl border-0 bg-white px-4 py-3 text-sm text-navy-900 ring-1 ring-line placeholder:text-ink-500/60 focus:outline-none focus:ring-2 focus:ring-brand-600";

export function ContactForm({
  defaultInterest = interests[0],
  to = site.email,
  extraFields = false,
}: {
  defaultInterest?: string;
  to?: string;
  extraFields?: boolean;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [
      `Name: ${get("name")}`,
      `Organisation: ${get("org")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Interest: ${get("interest")}`,
      ...(extraFields
        ? [`Plant / county: ${get("plant")}`, `Generation technology: ${get("tech")}`, `Surplus capacity (MW): ${get("mw")}`]
        : []),
      "",
      get("message"),
    ];
    const subject = `[${get("interest")}] Enquiry from ${get("org") || get("name")}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-medium text-navy-800">
        Full name
        <input required name="name" autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-medium text-navy-800">
        Organisation
        <input name="org" autoComplete="organization" className={field} />
      </label>
      <label className="text-sm font-medium text-navy-800">
        Email
        <input required type="email" name="email" autoComplete="email" className={field} />
      </label>
      <label className="text-sm font-medium text-navy-800">
        Phone
        <input type="tel" name="phone" autoComplete="tel" placeholder="+254" className={field} />
      </label>
      <label className="text-sm font-medium text-navy-800 sm:col-span-2">
        I&rsquo;m interested in
        <select name="interest" defaultValue={defaultInterest} className={field}>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      {extraFields && (
        <>
          <label className="text-sm font-medium text-navy-800">
            Plant name & county
            <input name="plant" className={field} />
          </label>
          <label className="text-sm font-medium text-navy-800">
            Generation technology
            <select name="tech" className={field} defaultValue="Bagasse cogeneration">
              {["Bagasse cogeneration", "Biomass steam turbine", "Waste-heat recovery", "Hydro", "Solar + storage", "Other"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-navy-800 sm:col-span-2">
            Estimated surplus available 6 pm – 10 pm (MW)
            <input name="mw" type="number" min="0" step="0.1" className={field} />
          </label>
        </>
      )}
      <label className="text-sm font-medium text-navy-800 sm:col-span-2">
        Message
        <textarea required name="message" rows={5} className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Send message <Send className="h-4 w-4" />
        </button>
        <p className="text-xs text-ink-500" aria-live="polite">
          {sent ? "Your email app should open with the message ready to send." : `Opens your email app, addressed to ${to}.`}
        </p>
      </div>
    </form>
  );
}
