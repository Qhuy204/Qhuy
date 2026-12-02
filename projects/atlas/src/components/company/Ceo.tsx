import { AtlasMark } from "@/components/layout/Logo";

export default function Ceo() {
  return (
    <section id="ceo" className="scroll-mt-40 bg-surface py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div className="reveal" style={{ transitionDelay: "0ms" }}>
          <p className="eyebrow text-brand">CEO Message</p>
          <h2 className="mt-4 whitespace-pre-line text-[clamp(28px,2.8vw,46px)] font-bold leading-[1.3] tracking-[-0.04em]">
            {"When everyone sees the same city,\nbetter decisions follow"}
          </h2>
          <div className="relative mt-10 flex aspect-[16/10] max-w-md flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-white p-8 md:p-10">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-soft" />
            <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-brand/[0.06]" />
            <p className="relative text-[13px] font-semibold tracking-[0.18em] text-subtle">SINCE 2017</p>
            <span className="relative inline-flex items-center gap-3 text-ink">
              <AtlasMark className="h-10 w-10 md:h-12 md:w-12" />
              <span className="text-[32px] font-extrabold tracking-[0.22em] md:text-[38px]">ATLAS</span>
            </span>
            <p className="relative text-[14px] text-muted">Atlas Urban Systems · CEO Maya Okafor</p>
          </div>
        </div>
        <div className="reveal" style={{ transitionDelay: "120ms" }}>
          <div className="space-y-5 text-[15px] leading-[1.75] text-ink-2 md:text-[16px] lg:pt-2">
            <p className="break-keep">Thank you for visiting Atlas.</p>
            <p className="break-keep">
              {"Atlas started out with "}
              <strong className="font-bold text-ink">3D mapping, simulation and XR</strong>
              {". "}
              <br className="hidden md:inline" />
              {"Mapping waterfronts and transit corridors for city planners,"}
              <br className="hidden md:inline" />
              {"and running immersive consultations with residents,"}
              <br className="hidden md:inline" />
              {"we learned how much a shared 3D picture changes the conversation."}
              <br className="hidden md:inline" />
              {"Now we are bringing that picture into "}
              <strong className="font-bold text-ink">day-to-day city operations</strong>.
            </p>
            <p className="break-keep">
              {"A smart city is more than a network of sensors."}
              <br className="hidden md:inline" />
              <strong className="font-bold text-ink">
                The judgment that lives in experienced operators’ heads,
              </strong>{" "}
              <br className="hidden md:inline" />
              {"captured as data and knowledge,"}
              <br className="hidden md:inline" />
              {"and AI that puts it to safe use —"}
              <br className="hidden md:inline" />
              {"that is what Atlas means by "}
              <strong className="font-bold text-ink">a living twin</strong>.
            </p>
            <p className="break-keep">
              {"Small towns and metro regions alike can run better cities on"}
              <br className="hidden md:inline" />
              <strong className="font-bold text-ink">one open standard</strong>
              {", and we will help them get there. "}
              <br className="hidden md:inline" />
              {"Data and models, once connected,"}
              <br className="hidden md:inline" />
              {"carry straight over to the next department and the next city —"}
              <br className="hidden md:inline" />
              {"that is how Atlas delivers "}
              <strong className="font-bold text-ink">lasting transformation</strong>.
            </p>
            <p className="break-keep">
              {"Until the twin becomes the tool your city uses every day,"}
              <br className="hidden md:inline" />
              {"Atlas will "}
              <strong className="font-bold text-ink">be with you all the way.</strong>
            </p>
          </div>
          <p className="mt-10 flex flex-wrap items-baseline justify-end gap-x-2.5 text-ink">
            <span className="text-[14px] text-muted md:text-[15px]">CEO, Atlas Urban Systems</span>
            <span className="text-[18px] font-bold tracking-[0.08em] md:text-[19px]">Maya Okafor</span>
          </p>
        </div>
      </div>
    </section>
  );
}
