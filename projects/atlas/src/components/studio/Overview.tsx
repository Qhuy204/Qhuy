const items = [
  { desc: "121+", term: "Schools in the Future City Lab" },
  { desc: "30+", term: "Public consultation sessions" },
  { desc: "2", term: "International patent (comfort-first XR)" },
];

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="reveal mx-auto max-w-4xl text-center" style={{ transitionDelay: "0ms" }}>
          <p className="eyebrow text-brand">Why Atlas Studio</p>
          <h2 className="h-section mt-4">
            From classrooms and libraries to council chambers
            <br />
            Everyone gets a say they can see
          </h2>
        </div>
        <dl className="mt-16 grid gap-px overflow-hidden rounded-[24px] bg-line md:grid-cols-3">
          {items.map((item, i) => (
            <div key={i} className="bg-surface p-8 text-center md:p-12">
              <dd className="text-[clamp(44px,4.4vw,72px)] font-bold tracking-[-0.05em] text-brand">{item.desc}</dd>
              <dt className="mt-2 text-[16px] font-semibold text-ink-2">{item.term}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
