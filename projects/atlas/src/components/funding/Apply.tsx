import DocChecklist from "./DocChecklist";
import ContactForm from "@/components/shared/ContactForm";
const items = [
  { text: "We never promise selection in exchange for fees" },
  { text: "Applications in your city’s name, facts as they are" },
  { text: "We only plan what we can actually deliver" },
];

export default function Apply() {
  return (
    <section id="apply" className="scroll-mt-40 bg-white py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-brand">Apply</p>
              <h2 className="h-section mt-4 whitespace-pre-line">
                {"Before the deadline,\nstart with a free consultation."}
              </h2>
              <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
                Leave your city’s details and our team will come back with the right track, local match and prep
                schedule.
              </p>
            </div>
          </div>
          <ul className="mt-10 space-y-3 border-t border-line pt-8">
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[16px] font-semibold text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {item.text}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-ink-2">
            {"Tel "}
            <b>+1 (555) 014-2200</b>
            {"· hello@atlas-urban.example"}
          </p>
          <details className="group mt-8 rounded-2xl border border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[15px] font-bold">
              Application Checklist
              <span
                className="text-[20px] leading-none text-subtle transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <div className="border-t border-line p-2 md:p-3">
              <DocChecklist />
            </div>
          </details>
        </div>
        <div className="rounded-[28px] border border-line bg-white p-6 md:p-10">
          <ContactForm topic="funding" source="funding" />
        </div>
      </div>
    </section>
  );
}
