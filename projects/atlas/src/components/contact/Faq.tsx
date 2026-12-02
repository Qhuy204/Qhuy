const items = [
  {
    label: "Can a small town afford a city twin?",
    text: "Yes. Starter covers one district or corridor with a 3D base map and a few live feeds, then expands on the same model.",
  },
  {
    label: "Do we have to replace our GIS or asset system?",
    text: "No. Atlas connects to the systems you already run and builds the twin and AI on top of them.",
  },
  {
    label: "Can you connect devices from different vendors?",
    text: "We prioritize open standards such as NTCIP, GTFS, MQTT and OGC 3D Tiles. Vendor-specific APIs and license terms are reviewed with you during the assessment.",
  },
  {
    label: "Can this be funded through the Smart City Challenge?",
    text: "Yes. We design the scope and target maturity level with you to match the program’s schedule and requirements.",
  },
  {
    label: "Who books Atlas Studio?",
    text: "Planning departments, transit agencies, museums, libraries, school districts and community groups — anyone who wants residents to explore a project before it’s built.",
  },
  {
    label: "Do you support the twin after launch?",
    text: "Yes. Platform deployments and Studio installations are covered by operation and support plans after launch.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-40 bg-surface py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">FAQ</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Frequently Asked Questions</h2>
          </div>
        </div>
        <ul className="mt-12 border-t-2 border-ink">
          {items.map((item, i) => (
            <li key={i} className="border-b border-line">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-[17px] font-bold md:text-[19px]">
                  <span>
                    <span className="mr-3 text-brand">Q.</span>
                    {item.label}
                  </span>
                  <span className="text-muted transition-transform group-open:rotate-180" aria-hidden="true">
                    ⌄
                  </span>
                </summary>
                <p className="-mt-2 pb-8 pl-8 text-[16px] leading-relaxed text-ink-2">{item.text}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
