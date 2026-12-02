/* eslint-disable @next/next/no-img-element */

type ClientLogo = { name: string; logo?: string; seal?: string };

const topRow: ClientLogo[] = [
  { name: "Northbay Harbor" },
  { name: "Meridian Transit" },
  { name: "Voltline Energy", logo: "/media/logo/qinnotek.png" },
  { name: "Halden Water", logo: "/media/logo/e8.png" },
  { name: "Calder Tech University", seal: "/media/logo/hanyang-seal.png" },
  { name: "Urban Futures Lab", logo: "/media/logo/dgist.png" },
];

const bottomRow: ClientLogo[] = [
  { name: "Lakeside Institute", logo: "/media/logo/koreatech.png" },
  { name: "Calder Museum of the City", logo: "/media/logo/ihk.png" },
  { name: "City of Port Calder", logo: "/media/logo/gangneung.png" },
  { name: "Dept. of Urban Innovation", seal: "/media/logo/gov-symbol.png" },
  { name: "National Mapping Agency", seal: "/media/logo/gov-symbol.png" },
];

function Logo({ client }: { client: ClientLogo }) {
  return (
    <div
      className="flex h-[64px] min-w-[190px] shrink-0 items-center justify-center px-5 opacity-70 transition-opacity hover:opacity-100 md:h-[80px] md:min-w-[230px]"
      title={client.name}
    >
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          loading="lazy"
          className="max-h-[58%] max-w-full object-contain brightness-0"
        />
      ) : client.seal ? (
        <span className="flex items-center gap-3">
          <img
            src={client.seal}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-8 w-8 object-contain brightness-0 md:h-10 md:w-10"
          />
          <span className="whitespace-nowrap text-[15px] font-bold tracking-[-0.02em] text-black md:text-[18px]">
            {client.name}
          </span>
        </span>
      ) : (
        <span className="whitespace-nowrap text-[18px] font-extrabold tracking-[-0.03em] text-black md:text-[22px]">
          {client.name}
        </span>
      )}
    </div>
  );
}

function Row({ clients, reverse = false }: { clients: ClientLogo[]; reverse?: boolean }) {
  const loop = Array.from({ length: 6 }, () => clients).flat();
  return (
    <div className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
      {loop.map((client, i) => (
        <Logo key={`${client.name}-${i}`} client={client} />
      ))}
    </div>
  );
}

export default function Clients() {
  return (
    <section className="bg-white py-28 text-center md:py-40">
      <div className="wrap">
        <p className="text-[clamp(26px,3.6vw,56px)] font-bold leading-[1.2] tracking-[-0.04em]">
          One Open Standard
          <br />
          for Every City
        </p>
        <p className="mt-8 text-[clamp(16px,1.4vw,22px)] font-medium text-muted">
          Connect every sensor, keep every insight
        </p>
        <p className="mt-3 text-[clamp(16px,1.4vw,22px)] font-semibold text-brand">
          From small towns to metro regions, one open data standard for the whole urban fabric
        </p>
      </div>
      <div className="relative mt-16 space-y-2 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] md:mt-24">
        <Row clients={topRow} />
        <Row clients={bottomRow} reverse />
      </div>
    </section>
  );
}
