import type { CSSProperties } from "react";

const items = [
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "198px",
      width: "210px",
      height: "12px",
      background: "#06b6d4",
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
      width: "210px",
      height: "12px",
      background: "#06b6d4",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
  },
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "198px",
      top: "0",
      width: "12px",
      height: "210px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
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
      width: "12px",
      height: "210px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
  },
];

const items2 = [
  {
    style: {
      position: "absolute",
      left: "56px",
      top: "56px",
      width: "188px",
      height: "188px",
      transformStyle: "preserve-3d",
      transform: "translateZ(30px)",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "188px",
      height: "188px",
      background: "color-mix(in srgb, #06b6d4 62%, white)",
      transform: "translateZ(12px)",
      opacity: "0.94",
    } as CSSProperties,
    style3: { position: "absolute", inset: "0", background: "white", animationDelay: "0.45s" } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "176px",
      width: "188px",
      height: "12px",
      background: "#06b6d4",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "188px",
      height: "12px",
      background: "#06b6d4",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "176px",
      top: "0",
      width: "12px",
      height: "188px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "12px",
      height: "188px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "-4px",
      top: "159.79999999999998px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(14px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "2",
    label2: "Open connectivity",
  },
  {
    style: {
      position: "absolute",
      left: "67px",
      top: "67px",
      width: "166px",
      height: "166px",
      transformStyle: "preserve-3d",
      transform: "translateZ(60px)",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "166px",
      height: "166px",
      background: "color-mix(in srgb, #06b6d4 62%, white)",
      transform: "translateZ(12px)",
      opacity: "0.94",
    } as CSSProperties,
    style3: { position: "absolute", inset: "0", background: "white", animationDelay: "0.9s" } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "154px",
      width: "166px",
      height: "12px",
      background: "#06b6d4",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "166px",
      height: "12px",
      background: "#06b6d4",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "154px",
      top: "0",
      width: "12px",
      height: "166px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "12px",
      height: "166px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "-4px",
      top: "141.1px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(14px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "3",
    label2: "Open city data model",
  },
  {
    style: {
      position: "absolute",
      left: "78px",
      top: "78px",
      width: "144px",
      height: "144px",
      transformStyle: "preserve-3d",
      transform: "translateZ(90px)",
    } as CSSProperties,
    style2: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "144px",
      height: "144px",
      background: "color-mix(in srgb, #06b6d4 62%, white)",
      transform: "translateZ(12px)",
      opacity: "0.94",
    } as CSSProperties,
    style3: { position: "absolute", inset: "0", background: "white", animationDelay: "1.35s" } as CSSProperties,
    style4: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "132px",
      width: "144px",
      height: "12px",
      background: "#06b6d4",
      transformOrigin: "bottom",
      transform: "rotateX(-90deg)",
    } as CSSProperties,
    style5: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "144px",
      height: "12px",
      background: "#06b6d4",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
    style6: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "132px",
      top: "0",
      width: "12px",
      height: "144px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
      transformOrigin: "right",
      transform: "rotateY(90deg)",
    } as CSSProperties,
    style7: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "0",
      width: "12px",
      height: "144px",
      background: "color-mix(in srgb, #06b6d4 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
    style8: {
      position: "absolute",
      left: "-4px",
      top: "122.39999999999999px",
      width: "0",
      height: "0",
      transformStyle: "preserve-3d",
      transform: "translateZ(14px) rotateZ(42deg) rotateX(-58deg)",
    } as CSSProperties,
    label: "4",
    label2: "3D city twin",
  },
];

const items3 = [
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "0",
      top: "110px",
      width: "122px",
      height: "12px",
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
      width: "122px",
      height: "12px",
      background: "#ffffff",
      transformOrigin: "top",
      transform: "rotateX(90deg)",
    } as CSSProperties,
  },
  {
    style: {
      position: "absolute",
      backfaceVisibility: "hidden",
      left: "110px",
      top: "0",
      width: "12px",
      height: "122px",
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
      width: "12px",
      height: "122px",
      background: "color-mix(in srgb, #ffffff 68%, black)",
      transformOrigin: "left",
      transform: "rotateY(-90deg)",
    } as CSSProperties,
  },
];

const items4 = [
  { label: "4", label2: "3D city twin", label3: "Live conditions on 3D streets that match the real city" },
  {
    label: "3",
    label2: "Open city data model",
    label3: "City · district · asset · feed organized on one open model",
  },
  {
    label: "2",
    label2: "Open connectivity",
    label3: "An open-protocol engine ingests every feed the same way, whatever the vendor",
  },
  { label: "1", label2: "Field devices", label3: "Signals · transit · sensors · cameras · meters" },
];

