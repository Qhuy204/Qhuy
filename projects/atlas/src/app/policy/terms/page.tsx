import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Content from "@/components/policy-terms/Content";

export const metadata: Metadata = {
  title: "Terms of Use | Atlas",
  description:
    "Atlas builds living 3D digital twins of cities — uniting mobility, energy and asset data on one open standard, from small towns to metro regions.",
};

export default function Page() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Terms of Use" crumbs={["Contact", "Terms of Use"]} />
      <Content />
    </main>
  );
}
