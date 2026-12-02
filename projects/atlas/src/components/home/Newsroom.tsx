/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function Newsroom() {
  return (
    <section className="bg-white py-28 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Newsroom</p>
            <h2 className="h-section mt-5">In the Press</h2>
          </div>
          <Link
            className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-ink"
            href="/company/news"
          >
            View all news
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        <div className="mt-12">
          <ul className="border-t-2 border-ink">
            <li className="border-b border-line">
              <a
                href="https://www.mk.co.kr/news/it/12202565"
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-8 md:items-start md:gap-10 md:py-10 md:grid-cols-[minmax(0,360px)_1fr_auto]"
              >
                <figure className="overflow-hidden rounded-2xl bg-surface">
                  <img
                    src="/media/atlas/press.jpg"
                    alt="“A city shouldn’t need five dashboards to answer one question”"
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <figcaption className="px-3 py-1.5 text-right text-[11px] text-subtle">
                    Photo · Urban Tech Review
                  </figcaption>
                </figure>
                <div>
                  <p className="mb-3 text-[14px]">
                    <b className="text-ink">Urban Tech Review</b>{" "}
                    <span className="text-subtle">· 2026.11.09 · By Dana Whitfield</span>
                  </p>
                  <h3 className="text-[clamp(19px,1.6vw,24px)] font-bold leading-snug tracking-[-0.03em] group-hover:text-brand">
                    “A city shouldn’t need five dashboards to answer one question”
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted md:text-[16px]">
                    An interview with CEO Maya Okafor on why cities are moving from siloed dashboards to one living twin
                    — and how operator know-how becomes data that AI can learn from without taking people out of the
                    loop.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-2 group-hover:text-brand">
                  {"Read article "}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
            <li className="border-b border-line">
              <a
                href="https://www.gukjenews.com/news/articleView.html?idxno=3694535"
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-8 md:items-start md:gap-10 md:py-10 md:grid-cols-[200px_1fr_auto]"
              >
                <div className="text-[14px]">
                  <p className="font-bold text-ink">The Civic Ledger</p>
                  <p className="mt-1 text-subtle">2026.09.14 · By Marcus Hale</p>
                </div>
                <div>
                  <h3 className="text-[clamp(19px,1.6vw,24px)] font-bold leading-snug tracking-[-0.03em] group-hover:text-brand">
                    Port Calder cuts downtown delays 18% with an adaptive signal twin
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted md:text-[16px]">
                    A year after switching on adaptive control across 140 intersections, Port Calder reports shorter
                    peak delays and faster buses. The city credits the twin’s ability to test signal plans before they
                    hit the street.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-2 group-hover:text-brand">
                  {"Read article "}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
            <li className="border-b border-line">
              <a
                href="https://www.jeollailbo.com/news/articleView.html?idxno=800264"
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-8 md:items-start md:gap-10 md:py-10 md:grid-cols-[200px_1fr_auto]"
              >
                <div className="text-[14px]">
                  <p className="font-bold text-ink">Metro Daily</p>
                  <p className="mt-1 text-subtle">2026.05.15 · By Priya Raman</p>
                </div>
                <div>
                  <h3 className="text-[clamp(19px,1.6vw,24px)] font-bold leading-snug tracking-[-0.03em] group-hover:text-brand">
                    Northbay residents walk the new waterfront in VR before the vote
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted md:text-[16px]">
                    More than 3,000 residents explored the proposed flood barrier and promenade in Atlas Studio pop-ups,
                    turning a contentious hearing into a design conversation.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-2 group-hover:text-brand">
                  {"Read article "}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
