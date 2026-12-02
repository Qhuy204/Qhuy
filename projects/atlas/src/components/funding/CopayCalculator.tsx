"use client";

import { useEffect, useState } from "react";
import { PROGRAM_EVENT, formatUsd, tierLabels, programs, regions, supportRates, type ProgramKey } from "@/lib/gov";

const tiers = [1, 2, 3, 4];
const selectClass =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] font-semibold text-ink focus:border-brand focus:outline-none";

const auditFee = (total: number) =>
  total <= 500_000 ? 4_550 : total <= 2_000_000 ? 6_370 : total <= 4_000_000 ? 9_100 : 11_820;

export default function CopayCalculator() {
  const [program, setProgram] = useState<ProgramKey>("general");
  const [province, setProvince] = useState("");
  const [area, setArea] = useState("");
  const [grant, setGrant] = useState(2_000_000);

  useEffect(() => {
    const onProgram = (e: Event) => {
      const key = (e as CustomEvent<string>).detail;
      if (key in programs) {
        setProgram(key as ProgramKey);
        setGrant(programs[key as ProgramKey].max);
      }
    };
    window.addEventListener(PROGRAM_EVENT, onProgram);
    return () => window.removeEventListener(PROGRAM_EVENT, onProgram);
  }, []);

  const config = programs[program];
  const region = regions.find((r) => r.name === province);
  const tier = region?.areas.find(([name]) => name === area)?.[1] ?? null;
  const amount = Math.min(grant, config.max);
  const rate = config.regional ? (tier ? supportRates[tier] : null) : 0.5;
  const total = rate ? amount / rate : 0;
  const copay = total - amount;
  const inKind = Math.min(0.2 * copay, 400_000);
  const place = tier ? (/^All /.test(area) || province.includes("·") ? area : `${area}, ${province}`) : "";

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col gap-7 rounded-[24px] border border-line bg-white p-6 md:p-8">
        <div
          className="grid grid-cols-2 gap-1.5 rounded-2xl bg-surface p-1.5 sm:grid-cols-4"
          role="radiogroup"
          aria-label="Track"
        >
          {(Object.keys(programs) as ProgramKey[]).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={program === key}
              onClick={() => {
                setProgram(key);
                setGrant(programs[key].max);
              }}
              className={`rounded-xl px-2 py-2.5 text-[13.5px] font-bold transition-colors ${program === key ? "bg-white text-brand shadow-sm" : "text-muted hover:text-ink"}`}
            >
              {programs[key].label}
            </button>
          ))}
        </div>

        {config.regional ? (
          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="Region"
              value={province}
              onChange={(e) => {
                setProvince(e.target.value);
                setArea("");
              }}
              className={selectClass}
            >
              <option value="">Region</option>
              {regions.map((r) => (
                <option key={r.name} value={r.name}>
                  {r.name}
                </option>
              ))}
            </select>
            <select
              aria-label="City · Town"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              disabled={!region}
              className={`${selectClass} disabled:bg-surface disabled:text-subtle`}
            >
              <option value="">City · Town</option>
              {region?.areas.map(([name]) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="rounded-xl bg-surface px-4 py-3.5 text-[14px] font-semibold text-ink-2">
            Autonomous District is 50% regardless of region
          </p>
        )}

        <div>
          <div className="flex items-baseline justify-between">
            <span className="text-[14px] font-bold text-muted">Challenge award</span>
            <b className="text-[20px] tabular-nums text-ink">{formatUsd(amount)}</b>
          </div>
          <input
            type="range"
            min={100_000}
            max={config.max}
            step={50_000}
            value={amount}
            onChange={(e) => setGrant(Number(e.target.value))}
            aria-label="Challenge award"
            className="mt-3 w-full accent-[#0891b2]"
          />
        </div>

        {config.regional && (
          <div className="mt-auto">
            <p className="text-[12.5px] font-bold text-subtle">Local match by region type</p>
            <ul className="mt-2 grid grid-cols-4 gap-1.5 text-center">
              {tiers.map((t) => (
                <li
                  key={t}
                  className={`rounded-xl px-1 py-3 transition-colors ${tier === t ? "bg-brand text-white" : "bg-surface text-ink-2"}`}
                >
                  <span className="block text-[11.5px] font-semibold opacity-75">
                    {tierLabels[t]} · {Math.round(100 * supportRates[t])}%
                  </span>
                  <b className="mt-0.5 block text-[13px] tabular-nums">
                    {formatUsd(amount / supportRates[t] - amount)}
                  </b>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="relative min-h-[380px] overflow-hidden rounded-[24px] bg-[#050b18] p-7 text-white md:p-9">
        <div
          aria-hidden
          className="gov-float absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#0891b2]/40 blur-3xl"
        />
        <div
          aria-hidden
          className="gov-float-rev absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-[#14b8a6]/25 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        {!rate && (
          <div
            aria-hidden
            className="gov-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#67e8f9]/10 to-transparent"
          />
        )}
        <div className="relative flex h-full flex-col">
          <p className="text-[13px] font-semibold tracking-[0.18em] text-white/50">YOUR LOCAL MATCH</p>
          {rate ? (
            <>
              <p
                key={`${program}-${area}`}
                className="gov-reveal mt-3 text-[clamp(40px,4.4vw,60px)] font-bold leading-none tracking-[-0.045em] tabular-nums"
              >
                {formatUsd(copay)}
              </p>
              <p className="mt-3 text-[14px] text-white/60">
                {place ? `${place} · ` : ""}
                {Math.round(100 * rate)}% funded by the Challenge
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 text-[13px]">
                <div className="bg-[#0a1428]/90 p-4">
                  <dt className="text-white/50">Total project cost</dt>
                  <dd className="mt-1 text-[18px] font-bold tabular-nums">{formatUsd(total)}</dd>
                </div>
                <div className="bg-[#0a1428]/90 p-4">
                  <dt className="text-white/50">Minimum cash</dt>
                  <dd className="mt-1 text-[18px] font-bold tabular-nums">{formatUsd(copay - inKind)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-[13px] leading-relaxed text-white/55">
                Includes up to {formatUsd(inKind)} in-kind (staff time · facilities) · audit fee{" "}
                {formatUsd(auditFee(total))} · {program === "data" ? "data hosting" : "training · data hosting"}{" "}
                budgeted separately
              </p>
            </>
          ) : (
            <>
              <p
                aria-hidden
                className="gov-shimmer mt-3 select-none text-[clamp(40px,4.4vw,60px)] font-bold leading-none tracking-[-0.045em] blur-[3px]"
              >
                $?.??M
              </p>
              <p className="mt-6 text-[20px] font-bold leading-snug tracking-[-0.03em]">Pick your city to reveal it</p>
              <p className="mt-2 text-[14px] text-white/55">
                The same award means a different local match depending on region.
              </p>
            </>
          )}
          <p className="mt-auto pt-8 text-[11.5px] text-white/35">
            Illustrative estimate for a fictional program · not financial advice
          </p>
        </div>
      </div>
    </div>
  );
}
