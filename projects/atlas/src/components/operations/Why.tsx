import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    label: "1",
    text: "Calls, emails and spreadsheets",
    text2: "Requests arrive in five channels and get re-typed into three systems.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    label: "2",
    text: "No asset memory",
    text2: "When a main breaks again, no one can see what was done to it last time.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    label: "3",
    text: "Gap between office and street",
    text2: "You have to call the crew to know whether a job is done.",
  },
];

export default function Why() {
  return (
    <section id="why" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <div className="reveal" style={{ transitionDelay: "0ms" }}>
            <p className="eyebrow text-brand">Why</p>
            <h2 className="h-section mt-4 whitespace-pre-line">{"Where city operations\nbreak down"}</h2>
            <p className="lead mt-6 whitespace-pre-line">
              When requests live in the call center, jobs in spreadsheets and asset records in filing cabinets, no one
              sees the city’s work at a glance.
            </p>
          </div>
          <div
            className="reveal mt-8 rounded-2xl bg-gradient-to-r from-brand to-[#06b6d4] p-6 text-white md:p-7"
            style={{ transitionDelay: "200ms" }}
          >
            <p className="text-[13px] font-semibold text-white/70">The Atlas Answer</p>
            <p className="mt-2 text-[16px] font-bold leading-relaxed md:text-[18px]">
              The Atlas Operations Center opens tickets straight from sensors and connects requests, jobs, crews and
              assets in one open data model.
            </p>
          </div>
        </div>
        <div className="lg:self-center">
          <ul className="grid gap-3">
            {items.map((item, i) => (
              <li
                key={i}
                className="reveal flex gap-5 rounded-2xl border border-line bg-surface-2 p-5 md:p-6"
                style={item.style}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-[14px] font-bold text-white">
                  {item.label}
                </span>
                <div>
                  <p className="text-[18px] font-bold tracking-[-0.02em]">{item.text}</p>
                  <p className="mt-1 whitespace-pre-line text-[15px] leading-relaxed text-muted">{item.text2}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
