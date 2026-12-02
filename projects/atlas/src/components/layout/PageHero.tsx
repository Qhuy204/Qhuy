/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { nav, policyLinks, type NavLink } from "@/lib/nav";
import { HomeIcon } from "./icons";

function Crumb({ label, links }: { label: string; links: NavLink[] }) {
  return (
    <details className="group relative flex-1 border-r border-white/10 last:border-r-0">
      <summary className="flex h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 font-semibold">
        <span className="truncate">{label}</span>
        <span className="text-white/60 transition-transform group-open:rotate-180" aria-hidden>
          ⌄
        </span>
      </summary>
      <ul className="absolute inset-x-0 bottom-full z-20 mb-1 max-h-80 overflow-y-auto rounded-lg bg-white py-2 text-ink shadow-xl">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link className="block px-5 py-2.5 hover:bg-surface hover:text-brand" href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  crumbs: string[];
}) {
  const [divisionLabel, currentLabel] = crumbs;
  const division = nav.find((item) => item.label === divisionLabel);
  const siblings = division?.groups.length ? division.groups.flatMap((g) => g.links) : policyLinks;

  return (
    <section className="relative flex min-h-[520px] items-end overflow-hidden bg-navy text-white md:h-[78vh] md:max-h-[860px]">
      {image ? (
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div aria-hidden className="absolute inset-0 overflow-hidden bg-navy">
          <div
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(103,232,249,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.45) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse at 70% 40%, #000 20%, transparent 70%)",
            }}
          />
          <div className="absolute -right-40 top-10 h-[640px] w-[640px] transform-gpu rounded-full bg-brand/40 blur-[140px] will-change-transform" />
          <div className="absolute -left-20 bottom-0 h-[420px] w-[420px] transform-gpu rounded-full bg-[#0ea5e9]/20 blur-[120px] will-change-transform" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-navy/25 to-transparent" />
      <div className="wrap relative pb-32 pt-40 md:pb-36">
        <p className="eyebrow text-[#67e8f9]">{eyebrow}</p>
        <h1 className="mt-4 whitespace-pre-line text-[clamp(34px,4.6vw,76px)] font-bold leading-[1.14] tracking-[-0.04em]">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-[62rem] whitespace-pre-line text-[clamp(16px,1.25vw,19px)] leading-relaxed text-white/80">
            {description}
          </p>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-8">
        <div className="wrap">
          <nav
            aria-label="Current location"
            className="flex w-full max-w-3xl items-stretch rounded-lg bg-[#1d2433]/85 text-[14px] text-white backdrop-blur"
          >
            <Link
              aria-label="Home"
              className="flex w-14 shrink-0 items-center justify-center border-r border-white/10"
              href="/"
            >
              <HomeIcon />
            </Link>
            <Crumb label={divisionLabel} links={nav.map(({ label, href }) => ({ label, href }))} />
            {currentLabel && <Crumb label={currentLabel} links={siblings} />}
          </nav>
        </div>
      </div>
    </section>
  );
}
