import ProjectTable from "@/components/shared/ProjectTable";
import { studioProjects } from "@/lib/projects";

import Link from "next/link";

export default function References() {
  return (
    <section id="references" className="scroll-mt-40 bg-white py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Case Studies</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Studio Projects</h2>
          </div>
          <Link
            className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-ink"
            href="/studio/projects"
          >
            View all projects
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        <div className="mt-12">
          <ProjectTable rows={studioProjects} />
        </div>
      </div>
    </section>
  );
}
