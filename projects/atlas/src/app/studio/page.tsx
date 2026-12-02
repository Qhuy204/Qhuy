import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Overview from "@/components/studio/Overview";
import Partners from "@/components/studio/Partners";
import Field from "@/components/studio/Field";
import Social from "@/components/studio/Social";
import References from "@/components/studio/References";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Atlas Studio | Atlas",
  description:
    "Atlas Studio — immersive civic engagement: XR planning consultations, public exhibitions and city-science programs for schools.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        image="/media/atlas/hero-studio.jpg"
        eyebrow="Atlas Studio"
        title={"Let every resident\nwalk the plan"}
        description="Atlas Studio turns city twins into immersive experiences, so residents, students and decision-makers can explore a project before a single shovel hits the ground."
        crumbs={["Atlas Studio"]}
      />
      <SectionTabs
        tabs={[
          { id: "overview", label: "Overview" },
          { id: "field", label: "In the Field" },
          { id: "social", label: "Civic Impact" },
          { id: "references", label: "Case Studies" },
        ]}
      />
      <Overview />
      <Partners />
      <Field />
      <Social />
      <References />
      <CtaBanner
        title={"Plan an engagement\nyour residents will remember"}
        description="Tell us about your project, audience and venue, and we’ll propose a format and production plan."
        primary={{ label: "Plan an engagement", href: "/contact?type=studio#contact" }}
        secondary={{ label: "Feedback survey", href: "/contact?type=studio-feedback#contact" }}
      />
    </main>
  );
}
