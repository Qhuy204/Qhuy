import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Why from "@/components/data-hub/Why";
import Extra from "@/components/data-hub/Extra";
import How from "@/components/data-hub/How";
import Twin from "@/components/data-hub/Twin";
import Features from "@/components/data-hub/Features";
import Specs from "@/components/data-hub/Specs";
import Cases from "@/components/data-hub/Cases";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Urban Data Hub | Platform | Atlas",
  description:
    "Move city data scattered across GIS layers, BIM files, spreadsheets and legacy systems into one open data model. Keep the systems your departments rely on and transition step by step.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        image="/media/atlas/s-datahub.jpg"
        eyebrow="Urban Data Hub"
        title="Urban Data Hub"
        description={
          "Move city data scattered across GIS layers, BIM files, spreadsheets and legacy systems into one open data model. Keep the systems your departments rely on and transition step by step."
        }
        crumbs={["Atlas Platform", "Urban Data Hub"]}
      />
      <SectionTabs
        tabs={[
          { id: "why", label: "Why" },
          { id: "how", label: "Approach" },
          { id: "twin", label: "Living Twin" },
          { id: "extra", label: "Open Data" },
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
        title={"Urban Data Hub —\nplan your migration with us"}
        description="Tell us about your systems and goals, and we’ll propose a scope and delivery schedule."
        primary={{ label: "Request a consultation", href: "/contact?type=platform#contact" }}
        secondary={{ label: "See other solutions", href: "/platform#solutions" }}
      />
    </main>
  );
}
