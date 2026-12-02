import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Content from "@/components/policy-privacy/Content";

export const metadata: Metadata = {
  title: "Privacy Policy | Atlas",
  description:
    "Atlas builds living 3D digital twins of cities — uniting mobility, energy and asset data on one open standard, from small towns to metro regions.",
};

export default function Page() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={["Contact", "Privacy Policy"]} />
      <Content />
    </main>
  );
}
