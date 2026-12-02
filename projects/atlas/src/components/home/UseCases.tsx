/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useState } from "react";
import { media } from "@/lib/media";

const cases = [
  {
    chip: "Resilience",
    title: "Northbay Harbor Flood Resilience Twin",
    client: "Northbay Harbor Authority",
    year: "2026",
    image: media.caseHarbor,
  },
  {
    chip: "Vision AI",
    title: "Meridian Transit Bus Priority Vision",
    client: "Meridian Transit",
    year: "2025",
    image: media.caseTransit,
  },
  {
    chip: "City Twin",
    title: "Calder Museum of the City Twin",
    client: "Calder Museum of the City",
    year: "2025",
    image: media.caseMuseum,
  },
  {
    chip: "Mobility",
    title: "Port Calder Adaptive Signal Twin",
    client: "City of Port Calder",
    year: "2024",
    image: media.caseSignals,
  },
  {
    chip: "Vision AI",
    title: "Lakeside Campus Pedestrian Safety Model",
    client: "Lakeside Institute",
    image: media.caseCampus,
  },
  {
    chip: "City Twin",
    title: "Riverside Generated District Twin",
    client: "Riverside Development Authority",
    image: media.caseRiverside,
  },
];

const moreLinks = [
  { label: "Mobility · AI projects", href: "/cases?division=mobility" },
  { label: "City twin projects", href: "/cases?division=twin" },
  { label: "View all projects", href: "/cases" },
];

export default function UseCases() {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-white pb-28 md:pb-40">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Use cases</p>
            <h2 className="h-section mt-5">A living twin changes how a city decides.</h2>
            <p className="mt-5 text-[17px] text-muted">
              <Link className="font-semibold text-brand underline-offset-4 hover:underline" href="/cases">
                Explore our case studies
              </Link>{" "}
              for ideas on what your city could see next.
            </p>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="flex items-center gap-6 rounded-lg border border-line px-5 py-3 text-[14px] font-semibold hover:border-ink"
            >
              More case studies <span className={`transition-transform ${open ? "rotate-180" : ""}`}>⌄</span>
            </button>
            {open && (
              <ul className="absolute right-0 z-10 mt-2 w-56 rounded-lg border border-line bg-white py-2 shadow-lg">
                {moreLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block px-5 py-2.5 text-[14px] hover:bg-surface">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3">
          {cases.map((item, i) => (
            <li key={item.title} className="reveal" style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
              <Link className="group block" href="/cases#list">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2.5">
                  <span className="shrink-0 rounded-[4px] border border-brand/30 bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">
                    {item.chip}
                  </span>
                  <span className="truncate text-[15px] font-semibold text-ink-2 md:text-[16px]">{item.title}</span>
                </div>
                <p className="mt-1.5 truncate text-[13px] text-muted md:text-[14px]">
                  {item.client}
                  {item.year ? ` · ${item.year}` : ""}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
