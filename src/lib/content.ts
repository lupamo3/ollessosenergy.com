/**
 * Site content. Every figure on the website lives here so it can be updated
 * in one place. Sources are noted next to each block.
 *
 * Deliberately NOT published: tariffs, IRRs, debt/equity structure, capex
 * and named prospective industrial partners. Those are commercially
 * sensitive while the Kenya Power EOI / RFP process is running.
 */

export const site = {
  name: "Ol'Lessos Energy",
  shortName: "Ol'Lessos",
  domain: "ollessosenergy.com",
  url: "https://ollessosenergy.com",
  tagline: "Firm, clean power for Kenya's evening peak.",
  description:
    "Ol'Lessos Energy develops grid-forming battery energy storage, solar PV and aggregated industrial generation that turn Kenya's surplus off-peak energy into dependable power when the nation needs it most.",
  email: "info@ollessosenergy.com",
  partnersEmail: "partners@ollessosenergy.com",
  location: "Nairobi, Kenya",
};

export const nav = [
  { href: "/solutions", label: "Solutions" },
  { href: "/projects", label: "Projects" },
  { href: "/evening-peak", label: "Evening Peak" },
  { href: "/grid", label: "Kenya's Grid" },
  { href: "/partners", label: "For Generators" },
  { href: "/about", label: "About" },
];

/* ---------- National grid context (OGB board deck, Nov 2026; LCPDP MTP 2025–2029) ---------- */

export const gridStats = [
  { value: "2,549 MW", label: "Recorded national peak", note: "Jul–Oct 2026" },
  { value: "1,395 MW", label: "Average daily minimum demand", note: "Jul–Oct 2026" },
  { value: "350–550 MW", label: "Evening peak shortfall", note: "6 pm – 10 pm" },
  { value: "KES 42B", label: "Annual thermal procurement", note: "FY 2024/25" },
];

export const curtailment = {
  period: "Jul–Oct 2026",
  geothermalCurtailedGWh: 168.67,
  thermalPurchasedGWh: 355.28,
};

/** Kenya Power EOI KP1/9A.2/EOI/001/PPP/26-27 — firm evening capacity need */
export const kplcNeed = [
  { year: "2027", mw: 360, mwh: 1500 },
  { year: "2028", mw: 500, mwh: 2000 },
];

/** LCPDP MTP 2025–2029, reference scenario: firm capacity minus (peak + reserve) */
export const supplyGap = [
  { year: 2024, mw: -210 },
  { year: 2025, mw: -283 },
  { year: 2026, mw: -322 },
  { year: 2027, mw: 18 },
  { year: 2028, mw: 76 },
  { year: 2029, mw: 121 },
];

/** LCPDP MTP 2025–2029, Table 2-1 (2024). Potential uses the lower bound where a range is given. */
export const resources = [
  { name: "Solar", potential: 18000, exploited: 210, note: "4–6 kWh/m²/day insolation" },
  { name: "Geothermal", potential: 10000, exploited: 950, note: "Rift Valley steam fields" },
  { name: "Wind", potential: 4600, exploited: 435, note: "90,000 km² at ≥ 6 m/s" },
  { name: "Hydropower", potential: 3000, exploited: 839, note: "3,000–6,000 MW estimated" },
  { name: "Biomass", potential: 500, exploited: 0, note: "Grows with agro-industry" },
];

/* ---------- Solutions ---------- */

export type Solution = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  icon: "battery" | "sun" | "network" | "activity" | "factory" | "zap" | "shield" | "handshake";
};

