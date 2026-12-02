const items = [{ label: "HQ (Northbay)" }, { label: "Studio (Calder)" }, { label: "Field office (Meridian)" }];

const items2 = [
  { text: "Mobility · operations · energy twins" },
  { text: "Living Twin" },
  { text: "Vision AI · forecasting" },
];

const items3 = [
  { text: "XR engagement design" },
  { text: "Exhibitions · learning programs" },
  { text: "Production (UX · real-time 3D · sound · video)" },
];

const items4 = [{ text: "Spatial Data Core" }, { text: "Back-end" }, { text: "Front-end" }];

const items5 = [{ text: "Operations" }, { text: "Quality" }, { text: "Finance" }, { text: "Delivery" }];

export default function Organization() {
  return (
    <section id="organization" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Organization</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Organization</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              {
                "Two product groups, a research lab and a business team work as one, from planning through delivery and operation."
              }
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center">
          <div className="rounded-full bg-ink px-10 py-4 text-[18px] font-bold text-white">CEO</div>
          <div className="h-8 w-px bg-line" />
          <div className="flex flex-wrap justify-center gap-2">
            {items.map((item, i) => (
              <span
                key={i}
                className="rounded-full border border-line px-4 py-1.5 text-[13px] font-semibold text-muted"
              >
                {item.label}
              </span>
            ))}
          </div>
          <div className="h-8 w-px bg-line" />
          <div className="h-px w-full max-w-5xl bg-line" />
        </div>
        <ul className="mx-auto mt-8 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li className="reveal rounded-[24px] p-8 bg-brand text-white" style={{ transitionDelay: "0ms" }}>
            <h3 className="text-[20px] font-bold tracking-[-0.03em]">Atlas Platform</h3>
            <ul className="mt-5 space-y-2.5">
              {items2.map((item, i) => (
                <li key={i} className="rounded-lg px-3 py-2 text-[14px] font-medium bg-white/15">
                  {item.text}
                </li>
              ))}
            </ul>
          </li>
          <li className="reveal rounded-[24px] p-8 bg-brand text-white" style={{ transitionDelay: "80ms" }}>
            <h3 className="text-[20px] font-bold tracking-[-0.03em]">Atlas Studio</h3>
            <ul className="mt-5 space-y-2.5">
              {items3.map((item, i) => (
                <li key={i} className="rounded-lg px-3 py-2 text-[14px] font-medium bg-white/15">
                  {item.text}
                </li>
              ))}
            </ul>
          </li>
          <li className="reveal rounded-[24px] p-8 bg-surface" style={{ transitionDelay: "160ms" }}>
            <h3 className="text-[20px] font-bold tracking-[-0.03em]">{"Atlas Labs · Research"}</h3>
            <ul className="mt-5 space-y-2.5">
              {items4.map((item, i) => (
                <li key={i} className="rounded-lg px-3 py-2 text-[14px] font-medium bg-white text-ink-2">
                  {item.text}
                </li>
              ))}
            </ul>
          </li>
          <li className="reveal rounded-[24px] p-8 bg-surface" style={{ transitionDelay: "240ms" }}>
            <h3 className="text-[20px] font-bold tracking-[-0.03em]">Business Team</h3>
            <ul className="mt-5 space-y-2.5">
              {items5.map((item, i) => (
                <li key={i} className="rounded-lg px-3 py-2 text-[14px] font-medium bg-white text-ink-2">
                  {item.text}
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
}
