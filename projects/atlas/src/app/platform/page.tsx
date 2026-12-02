import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Overview from "@/components/platform/Overview";
import Solutions from "@/components/platform/Solutions";
import Packages from "@/components/platform/Packages";
import Process from "@/components/platform/Process";
import Cases from "@/components/platform/Cases";
import References from "@/components/platform/References";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Atlas Platform | Atlas",
  description:
    "The Atlas Platform — mobility, data, operations and energy twins on one open city standard, from small towns to metro regions.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        image="/media/atlas/hero-platform.jpg"
        eyebrow="Platform"
        title={"Cities run on data.\nAtlas makes it visible."}
        description={
          "The Atlas Platform builds city twins the same way, from a single corridor to an entire metro region.\nWe turn sensor feeds, legacy records and operator know-how into a living model that people and AI can act on."
        }
        crumbs={["Atlas Platform"]}
      />
      <SectionTabs
        tabs={[
          { id: "overview", label: "Overview" },
          { id: "solutions", label: "Solutions" },
          { id: "packages", label: "Packages" },
          { id: "process", label: "Delivery" },
          { id: "cases", label: "Case Studies" },
          { id: "references", label: "Case Studies" },
        ]}
      />
      <Overview />
      <Solutions />
      <Packages />
      <Process />
      <Cases />
      <References />
      <CtaBanner
        title={"Talk to us about a twin\nbuilt for your city"}
        description="Share the systems you run and the problems you want to solve, and we’ll propose a roadmap from assessment to operation."
        primary={{ label: "Request a consultation", href: "/contact?type=platform#contact" }}
        secondary={{ label: "City Maturity Survey", href: "/contact?type=city-maturity#contact" }}
      />
    </main>
  );
}
