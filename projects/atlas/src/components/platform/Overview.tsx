import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    text: "One engine",
    text2: "Open-protocol engine",
    text3:
      "The same open model carries you from one corridor to the whole region. What you connect first stays in use.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    text: "Every feed",
    text2: "Regardless of vendor or format",
    text3: "Connect signal controllers, transit feeds, IoT sensors, cameras, GIS and BIM in one consistent way.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    text: "Even know-how",
    text2: "Turning operator judgment into data",
    text3: "We record the moments operators override the plan and keep them as knowledge for AI and the next shift.",
  },
  {
    style: { transitionDelay: "240ms" } as CSSProperties,
    text: "Safely",
    text2: "AI proposes, operators approve",
    text3: "Every deployment starts read-only; control opens only after risk-tiered approvals and logged execution.",
  },
];

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="reveal mx-auto max-w-4xl text-center" style={{ transitionDelay: "0ms" }}>
          <p className="eyebrow text-brand">Why Atlas</p>
          <h2 className="h-section mt-4">
            A city twin isn’t a 3D model on a screen —
            <br />
            it’s the picture every department works from
          </h2>
          <p className="lead mx-auto mt-6 max-w-5xl">
            Atlas is a software company specializing in living city twins.
            <br className="hidden md:block" />
            {
              "Because we standardize the data model and delivery from assessment to operation, our twins stay easy to use, extend and maintain."
            }
          </p>
        </div>
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[24px] bg-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <li key={i} className="reveal bg-white p-8 md:p-10" style={item.style}>
              <p className="text-[clamp(30px,2.6vw,44px)] font-bold tracking-[-0.04em] text-brand">{item.text}</p>
              <p className="mt-2 text-[17px] font-bold">{item.text2}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{item.text3}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
