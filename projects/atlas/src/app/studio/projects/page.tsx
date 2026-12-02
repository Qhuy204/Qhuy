import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionTabs from "@/components/layout/SectionTabs";
import Summary from "@/components/studio-projects/Summary";
import List from "@/components/studio-projects/List";
import Clients from "@/components/studio-projects/Clients";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "Studio Projects | Atlas",
  description:
    "Atlas Studio projects — XR planning consultations, exhibitions and city-science programs with municipalities, schools and museums.",
};

export default function Page() {
  return (
    <main>
      <PageHero
        image="/media/atlas/studio-2.jpg"
        eyebrow="Studio Projects"
        title={"Plans people can step into:\nAtlas Studio Projects"}
        description="Immersive consultations, exhibitions and learning programs with cities, schools, museums and community groups"
        crumbs={["Atlas Studio", "Case Studies"]}
      />
      <SectionTabs
        tabs={[
          { id: "summary", label: "At a Glance" },
          { id: "list", label: "Projects" },
          { id: "clients", label: "Partners" },
        ]}
      />
      <Summary />
      <List />
      <Clients />
      <div className="h-24 bg-white md:h-32" />
      <CtaBanner
        title={"Bring the Studio\nto your community"}
        description="We’ll design the format, production and on-site operation around your audience, venue and timeline."
        primary={{ label: "Plan an engagement", href: "/contact?type=studio#contact" }}
        secondary={{ label: "See it in the field", href: "/studio#field" }}
      />
    </main>
  );
}
