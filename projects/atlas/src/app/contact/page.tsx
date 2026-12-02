import type { Metadata } from "next";
import SectionTabs from "@/components/layout/SectionTabs";
import Contact from "@/components/contact/Contact";
import Faq from "@/components/contact/Faq";

export const metadata: Metadata = {
  title: "Contact | Atlas",
  description:
    "Talk to Atlas about city twin projects, Studio engagements and partnerships, or take the city maturity survey.",
};

export default function Page() {
  return (
    <main>
      <div className="h-[72px] bg-white md:h-20" />
      <h1 className="sr-only">Contact Atlas</h1>
      <SectionTabs
        tabs={[
          { id: "contact", label: "Inquiry · Survey" },
          { id: "faq", label: "FAQ" },
        ]}
      />
      <Contact />
      <Faq />
    </main>
  );
}
