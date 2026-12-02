/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function Cases() {
  return (
    <section id="cases" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Case Studies</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Related Case Studies</h2>
          </div>
        </div>
        <div className="mt-14">
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <li className="reveal" style={{ transitionDelay: "0ms" }}>
              <Link className="group block" href="/cases#list">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <img
                      src="/media/atlas/case-harbor.jpg"
                      alt="Northbay Harbor Flood Resilience Twin"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="rounded-[4px] border border-brand/30 bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">
                    Resilience
                  </span>
                  <span className="text-[13px] text-subtle">2026</span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-muted">Northbay Harbor Authority</p>
                <h3 className="mt-1 text-[18px] font-bold leading-snug tracking-[-0.02em] group-hover:text-brand">
                  Northbay Harbor Flood Resilience Twin
                </h3>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">
                  Tide, rainfall and drainage feeds in one twin that forecasts flooding street by street
                </p>
              </Link>
            </li>
            <li className="reveal" style={{ transitionDelay: "80ms" }}>
              <Link className="group block" href="/cases#list">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <img
                      src="/media/atlas/case-signals.jpg"
                      alt="Port Calder Adaptive Signal Twin"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="rounded-[4px] border border-brand/30 bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">
                    Mobility · Signals
                  </span>
                  <span className="text-[13px] text-subtle">2024</span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-muted">City of Port Calder</p>
                <h3 className="mt-1 text-[18px] font-bold leading-snug tracking-[-0.02em] group-hover:text-brand">
                  Port Calder Adaptive Signal Twin
                </h3>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">
                  Adaptive signal twin for 140 intersections integrating traffic counts, parking and cameras across
                  downtown Port Calder
                </p>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