export const publicSolutions: Solution[] = [
  {
    slug: "utility-bess",
    title: "Utility-scale grid-forming BESS",
    icon: "battery",
    summary:
      "200 MW / 800 MWh storage blocks that bank off-peak energy overnight and return it across the full 6 pm – 10 pm window under System Operator dispatch.",
    points: [
      "Four-hour duration — full contracted capacity for the whole evening peak",
      "Grid-forming inverters: frequency, voltage and fast-reserve support",
      "Storage Services Agreement, ring-fenced from generation PPAs",
      "Charged from green surplus: curtailed geothermal, solar and wind",
    ],
  },
  {
    slug: "firm-solar-storage",
    title: "Firm solar + storage supply",
    icon: "sun",
    summary:
      "New solar generation paired with storage to supply firm, dispatchable kWh to Kenya Power — priced on separate, transparent storage and energy tariffs.",
    points: [
      "Hybrid plants that deliver on instruction, not only when the sun shines",
      "Separate STORAGE and ENERGY tariffs for full price transparency",
      "Competitively sourced EPC and debt to keep end-user tariffs low",
    ],
  },
  {
    slug: "aggregation",
    title: "Industrial power aggregation",
    icon: "network",
    summary:
      "One commercial counterparty for Kenya Power, representing many captive generators — bagasse, biomass and waste-heat plants — at the 1 MW+ connection level.",
    points: [
      "Fastest route to new evening capacity: assets already exist",
      "Single consolidated contract instead of dozens of small negotiations",
      "Guaranteed aggregate delivery across the four-hour peak",
    ],
  },
  {
    slug: "grid-services",
    title: "Grid stability services",
    icon: "activity",
    summary:
      "Ancillary services that strengthen a grid with rising renewable penetration — reducing vented geothermal steam and costly thermal dispatch.",
    points: [
      "Primary frequency response and synthetic inertia",
      "Voltage support at key load centres and substations",
      "Restoration and black-start readiness",
    ],
  },
];

export const privateSolutions: Solution[] = [
  {
    slug: "ci-solar",
    title: "Commercial & industrial solar PV",
    icon: "sun",
    summary:
      "Rooftop, ground-mount and carport solar for factories, farms, warehouses, hospitals and campuses — cutting daytime grid and diesel spend.",
    points: [
      "Kenya receives 4–6 kWh/m²/day — some of the best yields in the world",
      "Design, EPC, commissioning and long-term O&M under one roof",
      "Net-metering and EPRA-compliant interconnection support",
    ],
  },
  {
    slug: "ci-hybrid",
    title: "Solar + battery hybrid systems",
    icon: "battery",
    summary:
      "Behind-the-meter storage that shaves peak demand charges, rides through outages and displaces diesel gensets.",
    points: [
      "Peak shaving and time-of-use optimisation",
      "Seamless backup for critical loads during load-shedding",
      "Diesel displacement with measurable carbon savings",
    ],
  },
  {
    slug: "captive-monetisation",
    title: "Captive plant monetisation",
    icon: "factory",
    summary:
      "Sugar, cement, steel and tea factories with surplus bagasse, biomass or waste-heat capacity can sell it to the grid through our aggregation platform.",
    points: [
      "New revenue from assets and feedstock you already own",
      "We handle licensing, metering, dispatch and KPLC contracting",
      "Revenue channel to fund plant modernisation and expansion",
    ],
  },
  {
    slug: "energy-as-a-service",
    title: "Energy-as-a-Service",
    icon: "handshake",
    summary:
      "Zero-capex solar and storage on a long-term power purchase or lease agreement — you pay only for the energy you use.",
    points: [
      "No upfront investment, predictable KES-denominated pricing",
      "Performance-guaranteed with 24/7 remote monitoring",
      "Option to transfer ownership at end of term",
    ],
  },
];

/* ---------- Projects ---------- */

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  status: string;
  location: string;
  headline: string;
  capacity: string;
  summary: string;
  facts: { label: string; value: string }[];
  body: string[];
  highlights: string[];
  phases?: { name: string; capacity: string; window: string; detail: string }[];
};

