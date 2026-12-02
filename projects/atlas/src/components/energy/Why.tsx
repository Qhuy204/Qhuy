import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    label: "1",
    text: "One bill for the whole city",
    text2: "Knowing only the total, you can’t find where to cut.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    label: "2",
    text: "Peak charges",
    text2: "A few hot afternoons set the demand charge for the whole year.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    label: "3",
    text: "Climate-plan targets",
    text2: "Council targets require emissions by building, block and district.",
  },
];

export default function Why() {
  return (
    <section id="why" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <div className="reveal" style={{ transitionDelay: "0ms" }}>
            <p className="eyebrow text-brand">Why</p>
            <h2 className="h-section mt-4 whitespace-pre-line">
              {"Energy doesn’t leak from the city —\nit leaks from buildings"}
            </h2>
            <p className="lead mt-6 whitespace-pre-line">
              A single utility bill can’t tell you which building or which hour is wasting energy.
            </p>
          </div>
          <div
            className="reveal mt-8 rounded-2xl bg-gradient-to-r from-brand to-[#06b6d4] p-6 text-white md:p-7"
            style={{ transitionDelay: "200ms" }}
          >
            <p className="text-[13px] font-semibold text-white/70">The Atlas Answer</p>
            <p className="mt-2 text-[16px] font-bold leading-relaxed md:text-[18px]">
              The Atlas energy twin meters every building and block and links it to the city model to track energy and
              carbon district by district.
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
