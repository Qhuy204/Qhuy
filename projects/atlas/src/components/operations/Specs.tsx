const items = [
  {
    term: "Key functions",
    desc: "Asset registry · 311 intake · work orders · crews · inspections · inventory · SLAs · dashboards",
  },
  { term: "Integration", desc: "IoT sensors · 311 · vision AI · GIS · ERP" },
  {
    term: "Maturity",
    desc: "Designed to meet the Smart City Challenge target level (Digitized or higher)",
  },
];

export default function Specs() {
  return (
    <section id="specs" className="scroll-mt-40 bg-white pb-24 md:pb-36">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Specification</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Specs</h2>
          </div>
        </div>
        <dl className="divide-y divide-line border-y border-ink">
          {items.map((item, i) => (
            <div key={i} className="grid gap-2 py-5 md:grid-cols-[220px_1fr]">
              <dt className="text-[15px] font-bold">{item.term}</dt>
              <dd className="text-[15px] leading-relaxed text-ink-2 md:text-[16px]">{item.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
