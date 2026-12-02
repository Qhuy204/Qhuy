/* eslint-disable @next/next/no-img-element */

const items = [
  {
    title: "Dept. of Civic Engagement",
    src: "/media/logo/mois.png",
    alt: "Dept. of Civic Engagement",
  },
  { title: "Northbay Fire Dept.", src: "/media/logo/nfa.png", alt: "Northbay Fire Dept." },
  {
    title: "Inclusive Design Institute",
    src: "/media/logo/nise.png",
    alt: "Inclusive Design Institute",
  },
  {
    title: "Meridian School District",
    src: "/media/logo/cn-edu.png",
    alt: "Meridian School District",
  },
  {
    title: "North Coast Education Board",
    src: "/media/logo/jb-edu.png",
    alt: "North Coast Education Board",
  },
  {
    title: "Calder Public Schools",
    src: "/media/logo/sj-edu.png",
    alt: "Calder Public Schools",
  },
  {
    title: "Riverside Schools",
    src: "/media/logo/boeun-edu.png",
    alt: "Riverside Schools",
  },
  { title: "Lakelands Senior Center", src: "/media/logo/cb-senior.png", alt: "Lakelands Senior Center" },
  { title: "Lakeside Institute", src: "/media/logo/cbpu.png", alt: "Lakeside Institute" },
  { title: "Calder Museum of the City", src: "/media/logo/ihk.png", alt: "Calder Museum of the City" },
  { title: "City of Halden", src: "/media/logo/dangjin.png", alt: "City of Halden" },
  { title: "North Coast Region", src: "/media/logo/chungnam.png", alt: "North Coast Region" },
  { title: "Lakelands Region", src: "/media/logo/gbtp.png", alt: "Lakelands Region" },
  { title: "Calder Museum of the City", src: "/media/logo/chungju.png", alt: "Calder Museum of the City" },
  { title: "Town of Westbrook", src: "/media/logo/hadong.png", alt: "Town of Westbrook" },
];

export default function Clients() {
  return (
    <section id="clients" className="scroll-mt-40 bg-surface py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Partners</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Partner organizations</h2>
          </div>
        </div>
        <div className="mt-12">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((item, i) => (
              <li key={i} className="rounded-[18px] border border-line">
                <div
                  className="flex h-[84px] w-full items-center justify-center rounded-[18px] bg-white px-6"
                  title={item.title}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" className="max-h-[50%] max-w-full object-contain" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
