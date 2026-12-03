# ollessosenergy.com

Marketing website for **Ol'Lessos Energy**: grid-forming battery energy storage (BESS), solar PV and industrial power aggregation for Kenya's evening peak.

Built with **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4**, with `motion` for scroll reveals and `lucide-react` icons. Every page is prerendered at build time.

## Pages

| Route | Purpose |
|---|---|
| `/` | Hero with an interactive 24-hour BESS energy-cycle animation, the national opportunity, how it works, solutions, projects, EOI summary |
| `/solutions` | Public & utility (BESS, firm solar+storage, aggregation, grid services) and private & industrial (C&I solar, hybrid, captive monetisation, energy-as-a-service) |
| `/projects`, `/projects/[slug]` | Ol'Lessos BESS, Ol Suswa BESS, Power Aggregators Kenya |
| `/evening-peak` | Response to Kenya Power EOI KP1/9A.2/EOI/001/PPP/26-27 and requirement alignment |
| `/grid` | Interactive charts: daily load profile with BESS shifting, supply-demand gap (LCPDP MTP 2025–2029), renewable potential |
| `/partners` | Recruitment of industrial captive generators, with a registration form |
| `/about`, `/contact` | Company and contact |

## Editing content

All copy and figures live in **`src/lib/content.ts`**: stats, solutions, projects, pipeline, EOI alignment and contact emails. Edit that file to update the site.

Commercially sensitive figures from the internal documents (tariffs, IRR, debt/equity, capex, named prospective partners) are deliberately left out.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Deploy

Deploy on Vercel (zero config) or any Node host (`npm run build && npm start`). Point `ollessosenergy.com` DNS at the host.

## Contact forms

The forms open the visitor's email app with a pre-filled message (`mailto:`). To receive submissions server-side, add a Route Handler or Server Action that uses an email/CRM provider, then point `ContactForm` at it.
