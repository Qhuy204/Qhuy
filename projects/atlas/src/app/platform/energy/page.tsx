import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Why from "@/components/energy/Why";
import How from "@/components/energy/How";
import Twin from "@/components/energy/Twin";
import Features from "@/components/energy/Features";
import Specs from "@/components/energy/Specs";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Energy & Utilities Twin | Platform | Atlas",
  description:
    "Meter power, water and streetlight usage per building and block to see where energy is lost, manage peaks and track every district toward net zero.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        image="/media/atlas/s-energy.jpg"
        eyebrow="Energy"
        title="Energy & Utilities Twin"
        description={
          "Meter power, water and streetlight usage per building and block to see where energy is lost and manage peaks.\nAll the way to district-level carbon accounting."
        }
        crumbs={["Atlas Platform", "Energy"]}
      />
      <SectionTabs
        tabs={[
          { id: "why", label: "Why" },
          { id: "how", label: "Approach" },
          { id: "twin", label: "Living Twin" },
          { id: "features", label: "Key Features" },
          { id: "specs", label: "Specs" },
        ]}
      />
      <Why />
      <How />
      <Twin />
      <Features />
      <Specs />
      <div className="h-24 bg-white md:h-36" />
      <CtaBanner
        title={"Energy & Utilities —\nmap your path to net zero"}
        description="Tell us about your systems and goals, and we’ll propose a scope and delivery schedule."
        primary={{ label: "Request a consultation", href: "/contact?type=platform#contact" }}
        secondary={{ label: "See other solutions", href: "/platform#solutions" }}
      />
    </main>
  );
}
