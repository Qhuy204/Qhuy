import { Suspense } from "react";
import ContactPanel from "./ContactPanel";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-40 bg-white py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <Suspense fallback={<div className="h-[640px]" />}>
          <ContactPanel />
        </Suspense>
        <aside className="h-fit space-y-4 lg:sticky lg:top-28">
          <div className="rounded-[24px] bg-surface p-8 md:p-10">
            <p className="text-[14px] font-semibold text-muted">Contact us directly</p>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-[12px] font-bold tracking-[0.1em] text-subtle">TEL</dt>
                <dd>
                  <a href="tel:+15550142200" className="text-[26px] font-bold tracking-[-0.03em] hover:text-brand">
                    +1 (555) 014-2200
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-bold tracking-[0.1em] text-subtle">E-MAIL</dt>
                <dd>
                  <a
                    href="mailto:hello@atlas-urban.example"
                    className="text-[17px] font-semibold text-ink-2 hover:text-brand"
                  >
                    hello@atlas-urban.example
                  </a>
                </dd>
              </div>
            </dl>
            <dl className="mt-8 space-y-4 border-t border-line pt-6 text-[15px]">
              <div>
                <dt className="font-bold">Headquarters</dt>
                <dd className="mt-1 text-muted">Pier 9, 200 Harbor Way, Northbay</dd>
              </div>
              <div>
                <dt className="font-bold">{"Studio (Calder)"}</dt>
                <dd className="mt-1 text-muted">41 Foundry Lane, Calder</dd>
              </div>
            </dl>
          </div>
          <Link className="flex items-center justify-between rounded-[24px] bg-navy p-8 text-white" href="/funding">
            <span>
              <span className="block text-[13px] text-white/60">Funding</span>
              <span className="mt-1 block text-[19px] font-bold">Smart City Challenge 2027 advice</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </div>
    </section>
  );
}