export default function Twin() {
  return (
    <section id="twin" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div
          className="reveal order-2 overflow-hidden rounded-[28px] bg-navy p-4 md:p-8 lg:order-1"
          style={{ transitionDelay: "0ms" }}
        >
          <div
            className="relative flex h-[300px] w-full items-center justify-center md:h-[340px]"
            style={{ perspective: "1600px" }}
          >
            <div className="iso-float scale-[0.82] sm:scale-95 md:scale-100" style={{ transformStyle: "preserve-3d" }}>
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
                    left: "45px",
                    top: "45px",
                    width: "210px",
                    height: "210px",
                    transformStyle: "preserve-3d",
                  }}
                >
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
                  <div
                    style={{
                      position: "absolute",
                      backfaceVisibility: "hidden",
                      left: "0",
                      top: "0",
                      width: "210px",
                      height: "210px",
                      background: "color-mix(in srgb, #06b6d4 62%, white)",
                      transform: "translateZ(12px)",
                      opacity: "0.94",
                    }}
                  >
                    <span
                      className="iso-pulse"
                      style={{ position: "absolute", inset: "0", background: "white", animationDelay: "0s" }}
                    />
                  </div>
                  {items.map((item, i) => (
                    <div key={i} style={item.style} />
                  ))}
                  <div
                    style={{
                      position: "absolute",
                      left: "-4px",
                      top: "178.5px",
                      width: "0",
                      height: "0",
                      transformStyle: "preserve-3d",
                      transform: "translateZ(14px) rotateZ(42deg) rotateX(-58deg)",
                    }}
                  >
                    <div style={{ position: "absolute", left: "0", bottom: "0", transform: "translateX(-50%)" }}>
                      <span className="block -translate-x-1/2">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold shadow-[0_6px_16px_rgba(0,0,0,.25)] md:text-[12px] bg-white/95 text-navy">
                          <span className="flex items-center justify-center rounded-full bg-navy text-white h-4 w-4 text-[9px]">
                            1
                          </span>
                          Field devices
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                {items2.map((item, i) => (
                  <div key={i} style={item.style}>
                    <div style={item.style2}>
                      <span className="iso-pulse" style={item.style3} />
                    </div>
                    <div style={item.style4} />
                    <div style={item.style5} />
                    <div style={item.style6} />
                    <div style={item.style7} />
                    <div style={item.style8}>
                      <div style={{ position: "absolute", left: "0", bottom: "0", transform: "translateX(-50%)" }}>
                        <span className="block -translate-x-1/2">
                          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold shadow-[0_6px_16px_rgba(0,0,0,.25)] md:text-[12px] bg-white/95 text-navy">
                            <span className="flex items-center justify-center rounded-full bg-navy text-white h-4 w-4 text-[9px]">
                              {item.label}
                            </span>
                            {item.label2}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    position: "absolute",
                    left: "89px",
                    top: "89px",
                    width: "122px",
                    height: "122px",
                    transformStyle: "preserve-3d",
                    transform: "translateZ(120px)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      backfaceVisibility: "hidden",
                      left: "0",
                      top: "0",
                      width: "122px",
                      height: "122px",
                      background: "color-mix(in srgb, #ffffff 62%, white)",
                      transform: "translateZ(12px)",
                      boxShadow: "0 0 30px 6px color-mix(in srgb, #ffffff 70%, transparent)",
                      opacity: "0.94",
                    }}
                  >
                    <span
                      className="iso-pulse"
                      style={{ position: "absolute", inset: "0", background: "white", animationDelay: "1.8s" }}
                    />
                  </div>
                  {items3.map((item, i) => (
                    <div key={i} style={item.style} />
                  ))}
                  <div
                    style={{
                      position: "absolute",
                      left: "-4px",
                      top: "103.7px",
                      width: "0",
                      height: "0",
                      transformStyle: "preserve-3d",
                      transform: "translateZ(14px) rotateZ(42deg) rotateX(-58deg)",
                    }}
                  >
                    <div style={{ position: "absolute", left: "0", bottom: "0", transform: "translateX(-50%)" }}>
                      <span className="block -translate-x-1/2">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold shadow-[0_6px_16px_rgba(0,0,0,.25)] md:text-[12px] bg-white text-navy ring-2 ring-white/60">
                          <span className="flex items-center justify-center rounded-full bg-navy text-white h-4 w-4 text-[9px]">
                            5
                          </span>
                          AI · Operations
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="eyebrow text-brand">Living Twin</p>
          <h2 className="h-section mt-4 whitespace-pre-line">{"How the living twin\nis built up"}</h2>
          <p className="lead mt-6 whitespace-pre-line">
            {
              "Five layers stack in order, from field devices to AI.\nBecause the lower layers are open and standard, you never rebuild when apps change or new cities join."
            }
          </p>
          <ol className="mt-8 border-t border-line">
            <li className="flex items-baseline gap-4 border-b border-line py-4">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold bg-brand text-white">
                5
              </span>
              <span className="w-40 shrink-0 text-[15px] font-bold md:w-48">AI · Operations</span>
              <span className="text-[14px] leading-relaxed text-muted md:text-[15px]">
                Anomaly detection · forecasting · approval-based control
              </span>
            </li>
            {items4.map((item, i) => (
              <li key={i} className="flex items-baseline gap-4 border-b border-line py-4">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold bg-surface text-ink-2">
                  {item.label}
                </span>
                <span className="w-40 shrink-0 text-[15px] font-bold md:w-48">{item.label2}</span>
                <span className="text-[14px] leading-relaxed text-muted md:text-[15px]">{item.label3}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
