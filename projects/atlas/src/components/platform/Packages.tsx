export default function Packages() {
  return (
    <section id="packages" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Packages</p>
            <h2 className="h-section mt-4 whitespace-pre-line">{"One engine,\npackages for every city size"}</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              {
                "Your twin doesn’t change as you grow.\nFeeds and data connected in Starter carry straight into Standard and Metro."
              }
            </p>
          </div>
        </div>
        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          <li className="reveal rounded-[24px] p-8 md:p-10 bg-surface" style={{ transitionDelay: "0ms" }}>
            <p className="text-[14px] font-semibold text-muted">Town</p>
            <h3 className="mt-2 text-[36px] font-bold tracking-[-0.04em]">Starter</h3>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-2">
              One district or corridor: live feeds from key sensors, a 3D base map, dashboards and basic alerts. Reaches
              the “Digitized” maturity level.
            </p>
          </li>
          <li className="reveal rounded-[24px] p-8 md:p-10 bg-brand text-white" style={{ transitionDelay: "90ms" }}>
            <p className="text-[14px] font-semibold text-white/70">Mid-size cities</p>
            <h3 className="mt-2 text-[36px] font-bold tracking-[-0.04em]">Standard</h3>
            <p className="mt-5 text-[16px] leading-relaxed text-white/85">
              City-wide mobility, operations and energy layers, 2–3 forecasting models and operator playbooks —
              including closed-loop control for at least one service.
            </p>
          </li>
          <li className="reveal rounded-[24px] p-8 md:p-10 bg-surface" style={{ transitionDelay: "180ms" }}>
            <p className="text-[14px] font-semibold text-muted">Metro · Multi-city</p>
            <h3 className="mt-2 text-[36px] font-bold tracking-[-0.04em]">Metro</h3>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-2">
              Keep your existing GIS and enterprise systems and add a regional integration layer with AI agents,
              approvals · audits and multi-city management.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
