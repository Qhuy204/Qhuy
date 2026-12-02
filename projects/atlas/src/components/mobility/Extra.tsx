import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    text: "01",
    text2: "Starter · One district",
    text3: "Live feeds from key sensors, a 3D base map, corridor dashboards and basic alerts",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    text: "02",
    text2: "Standard · Mid-size cities",
    text3: "City-wide mobility, operations and energy layers, forecasting models and operator playbooks",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    text: "03",
    text2: "Metro · Regions & multi-city",
    text3: "Regional integration layer over existing systems, AI agents · approvals · audits, multi-city management",
  },
];

export default function Extra() {
  return (
    <section id="extra" className="scroll-mt-40 bg-surface py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Packages</p>
            <h2 className="h-section mt-4 whitespace-pre-line">{"Start at your scale,\nexpand on the same model"}</h2>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <li
              key={i}
              className="reveal group relative overflow-hidden rounded-[24px] bg-white p-7 md:p-8"
              style={item.style}
            >
              <span
                aria-hidden="true"
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-soft transition-transform duration-700 group-hover:scale-150"
              />
              <p className="relative text-[13px] font-bold text-brand">{item.text}</p>
              <p className="relative mt-3 text-[19px] font-bold leading-snug tracking-[-0.025em]">{item.text2}</p>
              <p className="relative mt-3 whitespace-pre-line text-[15px] leading-relaxed text-muted">{item.text3}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
