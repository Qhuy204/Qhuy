import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    text: "33",
    label: "fields",
    text2: "Choose your track first",
    text3: "Mobility 9 · resilience 8 · energy 7 · services 9",
  },
  {
    style: { transitionDelay: "60ms" } as CSSProperties,
    text: "1",
    label: "program",
    text2: "One track per city",
    text3: "Per municipal applicant",
  },
  {
    style: { transitionDelay: "120ms" } as CSSProperties,
    text: "70",
    label: "%",
    text2: "Higher support for smaller places",
    text3: "50 · 55 · 60 · 70% by region type",
  },
];

export default function Changes() {
  return (
    <section id="changes" className="border-t border-line bg-white py-20 md:py-24">
      <div className="wrap">
        <h2 className="text-[clamp(26px,2.6vw,40px)] font-bold tracking-[-0.04em]">For 2027, remember just this</h2>
        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-line md:grid-cols-3 lg:grid-cols-5">
          {items.map((item, i) => (
            <li key={i} className="reveal bg-white p-6 md:p-8" style={item.style}>
              <p className="text-[clamp(40px,3.6vw,58px)] font-bold leading-none tracking-[-0.05em] text-ink">
                {item.text}
                <span className="ml-1 text-[0.36em] font-bold tracking-[-0.02em] text-brand">{item.label}</span>
              </p>
              <p className="mt-5 text-[17px] font-bold tracking-[-0.03em]">{item.text2}</p>
              <p className="mt-1 text-[13px] text-muted">{item.text3}</p>
            </li>
          ))}
          <li className="reveal bg-white p-6 md:p-8" style={{ transitionDelay: "180ms" }}>
            <p className="text-[clamp(40px,3.6vw,58px)] font-bold leading-none tracking-[-0.05em] text-ink">OPEN</p>
            <p className="mt-5 text-[17px] font-bold tracking-[-0.03em]">Open data required</p>
            <p className="mt-1 text-[13px] text-muted">AI Pilot · Autonomous District</p>
          </li>
          <li className="reveal bg-white p-6 md:p-8 col-span-2 md:col-span-1" style={{ transitionDelay: "240ms" }}>
            <p className="text-[clamp(40px,3.6vw,58px)] font-bold leading-none tracking-[-0.05em] text-ink">
              5<span className="ml-1 text-[0.36em] font-bold tracking-[-0.02em] text-brand">years</span>
            </p>
            <p className="mt-5 text-[17px] font-bold tracking-[-0.03em]">Outcome reporting</p>
            <p className="mt-1 text-[13px] text-muted">Annual KPIs · public dashboard required</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
