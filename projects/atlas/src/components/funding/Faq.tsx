const items = [
  { href: "#apply", label: "Challenge portal ↗" },
  { href: "#apply", label: "Dept. of Urban Innovation ↗" },
  { href: "#apply", label: "Program guide ↗" },
];

const items2 = [
  {
    label: "When and where do we apply?",
    text: "From Mon, Dec 7, 2026 until Wed, Jan 6, 2027 at 5 PM, apply through the Challenge portal in this order: track → lead department → project plan. Your technology partner must be on the approved supplier list.",
  },
  {
    label: "Can we apply to several tracks at once?",
    text: "No. Each municipality can apply for one track per round. Regional alliances can apply separately as a group.",
  },
  {
    label: "Foundation or AI Pilot — which is right for us?",
    text: "Choose Foundation to digitize core operations city-wide, or AI Pilot if you already have data and want to tackle problems like congestion or asset failures with AI. No data yet? Start with Data Readiness ($500K · 6 months).",
  },
  {
    label: "Are transit agencies and utilities eligible?",
    text: "Yes, when they apply together with a municipality. Mobility and utility tracks have their own scoring criteria and required data-sharing agreements.",
  },
  {
    label: "Is a small town eligible?",
    text: "Yes. The target level must be “Digitized” or higher, so we scope the project to include live data feeds and real-time monitoring.",
  },
  { label: "Is there a fee for consultation?", text: "No. Consultation and deadline alerts are free." },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-40 bg-surface py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-brand">FAQ</p>
              <h2 className="h-section mt-4 whitespace-pre-line">Frequently Asked Questions</h2>
            </div>
          </div>
          <p className="mt-6 text-[13px] leading-relaxed text-subtle">
            Fictional program for a portfolio project · Notice UI-2026-41 (2026.11.23)
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] font-semibold">
            {items.map((item, i) => (
              <li key={i}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-2 underline-offset-4 hover:text-brand hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items2.map((item, i) => (
            <details key={i} className="group py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-bold md:text-[19px]">
                <span>
                  <span className="mr-2 text-brand">Q.</span>
                  {item.label}
                </span>
                <span className="mt-1 shrink-0 text-[20px] leading-none text-subtle transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 pr-10 text-[15px] leading-[1.8] text-ink-2 md:text-[16px]">{item.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
