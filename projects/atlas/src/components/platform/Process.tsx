import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    text: "01",
    title: "Assess",
    text2:
      "We define the scope through asset, system and data inventories, document review and interviews with operators.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    text: "02",
    title: "Design",
    text2: "We design the city · district · asset hierarchy, feed and service lists, screens and workflows.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    text: "03",
    title: "Connect",
    text2: "Field systems — NTCIP, GTFS, MQTT, cameras and more — are first connected read-only and validated.",
  },
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    text: "04",
    title: "Digitize",
    text2: "We convert work orders, inspections and asset records, and switch on operations and energy layers.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    text: "05",
    title: "Predict",
    text2: "As data accumulates, we apply anomaly detection, demand forecasting and vision AI per service.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    text: "06",
    title: "Operate · Expand",
    text2: "Control opens gradually on an approval basis, with retraining and expansion run together.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-40 bg-navy py-24 text-white md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-white/70">Delivery</p>
            <h2 className="h-section mt-4 whitespace-pre-line text-white">
              {"From assessment to operation,\ndelivered in six steps"}
            </h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-white/70">
              {
                "Every project follows the same playbook.\nThat’s why the second district is faster and more accurate than the first."
              }
            </p>
          </div>
        </div>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-[24px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={i} className="reveal bg-navy p-8 md:p-10" style={item.style}>
              <p className="text-[48px] font-bold leading-none tracking-[-0.05em] text-white/15">{item.text}</p>
              <h3 className="mt-6 text-[24px] font-bold">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/65">{item.text2}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
