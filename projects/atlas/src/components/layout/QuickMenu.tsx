"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Icon = "platform" | "gov" | "edu" | "survey" | "pin" | "chat";
type QuickLink = { href: string; label: string; icon: Icon; primary?: boolean };

const platformLinks: QuickLink[] = [
  { href: "/funding", label: "Smart City Challenge 2027", icon: "gov", primary: true },
  { href: "/contact?type=city-maturity#contact", label: "City Maturity Survey", icon: "survey" },
  { href: "/contact?type=partner#contact", label: "Partnership Proposal", icon: "chat" },
  { href: "/company#location", label: "Locations", icon: "pin" },
];

const studioLinks: QuickLink[] = [
  { href: "/contact?type=studio#contact", label: "Studio Engagement", icon: "edu", primary: true },
  { href: "/contact?type=studio-feedback#contact", label: "Studio Feedback Survey", icon: "survey" },
  { href: "/studio/projects", label: "View Studio projects", icon: "platform" },
  { href: "/company#location", label: "Locations", icon: "pin" },
];

function QuickIcon({ name }: { name: Icon }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "platform":
      return (
        <svg {...props}>
          <path d="M3 21V10l6 4V10l6 4V6l6 3v12z" />
          <path d="M7 17h2M12 17h2M17 17h2" />
        </svg>
      );
    case "gov":
      return (
        <svg {...props}>
          <path d="M3 10l9-6 9 6" />
          <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" />
          <path d="M3 21h18" />
        </svg>
      );
    case "edu":
      return (
        <svg {...props}>
          <path d="M2 9l10-5 10 5-10 5z" />
          <path d="M6 11v5c3 2 9 2 12 0v-5" />
        </svg>
      );
    case "survey":
      return (
        <svg {...props}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h3" />
        </svg>
      );
    case "pin":
      return (
        <svg {...props}>
          <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M4 5h16v11H8l-4 4z" />
          <path d="M8 10h.01M12 10h.01M16 10h.01" />
        </svg>
      );
  }
}

export default function QuickMenu() {
  const links = usePathname().startsWith("/studio") ? studioLinks : platformLinks;
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-28 right-0 z-40 hidden flex-col items-end gap-1.5 md:flex" aria-label="Quick menu">
        {links.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            style={{ animationDelay: `${0.12 * i}s` }}
            className={`qm-domino group flex h-12 items-center overflow-hidden rounded-l-xl shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-300 ${link.primary ? "bg-brand text-white" : "bg-white text-ink-2"}`}
          >
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[240px] group-hover:pl-4 group-hover:opacity-100">
              {link.label}
            </span>
            <span className="flex h-12 w-12 items-center justify-center">
              <QuickIcon name={link.icon} />
            </span>
          </Link>
        ))}
      </div>
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition-all duration-300 ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
        >
          ↑
        </button>
      </div>
    </>
  );
}
