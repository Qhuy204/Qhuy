import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    label: "01",
    title: "Current-state assessment",
    text: "We survey systems, data sets, documents and workflows across departments to set the migration scope and priorities.",
  },
  {
    style: { transitionDelay: "70ms" } as CSSProperties,
    label: "02",
    title: "Legacy connection",
    text: "Existing GIS, asset management, SCADA and permitting systems are tied together with a connection layer instead of being ripped out.",
  },
  {
    style: { transitionDelay: "140ms" } as CSSProperties,
    label: "03",
    title: "Data migration",
    text: "CAD drawings, BIM files, spreadsheets and paper archives move into one open model, and new data accumulates automatically from then on.",
  },
  {
    style: { transitionDelay: "210ms" } as CSSProperties,
    label: "04",
    title: "Parallel run · phased cutover",
    text: "We migrate department by department with a period of parallel operation, so public services never stop.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Key Features</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Key Features</h2>
          </div>
        </div>
        <div className="mt-14">
          <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {items.map((item, i) => (
              <li key={i} className="reveal rounded-[24px] bg-surface p-6 md:p-7" style={item.style}>
                <span className="text-[14px] font-bold text-brand">{item.label}</span>
                <h3 className="mt-4 font-bold tracking-[-0.03em] text-[clamp(18px,1.3vw,21px)]">{item.title}</h3>
                <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
