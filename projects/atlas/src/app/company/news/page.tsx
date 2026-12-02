import type { Metadata } from "next";
import SectionTabs from "@/components/layout/SectionTabs";
import News from "@/components/company-news/News";
import Media from "@/components/company-news/Media";

export const metadata: Metadata = {
  title: "News · Media | Atlas",
  description:
    "Atlas News · Media — press coverage of our city twin projects, partnerships and research, plus our company film.",
};

export default function Page() {
  return (
    <main>
      <div className="h-[72px] bg-white md:h-20" />
      <h1 className="sr-only">Atlas News · Media</h1>
      <SectionTabs
        tabs={[
          { id: "news", label: "In the Press" },
          { id: "media", label: "Company Film" },
        ]}
      />
      <News />
      <Media />
    </main>
  );
}
