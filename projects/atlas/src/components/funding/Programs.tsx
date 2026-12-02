import type { CSSProperties } from "react";
import AiMatrix from "./AiMatrix";

const items = [{ label: "Track" }, { label: "Best for" }, { label: "Award" }, { label: "Key requirement" }];

const items2 = [
  {
    strong: "Foundation",
    label: "Digitizing core operations",
    label2: "Up to $2M · 50–70% · 9 months",
    label3: "Target level: Digitized+",
  },
  {
    strong: "AI Pilot",
    label: "Congestion · failures solved with AI",
    label2: "Up to $2M · 50–70% · 9 months",
    label3: "Open data plan · AI use case selection (Data Readiness available from $500K)",
  },
  {
    strong: "Autonomous District",
    label: "Districts run on a living twin",
    label2: "$3M/yr ($6M over 2 yrs) · 50%",
    label3: "Proven twin · approved supplier",
  },
  {
    strong: "Regional Alliance",
    label: "Shared twin across neighboring cities",
    label2: "Up to $12M · 40% funded · 12 months",
    label3: "3+ cities + shared data",
  },
];

const items3 = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    text: "Transit agencies",
    title: "From schedules to on-time performance",
    text2: "Real-time vehicle positions",
    text3: "Bunching and delay alerts",
    text4: "Ridership forecasting",
    strong: "Mobility track",
    text5: "· Bonus points for GTFS-RT open feeds",
  },
  {
    style: { transitionDelay: "70ms" } as CSSProperties,
    text: "Utilities",
    title: "From meter reads to leak detection",
    text2: "Smart meter ingestion",
    text3: "Network-wide leak detection",
    text4: "Pressure and outage monitoring",
    strong: "Resilience track",
    text5: "· Bonus for climate-risk plans · data-sharing agreement required",
  },
  {
    style: { transitionDelay: "140ms" } as CSSProperties,
    text: "Mid-size cities",
    title: "From asset data to AI-assisted operations",
    text2: "Live sensor and asset feeds",
    text3: "Field crew work orders",
    text4: "Vision AI for road defects",
    strong: "Services track",
    text5: "· Linked with regional universities and innovation hubs",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="scroll-mt-40 bg-surface py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Tracks</p>
            <h2 className="h-section mt-4 whitespace-pre-line">4 tracks in this round</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              {"You can apply to only one.\nAll target the “Digitized” level or higher."}
            </p>
          </div>
        </div>
        <div className="mt-12 overflow-hidden rounded-[24px] bg-white">
          <div className="hidden grid-cols-[1fr_1.2fr_1.5fr_1.6fr] gap-6 border-b border-line px-8 py-4 text-[13px] font-bold text-subtle md:grid">
            {items.map((item, i) => (
              <span key={i}>{item.label}</span>
            ))}
          </div>
          <ul className="divide-y divide-line">
            {items2.map((item, i) => (
              <li
                key={i}
                className="grid gap-1.5 px-6 py-6 md:grid-cols-[1fr_1.2fr_1.5fr_1.6fr] md:items-center md:gap-6 md:px-8"
              >
                <b className="text-[19px] tracking-[-0.03em]">{item.strong}</b>
                <span className="text-[15px] font-semibold text-ink-2">{item.label}</span>
                <span className="text-[15px] tabular-nums text-ink">{item.label2}</span>
                <span className="text-[14px] text-muted">{item.label3}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {items3.map((item, i) => (
            <article key={i} className="reveal flex flex-col rounded-[24px] bg-white p-7" style={item.style}>
              <p className="text-[13px] font-bold text-brand">{item.text}</p>
              <h3 className="mt-2 text-[21px] font-bold leading-snug tracking-[-0.035em]">{item.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                <li className="rounded-lg bg-surface px-3 py-1.5 text-[13px] font-semibold text-ink-2">{item.text2}</li>
                <li className="rounded-lg bg-surface px-3 py-1.5 text-[13px] font-semibold text-ink-2">{item.text3}</li>
                <li className="rounded-lg bg-surface px-3 py-1.5 text-[13px] font-semibold text-ink-2">{item.text4}</li>
              </ul>
              <p className="mt-auto pt-6 text-[13px] text-muted">
                <b className="text-ink">{item.strong}</b>
                {item.text5}
              </p>
            </article>
          ))}
        </div>
        <details className="group mt-6 rounded-[24px] bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-7 py-6 md:px-8">
            <span>
              <b className="text-[17px] tracking-[-0.02em]">For AI Pilot — the use case you choose when applying</b>
              <span className="ml-2 hidden text-[14px] text-muted sm:inline">Notice [Annex 3] AI use-case matrix</span>
            </span>
            <span
              className="text-[22px] leading-none text-subtle transition-transform group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <div className="border-t border-line bg-surface-2 p-5 md:p-8">
            <AiMatrix />
          </div>
        </details>
      </div>
    </section>
  );
}
