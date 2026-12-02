/* eslint-disable @next/next/no-img-element */

const items = [
  { title: "Urban Futures Lab", src: "/media/logo/dgist.png", alt: "Urban Futures Lab" },
  { title: "Lakeside Institute", src: "/media/logo/koreatech.png", alt: "Lakeside Institute" },
  { title: "Calder Museum of the City", src: "/media/logo/ihk.png", alt: "Calder Museum of the City" },
  { title: "City of Port Calder", src: "/media/logo/gangneung.png", alt: "City of Port Calder" },
];

export default function Clients() {
  return (
    <section id="clients" className="scroll-mt-40 bg-surface py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Partners</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Cities and partners we work with</h2>
          </div>
        </div>
        <div className="mt-12">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            <li className="rounded-[18px] border border-line">
              <div
                className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                title="Northbay Harbor"
              >
                <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.03em] md:text-[22px] text-black">
                  Northbay Harbor
                </span>
              </div>
            </li>
            <li className="rounded-[18px] border border-line">
              <div
                className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                title="Meridian Transit"
              >
                <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.03em] md:text-[22px] text-black">
                  Meridian Transit
                </span>
              </div>
            </li>
            <li className="rounded-[18px] border border-line">
              <div
                className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                title="Voltline Energy"
              >
                <img
                  src="/media/logo/qinnotek.png"
                  alt="Voltline Energy"
                  loading="lazy"
                  className="max-h-[50%] max-w-full object-contain brightness-0"
                />
              </div>
            </li>
            <li className="rounded-[18px] border border-line">
              <div
                className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                title="Halden Water"
              >
                <img
                  src="/media/logo/e8.png"
                  alt="Halden Water"
                  loading="lazy"
                  className="max-h-[50%] max-w-full object-contain brightness-0"
                />
              </div>
            </li>
            <li className="rounded-[18px] border border-line">
              <div
                className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                title="Calder Tech University"
              >
                <span className="flex items-center gap-3">
                  <img
                    src="/media/logo/hanyang-seal.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-9 w-9 object-contain md:h-11 md:w-11 brightness-0"
                  />
                  <span className="whitespace-nowrap text-[16px] font-bold tracking-[-0.02em] md:text-[19px] text-black">
                    Calder Tech University
                  </span>
                </span>
              </div>
            </li>
            {items.map((item, i) => (
              <li key={i} className="rounded-[18px] border border-line">
                <div
                  className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                  title={item.title}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="max-h-[50%] max-w-full object-contain brightness-0"
                  />
                </div>
              </li>
            ))}
            <li className="rounded-[18px] border border-line">
              <div
                className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                title="Dept. of Urban Innovation"
              >
                <span className="flex items-center gap-3">
                  <img
                    src="/media/logo/gov-symbol.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-9 w-9 object-contain md:h-11 md:w-11 brightness-0"
                  />
                  <span className="whitespace-nowrap text-[16px] font-bold tracking-[-0.02em] md:text-[19px] text-black">
                    Dept. of Urban Innovation
                  </span>
                </span>
              </div>
            </li>
            <li className="rounded-[18px] border border-line">
              <div
                className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                title="National Mapping Agency"
              >
                <span className="flex items-center gap-3">
                  <img
                    src="/media/logo/gov-symbol.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-9 w-9 object-contain md:h-11 md:w-11 brightness-0"
                  />
                  <span className="whitespace-nowrap text-[16px] font-bold tracking-[-0.02em] md:text-[19px] text-black">
                    National Mapping Agency
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
