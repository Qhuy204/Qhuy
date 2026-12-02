"use client";

import { useState } from "react";
import { PROGRAM_EVENT, type ProgramKey } from "@/lib/gov";

const levels = ["Analog", "Basic", "Digitized", "Predictive", "Adv."];

const steps = [
  {
    title: "Do your departments run on digital systems?",
    questions: [
      "Service requests (311) are tracked in a system",
      "We have a GIS with up-to-date base layers",
      "Assets and work orders are managed digitally",
      "Permits and inspections are filed online",
      "We publish some data on an open-data portal",
    ],
  },
  {
    title: "Do you collect live data from the street?",
    questions: [
      "Traffic, transit or sensor data arrives automatically",
      "An operations room watches live conditions",
      "Departments share one integrated data platform",
      "We keep 3D or BIM models of key assets",
      "Partners (transit, utilities) share feeds with us",
    ],
  },
  {
    title: "Do you act on predictions automatically?",
    questions: [
      "Signals or lighting adapt automatically",
      "Forecasts drive daily operational decisions",
      "Operations and finance systems are integrated",
      "We simulate projects before building them",
      "Residents can comment on plans digitally",
    ],
  },
  {
    title: "Is there a city-wide living twin?",
    questions: ["A living twin connects mobility, energy, assets and planning city-wide"],
  },
];

type Recommendation = { name: string; why: string; calc: ProgramKey };

function recommend(level: number, hasData: boolean | null): Recommendation[] {
  if (level <= 1)
    return [
      {
        name: "Foundation",
        why: "Add live feeds to reach “Digitized”",
        calc: "general",
      },
      {
        name: "Data Readiness",
        why: "If AI is the goal, start with data ($500K)",
        calc: "data",
      },
    ];
  if (level === 2)
    return hasData
      ? [
          {
            name: "AI Pilot",
            why: "Put the data you already have to work with AI",
            calc: "ai",
          },
          {
            name: "Foundation",
            why: "Reach “Predictive” with adaptive operations",
            calc: "general",
          },
        ]
      : [
          {
            name: "Foundation",
            why: "Reach “Predictive” with adaptive operations",
            calc: "general",
          },
          {
            name: "Data Readiness",
            why: "Start by building data for AI",
            calc: "data",
          },
        ];
  return [
    hasData === false
      ? {
          name: "Data Readiness",
          why: "AI tracks are recommended at the Predictive level and above",
          calc: "data",
        }
      : {
          name: "AI Pilot",
          why: "AI tracks are recommended at the Predictive level and above",
          calc: "ai",
        },
    {
      name: "Autonomous District",
      why: "Up to $6M over 2 years with a proven twin",
      calc: "auto",
    },
  ];
}

