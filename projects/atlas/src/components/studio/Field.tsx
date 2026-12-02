/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

const items = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    src: "/media/atlas/studio-1.jpg",
    alt: "Future City Lab in middle schools",
    text: "School",
    text2: "Future City Lab in middle schools",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    src: "/media/atlas/studio-2.jpg",
    alt: "Students redesigning their street in VR",
    text: "School",
    text2: "Students redesigning their street in VR",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    src: "/media/atlas/studio-3.jpg",
    alt: "Students testing a bike-lane plan",
    text: "School",
    text2: "Students testing a bike-lane plan",
  },
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    src: "/media/atlas/studio-4.jpg",
    alt: "Town-hall pop-up consultation",
    text: "Town hall",
    text2: "Town-hall pop-up consultation",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    src: "/media/atlas/studio-5.jpg",
    alt: "Pop-up consultations in libraries and town halls",
    text: "Public consultation sessions",
    text2: "Pop-up consultations in libraries and town halls",
  },
  {
    style: { transitionDelay: "160ms" } as CSSProperties,
    src: "/media/atlas/studio-6.jpg",
    alt: "Library planning table session",
    text: "Library",
    text2: "Library planning table session",
  },
];

export default function Field() {
  return (
    <section id="field" className="scroll-mt-40 bg-white pb-24 md:pb-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">In the Community</p>
            <h2 className="h-section mt-4 whitespace-pre-line">
              {"In schools, libraries and town halls,\nresidents shape the plan by walking it"}
            </h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              120+ schools in the Future City Lab and 30+ pop-up consultations a year — content, headsets and
              facilitation included
            </p>
          </div>
        </div>
        <ul className="mx-auto mt-10 grid max-w-[1040px] grid-cols-2 gap-3 md:grid-cols-3">
          {items.map((item, i) => (
            <li key={i} className="reveal group relative overflow-hidden rounded-[16px] bg-surface" style={item.style}>
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="aspect-[3/2] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-white md:p-4 md:pt-10">
                <p className="text-[11px] font-semibold text-white/70 md:text-[12px]">{item.text}</p>
                <p className="text-[13px] font-bold leading-snug md:text-[14px]">{item.text2}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
