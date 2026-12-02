const items = [
  { term: "Platform projects", desc: "10" },
  { term: "Mobility · AI", desc: "5" },
  { term: "Living Twin", desc: "5" },
  { term: "Client", desc: "10" },
];

export default function Summary() {
  return (
    <section id="summary" className="scroll-mt-40 bg-white pt-24 md:pt-32">
      <div className="wrap">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-line md:grid-cols-4">
          {items.map((item, i) => (
            <div key={i} className="bg-surface p-6 md:p-8">
              <dt className="text-[14px] font-semibold text-muted">{item.term}</dt>
              <dd className="mt-2 text-[clamp(32px,3vw,52px)] font-bold tracking-[-0.04em]">
                {item.desc}
                <span className="ml-1 text-[0.45em] text-brand">projects</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
