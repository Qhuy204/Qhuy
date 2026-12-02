import type { Metadata } from "next";
import SectionTabs from "@/components/layout/SectionTabs";
import Summary from "@/components/company-history/Summary";
import Timeline from "@/components/company-history/Timeline";

export const metadata: Metadata = {
  title: "History | Atlas",
  description:
    "Atlas Urban Systems history — from a 2017 university spin-out mapping one waterfront to living twins of entire metro regions.",
};

export default function Page() {
  return (
    <main>
      <div className="h-[72px] bg-white md:h-20" />
      <h1 className="sr-only">Atlas History</h1>
      <SectionTabs
        tabs={[
          { id: "era-2024", label: "2024 – Present" },
          { id: "era-2021", label: "2021 – 2023" },
          { id: "era-2017", label: "2017 – 2020" },
        ]}
      />
      <Summary />
      <Timeline />
    </main>
  );
}
