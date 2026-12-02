"use client";

import { useEffect, useState } from "react";

export type SectionTab = { id: string; label: string };

export default function SectionTabs({ tabs }: { tabs: SectionTab[] }) {
  const [current, setCurrent] = useState(tabs[0]?.id);

  useEffect(() => {
    const targets = tabs.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setCurrent(top.target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tabs]);

  return (
    <div className="sticky top-[72px] z-30 border-b border-line bg-white md:top-20">
      <ul className="wrap no-scrollbar flex gap-8 overflow-x-auto md:justify-center md:gap-12">
        {tabs.map((tab) => (
          <li key={tab.id} className="shrink-0">
            <a
              href={`#${tab.id}`}
              className={`relative block py-5 text-[15px] font-semibold transition-colors ${current === tab.id ? "text-ink" : "text-subtle hover:text-ink-2"}`}
            >
              {tab.label}
              <span
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-ink transition-transform ${current === tab.id ? "scale-x-100" : "scale-x-0"}`}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
