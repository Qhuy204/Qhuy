import Link from "next/link";
import type { CSSProperties } from "react";

const items = [
  { width: "35", height: "35", text: "Town", text2: "Starter" },
  { width: "45", height: "45", text: "Mid-size city", text2: "Standard" },
  { width: "56", height: "56", text: "Metro · Multi-city", text2: "Metro" },
];

const items2 = [
  { style: { animationDelay: "0s" } as CSSProperties },
  { style: { animationDelay: "0.3s" } as CSSProperties },
  { style: { animationDelay: "0.6s" } as CSSProperties },
];

const items3 = [
  { style: { animationDelay: "0s" } as CSSProperties },
  { style: { animationDelay: "0.3s" } as CSSProperties },
  { style: { animationDelay: "0.6s" } as CSSProperties },
];

const items4 = [
  { label: "Signals" },
  { label: "Transit" },
  { label: "Sensors" },
  { label: "Cameras" },
  { label: "Operations" },
  { label: "GIS" },
];

const items5 = [
  { d: "M7 9a5 5 0 0110 0c0 3-3 4-3 7a3 3 0 01-6 0" },
  { d: "M10 10a2 2 0 014 0" },
  { d: "M19 7c1 1.5 1 4.5 0 6M21 5c2 3 2 7 0 10" },
];

const items6 = [
  { text: "AI proposes · operators approve" },
  { text: "Start read-only" },
  { text: "Every action is logged" },
];

const items7 = [
  {
    label: "Assess",
    style: { height: "120px" } as CSSProperties,
    label2: "01",
    text: "Maturity assessment",
    text2: "Current · target level",
  },
  {
    label: "Connected",
    style: { height: "168px" } as CSSProperties,
    label2: "02",
    text: "Open connectivity",
    text2: "Connecting city sensors",
  },
  {
    label: "Digitized",
    style: { height: "216px" } as CSSProperties,
    label2: "03",
    text: "Digitizing operations",
    text2: "Ops · Energy",
  },
  {
    label: "Predictive",
    style: { height: "264px" } as CSSProperties,
    label2: "04",
    text: "Predictive city",
    text2: "AI vision · forecasting",
  },
];

