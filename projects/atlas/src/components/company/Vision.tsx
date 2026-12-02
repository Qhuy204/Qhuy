import NetworkCanvas from "./NetworkCanvas";

export default function Vision() {
  return (
    <section id="vision" className="relative scroll-mt-40 overflow-hidden bg-white py-28 text-center md:py-40">
      <NetworkCanvas className="absolute inset-0" />
      <div className="wrap relative">
        <div className="reveal" style={{ transitionDelay: "0ms" }}>
          <p className="text-[clamp(28px,3.6vw,56px)] font-bold leading-[1.22] tracking-[-0.04em]">
            A Living Digital Twin
            <br />
            for Cities and Their People
          </p>
          <p className="mt-8 text-[clamp(18px,1.6vw,26px)] font-bold text-brand">
            One shared picture of the city, for everyone who shapes it
          </p>
          <p className="lead mx-auto mt-6 max-w-3xl">
            We rebuild cities in 3D exactly as they are and keep them live with real data — so planners, operators and
            residents can see, test and decide together.
          </p>
        </div>
      </div>
    </section>
  );
}
