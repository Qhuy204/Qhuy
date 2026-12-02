import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    label: "1",
    text: "Scattered records",
    text2: "Inspection logs and plans live on paper and in spreadsheets; just finding and merging them takes weeks.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    label: "2",
    text: "Inconsistent formats",
    text2: "IDs, units and coordinate systems differ by department, so the same asset is recorded five different ways.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    label: "3",
    text: "Locked-in data",
    text2: "Change vendors and your data disappears with them or is hard to move.",
  },
];

export default function Why() {
  return (
    <section id="why" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <div className="reveal" style={{ transitionDelay: "0ms" }}>
            <p className="eyebrow text-brand">Why</p>
            <h2 className="h-section mt-4 whitespace-pre-line">{"Why start with\nopen city data?"}</h2>
            <p className="lead mt-6 whitespace-pre-line">
              {
                "Twins and AI ultimately run on data.\nIf it’s scattered across paper, spreadsheets and siloed systems, every new tool has to redo integration from scratch.\nThat’s why Atlas starts with one open data model."
              }
            </p>
          </div>
          <div
            className="reveal mt-8 rounded-2xl bg-gradient-to-r from-brand to-[#06b6d4] p-6 text-white md:p-7"
            style={{ transitionDelay: "200ms" }}
          >
            <p className="text-[13px] font-semibold text-white/70">The Atlas Answer</p>
            <p className="mt-2 text-[16px] font-bold leading-relaxed md:text-[18px]">
              Atlas moves scattered data into one open city model step by step, leaving the systems your departments
              rely on untouched.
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
