import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Summary from "@/components/cases/Summary";
import List from "@/components/cases/List";
import Clients from "@/components/cases/Clients";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Case Studies | Atlas",
  description:
    "Atlas city twin case studies — Port Calder adaptive signals, Northbay flood resilience, Meridian energy twin and more.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        eyebrow="Case Studies"
        title={"Proven on real streets:\nAtlas Platform Case Studies"}
        description="City twins, mobility AI and resilience projects with municipalities, transit agencies, utilities and universities"
        crumbs={["Atlas Platform", "Case Studies"]}
      />
      <SectionTabs
        tabs={[
          { id: "summary", label: "At a Glance" },
          { id: "list", label: "Projects" },
          { id: "clients", label: "Cities and partners we work with" },
        ]}
      />
      <Summary />
      <List />
      <Clients />
      <div className="h-24 bg-white md:h-32" />
      <CtaBanner
        title={"Let’s make your city\nthe next case study"}
        description="From traffic twins to energy and resilience, the Atlas Platform team is ready to help."
        primary={{ label: "Start a project", href: "/contact?type=platform#contact" }}
        secondary={{ label: "City Maturity Survey", href: "/contact?type=city-maturity#contact" }}
      />
    </main>
  );
}
