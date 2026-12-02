import Link from "next/link";

type CtaLink = { label: string; href: string };

export default function CtaBanner({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary: CtaLink;
  secondary: CtaLink;
}) {
  return (
    <section className="bg-white pb-28 md:pb-36">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[32px] bg-brand px-8 py-14 text-white md:px-16 md:py-20">
          <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
          <div aria-hidden className="absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-white/5" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="whitespace-pre-line text-[clamp(26px,2.8vw,44px)] font-bold leading-tight tracking-[-0.035em]">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-[16px] leading-relaxed text-white/80 md:text-[18px]">
                {description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                className="rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-brand hover:bg-brand-soft"
                href={primary.href}
              >
                {primary.label}
              </Link>
              <Link
                className="rounded-full border border-white/50 px-7 py-3.5 text-[15px] font-bold text-white hover:bg-white/10"
                href={secondary.href}
              >
                {secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
