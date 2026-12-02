import type { Metadata } from "next";
import SectionTabs from "@/components/layout/SectionTabs";
import Overview from "@/components/funding/Overview";
import Changes from "@/components/funding/Changes";
import WhatWeDo from "@/components/funding/WhatWeDo";
import Diagnosis from "@/components/funding/Diagnosis";
import Calculator from "@/components/funding/Calculator";
import Programs from "@/components/funding/Programs";
import Apply from "@/components/funding/Apply";
import Faq from "@/components/funding/Faq";

export const metadata: Metadata = {
  title: "Smart City Challenge 2027: Readiness Check · Co-funding Calculator · Free Advice | Atlas",
  description:
    "Smart City Challenge 2027 (fictional program, Notice UI-2026-41). Applications Dec 7, 2026 – Jan 6, 2027. Estimate your local match (50–70% co-funding), take a 1-minute readiness check, and let Atlas guide you from track selection to delivery.",
};

export default function Page() {
  return (
    <main>
      <div className="h-[72px] bg-white md:h-20" />
      <SectionTabs
        tabs={[
          { id: "overview", label: "At a glance" },
          { id: "atlas", label: "How Atlas helps" },
          { id: "diagnosis", label: "Readiness check" },
          { id: "calculator", label: "Co-funding calculator" },
          { id: "programs", label: "Tracks · Departments" },
          { id: "apply", label: "Apply" },
          { id: "faq", label: "FAQ" },
        ]}
      />
      <Overview />
      <Changes />
      <WhatWeDo />
      <Diagnosis />
      <Calculator />
      <Programs />
      <Apply />
      <Faq />
    </main>
  );
}
