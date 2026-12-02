import Countdown from "./Countdown";
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-40 bg-white pb-20 pt-14 md:pb-28 md:pt-20">
      <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="reveal" style={{ transitionDelay: "0ms" }}>
          <p className="eyebrow text-brand">Smart City Challenge 2027</p>
          <h1 className="mt-5 text-[clamp(34px,4.2vw,66px)] font-bold leading-[1.2] tracking-[-0.045em]">
            {"Up to "}
            <span className="text-brand">70%</span>
            {"of your twin funded."}
            <br />
            The hard prep work?
            <br />
            Atlas handles it.
          </h1>
          <p className="mt-6 text-[clamp(17px,1.4vw,21px)] font-medium text-ink-2">
            From choosing a track to the project plan and reporting after award.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#apply"
              className="rounded-full bg-brand px-8 py-4 text-[16px] font-bold text-white hover:bg-brand-hover"
            >
              Request a free consultation
            </a>
            <a
              href="#diagnosis"
              className="rounded-full border border-line px-8 py-4 text-[16px] font-bold text-ink hover:border-ink"
            >
              1-minute readiness check
            </a>
          </div>
          <p className="mt-8 text-[13px] text-subtle">Fictional program · Notice UI-2026-41 · Up to $2M per project</p>
        </div>
        <div className="reveal" style={{ transitionDelay: "80ms" }}>
          <Countdown />
        </div>
      </div>
    </section>
  );
}
