/* eslint-disable @next/next/no-img-element */

const items = [
  { text: "[City of Port Calder] XR consultation for the Harbor Line tram" },
  { text: "[Northbay Fire Dept.] VR evacuation drill for high-rise districts" },
  { text: "[Calder Public Library] Permanent “Future City” exhibition room" },
  { text: "[Meridian School District] Future City Lab curriculum rollout" },
  { text: "[Halden County] Flood-risk awareness XR experience" },
  { text: "[Calder Museum of the City] Walk-through of the 1890 harbor" },
];

const items2 = [
  { text: "[Westbrook Youth Center] Design-your-park workshop series" },
  { text: "[Lakelands Region] Accessible XR sessions for senior residents" },
  { text: "[Calder Museum of the City] Digital collection twin (Phase 1)" },
  { text: "[Riverside Schools] Virtual city-planning classroom" },
  { text: "[Meridian School District] Online Future City Lab toolkit" },
];

const items3 = [
  { text: "Seed round closed" },
  { text: "First patent: streaming engine for city-scale 3D tiles" },
  { text: "Moved into the Northbay Innovation Pier (November)" },
];

export default function Timeline() {
  return (
    <div className="bg-white">
      <section id="era-2024" className="relative scroll-mt-40 py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-clip">
          <div className="sticky top-0 h-[100svh] max-h-full">
            <img
              src="/media/atlas/era-4.jpg"
              alt=""
              loading="lazy"
              className="absolute select-none opacity-[0.11] [filter:brightness(.72)_contrast(1.05)] max-md:opacity-[0.08] right-[2%] top-1/2 h-[min(80svh,700px)] -translate-y-1/2"
            />
          </div>
        </div>
        <div className="wrap relative">
          <p className="text-[clamp(40px,5vw,84px)] font-bold tracking-[-0.05em] text-surface [-webkit-text-stroke:1px_#d1d6db]">
            2024 – Present
          </p>
          <div className="mt-8 hidden gap-x-10 pb-4 md:grid md:grid-cols-[160px_1fr_1fr]">
            <span />
            <p className="text-[14px] font-bold text-brand">Atlas Platform</p>
            <p className="text-[14px] font-bold text-edu">Atlas Studio</p>
          </div>
          <ol className="mt-4 md:mt-0">
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2026</p>
              <div className="">
                <div className="border-l-2 pl-6 border-brand/25">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-brand">Atlas Platform</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-brand" />
                      [Northbay Harbor Authority] Flood resilience twin for the waterfront
                    </li>
                  </ul>
                </div>
              </div>
              <div className="">
                <div className="border-l-2 pl-6 border-edu/30">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-edu">Atlas Studio</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                      Launched “Ask the City”, a conversational guide to the public twin
                    </li>
                  </ul>
                </div>
              </div>
            </li>
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2025</p>
              <div className="">
                <div className="border-l-2 pl-6 border-brand/25">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-brand">Atlas Platform</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-brand" />
                      [Meridian Transit] Bus priority vision
                    </li>
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-brand" />
                      [Calder Museum of the City] Museum and archive twin
                    </li>
                  </ul>
                </div>
              </div>
              <div className="">
                <div className="border-l-2 pl-6 border-edu/30">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-edu">Atlas Studio</p>
                  <ul className="space-y-3">
                    {items.map((item, i) => (
                      <li key={i} className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                        <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2024</p>
              <div className="">
                <div className="border-l-2 pl-6 border-brand/25">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-brand">Atlas Platform</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-brand" />
                      [City of Port Calder] Adaptive signal twin for 140 intersections
                    </li>
                  </ul>
                </div>
              </div>
              <div className="">
                <div className="border-l-2 pl-6 border-edu/30">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-edu">Atlas Studio</p>
                  <ul className="space-y-3">
                    {items2.map((item, i) => (
                      <li key={i} className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                        <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section id="era-2021" className="relative scroll-mt-40 py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-clip">
          <div className="sticky top-0 h-[100svh] max-h-full">
            <img
              src="/media/atlas/era-3.jpg"
              alt=""
              loading="lazy"
              className="absolute select-none opacity-[0.11] [filter:brightness(.72)_contrast(1.05)] max-md:opacity-[0.08] right-[6%] top-[12%] w-[min(30vw,380px)] rotate-[-6deg]"
            />
            <img
              src="/media/atlas/era-2.jpg"
              alt=""
              loading="lazy"
              className="absolute select-none opacity-[0.11] [filter:brightness(.72)_contrast(1.05)] max-md:opacity-[0.08] bottom-[8%] right-[-2%] w-[min(40vw,520px)]"
            />
          </div>
        </div>
        <div className="wrap relative">
          <p className="text-[clamp(40px,5vw,84px)] font-bold tracking-[-0.05em] text-surface [-webkit-text-stroke:1px_#d1d6db]">
            2021 – 2023
          </p>
          <div className="mt-8 hidden gap-x-10 pb-4 md:grid md:grid-cols-[160px_1fr_1fr]">
            <span />
            <p className="text-[14px] font-bold text-brand">Atlas Platform</p>
            <p className="text-[14px] font-bold text-edu">Atlas Studio</p>
          </div>
          <ol className="mt-4 md:mt-0">
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2023</p>
              <div className="hidden md:block">
                <div className="border-l-2 pl-6 border-brand/25">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-brand">Atlas Platform</p>
                  <p className="hidden text-[15px] text-line md:block">—</p>
                </div>
              </div>
              <div className="">
                <div className="border-l-2 pl-6 border-edu/30">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-edu">Atlas Studio</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                      [Lakelands Senior Center] Neighborhood memory map
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-xl bg-surface px-5 py-4 md:col-span-2 md:col-start-2">
                <span className="shrink-0 rounded-[4px] bg-ink px-2 py-0.5 text-[12px] font-semibold text-white">
                  Company
                </span>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] text-ink-2">
                  <li>[Dept. of Urban Innovation] Selected for the City Tech Accelerator</li>
                  <li>Opened Atlas Studio in Calder</li>
                </ul>
              </div>
            </li>
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2022</p>
              <div className="">
                <div className="border-l-2 pl-6 border-brand/25">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-brand">Atlas Platform</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-brand" />
                      [National Mapping Agency] Approved open-data supplier
                    </li>
                  </ul>
                </div>
              </div>
              <div className="">
                <div className="border-l-2 pl-6 border-edu/30">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-edu">Atlas Studio</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                      [City of Halden] Transit ridership forecasting pilot
                    </li>
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                      [Lakelands Region] Streetlight energy twin for 18 towns
                    </li>
                  </ul>
                </div>
              </div>
            </li>
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2021</p>
              <div className="">
                <div className="border-l-2 pl-6 border-brand/25">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-brand">Atlas Platform</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-brand" />
                      [Town of Westbrook] Rural on-demand transit planner
                    </li>
                  </ul>
                </div>
              </div>
              <div className="">
                <div className="border-l-2 pl-6 border-edu/30">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-edu">Atlas Studio</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                      [Riverside Schools] First Future City Lab pilot
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-xl bg-surface px-5 py-4 md:col-span-2 md:col-start-2">
                <span className="shrink-0 rounded-[4px] bg-ink px-2 py-0.5 text-[12px] font-semibold text-white">
                  Company
                </span>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] text-ink-2">
                  <li>Series A led by Harborline Ventures</li>
                  <li>Winner, National Civic Tech Awards</li>
                </ul>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section id="era-2017" className="relative scroll-mt-40 py-16 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-clip">
          <div className="sticky top-0 h-[100svh] max-h-full">
            <img
              src="/media/atlas/era-1.jpg"
              alt=""
              loading="lazy"
              className="absolute select-none opacity-[0.11] [filter:brightness(.72)_contrast(1.05)] max-md:opacity-[0.08] right-[0%] top-1/2 w-[min(48vw,640px)] -translate-y-1/2"
            />
          </div>
        </div>
        <div className="wrap relative">
          <p className="text-[clamp(40px,5vw,84px)] font-bold tracking-[-0.05em] text-surface [-webkit-text-stroke:1px_#d1d6db]">
            2017 – 2020
          </p>
          <div className="mt-8 hidden gap-x-10 pb-4 md:grid md:grid-cols-[160px_1fr_1fr]">
            <span />
            <p className="text-[14px] font-bold text-brand">Atlas Platform</p>
            <p className="text-[14px] font-bold text-edu">Atlas Studio</p>
          </div>
          <ol className="mt-4 md:mt-0">
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2020</p>
              <div className="">
                <div className="border-l-2 pl-6 border-brand/25">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-brand">Atlas Platform</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-brand" />
                      [Silverpine National Park] Visitor-flow twin and XR trail guide
                    </li>
                  </ul>
                </div>
              </div>
              <div className="">
                <div className="border-l-2 pl-6 border-edu/30">
                  <p className="mb-3 text-[13px] font-bold md:hidden text-edu">Atlas Studio</p>
                  <ul className="space-y-3">
                    <li className="relative text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                      <span className="absolute -left-[29px] top-[9px] h-2 w-2 rounded-full bg-edu" />
                      Partnership with a national telecom for 5G city streaming
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-xl bg-surface px-5 py-4 md:col-span-2 md:col-start-2">
                <span className="shrink-0 rounded-[4px] bg-ink px-2 py-0.5 text-[12px] font-semibold text-white">
                  Company
                </span>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] text-ink-2">
                  {items3.map((item, i) => (
                    <li key={i}>{item.text}</li>
                  ))}
                </ul>
              </div>
            </li>
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2019</p>
              <div className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-xl bg-surface px-5 py-4 md:col-span-2">
                <span className="shrink-0 rounded-[4px] bg-ink px-2 py-0.5 text-[12px] font-semibold text-white">
                  Company
                </span>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] text-ink-2">
                  <li>Certified B Corporation</li>
                  <li>Spun out of Calder Tech University’s Urban Futures Lab</li>
                </ul>
              </div>
            </li>
            <li
              className="reveal grid gap-x-10 gap-y-5 border-t border-line py-10 md:grid-cols-[160px_1fr_1fr]"
              style={{ transitionDelay: "0ms" }}
            >
              <p className="text-[32px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[36px]">2017</p>
              <div className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-xl bg-surface px-5 py-4 md:col-span-2">
                <span className="shrink-0 rounded-[4px] bg-ink px-2 py-0.5 text-[12px] font-semibold text-white">
                  Company
                </span>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] text-ink-2">
                  <li>Atlas founded (December)</li>
                </ul>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
