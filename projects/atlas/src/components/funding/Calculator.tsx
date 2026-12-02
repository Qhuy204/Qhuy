import CopayCalculator from "./CopayCalculator";
export default function Calculator() {
  return (
    <section id="calculator" className="scroll-mt-40 bg-white py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Cost</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Preview your local match</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              The same award means a different local match depending on where your city is.
            </p>
          </div>
        </div>
        <div className="mt-12">
          <CopayCalculator />
        </div>
      </div>
    </section>
  );
}
