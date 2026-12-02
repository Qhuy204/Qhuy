import Link from "next/link";
import { company, nav } from "@/lib/nav";
import Logo from "./Logo";

const bottomLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Terms of Use", href: "/policy/terms" },
  { label: "Email Collection Policy", href: "/policy/email" },
  { label: "Privacy Policy", href: "/policy/privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111] text-[#aaa]">
      <div className="wrap grid gap-12 pb-12 pt-16 lg:grid-cols-[1fr_auto] lg:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-5">
          {nav.map((item) => (
            <div key={item.href}>
              <Link className="text-[15px] font-bold text-white" href={item.href}>
                {item.label}
              </Link>
              <ul className="mt-5 space-y-3">
                {item.groups
                  .flatMap((g) => g.links)
                  .map((link) => (
                    <li key={link.href + link.label}>
                      <Link className="text-[14px] hover:text-white" href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <ul className="space-y-2 text-[14px] font-semibold text-white lg:text-right">
            {bottomLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-5 py-8 text-[13px] leading-relaxed md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <Logo light />
            <p className="pt-2">
              {company.name} · CEO {company.ceo} · Tel: {company.tel} · E-mail: {company.email}
            </p>
            <p>
              HQ: {company.hq} · Studio: {company.lab}
            </p>
            <p>© 2026 Atlas Urban Systems, Inc. A fictional company created for a portfolio project.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
