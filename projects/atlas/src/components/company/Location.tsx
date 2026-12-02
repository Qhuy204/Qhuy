/* eslint-disable @next/next/no-img-element */
export default function Location() {
  return (
    <section id="location" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Locations</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Locations</h2>
          </div>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div id="hq" className="overflow-hidden rounded-[24px] border border-line bg-white">
            <img alt="Headquarters map" src="/media/atlas/map-hq.jpg" className="h-[280px] w-full object-cover" />
            <div className="p-7 md:p-8">
              <p className="text-[14px] font-bold text-brand">Headquarters</p>
              <p className="mt-2 text-[19px] font-bold leading-snug tracking-[-0.02em]">
                Pier 9, 200 Harbor Way, Northbay
              </p>
              <p className="mt-3 text-[15px] text-ink-2">Tel: +1 (555) 014-2200 · E-mail: hello@atlas-urban.example</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  className="rounded-full border border-line px-4 py-2 text-[13px] font-semibold hover:border-ink"
                  href="/contact"
                >
                  Open in Maps ↗
                </a>
                <a
                  className="rounded-full border border-line px-4 py-2 text-[13px] font-semibold hover:border-ink"
                  href="/contact"
                >
                  Get directions ↗
                </a>
              </div>
            </div>
          </div>
          <div id="lab" className="overflow-hidden rounded-[24px] border border-line bg-white">
            <img alt="Atlas Studio map" src="/media/atlas/map-studio.jpg" className="h-[280px] w-full object-cover" />
            <div className="p-7 md:p-8">
              <p className="text-[14px] font-bold text-brand">{"Studio (Calder)"}</p>
              <p className="mt-2 text-[19px] font-bold leading-snug tracking-[-0.02em]">41 Foundry Lane, Calder</p>
              <p className="mt-3 text-[15px] text-ink-2">Tel: +1 (555) 014-2200 · E-mail: hello@atlas-urban.example</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  className="rounded-full border border-line px-4 py-2 text-[13px] font-semibold hover:border-ink"
                  href="/contact"
                >
                  Open in Maps ↗
                </a>
                <a
                  className="rounded-full border border-line px-4 py-2 text-[13px] font-semibold hover:border-ink"
                  href="/contact"
                >
                  Get directions ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
