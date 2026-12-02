import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Content from "@/components/policy-email/Content";

export const metadata: Metadata = {
  title: "Email Collection Policy | Atlas",
  description:
    "Atlas builds living 3D digital twins of cities — uniting mobility, energy and asset data on one open standard, from small towns to metro regions.",
};

export default function Page() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Email Collection Policy" crumbs={["Contact", "Email Collection Policy"]} />
      <Content />
    </main>
  );
}
