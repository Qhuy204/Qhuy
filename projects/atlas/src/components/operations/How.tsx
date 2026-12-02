import type { CSSProperties } from "react";

const items = [
  {
    style: {
      position: "absolute",
      inset: "-6px",
      borderRadius: "8px",
      background: "rgba(0,0,0,.28)",
      filter: "blur(8px)",
      transform: "translate3d(6px,6px,0.5px)",
    } as CSSProperties,
  },
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "60px",
      height: "60px",
      background: "color-mix(in srgb, #ffffff 62%, white)",
      transform: "translateZ(56px)",
      boxShadow: "0 0 30px 6px color-mix(in srgb, #ffffff 70%, transparent)",
    } as CSSProperties,
  },
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "4px",
      width: "60px",
      height: "56px",
      background: "#ffffff",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
  },
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "60px",
      height: "56px",
      background: "#ffffff",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
  },
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "4px",
      top: "0",
      width: "56px",
      height: "60px",
      background: "color-mix(in srgb, #ffffff 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
  },
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "56px",
      height: "60px",
      background: "color-mix(in srgb, #ffffff 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
  },
];

const items2 = [
  {
    style: {
      position: "absolute",
      left: "135px",
      top: "27px",
      width: "30px",
      height: "30px",
      transformStyle: "preserve-3d",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 62%, white)",
      transform: "translateZ(26px)",
    } as CSSProperties,
    style3: { position: "absolute", inset: "0", background: "white", animationDelay: "0s" } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "4px",
      width: "30px",
      height: "26px",
      background: "#22c3dd",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "26px",
      background: "#22c3dd",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "4px",
      top: "0",
      width: "26px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "26px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "15px",
      top: "15px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(32px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "1",
  },
  {
    style: {
      position: "absolute",
      left: "237.7141037598766px",
      top: "101.62616460750567px",
      width: "30px",
      height: "30px",
      transformStyle: "preserve-3d",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 62%, white)",
      transform: "translateZ(34px)",
    } as CSSProperties,
    style3: { position: "absolute", inset: "0", background: "white", animationDelay: "0.4s" } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "-4px",
      width: "30px",
      height: "34px",
      background: "#22c3dd",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "34px",
      background: "#22c3dd",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "-4px",
      top: "0",
      width: "34px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "34px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "15px",
      top: "15px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(40px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "2",
  },
  {
    style: {
      position: "absolute",
      left: "198.4808072475871px",
      top: "222.37383539249433px",
      width: "30px",
      height: "30px",
      transformStyle: "preserve-3d",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 62%, white)",
      transform: "translateZ(26px)",
    } as CSSProperties,
    style3: { position: "absolute", inset: "0", background: "white", animationDelay: "0.8s" } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "4px",
      width: "30px",
      height: "26px",
      background: "#22c3dd",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "26px",
      background: "#22c3dd",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "4px",
      top: "0",
      width: "26px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "26px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "15px",
      top: "15px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(32px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "3",
  },
  {
    style: {
      position: "absolute",
      left: "71.51919275241292px",
      top: "222.37383539249433px",
      width: "30px",
      height: "30px",
      transformStyle: "preserve-3d",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 62%, white)",
      transform: "translateZ(34px)",
    } as CSSProperties,
    style3: {
      position: "absolute",
      inset: "0",
      background: "white",
      animationDelay: "1.2000000000000002s",
    } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "-4px",
      width: "30px",
      height: "34px",
      background: "#22c3dd",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "34px",
      background: "#22c3dd",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "-4px",
      top: "0",
      width: "34px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "34px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "15px",
      top: "15px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(40px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "4",
  },
  {
    style: {
      position: "absolute",
      left: "32.28589624012341px",
      top: "101.6261646075057px",
      width: "30px",
      height: "30px",
      transformStyle: "preserve-3d",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 62%, white)",
      transform: "translateZ(26px)",
    } as CSSProperties,
    style3: { position: "absolute", inset: "0", background: "white", animationDelay: "1.6s" } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "4px",
      width: "30px",
      height: "26px",
      background: "#22c3dd",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "30px",
      height: "26px",
      background: "#22c3dd",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "4px",
      top: "0",
      width: "26px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "26px",
      height: "30px",
      background: "color-mix(in srgb, #22c3dd 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "15px",
      top: "15px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(32px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "5",
  },
];

const items3 = [
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    label: "01",
    text: "Intake",
    text2: "Citizen reports, sensor alerts and planned inspections arrive in one queue, de-duplicated and geolocated.",
    text3: "Intake",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    label: "02",
    text: "Dispatch",
    text2:
      "Jobs are prioritized by risk and routed to the nearest crew.\nCrews see the job, the asset and the safety notes on screen.",
    text3: "Work orders · safety notes",
  },
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    label: "03",
    text: "Sensor-raised tickets",
    text2: "Progress, photos and parts flow back from the field app in real time; sensors confirm when the fix holds.",
    text3: "Live job status",
  },
  {
    style: { transitionDelay: "80ms" } as CSSProperties,
    label: "04",
    text: "Asset history",
    text2:
      "Each job is linked to the asset, its location and its past repairs, so recurring problems are easy to trace.",
    text3: "Asset records · repair history",
  },
  {
    style: { transitionDelay: "0ms" } as CSSProperties,
    label: "05",
    text: "Analyze · Improve",
    text2: "We analyze response times, repeat failures and backlog, and feed them into next season’s maintenance plan.",
    text3: "SLA · capital planning",
  },
];

