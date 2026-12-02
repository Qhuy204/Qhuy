const items = [
  { term: "Connects to", desc: "Signal controllers · detectors · GTFS / GTFS-RT · parking · cameras · GIS" },
  { term: "Standards", desc: "NTCIP · GTFS · MQTT · OGC 3D Tiles · REST" },
  { term: "Approach", desc: "Cloud or on-premise · works offline" },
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