function openCalculator(program: ProgramKey) {
  window.dispatchEvent(new CustomEvent(PROGRAM_EVENT, { detail: program }));
  document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function SelfDiagnosis() {
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hasData, setHasData] = useState<boolean | null>(null);

  let level = 0;
  steps.forEach((s, si) => {
    if (s.questions.some((_, qi) => checked[`${si}-${qi}`])) level = si + 1;
  });
  const total = steps.length + 1;
  const results = recommend(level, hasData);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
      <div className="flex min-h-[440px] flex-col rounded-[24px] border border-line bg-white p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="flex flex-1 gap-1" aria-hidden>
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded-full ${i <= Math.min(step, total - 1) ? "bg-brand" : "bg-line"}`}
              />
            ))}
          </div>
          <span className="text-[13px] font-bold tabular-nums text-muted">
            {Math.min(step + 1, total)} / {total}
          </span>
        </div>

        {step < steps.length ? (
          <>
            <p className="mt-7 text-[22px] font-bold leading-snug tracking-[-0.03em]">{steps[step].title}</p>
            <p className="mt-1 text-[13.5px] text-muted">Tap only what applies. If none, go next.</p>
            <ul className="mt-5 space-y-2">
              {steps[step].questions.map((q, qi) => {
                const key = `${step}-${qi}`;
                const on = !!checked[key];
                return (
                  <li key={key}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setChecked((c) => ({ ...c, [key]: !c[key] }))}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] transition-colors ${on ? "border-brand bg-brand-soft font-semibold text-ink" : "border-line text-ink-2 hover:border-ink-2"}`}
                    >
                      <span
                        aria-hidden
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${on ? "bg-brand text-white" : "border border-line text-transparent"}`}
                      >
                        ✓
                      </span>
                      {q}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : step === steps.length ? (
          <>
            <p className="mt-7 text-[22px] font-bold leading-snug tracking-[-0.03em]">
              Do you already have a year of operational data?
            </p>
            <p className="mt-1 text-[13.5px] text-muted">This question decides between AI Pilot and Data Readiness.</p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {[
                { v: true, t: "Yes, we are" },
                { v: false, t: "Not yet" },
              ].map((opt) => (
                <button
                  key={String(opt.v)}
                  type="button"
                  aria-pressed={hasData === opt.v}
                  onClick={() => {
                    setHasData(opt.v);
                    setStep(steps.length + 1);
                  }}
                  className={`rounded-2xl border px-4 py-6 text-[16px] font-bold transition-colors ${hasData === opt.v ? "border-brand bg-brand-soft text-brand" : "border-line hover:border-ink-2"}`}
                >
                  {opt.t}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-7">
            <p className="text-[22px] font-bold leading-snug tracking-[-0.03em]">Assessment complete</p>
            <p className="mt-1 text-[13.5px] text-muted">
              This is a quick estimate. An Atlas maturity assessment confirms your level and strengthens your
              application.
            </p>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-8">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-full px-4 py-2.5 text-[14px] font-bold text-muted hover:text-ink disabled:opacity-0"
          >
            ← Back
          </button>
          {step < steps.length ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="rounded-full bg-ink px-6 py-3 text-[14px] font-bold text-white hover:bg-brand"
            >
              Next →
            </button>
          ) : step > steps.length ? (
            <button
              type="button"
              onClick={() => {
                setChecked({});
                setHasData(null);
                setStep(0);
              }}
              className="rounded-full border border-line px-5 py-2.5 text-[14px] font-bold hover:border-ink"
            >
              Start over
            </button>
          ) : null}
        </div>
      </div>

      <aside className="flex flex-col rounded-[24px] bg-navy p-7 text-white md:p-8">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-white/50">CURRENT LEVEL</p>
        <p key={level} className="gov-reveal mt-3 text-[46px] font-bold leading-none tracking-[-0.045em]">
          {levels[level]}
        </p>
        <ol className="mt-6 grid grid-cols-5 gap-1.5" aria-label="City maturity levels">
          {levels.map((l, i) => (
            <li key={l}>
              <span
                className={`block h-1.5 rounded-full transition-colors ${i <= level ? "bg-[#22d3ee]" : "bg-white/15"}`}
              />
              <span
                className={`mt-2 block text-center text-[11px] font-semibold ${i === level ? "text-white" : "text-white/40"}`}
              >
                {l}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[13px] font-semibold tracking-[0.18em] text-white/50">MATCHING TRACK</p>
        <ul className="mt-3 space-y-2">
          {results.map((r, i) => (
            <li
              key={r.name}
              className={`flex items-center justify-between gap-3 rounded-2xl p-4 ${i === 0 ? "bg-white/[0.1]" : "bg-white/[0.04]"}`}
            >
              <div>
                <p className="text-[15.5px] font-bold">{r.name}</p>
                <p className="mt-0.5 text-[13px] text-white/55">{r.why}</p>
              </div>
              <button
                type="button"
                onClick={() => openCalculator(r.calc)}
                className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 text-[12.5px] font-bold text-white/85 hover:bg-white hover:text-navy"
              >
                Local match
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <a
            href="#apply"
            className="block rounded-full bg-white py-3.5 text-center text-[15px] font-bold text-navy hover:bg-brand-soft"
          >
            Get a free consultation with this result
          </a>
        </div>
      </aside>
    </div>
  );
}
