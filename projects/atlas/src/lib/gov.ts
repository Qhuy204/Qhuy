export const timeline = [
  { at: "2026-11-23T00:00:00+09:00", date: "11.23", label: "Notice" },
  { at: "2026-12-07T00:00:00+09:00", date: "12.7", label: "Opens" },
  { at: "2027-01-06T17:00:00+09:00", date: "1.6 5 PM", label: "Deadline" },
  { at: "2027-02-15T00:00:00+09:00", date: "Jan–Mar", label: "Review · award" },
  { at: "2027-04-01T00:00:00+09:00", date: "Apr–", label: "Kickoff · delivery" },
];

export const applicationOpens = timeline[1].at;
export const applicationDeadline = timeline[2].at;

export const supportRates: Record<number, number> = { 1: 0.5, 2: 0.55, 3: 0.6, 4: 0.7 };
export const tierLabels: Record<number, string> = { 1: "Metro core", 2: "Suburban", 3: "Regional", 4: "Rural" };

type Area = [name: string, tier: number];
const tier = (t: number, names: string[]): Area[] => names.map((n) => [n, t]);

export const regions: { name: string; areas: Area[] }[] = [
  { name: "Capital District", areas: [["All of the Capital District", 1]] },
  {
    name: "North Coast",
    areas: [
      ...tier(1, ["Northbay", "Port Calder"]),
      ...tier(2, ["Harbor Point", "Gull Island"]),
      ...tier(3, ["Kestrel Bay", "Saltmarsh"]),
      ...tier(4, ["Cape Wren"]),
    ],
  },
  {
    name: "Central Valley",
    areas: [
      ...tier(2, ["Meridian", "Calder"]),
      ...tier(3, ["Orchard Hill", "Fairbrook"]),
      ...tier(4, ["Dry Creek", "Mill Ford"]),
    ],
  },
  {
    name: "Lakelands",
    areas: [
      ...tier(2, ["Halden", "Lakeside"]),
      ...tier(3, ["Westbrook", "Loon Lake"]),
      ...tier(4, ["Pinewater", "Birch Hollow"]),
    ],
  },
  {
    name: "High Plains",
    areas: [...tier(3, ["Redmesa", "Windfield"]), ...tier(4, ["Prairie Rest", "Coldwater", "Antelope Ridge"])],
  },
  {
    name: "South Bay",
    areas: [...tier(1, ["Riverside"]), ...tier(2, ["Bayview", "Larkspur"]), ...tier(3, ["Sandpiper"])],
  },
  { name: "Silverpine Islands", areas: [["All island communities", 4]] },
];

export type ProgramKey = "general" | "ai" | "data" | "auto";

export const programs: Record<ProgramKey, { label: string; max: number; regional: boolean }> = {
  general: { label: "Foundation", max: 2_000_000, regional: true },
  ai: { label: "AI Pilot", max: 2_000_000, regional: true },
  data: { label: "Data Readiness", max: 500_000, regional: true },
  auto: { label: "Autonomous District (annual)", max: 3_000_000, regional: false },
};

export const PROGRAM_EVENT = "funding-track";

const trimDecimals = (n: number) =>
  n
    .toFixed(2)
    .replace(/\.00$/, "")
    .replace(/(\.\d)0$/, "$1");

export function formatUsd(amount: number) {
  if (amount >= 1_000_000) return `$${trimDecimals(amount / 1_000_000)}M`;
  return `$${Math.round(amount / 1000).toLocaleString("en-US")}K`;
}

export const processes = [
  { code: "A", name: "Finance · Admin" },
  { code: "B", name: "Planning · Zoning" },
  { code: "C", name: "Procurement" },
  { code: "D", name: "Transportation" },
  { code: "E", name: "Public works" },
  { code: "F", name: "Energy · Environment" },
  { code: "G", name: "Public safety" },
];

export const aiFunctions = [
  {
    no: 1,
    name: "Perception",
    cells: [
      "Invoice and contract review",
      "Zoning code search",
      "Spend analysis across vendors",
      "Traffic counting from cameras",
      "Road defect detection",
      "Tree canopy mapping",
      "Crowd density sensing",
    ],
  },
  {
    no: 2,
    name: "Prediction",
    cells: [
      "Budget and revenue forecasting",
      "Development impact forecasting",
      "Price forecasting for materials",
      "Congestion forecasting",
      "Asset failure prediction",
      "Peak energy demand forecasting",
      "Flood and heat risk forecasting",
    ],
  },
  {
    no: 3,
    name: "Automation",
    cells: [
      "Permit intake automation",
      "Plan compliance checks",
      "Automated tender comparison",
      "Adaptive signal control",
      "Work order triage",
      "Autonomous streetlight control",
      "Automated incident dispatch",
    ],
  },
  {
    no: 4,
    name: "Communication",
    cells: [
      "Resident service chatbot",
      "Public consultation on the twin",
      "Supplier Q&A assistant",
      "Real-time traveler information",
      "Crew collaboration in the twin",
      "Energy-saving nudges",
      "Multilingual emergency alerts",
    ],
  },
  {
    no: 5,
    name: "Generation",
    cells: [
      "Council report drafting",
      "Generated design alternatives",
      "Specification drafting",
      "Timetable generation",
      "Maintenance plan generation",
      "Climate action plan reports",
      "Scenario generation for drills",
    ],
  },
];

export const atlasCells: Record<string, string> = {
  D1: "Signal AI counts vehicles, bikes and pedestrians from the cameras you already have.",
  D2: "Flow AI forecasts congestion hours ahead from live and historical feeds.",
  D3: "Adaptive signal plans are tested in the twin and switched on with operator approval.",
  E2: "Predicts pipe, pavement and streetlight failures from sensors and work history.",
  B5: "Genesis drafts 3D design alternatives residents can explore in Atlas Studio.",
};

export type DocOwner = "company" | "atlas" | "both";

export const documentGroups: { title: string; docs: { id: string; name: string; note?: string; who: DocOwner }[] }[] = [
  {
    title: "All applicants",
    docs: [
      {
        id: "plan",
        name: "Project plan",
        note: "Includes the open-data commitment for AI Pilot · Autonomous District",
        who: "both",
      },
      { id: "council", name: "Council or board resolution", who: "company" },
      { id: "budget", name: "Local match budget letter", who: "company" },
      { id: "data", name: "Data-sharing consent form", who: "company" },
      { id: "lead", name: "Lead department sign-off", note: "Signed within 3 months", who: "company" },
      { id: "staff", name: "Project team roster", who: "company" },
      { id: "kpi", name: "Baseline KPI sheet", who: "both" },
      { id: "fin", name: "Audited financial statements (2023–2025)", who: "company" },
    ],
  },
  {
    title: "If applicable",
    docs: [
      { id: "partners", name: "Partner agency letters", note: "Transit agencies, utilities", who: "company" },
      { id: "alliance", name: "Regional alliance agreement", note: "Regional Alliance track", who: "company" },
      { id: "equity", name: "Equity impact statement", note: "Projects in priority neighborhoods", who: "company" },
      { id: "bonus", name: "Bonus point evidence", who: "company" },
      { id: "supplier", name: "Approved supplier confirmation", who: "atlas" },
      { id: "twin", name: "Existing twin evidence", note: "Autonomous District — required", who: "both" },
    ],
  },
];
