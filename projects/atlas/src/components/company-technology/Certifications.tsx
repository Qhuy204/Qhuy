/* eslint-disable @next/next/no-img-element */

const items = [
  { text: "City Tech Accelerator (Dept. of Urban Innovation) · follow-on investment" },
  { text: "Certified B Corporation (2019)" },
  { text: "First patent: streaming engine for city-scale 3D tiles" },
  { text: "Approved open-data supplier, National Mapping Agency (2022)" },
  { text: "ISO 27001 information security" },
];

const items2 = [
  { text: "2021 Winner, National Civic Tech Awards" },
  { text: "2020 Smart City Expo — Best Startup" },
  { text: "2018 Urban Futures Challenge — First Prize" },
  { text: "2018 Calder Tech Spin-out of the Year" },
];

const items3 = [
  { src: "/media/cert/cert-1.jpg", alt: "Certificate 1" },
  { src: "/media/cert/cert-2.jpg", alt: "Certificate 2" },
  { src: "/media/cert/cert-3.jpg", alt: "Certificate 3" },
  { src: "/media/cert/cert-4.jpg", alt: "Certificate 4" },
  { src: "/media/cert/cert-5.jpg", alt: "Certificate 5" },
  { src: "/media/cert/cert-6.jpg", alt: "Certificate 6" },
  { src: "/media/cert/cert-7.jpg", alt: "Certificate 7" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-40 bg-surface py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Certifications · Awards</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Certifications · Awards</h2>
          </div>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <ul className="divide-y divide-line border-y border-ink">
            {items.map((item, i) => (
              <li key={i} className="py-4 text-[16px] font-semibold text-ink-2">
                {item.text}
              </li>
            ))}
          </ul>
          <ul className="divide-y divide-line border-y border-ink">
            {items2.map((item, i) => (
              <li key={i} className="py-4 text-[16px] font-semibold text-ink-2">
                {item.text}
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-7 md:gap-3">
          {items3.map((item, i) => (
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