export const projects: Project[] = [
  {
    slug: "ol-lessos-grid-forming-bess",
    name: "Ol'Lessos Grid-Forming BESS",
    kicker: "Flagship storage",
    status: "Preliminary development",
    location: "Ol'Lessos — co-located with the Selenkei & Cedate solar sites",
    headline: "200 MW / 800 MWh",
    capacity: "200 MW / 800 MWh",
    summary:
      "Independent four-hour grid-forming storage under Kenya Power dispatch control, contracted separately from the existing solar PPAs at the site.",
    facts: [
      { label: "Power / energy", value: "200 MW / 800 MWh" },
      { label: "Duration", value: "4 hours" },
      { label: "Annual discharge", value: "288 GWh @ 360 cycles" },
      { label: "Charge window", value: "00:00 – 05:00" },
      { label: "Discharge window", value: "18:00 – 22:00" },
      { label: "Delivery programme", value: "≈ 30 weeks" },
    ],
    body: [
      "Kenya has a timing problem, not just a capacity problem. Low overnight demand coexists with curtailed geothermal steam, while the evening peak is met with expensive thermal plant or load-shedding.",
      "The Ol'Lessos BESS banks surplus off-peak energy — around 889 MWh drawn between midnight and 5 am at an average of 178 MW — and returns 800 MWh at 200 MW across the full evening peak.",
      "Grid-forming power conversion lets the plant behave like a synchronous machine: it sets voltage and frequency, provides fast reserves and supports system restoration — services a weak or renewables-heavy grid increasingly needs.",
    ],
    highlights: [
      "Liquid-cooled smart-string storage, ~5 MWh per enclosure",
      "≈ 92% round-trip efficiency at the PCS AC side (0.25C)",
      "99%+ design availability with modular, redundant components",
      "Copper-busbar architecture: no trenching, faster commissioning",
    ],
    phases: [
      {
        name: "Phase I",
        capacity: "200 MW / 800 MWh",
        window: "2027",
        detail: "Address the immediate, running evening deficit.",
      },
      {
        name: "Phase II",
        capacity: "400 MW / 1,600 MWh",
        window: "2027 – 2030",
        detail: "Meet projected medium-term grid demand, paired with new firm generation.",
      },
    ],
  },
  {
    slug: "ol-suswa-grid-forming-bess",
    name: "Ol Suswa Grid-Forming BESS",
    kicker: "Substation storage",
    status: "Proposed — EOI stage",
    location: "Suswa Substation, Narok County",
    headline: "200 MW / 800 MWh",
    capacity: "200 MW / 800 MWh",
    summary:
      "A second 200 MW / 800 MWh grid-forming installation at Suswa, one of Kenya's key 400 kV / 220 kV transmission nodes, on land proposed to be leased to the project SPV by Kenya Power.",
    facts: [
      { label: "Power / energy", value: "200 MW / 800 MWh" },
      { label: "Duration", value: "4 hours" },
      { label: "Connection", value: "Suswa 400/220 kV substation" },
      { label: "Lead time", value: "≈ 8 months" },
      { label: "Contract", value: "Storage Services Agreement" },
      { label: "Term sought", value: "10 – 15 years" },
    ],
    body: [
      "Sited directly at a major transmission substation, the Ol Suswa BESS places firm evening capacity where the network can move it to Nairobi and other load centres with minimal new infrastructure.",
      "Like Ol'Lessos, the plant makes storage infrastructure available for Kenya Power to bank its own off-peak electricity for peak-hour dispatch, with separate storage and energy tariffs.",
    ],
    highlights: [
      "Substation siting reduces connection cost and lead time",
      "Supports voltage and frequency at a critical grid node",
      "Replicates the Ol'Lessos technical design for speed",
    ],
  },
  {
    slug: "power-aggregators-kenya",
    name: "Power Aggregators Kenya",
    kicker: "Aggregation platform",
    status: "Incorporation & generator engagement",
    location: "Western Kenya, Coast, Rift Valley & beyond",
    headline: "28 MW initial evening export",
    capacity: "266.6 MW addressable",
    summary:
      "An asset-light platform aggregating surplus electricity from industrial captive generators for onward supply to Kenya Power during the evening peak.",
    facts: [
      { label: "Addressable captive base", value: "266.6 MW" },
      { label: "Initial representation", value: "80 MW" },
      { label: "Initial surplus export", value: "28 MW" },
      { label: "Daily supply", value: "112 MWh" },
      { label: "Model", value: "Authorised-distributor style" },
      { label: "Time to market", value: "Immediate" },
    ],
    body: [
      "Kenya's sugar, cement, clinker, steel and tea industries already own substantial generation: bagasse cogeneration, biomass boilers and kiln waste-heat recovery. Much of that infrastructure and feedstock is already paid for by manufacturing operations.",
      "Power Aggregators Kenya represents multiple generators under one consolidated commercial arrangement with Kenya Power — securing authorisations, verifying surplus capacity, and managing metering, dispatch and settlement.",
      "Because the assets exist, this is the fastest, lowest-capital route to new evening capacity, with potential to meet a significant share of the load-shedding shortfall.",
    ],
    highlights: [
      "Sugar cogeneration: ~148 MW across 15 factories",
      "Cement, clinker & steel: ~136 MW waste-heat and thermal",
      "Emerging biomass & WHR projects: 133+ MW pipeline",
      "Subject to technical due diligence and generator commitments",
    ],
  },
];

