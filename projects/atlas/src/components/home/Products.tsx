/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useRef } from "react";
import { media } from "@/lib/media";

const products = [
  {
    label: "Platform",
    name: "ATLAS CORE",
    body: "The spatial data engine that streams millions of city objects, live feeds and simulations into one 3D workspace",
    chips: ["Live streaming", "Open APIs", "3D twin"],
    image: media.core,
  },
  {
    label: "Vision",
    name: "SIGNAL AI",
    body: "Computer vision for traffic cameras: counts, near-misses and incidents, processed at the curb",
    chips: ["Incident detection", "Counting", "Edge execution"],
    image: media.signal,
  },
  {
    label: "Forecasting",
    name: "FLOW AI",
    body: "Predicts congestion, demand and asset failures hours ahead, and recommends the next best action",
    chips: ["Anomaly detection", "Demand forecast", "Playbooks"],
    image: media.flow,
  },
  {
    label: "Generative",
    name: "GENESIS",
    body: "Drafts a 3D district — buildings, streets and trees — from a single line of text",
    chips: ["Text→3D", "5-minute draft", "Unreal · Unity"],
    image: media.genesis,
  },
];

const arrowClass =
  "flex h-12 w-12 items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-black";

export default function Products() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * 0.8 * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section className="bg-black py-28 text-white md:py-40">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-white/70">Products</p>
          <h2 className="h-section mt-5">
            Ready for the control room
            <br />
            Atlas Products
          </h2>
        </div>
        <div className="flex items-center gap-3 xl:hidden">
          <button type="button" aria-label="Previous" onClick={() => scroll(-1)} className={arrowClass}>
            ←
          </button>
          <button type="button" aria-label="Next" onClick={() => scroll(1)} className={arrowClass}>
            →
          </button>
        </div>
      </div>
      <ul ref={track} className="no-scrollbar track-gutter mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto">
        {products.map((p, i) => {
          const featured = i === 0;
          return (
            <li
              key={p.name}
              className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[calc((100%-3.75rem)/4)]"
            >
              <div
                className={`group flex h-full flex-col overflow-hidden rounded-[24px] p-5 transition-colors ${featured ? "bg-white text-black" : "bg-[#1c1c1e] text-white hover:bg-[#262628]"}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-[#2a2a2c]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className={`mt-6 text-[14px] font-semibold ${featured ? "text-black/60" : "text-white/60"}`}>
                  {p.label}
                </p>
                <h3 className="mt-1 whitespace-nowrap text-[clamp(24px,1.9vw,32px)] font-bold tracking-[-0.03em]">
                  {p.name}
                </h3>
                <p
                  className={`mt-3 line-clamp-2 min-h-[3.25em] text-[15px] leading-[1.625] ${featured ? "text-black/70" : "text-white/65"}`}
                >
                  {p.body}
                </p>
                <div className="mt-auto flex flex-nowrap gap-2 overflow-hidden pt-6">
                  {p.chips.map((chip) => (
                    <span
                      key={chip}
                      className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-semibold ${featured ? "bg-brand text-white" : "bg-white/10 text-white/85"}`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="wrap mt-12">
        <Link
          href="/platform#solutions"
          className="inline-flex items-center gap-2 text-[15px] font-semibold text-white"
        >
          View all solutions <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
