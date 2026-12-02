export default function Summary() {
  return (
    <section className="bg-white pt-20 md:pt-28">
      <div className="wrap grid gap-4 md:grid-cols-2">
        <div
          className="reveal flex items-end justify-between rounded-[24px] bg-surface p-8 md:p-10"
          style={{ transitionDelay: "0ms" }}
        >
          <div>
            <span className="inline-block rounded-[4px] px-2 py-0.5 text-[12px] font-semibold bg-brand-soft text-brand">
              Track 01
            </span>
            <h2 className="mt-4 text-[clamp(24px,2.2vw,34px)] font-bold tracking-[-0.03em] text-brand">
              Atlas Platform
            </h2>
            <p className="mt-2 text-[15px] text-muted">City Twins · Mobility · Vision AI</p>
          </div>
          <p className="text-right">
            <span className="text-[clamp(36px,3.4vw,56px)] font-bold tracking-[-0.04em] text-ink">7</span>
            <span className="ml-1 text-[16px] font-bold text-brand">projects</span>
          </p>
        </div>
        <div
          className="reveal flex items-end justify-between rounded-[24px] bg-surface p-8 md:p-10"
          style={{ transitionDelay: "0ms" }}
        >
          <div>
            <span className="inline-block rounded-[4px] px-2 py-0.5 text-[12px] font-semibold bg-edu-soft text-edu">
              Track 02
            </span>
            <h2 className="mt-4 text-[clamp(24px,2.2vw,34px)] font-bold tracking-[-0.03em] text-edu">Atlas Studio</h2>
            <p className="mt-2 text-[15px] text-muted">Civic Engagement · XR · Exhibitions</p>
          </div>
          <p className="text-right">
            <span className="text-[clamp(36px,3.4vw,56px)] font-bold tracking-[-0.04em] text-ink">17</span>
            <span className="ml-1 text-[16px] font-bold text-edu">projects</span>
          </p>
        </div>
      </div>
      <p className="wrap mt-4 text-[13px] text-subtle">Earlier items are grouped by today’s product groups</p>
    </section>
  );
}
