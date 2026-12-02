/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { memo, useRef } from "react";
import { media } from "@/lib/media";
import { mixTone, useActiveInView, useStickySteps } from "@/lib/scrollSteps";

type Solution = {
  kind: string;
  name: string;
  body: string;
  tone: string;
  tags: string[];
  href: string;
  poster: string;
};

const solutions: Solution[] = [
  {
    kind: "Traffic & Transit",
    name: "Mobility Twin",
    body: "Signals, transit, parking and curbside in one live model.\nSimulate a lane closure before the cones go out.\nA traffic twin that grows with the network.",
    tone: "#0b3b52",
    tags: ["Starter", "Standard", "Metro"],
    href: "/platform/mobility",
    poster: media.mobility,
  },
  {
    kind: "Data Platform",
    name: "Urban Data Hub",
    body: "Move GIS layers, BIM files and spreadsheets\ninto one open city data model.\nKeep your existing systems, and never stop service.",
    tone: "#262463",
    tags: ["Zero-downtime migration", "Keep existing systems", "Open data"],
    href: "/platform/data-hub",
    poster: media.dataHub,
  },
  {
    kind: "City Operations",
    name: "Operations Center",
    body: "From service requests to dispatch, field work and asset history,\nrun city operations in one system.\nSensors raise tickets automatically; crews update from the field.",
    tone: "#0c4a47",
    tags: ["311 integration", "Asset history", "Field app"],
    href: "/platform/operations",
    poster: media.operations,
  },
  {
    kind: "Energy & Utilities",
    name: "Energy Twin",
    body: "Meter power, water and streetlights per building and block\nto see exactly where energy is lost.\nLinked to carbon targets, down to every district.",
    tone: "#173c24",
    tags: ["Power · Water · Lighting", "Carbon per block", "Net zero"],
    href: "/platform/energy",
    poster: media.energy,
  },
];

const SolutionCard = memo(function SolutionCard({ it }: { it: Solution }) {
  return (
    <div className="grid h-full content-start gap-5 md:grid-cols-[0.85fr_1.15fr] md:content-center md:gap-12">
      <div className="flex flex-col">
        <p className="text-[13px] font-semibold text-white/70 md:text-[14px]">{it.kind}</p>
        <h3 className="mt-1 text-[clamp(30px,3.6vw,56px)] font-bold leading-none tracking-[-0.04em]">{it.name}</h3>
        <p className="mt-3 whitespace-pre-line text-[13.5px] leading-[1.7] text-white/80 md:mt-5 md:text-[15px]">
          {it.body}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2 md:mt-8">
          {it.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-white/10 px-3 py-1.5 text-[12px] font-semibold text-white/85">
              {tag}
            </li>
          ))}
        </ul>
        <Link
          href={it.href}
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-[14px] font-semibold transition-colors hover:bg-white hover:text-navy md:mt-8"
        >
          Learn more <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="order-first overflow-hidden rounded-2xl bg-black/20 shadow-[0_30px_60px_rgba(0,0,0,.3)] md:order-none">
        <img src={it.poster} alt={it.name} loading="lazy" className="aspect-video w-full object-cover" />
      </div>
    </div>
  );
});

function ViewAll({ className }: { className: string }) {
  return (
    <Link href="/platform#solutions" className={className}>
      View all solutions <span aria-hidden>→</span>
    </Link>
  );
}

function SolutionsMobile() {
  const { active, bind } = useActiveInView(solutions.length);
  return (
    <section
      className="py-20 text-white transition-[background-color] duration-[900ms] ease-out motion-reduce:transition-none lg:hidden"
      style={{ backgroundColor: solutions[active].tone }}
    >
      <div className="wrap">
        <p className="eyebrow text-white/70">Solutions</p>
        <div className="mt-6 divide-y divide-white/15">
          {solutions.map((it, i) => (
            <div key={it.name} {...bind(i)} className="py-12 first:pt-4 last:pb-6">
              <SolutionCard it={it} />
            </div>
          ))}
        </div>
        <ViewAll className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-white/80 hover:text-white" />
      </div>
    </section>
  );
}

export default function Solutions() {
  const ref = useRef<HTMLElement>(null);
  const count = solutions.length;
  const { active, pos, still, goTo } = useStickySteps(ref, count);

  if (still) {
    return (
      <>
        <SolutionsMobile />
        <section className="hidden bg-navy py-24 text-white lg:block">
          <div className="wrap space-y-6">
            <p className="eyebrow text-white/70">Solutions</p>
            {solutions.map((it) => (
              <div key={it.name} className="rounded-[28px] p-6 md:p-10" style={{ background: it.tone }}>
                <SolutionCard it={it} />
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  const tone = mixTone(
    solutions.map((s) => s.tone),
    pos,
  );

  return (
    <>
      <SolutionsMobile />
      <section
        ref={ref}
        className="relative hidden lg:block"
        style={{ height: `calc(${90 * count}svh + 100svh)`, background: tone }}
      >
        <div
          className="sticky top-0 flex h-[100svh] min-h-[680px] items-center overflow-hidden text-white"
          style={{ backgroundColor: tone }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-48 -top-48 h-[620px] w-[620px] transform-gpu rounded-full bg-white/10 blur-[130px] will-change-transform"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-56 -left-40 h-[520px] w-[520px] transform-gpu rounded-full bg-black/25 blur-[130px] will-change-transform"
          />
          <div className="wrap relative grid w-full gap-5 pt-20 md:pt-24 lg:grid-cols-[200px_1fr] lg:gap-14">
            <div className="flex flex-col">
              <p className="eyebrow text-white/70">Solutions</p>
              <ol className="no-scrollbar mt-3 flex gap-5 overflow-x-auto lg:mt-8 lg:flex-col lg:gap-0 lg:overflow-visible">
                {solutions.map((it, i) => (
                  <li key={it.name} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === active}
                      className={`flex items-center gap-3 border-b-2 py-2 text-left text-[13px] font-semibold transition-colors lg:w-full lg:border-b lg:border-white/15 lg:py-4 lg:text-[16px] ${i === active ? "border-white text-white" : "border-transparent text-white/50 hover:text-white/80"}`}
                    >
                      <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {it.name}
                    </button>
                  </li>
                ))}
              </ol>
              <ViewAll className="mt-8 hidden items-center gap-2 text-[14px] font-semibold text-white/80 hover:text-white lg:inline-flex" />
            </div>
            <div className="relative h-[calc(100svh-150px)] max-h-[720px] min-h-[560px] lg:h-[600px]">
              {solutions.map((it, i) => (
                <div
                  key={it.name}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,transform,visibility] ease-[cubic-bezier(.45,0,.25,1)] ${i === active ? "visible translate-y-0 opacity-100 delay-150 duration-[1300ms]" : i < active ? "invisible -translate-y-5 opacity-0 duration-[900ms]" : "invisible translate-y-6 opacity-0 duration-[900ms]"}`}
                >
                  <SolutionCard it={it} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