export default function DXStandard() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-white md:py-40">
      <div
        aria-hidden="true"
        className="absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-brand/30 transform-gpu will-change-transform blur-[140px]"
      />
      <div className="wrap relative space-y-28 md:space-y-36">
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="reveal" style={{ transitionDelay: "0ms" }}>
              <p className="eyebrow text-white/60">Open Standard</p>
              <h2 className="h-section mt-5 whitespace-pre-line">
                {"One city model\nyou never rebuild for each department"}
              </h2>
              <p className="mt-5 whitespace-pre-line text-[clamp(16px,1.2vw,19px)] font-semibold text-[#67e8f9]">
                {"From small towns to metro regions,\none engine · one data layer · one standard."}
              </p>
            </div>
            <Link
              className="group inline-flex items-center gap-2 text-[15px] font-semibold text-white"
              href="/platform"
            >
              {"Explore the Atlas Platform"}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="reveal mt-14 grid gap-4 lg:grid-cols-[1fr_200px]" style={{ transitionDelay: "100ms" }}>
            <div className="relative rounded-[24px] border border-dashed border-[#67e8f9]/45 px-3 pb-3 pt-9 lg:rounded-none lg:border-0 lg:p-0">
              <p className="absolute -top-3 left-4 rounded-full bg-[#67e8f9] px-3 py-1 text-[12px] font-bold text-navy lg:hidden">
                Open standard · Same model, any city
              </p>
              <div className="grid grid-cols-3 gap-2 md:gap-3">
                {items.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center justify-end rounded-2xl border border-white/10 bg-white/[0.04] px-1.5 py-4 text-center md:px-3 md:py-5"
                  >
                    <svg
                      width={item.width}
                      height={item.height}
                      viewBox="0 0 48 48"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                      className="text-[#67e8f9]"
                      aria-hidden="true"
                    >
                      <path d="M4 42V22l10 6v-6l10 6v-6l10 6V8h8v34z" />
                      <path d="M10 36h4M20 36h4M30 36h4" />
                    </svg>
                    <p className="mt-3 whitespace-nowrap text-[13px] font-bold tracking-[-0.04em] md:text-[16px] md:tracking-normal">
                      {item.text}
                    </p>
                    <p className="text-[11px] font-semibold text-[#67e8f9] md:text-[13px]">{item.text2}</p>
                  </div>
                ))}
              </div>
              <div aria-hidden="true" className="grid h-10 grid-cols-3">
                {items2.map((item, i) => (
                  <span key={i} className="relative mx-auto h-full w-px bg-gradient-to-b from-white/10 to-white/40">
                    <span
                      className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#67e8f9] animate-[flow-down_1.8s_linear_infinite]"
                      style={item.style}
                    />
                  </span>
                ))}
              </div>
              <div className="rounded-2xl bg-gradient-to-r from-brand to-[#06b6d4] px-5 py-4 md:px-8 md:py-5">
                <p className="text-[18px] font-bold md:text-[22px]">Open-protocol engine</p>
                <p className="text-[13px] text-white/80 md:text-[14px]">One engine, any scale</p>
              </div>
              <div className="mt-2 rounded-2xl border border-[#06b6d4]/60 bg-[#06b6d4]/15 px-5 py-4 md:px-8 md:py-5">
                <p className="text-[18px] font-bold md:text-[22px]">Integration layer</p>
                <p className="text-[13px] text-white/75 md:text-[14px]">Same connection, any device</p>
              </div>
              <div aria-hidden="true" className="grid h-10 grid-cols-3">
                {items3.map((item, i) => (
                  <span key={i} className="relative mx-auto h-full w-px bg-gradient-to-b from-white/10 to-white/40">
                    <span
                      className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#67e8f9] animate-[flow-up_1.8s_linear_infinite]"
                      style={item.style}
                    />
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {items4.map((item, i) => (
                  <span
                    key={i}
                    className="rounded-xl bg-white/[0.06] py-2.5 text-center text-[13px] font-bold text-white/85 md:py-3 md:text-[15px]"
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="hidden rounded-2xl border border-dashed border-[#67e8f9]/50 p-6 lg:my-[150px] lg:flex lg:flex-col lg:justify-center lg:text-center">
              <div>
                <p className="text-[18px] font-bold md:text-[22px]">Open standard</p>
                <p className="mt-1 text-[13px] text-white/70 md:text-[14px]">Same model, any city</p>
                <p className="mt-3 text-[12px] text-white/45">
                  Shared models and delivery playbooks for assets, services and data
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="reveal" style={{ transitionDelay: "0ms" }}>
              <p className="eyebrow text-white/60">Philosophy</p>
              <h2 className="h-section mt-5 whitespace-pre-line">
                {"A city where AI learns\nfrom its best operators"}
              </h2>
              <p className="mt-5 whitespace-pre-line text-[clamp(16px,1.2vw,19px)] font-semibold text-[#67e8f9]">
                so planners, operators and citizens act on the same picture of the city.
              </p>
            </div>
          </div>
          <div className="reveal relative mt-14" style={{ transitionDelay: "100ms" }}>
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-[44px] hidden h-px bg-white/15 md:block"
            >
              <span className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[#67e8f9] shadow-[0_0_12px_#06b6d4] animate-[flow-x_3.6s_linear_infinite]" />
            </div>
            <ol className="relative grid gap-4 md:grid-cols-4">
              <li className="flex items-center gap-4 md:flex-col md:text-center">
                <span className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {items5.map((item, i) => (
                      <path key={i} d={item.d} />
                    ))}
                  </svg>
                </span>
                <div className="md:mt-5">
                  <p className="text-[12px] font-bold text-white/40">01</p>
                  <p className="text-[17px] font-bold md:text-[19px]">Operator intuition</p>
                  <p className="mt-1 text-[13px] text-white/60 md:text-[14px]">Spotting trouble before the alarms do</p>
                </div>
              </li>
              <li className="flex items-center gap-4 md:flex-col md:text-center">
                <span className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                    <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
                  </svg>
                </span>
                <div className="md:mt-5">
                  <p className="text-[12px] font-bold text-white/40">02</p>
                  <p className="text-[17px] font-bold md:text-[19px]">Twin record</p>
                  <p className="mt-1 text-[13px] text-white/60 md:text-[14px]">
                    Situation · decision · action · result
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-4 md:flex-col md:text-center">
                <span className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <ellipse cx="12" cy="6" rx="7" ry="3" />
                    <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
                    <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                  </svg>
                </span>
                <div className="md:mt-5">
                  <p className="text-[12px] font-bold text-white/40">03</p>
                  <p className="text-[17px] font-bold md:text-[19px]">AI training data</p>
                  <p className="mt-1 text-[13px] text-white/60 md:text-[14px]">Knowledge built on the standard</p>
                </div>
              </li>
              <li className="flex items-center gap-4 md:flex-col md:text-center">
                <span className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full border border-brand bg-brand">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 21V10l6 4V10l6 4V6l6 3v12z" />
                    <path d="M7 17h2M12 17h2M17 17h2" />
                  </svg>
                </span>
                <div className="md:mt-5">
                  <p className="text-[12px] font-bold text-white/40">04</p>
                  <p className="text-[17px] font-bold md:text-[19px]">A city that adapts on its own</p>
                  <p className="mt-1 text-[13px] text-white/60 md:text-[14px]">
                    The next shift and AI, working together
                  </p>
                </div>
              </li>
            </ol>
            <ul className="mt-12 flex flex-wrap justify-center gap-2">
              {items6.map((item, i) => (
                <li
                  key={i}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[13px] font-semibold text-white/85"
                >
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="reveal" style={{ transitionDelay: "0ms" }}>
              <p className="eyebrow text-white/60">lasting transformation</p>
              <h2 className="h-section mt-5 whitespace-pre-line">{"City transformation,\none open step at a time"}</h2>
              <p className="mt-5 whitespace-pre-line text-[clamp(16px,1.2vw,19px)] font-semibold text-[#67e8f9]">
                Atlas maturity model: Connected → Digitized → Predictive → Autonomous
              </p>
            </div>
          </div>
          <div className="reveal mt-14" style={{ transitionDelay: "100ms" }}>
            <ol className="grid grid-cols-5 items-end gap-2 md:gap-3">
              {items7.map((item, i) => (
                <li key={i} className="flex flex-col">
                  <span className="mb-3 w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold md:text-[12px] bg-brand">
                    {item.label}
                  </span>
                  <div
                    className="relative flex flex-col justify-end rounded-t-2xl border-t-2 border-[#67e8f9] bg-gradient-to-b from-[#06b6d4]/35 to-[#06b6d4]/5 p-3 md:p-5"
                    style={item.style}
                  >
                    <span className="absolute right-3 top-3 text-[11px] font-bold text-white/35 md:text-[13px]">
                      {item.label2}
                    </span>
                    <p className="text-[13px] font-bold leading-snug md:text-[18px]">{item.text}</p>
                    <p className="mt-1 hidden text-[13px] text-white/60 md:block">{item.text2}</p>
                  </div>
                </li>
              ))}
              <li className="flex flex-col">
                <span className="mb-3 w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold md:text-[12px] bg-white text-navy">
                  Autonomous
                </span>
                <div
                  className="relative flex flex-col justify-end rounded-t-2xl border-t-2 border-[#67e8f9] bg-gradient-to-b from-[#06b6d4]/35 to-[#06b6d4]/5 p-3 md:p-5"
                  style={{ height: "312px" }}
                >
                  <span className="absolute right-3 top-3 text-[11px] font-bold text-white/35 md:text-[13px]">05</span>
                  <p className="text-[13px] font-bold leading-snug md:text-[18px]">Autonomous city</p>
                  <p className="mt-1 hidden text-[13px] text-white/60 md:block">Living twin · approval-based control</p>
                </div>
              </li>
            </ol>
            <div aria-hidden="true" className="mt-3 flex items-center gap-2 text-[12px] font-semibold text-white/50">
              <span className="h-px flex-1 bg-gradient-to-r from-white/5 to-[#67e8f9]" />
              {"Toward an autonomous city"}
              <span aria-hidden="true">→</span>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                className="rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-navy hover:bg-brand-soft"
                href="/funding"
              >
                Fund your twin with the Smart City Challenge
              </Link>
              <Link
                className="rounded-full border border-white/40 px-7 py-3.5 text-[15px] font-bold text-white hover:bg-white hover:text-navy"
                href="/contact?type=city-maturity#contact"
              >
                Score your city’s maturity
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
