import { Suspense } from "react";
import ProjectFilter from "@/components/shared/ProjectFilter";
import { platformProjects } from "@/lib/projects";

export default function List() {
  return (
    <section id="list" className="scroll-mt-40 bg-white py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Projects</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Projects by field</h2>
          </div>
        </div>
        <div className="mt-10">
          <Suspense fallback={<div className="h-96" />}>
            <ProjectFilter all={platformProjects} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
