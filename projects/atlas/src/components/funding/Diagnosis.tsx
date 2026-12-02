import SelfDiagnosis from "./SelfDiagnosis";
export default function Diagnosis() {
  return (
    <section id="diagnosis" className="scroll-mt-40 bg-surface py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Readiness Check</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Which track fits your city?</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              Based on the Atlas city maturity model — it only takes a minute.
            </p>
          </div>
        </div>
        <div className="mt-12">
          <SelfDiagnosis />
        </div>
      </div>
    </section>
  );
}
