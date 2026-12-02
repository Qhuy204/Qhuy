import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    text: "01",
    text2: "Hidden costs become visible",
    text3: "Delays, duplicate work and wasted energy show up as numbers, making it clear where to improve.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    text: "02",
    text2: "Know-how is preserved",
    text3: "Operators’ decisions and fixes are recorded for the next shift and for AI.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    text: "03",
    text2: "AI can learn",
    text3: "Only data collected on one shared model becomes usable training data.",
  },
  {
    style: { transitionDelay: "240ms" } as CSSProperties,
    text: "04",
    text2: "It survives vendor changes",
    text3: "Open data isn’t locked into any one vendor and carries straight over to your next system.",
  },
];

export default function Extra() {
  return (
    <section id="extra" className="scroll-mt-40 bg-surface py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Why Data</p>
            <h2 className="h-section mt-4 whitespace-pre-line">{"What open city data\nchanges"}</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              The moment records become shared data, a city starts to see, remember and learn.
            </p>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
