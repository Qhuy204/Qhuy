import Link from "next/link";

const items = [{ x: "20" }, { x: "42" }, { x: "64" }];

const items2 = [
  { x: "20", y: "10", width: "56", height: "76", rx: "10", fill: "url(#g-survey)" },
  { x: "32", y: "28", width: "32", height: "5", rx: "2.5", fill: "#fff" },
  { x: "32", y: "44", width: "32", height: "5", rx: "2.5", fill: "#fff" },
  { x: "32", y: "60", width: "18", height: "5", rx: "2.5", fill: "#fff" },
];

export default function ContactCards() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <Link
          className="group flex flex-col rounded-[24px] bg-surface p-7 transition-colors hover:bg-brand-soft md:p-8"
          href="/contact?type=platform#contact"
        >
          <svg viewBox="0 0 96 96" className="h-14 w-14 shrink-0 md:h-16 md:w-16" aria-hidden="true">
            <defs>
              <linearGradient id="g-city" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5eead4" />
                <stop offset="1" stopColor="#0891b2" />
              </linearGradient>
            </defs>
            <path d="M10 84V50h16V32h20v18h14V22h22v62z" fill="url(#g-city)" />
            {items.map((item, i) => (
              <rect key={i} x={item.x} y="66" width="10" height="8" rx="2" fill="#fff" />
            ))}
          </svg>
          <h3 className="mt-6 text-[clamp(19px,1.45vw,23px)] font-bold tracking-[-0.03em]">Platform Inquiry</h3>
          <p className="mt-2.5 whitespace-pre-line text-[14px] leading-relaxed text-muted">
            {"Planning a city twin?\nTalk 1:1 with our urban data team."}
          </p>
          <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-semibold text-brand">
            {"Get started"}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
        <Link
          className="group flex flex-col rounded-[24px] bg-surface p-7 transition-colors hover:bg-brand-soft md:p-8"
          href="/contact?type=partner#contact"
        >
          <svg viewBox="0 0 96 96" className="h-14 w-14 shrink-0 md:h-16 md:w-16" aria-hidden="true">
            <defs>
              <linearGradient id="g-edu" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5eead4" />
                <stop offset="1" stopColor="#0891b2" />
              </linearGradient>
            </defs>
            <path d="M48 16L8 36l40 20 40-20z" fill="url(#g-edu)" />
            <path d="M24 46v18c12 9 36 9 48 0V46L48 58z" fill="url(#g-edu)" opacity=".7" />
            <rect x="82" y="36" width="4" height="26" rx="2" fill="#0891b2" />
          </svg>
          <h3 className="mt-6 text-[clamp(19px,1.45vw,23px)] font-bold tracking-[-0.03em]">Partnership Proposal</h3>
          <p className="mt-2.5 whitespace-pre-line text-[14px] leading-relaxed text-muted">
            {"We build open city standards with\nmobility operators, utilities and universities."}
          </p>
          <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-semibold text-brand">
            {"Get started"}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
        <Link
          className="group flex flex-col rounded-[24px] bg-surface p-7 transition-colors hover:bg-brand-soft md:p-8"
          href="/contact?type=city-maturity#contact"
        >
          <svg viewBox="0 0 96 96" className="h-14 w-14 shrink-0 md:h-16 md:w-16" aria-hidden="true">
            <defs>
              <linearGradient id="g-survey" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5eead4" />
                <stop offset="1" stopColor="#0891b2" />
              </linearGradient>
            </defs>
            {items2.map((item, i) => (
              <rect
                key={i}
                x={item.x}
                y={item.y}
                width={item.width}
                height={item.height}
                rx={item.rx}
                fill={item.fill}
              />
            ))}
          </svg>
          <h3 className="mt-6 text-[clamp(19px,1.45vw,23px)] font-bold tracking-[-0.03em]">City Maturity Survey</h3>
          <p className="mt-2.5 whitespace-pre-line text-[14px] leading-relaxed text-muted">
            {"Score your city’s digital maturity in 5 minutes\nand get a tailored roadmap."}
          </p>
          <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-semibold text-brand">
            {"Get started"}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
        <Link
          className="group flex flex-col rounded-[24px] bg-surface p-7 transition-colors hover:bg-brand-soft md:p-8"
          href="/company#location"
        >
          <svg viewBox="0 0 96 96" className="h-14 w-14 shrink-0 md:h-16 md:w-16" aria-hidden="true">
            <defs>
              <linearGradient id="g-pin" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5eead4" />
                <stop offset="1" stopColor="#0891b2" />
              </linearGradient>
            </defs>
            <path d="M48 88S20 62 20 40a28 28 0 0156 0c0 22-28 48-28 48z" fill="url(#g-pin)" />
            <circle cx="48" cy="40" r="10" fill="#fff" />
          </svg>
          <h3 className="mt-6 text-[clamp(19px,1.45vw,23px)] font-bold tracking-[-0.03em]">Locations</h3>
          <p className="mt-2.5 whitespace-pre-line text-[14px] leading-relaxed text-muted">
            {"Visit our Northbay HQ\nor the Atlas Studio in Calder."}
          </p>
          <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14px] font-semibold text-brand">
            {"Get started"}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
