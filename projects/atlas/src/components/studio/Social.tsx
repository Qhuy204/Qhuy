/* eslint-disable @next/next/no-img-element */
"use client";

import { memo, useRef } from "react";
import { CheckIcon } from "@/components/layout/icons";
import { mixTone, useActiveInView, useStickySteps } from "@/lib/scrollSteps";

type CardIcon = "school" | "home" | "heart" | "shield";
type Card = {
  id: string;
  tone: string;
  icon: CardIcon;
  title: string;
  body: string;
  stats: { v: string; l: string }[];
  points: string[];
  illust: string;
};

const cards: Card[] = [
  {
    id: "equity",
    tone: "#0d5b55",
    icon: "school",
    title: "Planning literacy for every student",
    body: "Students learn how cities work by redesigning their own neighborhood in 3D",
    stats: [
      { v: "121+", l: "Schools" },
      { v: "30+", l: "Public consultation sessions" },
    ],
    points: ["Future City Lab in middle schools", "Teacher toolkit with lesson plans"],
    illust: "/media/atlas/diorama-1.png",
  },
  {
    id: "care",
    tone: "#0e5a7a",
    icon: "home",
    title: "Public Consultation",
    body: "Pop-up XR consultations that bring the plan to where residents already are",
    stats: [
      { v: "18", l: "Residents per session" },
      { v: "3×", l: "More feedback than hearings" },
    ],
    points: [
      "Walk-through of proposed streets, parks and buildings",
      "Live comment pins on the 3D model",
      "Pop-up consultations in libraries and town halls",
    ],
    illust: "/media/atlas/diorama-2.png",
  },
  {
    id: "inclusion",
    tone: "#3b2f7a",
    icon: "heart",
    title: "Accessible Engagement",
    body: "Seated, guided and multilingual sessions for seniors and residents with disabilities",
    stats: [
      { v: "12", l: "Languages supported" },
      { v: "Seated", l: "Low-motion VR mode" },
    ],
    points: [
      "Guided sessions in senior and community centers",
      "Audio description and captioned walk-throughs",
      "Large-print planning tables",
    ],
    illust: "/media/atlas/diorama-4.png",
  },
  {
    id: "safety",
    tone: "#1d4255",
    icon: "shield",
    title: "Preparedness",
    body: "Flood, fire and evacuation scenarios residents can rehearse",
    stats: [
      { v: "VR", l: "Evacuation drills" },
      { v: "Live", l: "Flood-level simulation" },
    ],
    points: [
      "High-rise evacuation drills with the fire department",
      "Street-by-street flood visualizations",
      "Heritage walk-throughs of the historic harbor",
    ],
    illust: "/media/atlas/diorama-3.png",
  },
];

function Icon({ name }: { name: CardIcon }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "home")
    return (
      <svg {...props}>
        <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" />
      </svg>
    );
  if (name === "heart")
    return (
      <svg {...props}>
        <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
      </svg>
    );
  if (name === "shield")
    return (
      <svg {...props}>
        <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  return (
    <svg {...props}>
      <path d="M3 10l9-5 9 5-9 5z" />
      <path d="M7 12v4c0 1.5 2.2 3 5 3s5-1.5 5-3v-4" />
      <path d="M21 10v5" />
    </svg>
  );
}

const Heading = memo(function Heading() {
  return (
    <div>
      <p className="eyebrow text-white/70">Civic Impact</p>
      <h2 className="mt-3 text-[clamp(26px,2.6vw,40px)] font-bold leading-[1.25] tracking-[-0.035em]">
        So every resident
        <br />
        can see the plan
      </h2>
    </div>
  );
});

