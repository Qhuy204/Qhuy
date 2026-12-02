import type { CSSProperties } from "react";

const items = [
  { style: { animationDelay: "150ms" } as CSSProperties, label: "THE LIVING TWIN" },
  { style: { animationDelay: "290ms" } as CSSProperties, label: "FOR EVERY" },
  { style: { animationDelay: "430ms" } as CSSProperties, label: "CITY" },
];

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-navy text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover object-[50%_50%] md:object-[65%_50%]"
        poster="/media/atlas/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source
          src="/media/atlas/hero-portrait.mp4"
          media="(max-width: 767px) and (orientation: portrait)"
          type="video/mp4"
        />
        <source src="/media/atlas/hero-720.mp4" media="(max-width: 1023px)" type="video/mp4" />
        <source src="/media/atlas/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-transparent via-40% to-navy/95 md:from-navy/50 md:via-50% md:to-navy/70" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-navy/85 via-navy/35 to-transparent md:block" />
      <div className="wrap relative flex h-full flex-col justify-end pb-28 pt-20 md:justify-center md:pb-0">
        <h1 className="h-display text-white/95" aria-label="Atlas — The Living Twin for Every City">
          <span className="sr-only">{"Atlas —"}</span>
          {items.map((item, i) => (
            <span key={i} className="hero-line block" style={item.style}>
              {item.label}
            </span>
          ))}
        </h1>
        <div className="hero-line mt-6 max-w-2xl md:mt-14" style={{ animationDelay: "700ms" }}>
          <p className="text-[clamp(20px,2vw,30px)] font-bold leading-snug tracking-[-0.03em]">
            Every street, sensor and service in one living 3D model
          </p>
          <p className="mt-3 text-[clamp(15px,1.15vw,18px)] leading-relaxed text-white/75">
            Atlas unifies mobility, energy and asset data,
            <br />
            so planners, operators and citizens act on the same picture of the city.
          </p>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] text-white/70 md:bottom-8">
        SCROLL
        <span className="relative h-8 w-[18px] rounded-full border border-white/50">
          <span
            className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-white"
            style={{ animation: "scroll-dot 1.8s infinite" }}
          />
        </span>
      </div>
    </section>
  );
}