/* ---------- Aggregation pipeline (category totals only) ---------- */

export const pipeline = [
  { category: "Sugar — bagasse cogeneration", sites: 15, mw: 148.2, tech: "Bagasse-fired steam turbines" },
  { category: "Cement, clinker & steel", sites: 6, mw: 135.5, tech: "Waste-heat recovery & steam turbines" },
  { category: "Emerging industrial projects", sites: 4, mw: 133, tech: "Biomass & hybrid WHR (incl. tea factories)" },
];

/* ---------- Delivery programme (OGB board deck) ---------- */

export const programme = [
  { weeks: "W1–4", title: "Studies", detail: "Grid integration, connection and site studies" },
  { weeks: "W5–8", title: "Contracting", detail: "Storage Services Agreement & EPRA approvals" },
  { weeks: "W9–12", title: "Finance / EPC", detail: "Financial close and EPC award" },
  { weeks: "W13–24", title: "Equipment / civil", detail: "Delivery, foundations, installation" },
  { weeks: "W25–30", title: "Commissioning", detail: "Testing, grid-code compliance, COD" },
];

/* ---------- Kenya Power EOI alignment ---------- */

export const eoi = {
  ref: "KP1/9A.2/EOI/001/PPP/26-27",
  title: "Supply of Firm Evening Peak Power (6:00 PM to 10:00 PM) / Other Dispatchable Periods",
  closing: "17 December 2026, 10:00 AM EAT",
};

export const eoiAlignment = [
  { req: "Full contracted capacity 6 pm – 10 pm daily", ours: "Four-hour, 800 MWh blocks sized for the full window" },
  { req: "Minimum 1 MW per connection point", ours: "200 MW BESS blocks; aggregated captive sites ≥ 1 MW" },
  { req: "Supply within 12 months of award", ours: "≈ 8-month BESS lead time; aggregation is immediate" },
  { req: "Storage charged from green sources", ours: "Off-peak charging from curtailed geothermal, solar and wind" },
  { req: "Kenya National Grid Code compliance", ours: "Grid-forming PCS with metering, telemetry & SCADA dispatch" },
  { req: "Locally registered entity", ours: "Kenyan project SPVs and Power Aggregators Kenya Ltd" },
  { req: "10 – 15 year contract term", ours: "Storage Services Agreements and PPAs within that range" },
  { req: "Transparent, competitively sourced costs", ours: "Open EPC and finance sourcing; separate storage and energy tariffs" },
];

export const values = [
  {
    title: "Firm, not intermittent",
    text: "We sell capacity you can dispatch — guaranteed for the full four hours, on instruction.",
  },
  {
    title: "Green by default",
    text: "Our storage is charged with surplus renewables that would otherwise be curtailed or vented.",
  },
  {
    title: "Lower cost to customers",
    text: "Every project is benchmarked against the thermal power it displaces, to bring end-user tariffs down.",
  },
  {
    title: "Kenyan-led",
    text: "Locally owned and registered, with world-class technology partners and international finance.",
  },
];
