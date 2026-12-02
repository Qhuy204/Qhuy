import type { Metadata } from "next";
import SectionTabs from "@/components/layout/SectionTabs";
import Patents from "@/components/company-technology/Patents";
import Certifications from "@/components/company-technology/Certifications";

export const metadata: Metadata = {
  title: "Technology · Patents | Atlas",
  description:
    "Atlas technology — 18 patents in spatial streaming, city simulation and XR (4 international · 14 domestic), certifications and awards.",
};

export default function Page() {
  return (
    <main>
      <div className="h-[72px] bg-white md:h-20" />
      <h1 className="sr-only">Atlas Technology · Patents</h1>
      <SectionTabs
        tabs={[
          { id: "patents", label: "Patents" },
          { id: "certifications", label: "Certifications · Awards" },
        ]}
      />
      <Patents />
      <Certifications />
    </main>
  );
}
