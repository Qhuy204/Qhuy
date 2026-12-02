/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "100ms" } as CSSProperties,
    label: "03",
    text: "“A plan that passes review”",
    text2: "We map your city and write to the scoring criteria",
    text3: "Most of the technical score comes from the plan: data sources, AI use cases and the open-data commitment.",
  },
  {
    style: { transitionDelay: "150ms" } as CSSProperties,
    label: "04",
    text: "“Budgets that get cut”",
    text2: "We prepare cost evidence in advance",
    text3: "Without a clear cost basis, reviewers default to the lowest benchmark.",
  },
  {
    style: { transitionDelay: "200ms" } as CSSProperties,
    label: "05",
    text: "“Reporting after award”",
    text2: "KPIs, audits and public dashboards — we handle them together",
    text3: "Outcome KPIs must be reported publicly every year after launch.",
  },
];

const items2 = [
  { label: "2026", strong: "Northbay Harbor", label2: "Flood resilience twin for the Northbay waterfront" },
  { label: "2025", strong: "Meridian Transit", label2: "Bus priority vision for Meridian Transit" },
  { label: "2025", strong: "Calder Museum of the City", label2: "City twin" },
  { label: "2024", strong: "City of Port Calder", label2: "Adaptive signal twin for Port Calder" },
];

const items3 = [
  { text: "18 patents" },
  { text: "City Tech Accelerator" },
  { text: "Approved supplier" },
  { text: "Atlas Labs" },
];

export default function WhatWeDo() {
  return (
    <section id="atlas" className="scroll-mt-40 bg-[#060d1d] py-24 text-white md:py-32">
      <div className="wrap">
        <p className="eyebrow text-[#67e8f9]">Why Atlas</p>
        <h2 className="mt-4 text-[clamp(32px,3.8vw,60px)] font-bold leading-[1.2] tracking-[-0.045em]">
          Why grants are hard —
          <br />
          leave it to us.
        </h2>
        <ol className="mt-16 border-t border-white/10">
          <li
            className="reveal grid gap-4 border-b border-white/10 py-8 md:grid-cols-[56px_1fr_1.3fr_auto] md:items-center md:gap-8 md:py-10"
            style={{ transitionDelay: "0ms" }}
          >
            <span className="text-[14px] font-bold tabular-nums text-white/35">01</span>
            <p className="text-[17px] text-white/50 md:text-[19px]">“Which track to apply for”</p>
            <div>
              <p className="text-[clamp(20px,1.8vw,28px)] font-bold leading-snug tracking-[-0.035em]">
                We pick the right track for you
              </p>
              <p className="mt-2 text-[14px] text-white/50">
                One city, one track. We choose the one where you score highest.
              </p>
            </div>
            <a
              href="#diagnosis"
              className="inline-flex items-center gap-2 justify-self-start rounded-full border border-white/20 px-5 py-2.5 text-[14px] font-bold text-white/90 hover:bg-white hover:text-navy md:justify-self-end"
            >
              {"1-minute readiness check"}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          <li
            className="reveal grid gap-4 border-b border-white/10 py-8 md:grid-cols-[56px_1fr_1.3fr_auto] md:items-center md:gap-8 md:py-10"
            style={{ transitionDelay: "50ms" }}
          >
            <span className="text-[14px] font-bold tabular-nums text-white/35">02</span>
            <p className="text-[17px] text-white/50 md:text-[19px]">“How much our city will pay”</p>
            <div>
              <p className="text-[clamp(20px,1.8vw,28px)] font-bold leading-snug tracking-[-0.035em]">
                We calculate your local match first
              </p>
              <p className="mt-2 text-[14px] text-white/50">
                The same $2M award can mean a local match anywhere from $2M down to $860K.
              </p>
            </div>
            <a
              href="#calculator"
              className="inline-flex items-center gap-2 justify-self-start rounded-full border border-white/20 px-5 py-2.5 text-[14px] font-bold text-white/90 hover:bg-white hover:text-navy md:justify-self-end"
            >
              {"Co-funding calculator"}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          {items.map((item, i) => (
            <li
              key={i}
              className="reveal grid gap-4 border-b border-white/10 py-8 md:grid-cols-[56px_1fr_1.3fr_auto] md:items-center md:gap-8 md:py-10"
              style={item.style}
            >
              <span className="text-[14px] font-bold tabular-nums text-white/35">{item.label}</span>
              <p className="text-[17px] text-white/50 md:text-[19px]">{item.text}</p>
              <div>
                <p className="text-[clamp(20px,1.8vw,28px)] font-bold leading-snug tracking-[-0.035em]">{item.text2}</p>
                <p className="mt-2 text-[14px] text-white/50">{item.text3}</p>
              </div>
              <span className="hidden md:block" />
            </li>
          ))}
        </ol>
        <div className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white/10">
              <img
                src="/media/atlas/case-harbor.jpg"
                alt="Northbay waterfront flood twin"
                loading="lazy"
                className="h-full w-full object-cover opacity-90"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white/10">
              <img
                src="/media/atlas/case-transit.jpg"
                alt="Meridian Transit bus priority vision"
                loading="lazy"
                className="h-full w-full object-cover opacity-90"
              />
            </div>
          </div>
          <div>
            <p className="text-[clamp(22px,2vw,30px)] font-bold tracking-[-0.035em]">
              We’ve delivered twins on real streets
            </p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {items2.map((item, i) => (
                <li key={i} className="flex items-baseline gap-4 py-3.5">
                  <span className="w-11 shrink-0 text-[13px] tabular-nums text-white/40">{item.label}</span>
                  <span className="text-[15px] leading-snug">
                    <b>{item.strong}</b> <span className="text-white/65">{item.label2}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-white/55">
              {items3.map((item, i) => (
                <li key={i}>{item.text}</li>
              ))}
            </ul>
            <Link
              className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-white hover:text-[#67e8f9]"
              href="/cases"
            >
              {"All case studies"}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