export default function How() {
  return (
    <section id="how" className="relative scroll-mt-40 overflow-clip bg-navy py-24 text-white md:py-36">
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-brand/30 transform-gpu will-change-transform blur-[140px]"
      />
      <div className="wrap relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-white/70">How We Deliver</p>
            <h2 className="h-section mt-4 whitespace-pre-line text-white">
              {"An operations center that loops\nfrom request to improvement"}
            </h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-white/70">
              {"Five steps run in a cycle.\nWhat you learn feeds back into the next maintenance plan."}
            </p>
          </div>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="lg:sticky lg:top-36 lg:h-fit">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 md:p-6">
              <div
                className="relative flex h-[300px] w-full items-center justify-center md:h-[340px]"
                style={{ perspective: "1600px" }}
              >
                <div
                  className="iso-float scale-[0.82] sm:scale-95 md:scale-100"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "300px",
                      height: "300px",
                      transformStyle: "preserve-3d",
                      transform: "rotateX(58deg) rotateZ(-42deg)",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: "22px",
                        top: "22px",
                        width: "256px",
                        height: "256px",
                        borderRadius: "50%",
                        background: "rgba(255,255,255,.06)",
                        boxShadow: "inset 0 0 0 1px rgba(255,255,255,.14)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: "42px",
                        top: "42px",
                        width: "216px",
                        height: "216px",
                        borderRadius: "50%",
                        border: "2px dashed rgba(255,255,255,.35)",
                        transform: "translateZ(1px)",
                      }}
                    />
                    <div
                      className="iso-spin"
                      style={{
                        position: "absolute",
                        left: "42px",
                        top: "42px",
                        width: "216px",
                        height: "216px",
                        transform: "translateZ(2px)",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "101px",
                          top: "-7px",
                          width: "14px",
                          height: "14px",
                          borderRadius: "9px",
                          background: "#fff",
                          boxShadow: "0 0 18px 4px rgba(255,255,255,.8)",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        left: "120px",
                        top: "120px",
                        width: "60px",
                        height: "60px",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {items.map((item, i) => (
                        <div key={i} style={item.style} />
                      ))}
                      <div
                        style={{
                          position: "absolute",
                          left: "30px",
                          top: "30px",
                          width: "0",
                          height: "0",
                          transformStyle: "preserve-3d",
                          transform: "translateZ(64px) rotateZ(42deg) rotateX(-58deg)",
                        }}
                      >
                        <div style={{ position: "absolute", left: "0", bottom: "0", transform: "translateX(-50%)" }}>
                          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold shadow-[0_6px_16px_rgba(0,0,0,.25)] md:text-[12px] bg-white text-navy ring-2 ring-white/60">
                            Operations
                          </span>
                        </div>
                      </div>
                    </div>
                    {items2.map((item, i) => (
                      <div key={i} style={item.style}>
                        <div
                          style={{
                            position: "absolute",
                            inset: "-6px",
                            borderRadius: "8px",
                            background: "rgba(0,0,0,.28)",
                            filter: "blur(8px)",
                            transform: "translate3d(6px,6px,0.5px)",
                          }}
                        />
                        <div style={item.style2}>
                          <span className="iso-pulse" style={item.style3} />
                        </div>
                        <div style={item.style4} />
                        <div style={item.style5} />
                        <div style={item.style6} />
                        <div style={item.style7} />
                        <div style={item.style8}>
                          <div style={{ position: "absolute", left: "0", bottom: "0", transform: "translateX(-50%)" }}>
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold shadow-[0_6px_16px_rgba(0,0,0,.25)] md:text-[12px] bg-white/95 text-navy">
                              <span className="flex items-center justify-center rounded-full bg-navy text-white h-5 w-5 text-[11px]">
                                {item.label}
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {items3.map((item, i) => (
              <li
                key={i}
                className="reveal flex flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-5"
                style={item.style}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-bold">
                    {item.label}
                  </span>
                  <p className="text-[17px] font-bold tracking-[-0.02em]">{item.text}</p>
                </div>
                <p className="mt-3 whitespace-pre-line text-[14px] leading-relaxed text-white/75">{item.text2}</p>
                <p className="mt-auto pt-4 text-[12px] font-semibold text-[#b6f1fb]">
                  <span className="mr-1.5 text-white/45">Deliverables</span>
                  {item.text3}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
