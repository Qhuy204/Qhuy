/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    href: "/platform/mobility",
    src: "/media/atlas/s-mobility.jpg",
    alt: "Mobility Twin",
    text: "Mobility Twin",
    title: "Mobility Twin",
    text2:
      "Signals, transit, parking and curbside in one live model.\nStart with one corridor and grow to the whole network without rebuilding.",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    href: "/platform/data-hub",
    src: "/media/atlas/s-datahub.jpg",
    alt: "Urban Data Hub",
    text: "Urban Data Hub",
    title: "Urban Data Hub",
    text2:
      "Move city data scattered across GIS layers, BIM files, spreadsheets and legacy systems into one open data model. Keep the systems your departments rely on and transition step by step.",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    href: "/platform/operations",
    src: "/media/atlas/s-operations.jpg",
    alt: "Operations Center",
    text: "Operations",
    title: "Operations Center",
    text2:
      "From service requests to dispatch, field work, inspections and asset history, run city operations in one system.\nSensors raise tickets automatically.",
  },
  {
    style: { transitionDelay: "240ms" } as CSSProperties,
    href: "/platform/energy",
    src: "/media/atlas/s-energy.jpg",
    alt: "Energy & Utilities Twin",
    text: "Energy",
    title: "Energy & Utilities Twin",
    text2:
      "Meter power, water and streetlight usage per building and block to see where energy is lost, manage peaks and track every district toward net zero.",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-40 bg-surface py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Solutions</p>
            <h2 className="h-section mt-4 whitespace-pre-line">
              {"Platform solutions\nmatched to real city problems"}
            </h2>
          </div>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item, i) => (
            <li key={i} className="reveal" style={item.style}>
              <Link className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white" href={item.href}>
                <div className="aspect-[16/10] overflow-hidden bg-navy">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[13px] font-semibold text-brand">{item.text}</p>
                  <h3 className="mt-1.5 text-[21px] font-bold tracking-[-0.03em]">{item.title}</h3>
                  <p className="mt-2.5 line-clamp-3 text-[14px] leading-relaxed text-muted">{item.text2}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-semibold">
                    {"Learn more "}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
