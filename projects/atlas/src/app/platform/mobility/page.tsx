import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Why from "@/components/mobility/Why";
import Extra from "@/components/mobility/Extra";
import How from "@/components/mobility/How";
import Twin from "@/components/mobility/Twin";
import Features from "@/components/mobility/Features";
import Specs from "@/components/mobility/Specs";
import Cases from "@/components/mobility/Cases";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Mobility Twin | Platform | Atlas",
  description:
    "Signals, transit, parking and curbside in one live model.\nStart with one corridor and grow to the whole network without rebuilding.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        image="/media/atlas/s-mobility.jpg"
        eyebrow="Mobility Twin"
        title="Mobility Twin"
        description={
          "Signals, transit, parking and curbside in one live model.\nStart with one corridor and grow to the whole network without rebuilding."
        }
        crumbs={["Atlas Platform", "Mobility Twin"]}
      />
      <SectionTabs
        tabs={[
          { id: "why", label: "Why" },
          { id: "how", label: "Approach" },
          { id: "twin", label: "Living Twin" },
          { id: "extra", label: "Packages" },
          { id: "features", label: "Key Features" },
          { id: "specs", label: "Specs" },
          { id: "cases", label: "Related Projects" },
        ]}
      />
      <Why />
      <Extra />
      <How />
      <Twin />
      <Features />
      <Specs />
      <Cases />
      <div className="h-24 bg-white md:h-36" />
      <CtaBanner
        title={"Mobility Twin —\nstart with one corridor"}
        description="Tell us about your systems and goals, and we’ll propose a scope and delivery schedule."
        primary={{ label: "Request a consultation", href: "/contact?type=platform#contact" }}
        secondary={{ label: "See other solutions", href: "/platform#solutions" }}
      />
    </main>
  );
}
