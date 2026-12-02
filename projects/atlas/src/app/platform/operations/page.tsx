import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Why from "@/components/operations/Why";
import How from "@/components/operations/How";
import Twin from "@/components/operations/Twin";
import Features from "@/components/operations/Features";
import Specs from "@/components/operations/Specs";
import Cases from "@/components/operations/Cases";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Operations Center | Platform | Atlas",
  description:
    "From service requests to dispatch, field work, inspections and asset history, run city operations in one system.\nSensors raise tickets automatically.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        image="/media/atlas/s-operations.jpg"
        eyebrow="Operations"
        title="Operations Center"
        description={
          "From service requests to dispatch, field work, inspections and asset history, run city operations in one system.\nSensors raise tickets automatically."
        }
        crumbs={["Atlas Platform", "Operations"]}
      />
      <SectionTabs
        tabs={[
          { id: "why", label: "Why" },
          { id: "how", label: "Approach" },
          { id: "twin", label: "Living Twin" },
          { id: "features", label: "Key Features" },
          { id: "specs", label: "Specs" },
          { id: "cases", label: "Related Projects" },
        ]}
      />
      <Why />
      <How />
      <Twin />
      <Features />
      <Specs />
      <Cases />
      <div className="h-24 bg-white md:h-36" />
      <CtaBanner
        title={"Operations Center —\nsee your city’s work in one place"}
        description="Tell us about your systems and goals, and we’ll propose a scope and delivery schedule."
        primary={{ label: "Request a consultation", href: "/contact?type=platform#contact" }}
        secondary={{ label: "See other solutions", href: "/platform#solutions" }}
      />
    </main>
  );
}
