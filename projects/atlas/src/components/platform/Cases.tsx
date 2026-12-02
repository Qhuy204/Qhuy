/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    src: "/media/atlas/case-harbor.jpg",
    alt: "Northbay Harbor Flood Resilience Twin",
    label: "Resilience",
    label2: "2026",
    text: "Northbay Harbor Authority",
    title: "Northbay Harbor Flood Resilience Twin",
    text2: "Tide, rainfall and drainage feeds in one twin that forecasts flooding street by street",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    src: "/media/atlas/case-transit.jpg",
    alt: "Meridian Transit Bus Priority Vision",
    label: "Vision AI",
    label2: "2025",
    text: "Meridian Transit",
    title: "Meridian Transit Bus Priority Vision",
    text2: "Bus-mounted cameras spot blocked bus lanes and late-running routes in real time",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    src: "/media/atlas/case-museum.jpg",
    alt: "Calder Museum of the City Twin",
    label: "Living Twin",
    label2: "2025",
    text: "Calder Museum of the City",
    title: "Calder Museum of the City Twin",
    text2: "A living twin of the museum’s galleries, archive and visitor flows",
  },
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    src: "/media/atlas/case-signals.jpg",
    alt: "Port Calder Adaptive Signal Twin",
    label: "Mobility · Signals",
    label2: "2024",
    text: "City of Port Calder",
    title: "Port Calder Adaptive Signal Twin",
    text2:
      "Adaptive signal twin for 140 intersections integrating traffic counts, parking and cameras across downtown Port Calder",
  },
];

export default function Cases() {
  return (
    <section id="cases" className="scroll-mt-40 bg-surface py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Use cases</p>
            <h2 className="h-section mt-4 whitespace-pre-line">{"Proven on real streets:\nAtlas Case Studies"}</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              {
                "From adaptive signals and flood resilience to museums and new districts.\nThe same platform has transformed very different places."
              }
            </p>
          </div>
        </div>
        <div className="mt-14">
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <li key={i} className="reveal" style={item.style}>
                <Link className="group block" href="/cases#list">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                    <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                      <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="rounded-[4px] border border-brand/30 bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">
                      {item.label}
                    </span>
                    <span className="text-[13px] text-subtle">{item.label2}</span>
                  </div>
                  <p className="mt-2 text-[14px] font-semibold text-muted">{item.text}</p>
                  <h3 className="mt-1 text-[18px] font-bold leading-snug tracking-[-0.02em] group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{item.text2}</p>
                </Link>
              </li>
            ))}
            <li className="reveal" style={{ transitionDelay: "80ms" }}>
              <Link className="group block" href="/cases#list">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <img
                      src="/media/atlas/case-campus.jpg"
                      alt="Lakeside Campus Pedestrian Safety Model"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="rounded-[4px] border border-brand/30 bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">
                    Vision AI
                  </span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-muted">Lakeside Institute</p>
                <h3 className="mt-1 text-[18px] font-bold leading-snug tracking-[-0.02em] group-hover:text-brand">
                  Lakeside Campus Pedestrian Safety Model
                </h3>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">
                  Vision model that flags near-misses at campus crossings from existing cameras
                </p>
              </Link>
            </li>
            <li className="reveal" style={{ transitionDelay: "160ms" }}>
              <Link className="group block" href="/cases#list">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <img
                      src="/media/atlas/case-riverside.jpg"
                      alt="Riverside Generated District Twin"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="rounded-[4px] border border-brand/30 bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">
                    Generated district twin
                  </span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-muted">Riverside Development Authority</p>
                <h3 className="mt-1 text-[18px] font-bold leading-snug tracking-[-0.02em] group-hover:text-brand">
                  Riverside Generated District Twin
                </h3>
                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">
                  A 3D twin of a 40-hectare redevelopment generated from plans and text prompts in days
                </p>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
