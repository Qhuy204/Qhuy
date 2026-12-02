import type { Metadata } from "next";
import SectionTabs from "@/components/layout/SectionTabs";
import Vision from "@/components/company/Vision";
import Ceo from "@/components/company/Ceo";
import Organization from "@/components/company/Organization";
import Location from "@/components/company/Location";

export const metadata: Metadata = {
  title: "Company | Atlas",
  description:
    "Atlas builds living 3D digital twins of cities on one open standard. Overview · CEO message · organization · locations.",
};

export default function Page() {
  return (
    <main>
      <div className="h-[72px] bg-white md:h-20" />
      <h1 className="sr-only">About Atlas</h1>
      <SectionTabs
        tabs={[
          { id: "vision", label: "Overview" },
          { id: "ceo", label: "CEO Message" },
          { id: "organization", label: "Organization" },
          { id: "location", label: "Locations" },
        ]}
      />
      <Vision />
      <Ceo />
      <Organization />
      <Location />
    </main>
  );
}
