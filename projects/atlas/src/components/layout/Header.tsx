"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/nav";
import Logo from "./Logo";
import { GlobeIcon, StarIcon } from "./icons";

const SOLID_PREFIXES = ["/company", "/contact", "/funding"];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<{ index: number; path: string } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<number | null>(0);
  const [dropdownLeft, setDropdownLeft] = useState(0);

  const active = hover && hover.path === pathname ? hover.index : null;
  const mobileOpen = mobileOpenPath === pathname;
  const setActive = (index: number | null) => setHover(index === null ? null : { index, path: pathname });
  const setMobileOpen = (open: boolean) => setMobileOpenPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  useEffect(() => {
    const close = () => setHover(null);
    const onVisibility = () => document.hidden && close();
    window.addEventListener("blur", close);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("blur", close);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const openDropdown = (index: number, anchor: HTMLElement | null) => {
    setActive(nav[index].groups.length ? index : null);
    if (!anchor) return;
    const left = anchor.getBoundingClientRect().left + parseFloat(getComputedStyle(anchor).paddingLeft);
    const width = 240 * nav[index].groups.length;
    setDropdownLeft(Math.max(24, Math.min(left, window.innerWidth - width - 40)));
  };

  const solid = scrolled || active !== null || SOLID_PREFIXES.some((p) => pathname.startsWith(p));
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-white text-ink shadow-[0_1px_0_#e5e8eb]" : "bg-transparent text-white"}`}
      onMouseLeave={() => setActive(null)}
    >
      <div className="wrap flex h-[72px] items-center md:h-20">
        <Link href="/" aria-label="Atlas Home" className="shrink-0">
          <Logo light={!solid} />
        </Link>
        <nav className="ml-8 hidden h-full items-stretch lg:flex xl:ml-16" aria-label="Main menu">
          {nav.map((item, i) =>
            item.cta ? (
              <div
                key={item.href}
                className="flex h-full items-center pl-3 xl:pl-5"
                onMouseEnter={() => setActive(null)}
              >
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-bold transition-colors xl:px-5 xl:text-[15px] ${solid ? "bg-brand text-white hover:bg-brand-hover" : "bg-white text-navy hover:bg-brand-soft"} ${isCurrent(item.href) ? "ring-2 ring-brand/40" : ""}`}
                >
                  <StarIcon className={solid ? "text-[#ffd84d]" : "text-[#f5b800]"} />
                  {item.short}
                </Link>
              </div>
            ) : (
              <div
                key={item.href}
                className="flex h-full items-center"
                onMouseEnter={(e) => openDropdown(i, e.currentTarget.querySelector("a"))}
              >
                <Link
                  href={item.href}
                  className={`relative flex h-full items-center whitespace-nowrap px-3.5 text-[15px] font-semibold xl:px-6 xl:text-[16px] ${isCurrent(item.href) ? "text-brand" : ""}`}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && openDropdown(i, e.currentTarget)}
                >
                  {item.short}
                  <span
                    className={`absolute inset-x-3.5 bottom-0 h-[2px] bg-brand transition-transform duration-300 xl:inset-x-6 ${active === i ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              </div>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-3 md:gap-5">
          <Link
            href="/contact?type=partner#contact"
            className={`hidden items-center gap-1 whitespace-nowrap rounded-md border px-3 py-1.5 text-[13px] font-semibold xl:inline-flex ${solid ? "border-line text-ink-2 hover:border-ink-2" : "border-white/40 text-white hover:border-white"}`}
          >
            Partner with us <span aria-hidden>↗</span>
          </Link>
          <span className="hidden items-center gap-1 text-[13px] font-medium xl:inline-flex" title="Language">
            <GlobeIcon /> EN
          </span>
          <Link
            href="/company"
            className={`hidden whitespace-nowrap text-[14px] font-semibold xl:inline ${solid ? "text-brand" : "text-white"}`}
          >
            Atlas
          </Link>
          <button
            type="button"
            className="-mr-2 flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label="Open full menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <span className="flex w-6 flex-col gap-[5px]">
              <span className="h-[2px] w-full bg-current" />
              <span className="h-[2px] w-full bg-current" />
              <span className="h-[2px] w-full bg-current" />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`absolute inset-x-0 top-full hidden overflow-hidden border-t border-line bg-white text-ink transition-[opacity,visibility] duration-200 lg:block ${active !== null ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        {active !== null && (
          <div className="flex gap-12 pb-12 pt-9" style={{ paddingLeft: dropdownLeft }}>
            {nav[active].groups.map((group) => (
              <div key={group.title} className="w-48">
                <p className="border-b border-ink pb-3 text-[15px] font-bold">{group.title}</p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-[14px] text-muted transition-colors hover:text-brand">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        className={`fixed inset-0 z-50 flex flex-col bg-white text-ink transition-opacity duration-300 lg:hidden ${mobileOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="wrap flex h-[72px] items-center justify-between border-b border-line">
          <Logo />
          <button
            type="button"
            className="-mr-2 flex h-10 w-10 items-center justify-center text-2xl"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            ×
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {nav.map((item, i) => (
            <div key={item.href} className="border-b border-line">
              {item.cta ? (
                <div className="wrap py-5">
                  <Link
                    href={item.href}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-[17px] font-bold text-white"
                  >
                    <StarIcon className="text-[#ffd84d]" />
                    {item.label}
                  </Link>
                </div>
              ) : item.groups.length === 0 ? (
                <Link
                  href={item.href}
                  className="wrap flex w-full items-center justify-between py-5 text-[18px] font-bold"
                >
                  {item.label}
                  <span className="text-muted" aria-hidden>
                    →
                  </span>
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    className="wrap flex w-full items-center justify-between py-5 text-left text-[18px] font-bold"
                    aria-expanded={mobileSection === i}
                    onClick={() => setMobileSection(mobileSection === i ? null : i)}
                  >
                    {item.label}
                    <span className={`text-muted transition-transform ${mobileSection === i ? "rotate-180" : ""}`}>
                      ⌄
                    </span>
                  </button>
                  {mobileSection === i && (
                    <div className="wrap space-y-5 bg-surface-2 py-5">
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <p className="text-[13px] font-bold text-subtle">{group.title}</p>
                          <ul className="mt-2 space-y-2">
                            {group.links.map((link) => (
                              <li key={link.href}>
                                <Link href={link.href} className="text-[15px] text-ink-2">
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
        <div className="wrap flex gap-2 py-5">
          <Link
            href="/funding"
            className="flex-1 rounded-lg bg-brand py-3 text-center text-[15px] font-semibold text-white"
          >
            Funding Advice
          </Link>
          <Link
            href="/contact"
            className="flex-1 rounded-lg bg-surface py-3 text-center text-[15px] font-semibold text-ink-2"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
