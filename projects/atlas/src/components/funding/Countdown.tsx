"use client";

import { useSyncExternalStore } from "react";
import { applicationDeadline, applicationOpens, timeline } from "@/lib/gov";

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 1000);
  return () => window.clearInterval(id);
};
const nowSecond = () => 1000 * Math.floor(Date.now() / 1000);
const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");
const stamps = timeline.map((t) => Date.parse(t.at));

function progressAt(now: number) {
  if (now <= stamps[0]) return 0;
  const step = 100 / (stamps.length - 1);
  for (let i = 0; i < stamps.length - 1; i++)
    if (now < stamps[i + 1]) return step * i + (step * (now - stamps[i])) / (stamps[i + 1] - stamps[i]);
  return 100;
}

function Digit({ ch, big }: { ch: string; big?: boolean }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-[10px] bg-gradient-to-b from-[#1c2b4d] to-[#0b1630] font-bold tabular-nums text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_24px_-12px_rgba(0,0,0,0.8)] [perspective:300px] ${big ? "h-[92px] w-[64px] text-[64px] md:h-[112px] md:w-[78px] md:text-[78px]" : "h-[46px] w-[32px] text-[28px] md:h-[52px] md:w-[36px] md:text-[32px]"}`}
    >
      <span key={ch} className="gov-tick leading-none">
        {ch}
      </span>
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-black/60" />
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px translate-y-px bg-white/[0.05]" />
    </span>
  );
}

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-1">
        {value.split("").map((ch, i) => (
          <Digit key={i} ch={ch} />
        ))}
      </div>
      <span className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-white/40">{label}</span>
    </div>
  );
}

export default function Countdown() {
  const now = useSyncExternalStore(subscribe, nowSecond, () => null);
  const opens = Date.parse(applicationOpens);
  const deadline = Date.parse(applicationDeadline);
  const left = now === null ? null : Math.max(0, deadline - now);
  const days = left === null ? "--" : pad(Math.floor(left / 86_400_000));
  const hours = left === null ? "--" : pad(Math.floor((left % 86_400_000) / 3_600_000));
  const minutes = left === null ? "--" : pad(Math.floor((left % 3_600_000) / 60_000));
  const seconds = left === null ? "--" : pad(Math.floor((left % 60_000) / 1000));
  const closed = now !== null && now >= deadline;
  const beforeOpen = now !== null && now < opens;
  const daysToOpen = now === null ? 0 : Math.ceil((opens - now) / 86_400_000);
  const progress = now === null ? 0 : progressAt(now);

  return (
    <div
      className="relative overflow-hidden rounded-[28px] bg-[#060d1d] p-7 text-white md:p-9"
      aria-label="Application deadline countdown"
    >
      <div aria-hidden className="gov-float absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand/35 blur-3xl" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
      />
      <div className="relative">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-white/50">
          {closed ? "2027 APPLICATIONS HAVE CLOSED" : "TIME LEFT TO APPLY"}
        </p>
        <div className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-5">
          <div className="flex items-end gap-2">
            <span className="mb-2 text-[30px] font-bold text-white/35 md:text-[36px]">D-</span>
            <div className="flex gap-1.5">
              {days.split("").map((ch, i) => (
                <Digit key={i} ch={ch} big />
              ))}
            </div>
          </div>
          <div className="flex items-start gap-1.5 pb-0.5">
            <Unit value={hours} label="HRS" />
            <span className="mt-2.5 text-[22px] font-bold text-white/30">:</span>
            <Unit value={minutes} label="MIN" />
            <span className="mt-2.5 text-[22px] font-bold text-white/30">:</span>
            <Unit value={seconds} label="SEC" />
          </div>
        </div>
        <div className="mt-10">
          <div className="relative mx-2 h-[3px] rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#06b6d4] to-[#67e8f9]"
              style={{ width: `${progress}%` }}
            />
            {timeline.map((step, i) => {
              const passed = now !== null && now >= stamps[i];
              return (
                <span
                  key={step.label}
                  aria-hidden
                  style={{ left: `${(100 / (timeline.length - 1)) * i}%` }}
                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${i === 2 ? "h-3.5 w-3.5 border-2 border-[#67e8f9] bg-[#060d1d]" : `h-2.5 w-2.5 ${passed ? "bg-[#67e8f9]" : "bg-white/25"}`}`}
                />
              );
            })}
            {now !== null && !closed && (
              <span
                aria-hidden
                style={{ left: `${progress}%` }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <span className="absolute -inset-2 animate-ping rounded-full bg-[#67e8f9]/40" />
                <span className="relative block h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_#67e8f9]" />
              </span>
            )}
          </div>
          <ol className="mt-4 grid grid-cols-5 text-center">
            {timeline.map((step, i) => (
              <li
                key={step.label}
                className={i === 0 ? "-ml-2 text-left" : i === timeline.length - 1 ? "-mr-2 text-right" : ""}
              >
                <span
                  className={`block text-[13px] font-bold tabular-nums ${i === 2 ? "text-[#67e8f9]" : "text-white/85"}`}
                >
                  {step.date}
                </span>
                <span className="mt-0.5 block text-[11.5px] text-white/45">
                  {i === 1 && beforeOpen ? `D-${daysToOpen}` : step.label}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