const CardView = memo(function CardView({ card, index, total }: { card: Card; index: number; total: number }) {
  return (
    <div className="grid h-full items-center gap-6 rounded-[28px] border border-white/15 bg-white/[0.08] p-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:p-10">
      <div>
        <p className="flex items-center gap-3 text-[13px] font-semibold text-white/70">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <Icon name={card.icon} />
          </span>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          <img
            src={card.illust}
            alt=""
            aria-hidden
            loading="lazy"
            className="ml-auto h-16 w-16 rounded-full bg-white/95 object-contain p-1.5 md:hidden"
          />
        </p>
        <h3 className="mt-4 text-[clamp(26px,2.6vw,40px)] font-bold tracking-[-0.035em]">{card.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/75 md:text-[17px]">{card.body}</p>
        <dl className="mt-6 grid grid-cols-2 gap-2">
          {card.stats.map((s) => (
            <div key={s.l} className="rounded-2xl bg-white/10 px-4 py-3">
              <dd
                className={`font-extrabold tracking-[-0.03em] ${/^[0-9]/.test(s.v) ? "text-[28px] md:text-[34px]" : "text-[16px] md:text-[19px]"}`}
              >
                {s.v}
              </dd>
              <dt className="mt-0.5 text-[12px] font-semibold text-white/65">{s.l}</dt>
            </div>
          ))}
        </dl>
        <ul className="mt-5 space-y-2">
          {card.points.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2.5 text-[14px] font-semibold text-white/90 md:text-[15px]"
            >
              <CheckIcon />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <figure className="relative hidden h-full max-h-[360px] items-center justify-center md:flex">
        <span
          aria-hidden
          className="absolute aspect-square h-[92%] rounded-full bg-white/95 shadow-[0_40px_80px_rgba(0,0,0,.25)]"
        />
        <img
          src={card.illust}
          alt=""
          aria-hidden
          loading="lazy"
          className="iso-float relative h-[78%] w-auto object-contain"
        />
      </figure>
    </div>
  );
});

function SocialMobile() {
  const { active, bind } = useActiveInView(cards.length);
  return (
    <section
      className="py-20 text-white transition-[background-color] duration-[900ms] ease-out motion-reduce:transition-none lg:hidden"
      style={{ backgroundColor: cards[active].tone }}
    >
      <div className="wrap">
        <Heading />
        <div className="mt-8 space-y-5">
          {cards.map((card, i) => (
            <div key={card.id} {...bind(i)}>
              <CardView card={card} index={i} total={cards.length} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Social() {
  const ref = useRef<HTMLElement>(null);
  const total = cards.length;
  const { active, pos, still, goTo } = useStickySteps(ref, total);

  if (still) {
    return (
      <div id="social" className="scroll-mt-20">
        <SocialMobile />
        <section className="hidden bg-navy py-24 text-white lg:block">
          <div className="wrap space-y-6">
            <Heading />
            {cards.map((card, i) => (
              <div key={card.id} className="rounded-[28px] p-8 md:p-12" style={{ background: card.tone }}>
                <CardView card={card} index={i} total={total} />
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const tone = mixTone(
    cards.map((c) => c.tone),
    pos,
  );

  return (
    <div id="social" className="scroll-mt-20">
      <SocialMobile />
      <section
        ref={ref}
        className="relative hidden lg:block"
        style={{ height: `calc(${85 * total}svh + 100svh)`, background: tone }}
      >
        <div
          className="sticky top-0 flex h-[100svh] min-h-[640px] items-center overflow-hidden text-white"
          style={{ backgroundColor: tone }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] transform-gpu rounded-full bg-white/10 blur-[120px] will-change-transform"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-48 -left-32 h-[480px] w-[480px] transform-gpu rounded-full bg-black/20 blur-[120px] will-change-transform"
          />
          <div className="wrap relative grid w-full gap-8 pt-28 md:pt-32 lg:grid-cols-[280px_1fr] lg:gap-16">
            <div>
              <Heading />
              <ol className="no-scrollbar mt-6 flex gap-5 overflow-x-auto lg:mt-12 lg:flex-col lg:gap-0 lg:overflow-visible">
                {cards.map((card, i) => (
                  <li key={card.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === active}
                      className={`flex items-center gap-3 border-b-2 py-2 text-left text-[13px] font-semibold transition-colors lg:w-full lg:border-b lg:border-white/15 lg:py-4 lg:text-[15px] ${i === active ? "border-white text-white" : "border-transparent text-white/50 hover:text-white/80"}`}
                    >
                      <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {card.title}
                      <span
                        aria-hidden
                        className={`ml-auto hidden h-1.5 w-1.5 rounded-full bg-white transition-opacity lg:block ${i === active ? "opacity-100" : "opacity-0"}`}
                      />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative h-[460px] md:h-[440px]">
              {cards.map((card, i) => (
                <article
                  key={card.id}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,transform,visibility] ease-[cubic-bezier(.45,0,.25,1)] ${i === active ? "visible translate-y-0 opacity-100 delay-150 duration-[1300ms]" : i < active ? "invisible -translate-y-5 opacity-0 duration-[900ms]" : "invisible translate-y-6 opacity-0 duration-[900ms]"}`}
                >
                  <CardView card={card} index={i} total={total} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
