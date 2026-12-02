/* eslint-disable @next/next/no-img-element */

const items = [
  {
    label: "01",
    label2: "City-scale 3D tile streaming",
    label3: "Streams millions of buildings, roads and assets to a browser with no plugins.",
    label4: "Patents",
  },
  {
    label: "02",
    label2: "Comfort-first XR navigation",
    label3: "Keeps long walk-throughs comfortable for every resident, including first-time VR users.",
    label4: "Patent · International",
  },
  {
    label: "03",
    label2: "Prompt-to-district generation",
    label3: "Turns plans and plain-language prompts into editable 3D districts.",
    label4: "Patents",
  },
];

const items2 = [
  { src: "/media/cert/patent-1.jpg", alt: "Patent document 1" },
  { src: "/media/cert/patent-2.jpg", alt: "Patent document 2" },
  { src: "/media/cert/patent-3.jpg", alt: "Patent document 3" },
  { src: "/media/cert/patent-4.jpg", alt: "Patent document 4" },
  { src: "/media/cert/patent-5.jpg", alt: "Patent document 5" },
  { src: "/media/cert/patent-6.jpg", alt: "Patent document 6" },
  { src: "/media/cert/patent-7.jpg", alt: "Patent document 7" },
];

export default function Patents() {
  return (
    <section id="patents" className="scroll-mt-40 bg-white py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Patents</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Patents</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              4 international patents · 14 domestic patents
            </p>
          </div>
        </div>
        <ul className="mt-10 divide-y divide-line border-y border-ink">
          {items.map((item, i) => (
            <li key={i} className="grid gap-1 py-5 md:grid-cols-[60px_260px_1fr_auto] md:items-center md:gap-6">
              <span className="text-[14px] font-bold text-brand">{item.label}</span>
              <span className="text-[17px] font-bold">{item.label2}</span>
              <span className="text-[15px] text-muted">{item.label3}</span>
              <span className="w-fit rounded bg-brand-soft px-2 py-0.5 text-[12px] font-bold text-brand">
                {item.label4}
              </span>
            </li>
          ))}
        </ul>
        <ul className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-7 md:gap-3">
          {items2.map((item, i) => (
            <li
              key={i}
              className="overflow-hidden rounded-lg border border-line bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)]"
            >
              <img src={item.src} alt={item.alt} loading="lazy" className="aspect-[7/10] w-full object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
