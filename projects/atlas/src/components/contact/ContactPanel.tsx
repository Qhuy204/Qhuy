"use client";

import { useRouter, useSearchParams } from "next/navigation";
import ContactForm, { type ContactTopic } from "@/components/shared/ContactForm";
import { CheckIcon } from "@/components/layout/icons";

type Group = "Inquiry" | "Survey";
type Option = { type: ContactTopic; label: string; division: string; group: Group; note?: string };

const options: Option[] = [
  { type: "platform", label: "Platform Inquiry", division: "Atlas Platform", group: "Inquiry" },
  { type: "studio", label: "Studio Engagement", division: "Atlas Studio", group: "Inquiry" },
  { type: "partner", label: "Partnership Proposal", division: "Company", group: "Inquiry" },
  {
    type: "city-maturity",
    label: "City Maturity Survey",
    division: "Atlas Platform",
    group: "Survey",
    note: "Score your city’s data, systems and digital maturity in 5 minutes. We’ll suggest a tailored roadmap based on your answers.",
  },
  {
    type: "studio-feedback",
    label: "Studio Feedback Survey",
    division: "Atlas Studio",
    group: "Survey",
    note: "We’d love to hear from organizers and participants of Atlas Studio sessions.",
  },
];

const groups: Group[] = ["Inquiry", "Survey"];

export default function ContactPanel() {
  const params = useSearchParams();
  const router = useRouter();
  const type = params.get("type") ?? "platform";
  const current = options.find((o) => o.type === type) ?? options[0];

  return (
    <div>
      {groups.map((group) => (
        <div key={group} className="mb-6">
          <p className="mb-3 text-[13px] font-bold tracking-[0.08em] text-subtle">{group.toUpperCase()}</p>
          <div
            className={`grid gap-3 ${group === "Inquiry" ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
            role="tablist"
            aria-label={group}
          >
            {options
              .filter((o) => o.group === group)
              .map((o) => {
                const active = o.type === current.type;
                return (
                  <button
                    key={o.type}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => router.replace(`/contact?type=${o.type}#contact`, { scroll: false })}
                    className={`relative flex flex-col items-start rounded-2xl border px-5 py-4 text-left transition-colors ${active ? "border-brand bg-brand-soft" : "border-line bg-white hover:border-ink-2"}`}
                  >
                    <span className={`text-[15px] font-bold leading-snug ${active ? "text-brand" : "text-ink"}`}>
                      {o.label}
                    </span>
                    <span className="mt-1 text-[12px] font-semibold text-subtle">{o.division}</span>
                    {active && (
                      <span
                        aria-hidden
                        className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white"
                      >
                        <CheckIcon size={11} strokeWidth={3.2} />
                      </span>
                    )}
                  </button>
                );
              })}
          </div>
        </div>
      ))}
      <div className="mt-10 overflow-hidden rounded-[28px] border border-line bg-white">
        <div className="border-b border-line bg-surface-2 px-6 py-6 md:px-10 md:py-8">
          <p className="flex flex-wrap items-center gap-2 text-[13px] font-semibold">
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-white">{current.group}</span>
            <span className="text-muted">{current.division}</span>
          </p>
          <h2 className="mt-3 text-[clamp(24px,2.2vw,34px)] font-bold tracking-[-0.035em]">{current.label}</h2>
          {current.note && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{current.note}</p>}
        </div>
        <div className="px-6 py-6 md:px-10 md:py-8">
          <ContactForm key={current.type} topic={current.type} source={`contact-${current.type}`} />
        </div>
      </div>
    </div>
  );
}
