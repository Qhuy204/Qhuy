import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Clients from "@/components/home/Clients";
import UseCases from "@/components/home/UseCases";
import BrandFilm from "@/components/home/BrandFilm";
import Solutions from "@/components/home/Solutions";
import Products from "@/components/home/Products";
import DXStandard from "@/components/home/DXStandard";
import Newsroom from "@/components/home/Newsroom";
import ContactCards from "@/components/home/ContactCards";

export const metadata: Metadata = {
  title: "Atlas | The Living Twin for Every City",
  description:
    "Atlas builds living 3D digital twins of cities — uniting mobility, energy and asset data on one open standard, from small towns to metro regions.",
};

export default function Page() {
  return (
    <main>
      <Hero />
      <Clients />
      <UseCases />
      <BrandFilm />
      <Solutions />
      <Products />
      <DXStandard />
      <Newsroom />
      <ContactCards />
    </main>
  );
}
